# Changed — Bundle Modifications Report (Part 011 / 168)

- **Updated at**: `2026-12-09T10:25 JST`
- **Part**: `11 / 168` (**419** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (i61msn.7a9e44af → pj3onf.6e808522 · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (4948 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 3903. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30290` → after: `L29559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29559) · [Before (L30290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30290)

```diff
-         const fP = PP.tz;
+         const Me = ee.aN;
```

#### 3904. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30294-L30297` → after: `L29563-L29566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29563-L29566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29563-L29566) · [Before (L30294-L30297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30294-L30297)

```diff
-             lP = GP ? new yP : fP[sP];
-           GP && fP.push(lP), lP.vertexCount = (0, jP.h)(SP);
-           const wP = lP.metadata[IP.f];
-           lP.material = null !== wP && void 0 !== wP ? wP : this.terrainMatManager.ty(SP.terrainID), RP.setChunkMesh(lP, (0, gP.e)(SP), PP.pos), GP && (lP.metadata[OP] = PP.i, lP.metadata[rP] = PP.k, lP.metadata[mP] = !0, AP && this.mj.og.lp(lP, AP), this.mj.emit("addingTerrainMe … [truncated]
+             Ye = ne ? new we : Me[ae];
+           ne && Me.push(Ye), Ye.vertexCount = (0, ie.f)(Re);
+           const re = Ye.metadata[oe.d];
+           Ye.material = null !== re && void 0 !== re ? re : this.terrainMatManager.Mf(Re.terrainID), je.setChunkMesh(Ye, (0, Ke.h)(Re), ee.pos), ne && (Ye.metadata[Le] = ee.i, Ye.metadata[Te] = ee.k, Ye.metadata[ze] = !0, le && this.xi.CK.NN(Ye, le), this.xi.emit("addingTerrainMe … [truncated]
```

#### 3905. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30301` → after: `L29570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29570) · [Before (L30301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30301)

```diff
-           this.mj.emit("removingTerrainMesh", PP), RP.removeChunkMesh(PP), PP.dispose()
+           this.xi.emit("removingTerrainMesh", ee), je.removeChunkMesh(ee), ee.dispose()
```

#### 3906. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30305-L30306` → after: `L29574-L29575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29574-L29575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29574-L29575) · [Before (L30305-L30306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30305-L30306)

```diff
-         const RP = PP.tz;
-         if (JP.length !== RP.length) return console.warn(`Light-only update submesh count mismatch: ${JP.length} light arrays vs ${RP.length} meshes`), !1;
+         const je = ee.aN;
+         if (Qe.length !== je.length) return console.warn(`Light-only update submesh count mismatch: ${Qe.length} light arrays vs ${je.length} meshes`), !1;
```

#### 3907. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30311` → after: `L29580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29580) · [Before (L30311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30311)

```diff
-           if (lP.length !== wP) return console.warn(`Light-only update vertex count mismatch on submesh ${GP}: ${lP.length} vs ${wP}`), !1;
+           if (Ye.length !== re) return console.warn(`Light-only update vertex count mismatch on submesh ${ne}: ${Ye.length} vs ${re}`), !1;
```

#### 3908. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30313` → after: `L29582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29582) · [Before (L30313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30313)

```diff
-           if (PP instanceof yP) lP.length > 0 && (null === (AP = this.mj.og.jz) || void 0 === AP || null === (fP = AP.terrain) || void 0 === fP || fP.setChunkMeshLight(PP, (0, gP.g)(lP)));
+           if (ee instanceof we) Ye.length > 0 && (null === (le = this.xi.CK.hf) || void 0 === le || null === (Me = le.terrain) || void 0 === Me || Me.setChunkMeshLight(ee, (0, Ke.j)(Ye)));
```

#### 3909. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30316` → after: `L29585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29585) · [Before (L30316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30316)

```diff
-             const JP = (0, gP.c)(lP),
+             const Qe = (0, Ke.d)(Ye),
```

#### 3910. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30318` → after: `L29587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29587) · [Before (L30318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30318)

```diff
-             RP && RP.isUpdatable() ? RP.updateDirectly(JP, 0) : PP.setVerticesData("aPackedLightLevels", JP, !0, 1), this.meshBuilder.releaseCpuCopies(PP), null === (sP = this.mj.og.jz) || void 0 === sP || null === (SP = sP.terrain) || void 0 === SP || SP.setChunkMeshLight(PP, (0 … [truncated]
+             je && je.isUpdatable() ? je.updateDirectly(Qe, 0) : ee.setVerticesData("aPackedLightLevels", Qe, !0, 1), this.meshBuilder.releaseCpuCopies(ee), null === (ae = this.xi.CK.hf) || void 0 === ae || null === (Re = ae.terrain) || void 0 === Re || Re.setChunkMeshLight(ee, (0 … [truncated]
```

#### 3911. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30324` → after: `L29593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29593) · [Before (L30324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30324)

```diff
-         return this.mj.og.bz && !PP.Ly && !(0, GP.y)(PP.Dy, PP.j, JP)
+         return this.xi.CK.RN && !ee.qw && !(0, ne.E)(ee.yw, ee.j, Qe)
```

#### 3912. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30327` → after: `L29596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29596) · [Before (L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30327)

```diff
-         this.providedLightEligible(PP, this.mj.dg.Wy(PP.i, PP.k)) && (PP.Ez = !0, this.storeAndPropagateLight(PP, JP, RP, !0), PP.Vz = !0)
+         this.providedLightEligible(ee, this.xi.dK.dw(ee.i, ee.k)) && (ee.YN = !0, this.storeAndPropagateLight(ee, Qe, je, !0), ee.nN = !0)
```

#### 3913. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30331-L30333` → after: `L29600-L29602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29600-L29602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29600-L29602) · [Before (L30331-L30333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30331-L30333)

```diff
-         const fP = PP.Zy,
-           sP = PP.Ty;
-         if ((0, SP.q)(PP, JP, RP), !PP.Ly) {
+         const Me = ee.Ww,
+           ae = ee.Iw;
+         if ((0, Re.q)(ee, Qe, je), !ee.qw) {
```

#### 3914. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30337` → after: `L29606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29606) · [Before (L30337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30337)

```diff
-             const [RP, fP, sP] = GP.e[JP], wP = PP.iy.get(RP, fP, sP);
+             const [je, Me, ae] = ne.f[Qe], re = ee.bw.get(je, Me, ae);
```

#### 3915. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30340-L30341` → after: `L29609-L29610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29609-L29610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29609-L29610) · [Before (L30340-L30341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30340-L30341)

```diff
-             wP.jp > 0 && (wP.Wz ? this.mj.dg.mz(wP) : IP = !0);
-             const gP = !AP && wP.Vz;
+             re.pN > 0 && (re.Hf ? this.xi.dK.sf(re) : oe = !0);
+             const Ke = !le && re.nN;
```

#### 3916. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30345` → after: `L29614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29614) · [Before (L30345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30345)

```diff
-             const wP = (0, GP.n)(PP.size, fP, sP, JP, RP, SP);
+             const re = (0, ne.t)(ee.size, Me, ae, Qe, je, Re);
```

#### 3917. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30349` → after: `L29618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29618) · [Before (L30349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30349)

```diff
-               RP && (AP || this.invalidateProvidedLightFrom(PP, RP), RP.jp > 0 && (RP.Wz = !0, PP.wz && (RP.wz = !0), this.mj.dg.mz(RP, PP.wz)))
+               je && (le || this.invalidateProvidedLightFrom(ee, je), je.pN > 0 && (je.Hf = !0, ee.pf && (je.pf = !0), this.xi.dK.sf(je, ee.pf)))
```

#### 3918. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30353-L30354` → after: `L29622-L29623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29622-L29623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29622-L29623) · [Before (L30353-L30354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30353-L30354)

```diff
-         const lP = (0, GP.B)(PP.size, GP.i, fP, sP, JP, RP);
-         this.requeueSkySeedReaders(PP, lP, !AP, !PP.Wz), fP && (0, SP.s)(fP), this.mj.Cz.Mz(PP)
+         const Ye = (0, ne.J)(ee.size, ne.l, Me, ae, Qe, je);
+         this.requeueSkySeedReaders(ee, Ye, !le, !ee.Hf), Me && (0, Re.u)(Me), this.xi.jN.lN(ee)
```

#### 3919. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30357` → after: `L29626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29626) · [Before (L30357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30357)

```diff
-         JP.Vz = !1, PP.Ez || (JP.Ez = !1)
+         Qe.nN = !1, ee.YN || (Qe.YN = !1)
```

#### 3920. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30363-L30364` → after: `L29632-L29633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29632-L29633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29632-L29633) · [Before (L30363-L30364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30363-L30364)

```diff
-               const AP = JP >> 3 * (sP + 1) + RP + 1 & 1 ? PP.iy.get(sP, -1, RP) : null;
-               null !== AP && void 0 !== AP && AP.Vz && this.invalidateProvidedLightFrom(PP, AP)
+               const le = Qe >> 3 * (ae + 1) + je + 1 & 1 ? ee.bw.get(ae, -1, je) : null;
+               null !== le && void 0 !== le && le.nN && this.invalidateProvidedLightFrom(ee, le)
```

#### 3921. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30367` → after: `L29636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29636) · [Before (L30367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30367)

```diff
-         if (fP && (JP = GP.b), JP)
+         if (Me && (Qe = ne.d), Qe)
```

#### 3922. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30373-L30374` → after: `L29642-L29643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29642-L29643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29642-L29643) · [Before (L30373-L30374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30373-L30374)

```diff
-                 const fP = PP.iy.get(RP, -1, AP);
-                 fP && 0 !== fP.jp && !fP.Wz && (fP.sz ? this.skySeedRecheck.add(fP) : this.skySeedStale(fP, PP) && (fP.Wz = !0, this.mj.dg.mz(fP)))
+                 const Me = ee.bw.get(je, -1, le);
+                 Me && 0 !== Me.pN && !Me.Hf && (Me.ff ? this.skySeedRecheck.add(Me) : this.skySeedStale(Me, ee) && (Me.Hf = !0, this.xi.dK.sf(Me)))
```

#### 3923. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30383` → after: `L29652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29652) · [Before (L30383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30383)

```diff
-         this.skySeedRecheck.delete(PP), JP && (this.checkHeldSkySeedReaders(PP), RP && this.skySeedStale(PP, null) && (PP.Wz = !0, this.mj.dg.mz(PP)))
+         this.skySeedRecheck.delete(ee), Qe && (this.checkHeldSkySeedReaders(ee), je && this.skySeedStale(ee, null) && (ee.Hf = !0, this.xi.dK.sf(ee)))
```

#### 3924. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30386` → after: `L29655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29655) · [Before (L30386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30386)

```diff
-         this.requeueSkySeedReaders(PP, GP.b, !1, !PP.Wz)
+         this.requeueSkySeedReaders(ee, ne.d, !1, !ee.Hf)
```

#### 3925. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30389-L30390` → after: `L29658-L29659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29658-L29659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29658-L29659) · [Before (L30389-L30390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30389-L30390)

```diff
-         const RP = PP.Zy;
-         if (!RP || PP.Ly) return !1;
+         const je = ee.Ww;
+         if (!je || ee.qw) return !1;
```

#### 3926. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30392` → after: `L29661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29661) · [Before (L30392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30392)

```diff
-         if (void 0 === AP) return !PP.Vz;
+         if (void 0 === le) return !ee.nN;
```

#### 3927. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30398-L30399` → after: `L29667-L29668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29667-L29668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29667-L29668) · [Before (L30398-L30399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30398-L30399)

```diff
-             const lP = PP.iy.get(SP, 1, RP);
-             if ((!JP || lP === JP) && (0, GP.z)(AP, null !== (sP = null === lP || void 0 === lP ? void 0 : lP.Zy) && void 0 !== sP ? sP : null, !(null === lP || void 0 === lP || !lP.Ty), SP, RP, fP, GP.i, 255)) return !0
+             const Ye = ee.bw.get(Re, 1, je);
+             if ((!Qe || Ye === Qe) && (0, ne.G)(le, null !== (ae = null === Ye || void 0 === Ye ? void 0 : Ye.Ww) && void 0 !== ae ? ae : null, !(null === Ye || void 0 === Ye || !Ye.Iw), Re, je, Me, ne.l, 255)) return !0
```

#### 3928. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30409` → after: `L29678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29678) · [Before (L30409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30409)

```diff
-         const RP = null !== (PP = null === (JP = this.busynessTracker) || void 0 === JP ? void 0 : JP.sample()) && void 0 !== PP ? PP : null,
+         const je = null !== (ee = null === (Qe = this.busynessTracker) || void 0 === Qe ? void 0 : Qe.sample()) && void 0 !== ee ? ee : null,
```

#### 3929. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30440-L30442` → after: `L29709-L29711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29709-L29711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29709-L29711) · [Before (L30440-L30442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30440-L30442)

```diff
-         this.mj.dg.yp.zg.forEach((PP => {
-           const JP = this.mj.dg.Oz.rz(PP[0], PP[1], PP[2]);
-           JP && JP.tz.length > 0 && (this.disposeChunkMeshes(JP), this.chunksToRemeshOnRestore.add(JP))
+         this.xi.dK.vN.mK.forEach((ee => {
+           const Qe = this.xi.dK.bf.df(ee[0], ee[1], ee[2]);
+           Qe && Qe.aN.length > 0 && (this.disposeChunkMeshes(Qe), this.chunksToRemeshOnRestore.add(Qe))
```

#### 3930. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30447` → after: `L29716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29716) · [Before (L30447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30447)

```diff
-         this.chunksToRemeshOnRestore.clear(), this.requeueKnownChunks((JP => !(!PP.has(JP) && 0 === JP.tz.length) && (this.retryDroppedChunk(JP), !0)), !0)
+         this.chunksToRemeshOnRestore.clear(), this.requeueKnownChunks((Qe => !(!ee.has(Qe) && 0 === Qe.aN.length) && (this.retryDroppedChunk(Qe), !0)), !0)
```

#### 3931. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30450` → after: `L29719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29719) · [Before (L30450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30450)

```diff
-         this.requeueKnownChunks((PP => 0 !== PP.tz.length && (this.retryDroppedChunk(PP), !0)), !0)
+         this.requeueKnownChunks((ee => 0 !== ee.aN.length && (this.retryDroppedChunk(ee), !0)), !0)
```

#### 3932. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30460` → after: `L29729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29729) · [Before (L30460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30460)

```diff
-         this.requeueKnownChunks((PP => !PP.Kz && PP.jp > 0), !1)
+         this.requeueKnownChunks((ee => !ee.Df && ee.pN > 0), !1)
```

#### 3933. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30463-L30465` → after: `L29732-L29734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29732-L29734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29732-L29734) · [Before (L30463-L30465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30463-L30465)

```diff
-         this.mj.dg.yp.zg.forEach((RP => {
-           const AP = this.mj.dg.Oz.rz(RP[0], RP[1], RP[2]);
-           AP && PP(AP) && (AP.Wz = !0, JP && (AP.Nz = !0), this.mj.dg.mz(AP))
+         this.xi.dK.vN.mK.forEach((je => {
+           const le = this.xi.dK.bf.df(je[0], je[1], je[2]);
+           le && ee(le) && (le.Hf = !0, Qe && (le.Xf = !0), this.xi.dK.sf(le))
```

#### 3934. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30476` → after: `L29745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29745) · [Before (L30476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30476)

```diff
-   41337: (PP, JP, RP) => {
+   41285: (ee, Qe, je) => {
```

#### 3935. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30479` → after: `L29748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29748) · [Before (L30479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30479)

```diff
-       c: () => sP
+       f: () => ae
```

#### 3936. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30493` → after: `L29762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29762) · [Before (L30493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30493)

```diff
-   41329: (PP, JP, RP) => {
+   41276: (ee, Qe, je) => {
```

#### 3937. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30495-L30498` → after: `L29764-L29767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29764-L29767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29764-L29767) · [Before (L30495-L30498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30495-L30498)

```diff
-       b: () => SP,
-       d: () => AP,
-       f: () => fP,
-       i: () => sP
+       e: () => Re,
+       h: () => le,
+       j: () => Me,
+       k: () => ae
```

#### 3938. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30501` → after: `L29770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29770) · [Before (L30501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30501)

```diff
-       Ps: 0,
+       Qa: 0,
```

#### 3939. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30519` → after: `L29788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29788) · [Before (L30519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30519)

```diff
-   41695: (PP, JP, RP) => {
+   41624: (ee, Qe, je) => {
```

#### 3940. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30521-L30522` → after: `L29790-L29791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29790-L29791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29790-L29791) · [Before (L30521-L30522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30521-L30522)

```diff
-       d: () => fP,
-       f: () => sP
+       e: () => Me,
+       g: () => ae
```

#### 3941. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30524` → after: `L29793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29793) · [Before (L30524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30524)

```diff
-     var AP = RP(41297);
+     var le = je(41245);
```

#### 3942. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30527` → after: `L29796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29796) · [Before (L30527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30527)

```diff
-       const RP = PP.rg,
+       const je = ee.JK,
```

#### 3943. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30543` → after: `L29812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29812) · [Before (L30543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30543)

```diff
-   41586: (PP, JP, RP) => {
+   41513: (ee, Qe, je) => {
```

#### 3944. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30546-L30548` → after: `L29816-L29817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29816-L29817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29816-L29817) · [Before (L30546-L30548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30546-L30548)

```diff
-       i: () => sP,
-       l: () => GP,
-       n: () => lP
+       f: () => ne,
+       j: () => Ye
```

#### 3945. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30567` → after: `L29836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29836) · [Before (L30567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30567)

```diff
-       return "function" === typeof PP && null !== (JP = PP[fP]) && void 0 !== JP ? JP : null
+       return "function" === typeof ee && null !== (Qe = ee[Me]) && void 0 !== Qe ? Qe : null
```

#### 3946. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30570` → after: `L29839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29839) · [Before (L30570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30570)

```diff
-   41313: (PP, JP, RP) => {
+   41262: (ee, Qe, je) => {
```

#### 3947. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30572` → after: `L29841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29841) · [Before (L30572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30572)

```diff
-       c: () => AP
+       d: () => le
```

#### 3948. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30618` → after: `L29887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29887) · [Before (L30618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30618)

```diff
-   41842: (PP, JP, RP) => {
+   41798: (ee, Qe, je) => {
```

#### 3949. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30622-L30627` → after: `L29891-L29896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29891-L29896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29891-L29896) · [Before (L30622-L30627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30622-L30627)

```diff
-     var AP = RP(40965),
-       fP = RP(41835),
-       sP = RP(41259),
-       SP = RP(41131),
-       GP = RP(41282),
-       lP = RP(41822);
+     var le = je(40907),
+       Me = je(41789),
+       ae = je(41218),
+       Re = je(41087),
+       ne = je(41238),
+       Ye = je(41780);
```

#### 3950. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30629-L30630` → after: `L29898-L29899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29898-L29899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29898-L29899) · [Before (L30629-L30630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30629-L30630)

```diff
-     var IP = RP(41252);
-     class gP extends IP.c {
+     var oe = je(41208);
+     class Ke extends oe.e {
```

#### 3951. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30632` → after: `L29901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29901) · [Before (L30632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30632)

```diff
-         super(PP, JP, RP), this.model = AP, this.owned = fP, this.Dp = SP, this.sideOrientation = void 0, this.sE = {}, this._userInstancedBuffersStorage = void 0, this.jU = !1, this.uIP = null, this.instances = [], this._thinInstanceDataStorage = {
+         super(ee, Qe, je), this.model = le, this.owned = Me, this.tN = Re, this.sideOrientation = void 0, this.eZ = {}, this._userInstancedBuffersStorage = void 0, this.OE = !1, this.Foe = null, this.instances = [], this._thinInstanceDataStorage = {
```

#### 3952. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30637` → after: `L29906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29906) · [Before (L30637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30637)

```diff
-         }, this.wsP = !1, this.forcedInstanceCount = 0, this.isUnIndexed = !1, this.hasVertexAlpha = !1, this.applyFog = !0, this.useVertexColors = !0, this.Uy = !1, this.receiveShadows = !1, this.skeleton = null, this.morphTargetManager = null, this.isBlocked = !1, this.geometry … [truncated]
+         }, this.uMe = !1, this.forcedInstanceCount = 0, this.isUnIndexed = !1, this.hasVertexAlpha = !1, this.applyFog = !0, this.useVertexColors = !0, this.lf = !1, this.receiveShadows = !1, this.skeleton = null, this.morphTargetManager = null, this.isBlocked = !1, this.geometry … [truncated]
```

#### 3953. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30641` → after: `L29910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29910) · [Before (L30641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30641)

```diff
-         GP.create(this.row, 0, sP.e.isVisible), AP && GP.setBounds(this.row, AP.boundsMin, AP.boundsMax), this.materialIndices = new Array(SP.length / 4).fill(0), this.sideOrientation = PP.YM().useRightHandedSystem ? 0 : 1, this.material = null
+         ne.create(this.row, 0, ae.e.isVisible), le && ne.setBounds(this.row, le.boundsMin, le.boundsMax), this.materialIndices = new Array(Re.length / 4).fill(0), this.sideOrientation = ee.yE().useRightHandedSystem ? 0 : 1, this.material = null
```

#### 3954. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30647` → after: `L29916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29916) · [Before (L30647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30647)

```diff
-         this.og.model.meshes.setFlag(this.row, sP.e.alwaysSelect, PP)
+         this.CK.model.meshes.setFlag(this.row, ae.e.alwaysSelect, ee)
```

#### 3955. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30653` → after: `L29922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29922) · [Before (L30653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30653)

```diff
-         this.og.model.meshes.setFlag(this.row, sP.e.isVisible, PP)
+         this.CK.model.meshes.setFlag(this.row, ae.e.isVisible, ee)
```

#### 3956. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30655` → after: `L29924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29924) · [Before (L30655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30655)

```diff
-       get EIP() {
+       get Goe() {
```

#### 3957. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30659` → after: `L29928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29928) · [Before (L30659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30659)

```diff
-         return this.og.model.meshes.visibility[this.row]
+         return this.CK.model.meshes.visibility[this.row]
```

#### 3958. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30662` → after: `L29931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29931) · [Before (L30662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30662)

```diff
-         for (const JP of [this, ...this.instances]) this.og.model.meshes.setVisibility(JP.row, PP)
+         for (const Qe of [this, ...this.instances]) this.CK.model.meshes.setVisibility(Qe.row, ee)
```

#### 3959. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30665` → after: `L29934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29934) · [Before (L30665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30665)

```diff
-         return this.og.model.meshes.layer[this.row]
+         return this.CK.model.meshes.layer[this.row]
```

#### 3960. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30668` → after: `L29937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29937) · [Before (L30668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30668)

```diff
-         for (const JP of [this, ...this.instances]) this.og.model.meshes.setLayer(JP.row, PP)
+         for (const Qe of [this, ...this.instances]) this.CK.model.meshes.setLayer(Qe.row, ee)
```

#### 3961. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30674` → after: `L29943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29943) · [Before (L30674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30674)

```diff
-         this.og.model.meshes.setFlag(this.row, sP.e.pickable, PP)
+         this.CK.model.meshes.setFlag(this.row, ae.e.pickable, ee)
```

#### 3962. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30681` → after: `L29950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29950) · [Before (L30681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30681)

```diff
-         const JP = "MultiMaterial" === (null === PP || void 0 === PP ? void 0 : PP.getClassName()) ? PP.xAP : null,
+         const Qe = "MultiMaterial" === (null === ee || void 0 === ee ? void 0 : ee.getClassName()) ? ee.ole : null,
```

#### 3963. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30685` → after: `L29954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29954) · [Before (L30685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30685)

```diff
-             return null !== (AP = fP && (0, SP.eb)(fP)) && void 0 !== AP ? AP : null
+             return null !== (le = Me && (0, Re.fb)(Me)) && void 0 !== le ? le : null
```

#### 3964. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30687-L30688` → after: `L29956-L29957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29956-L29957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29956-L29957) · [Before (L30687-L30688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30687-L30688)

```diff
-           AP = new sP.g(this, this.model, this.Dp, RP);
-         for (const fP of [this, ...this.instances]) this.og.model.meshes.setParts(fP.row, AP)
+           le = new ae.h(this, this.model, this.tN, je);
+         for (const Me of [this, ...this.instances]) this.CK.model.meshes.setParts(Me.row, le)
```

#### 3965. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30690` → after: `L29959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29959) · [Before (L30690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30690)

```diff
-       get bRP() {
+       get kje() {
```

#### 3966. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30693` → after: `L29962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29962) · [Before (L30693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30693)

```diff
-       set bRP(PP) {
+       set kje(ee) {
```

#### 3967. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30700` → after: `L29969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29969) · [Before (L30700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30700)

```diff
-         return (this.forcedInstanceCount || this.bRP) > 0
+         return (this.forcedInstanceCount || this.kje) > 0
```

#### 3968. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30704` → after: `L29973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29973) · [Before (L30704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30704)

```diff
-         return this.og.YM().Ky()
+         return this.CK.yE().Dw()
```

#### 3969. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30707` → after: `L29976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29976) · [Before (L30707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30707)

```diff
-         return this.og.model.meshes.parts[this.row]
+         return this.CK.model.meshes.parts[this.row]
```

#### 3970. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30714` → after: `L29983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29983) · [Before (L30714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30714)

```diff
-         } = null !== (PP = this.model) && void 0 !== PP ? PP : {
+         } = null !== (ee = this.model) && void 0 !== ee ? ee : {
```

#### 3971. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30723` → after: `L29992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29992) · [Before (L30723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30723)

```diff
-             lP = .5 * AP.Cy.Distance(PP, JP);
+             Ye = .5 * le.Qf.Distance(ee, Qe);
```

#### 3972. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30725` → after: `L29994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29994) · [Before (L30725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30725)

```diff
-             sP.BRP(Number.MAX_VALUE), SP.BRP(-Number.MAX_VALUE);
+             ae.yje(Number.MAX_VALUE), Re.yje(-Number.MAX_VALUE);
```

#### 3973. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30730` → after: `L29999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L29999) · [Before (L30730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30730)

```diff
-               AP.Cy.CheckExtends(AP.Cy.TransformCoordinatesFromFloatsToRef(GP, lP, wP, RP, new AP.Cy), sP, SP)
+               le.Qf.CheckExtends(le.Qf.TransformCoordinatesFromFloatsToRef(ne, Ye, re, je, new le.Qf), ae, Re)
```

#### 3974. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30732-L30733` → after: `L30001-L30002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30001-L30002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30001-L30002) · [Before (L30732-L30733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30732-L30733)

```diff
-             GP = AP.Cy.TransformCoordinates(fP, RP);
-             const IP = AP.Cy.TransformNormalFromFloatsToRef(1, 1, 1, RP, new AP.Cy);
+             ne = le.Qf.TransformCoordinates(Me, je);
+             const oe = le.Qf.TransformNormalFromFloatsToRef(1, 1, 1, je, new le.Qf);
```

#### 3975. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30747` → after: `L30016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30016) · [Before (L30747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30747)

```diff
-             iIP: {
+             loe: {
```

#### 3976. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30755` → after: `L30024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30024) · [Before (L30755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30755)

```diff
-         }(AP.Cy.FromArray(JP), AP.Cy.FromArray(RP), this.getWorldMatrix())
+         }(le.Qf.FromArray(Qe), le.Qf.FromArray(je), this.getWorldMatrix())
```

#### 3977. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30758` → after: `L30027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30027) · [Before (L30758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30758)

```diff
-         return this.yE().iIP.isInFrustum(PP)
+         return this.wZ().loe.isInFrustum(ee)
```

#### 3978. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30762` → after: `L30031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30031) · [Before (L30762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30762)

```diff
-         return null !== (PP = null === (JP = this.model) || void 0 === JP ? void 0 : JP.vertexCount) && void 0 !== PP ? PP : 0
+         return null !== (ee = null === (Qe = this.model) || void 0 === Qe ? void 0 : Qe.vertexCount) && void 0 !== ee ? ee : 0
```

#### 3979. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30781` → after: `L30050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30050) · [Before (L30781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30781)

```diff
-         return SP === GP.c && 0 === AP && fP === 4 * sP && (Array.isArray(RP) || RP instanceof Float32Array) && RP.length === this.model.vertexCount * sP ? RP : (0, GP.k)(JP, this.model.vertexCount)
+         return Re === ne.c && 0 === le && Me === 4 * ae && (Array.isArray(je) || je instanceof Float32Array) && je.length === this.model.vertexCount * ae ? je : (0, ne.f)(Qe, this.model.vertexCount)
```

#### 3980. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30790` → after: `L30059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30059) · [Before (L30790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30790)

```diff
-         }))) && void 0 !== PP ? PP : []
+         }))) && void 0 !== ee ? ee : []
```

#### 3981. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30792` → after: `L30061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30061) · [Before (L30792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30792)

```diff
-       SGP() {
+       xRe() {
```

#### 3982. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30794` → after: `L30063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30063) · [Before (L30794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30794)

```diff
-         return null !== (PP = null === (JP = this.model) || void 0 === JP ? void 0 : JP.indexData) && void 0 !== PP ? PP : []
+         return null !== (ee = null === (Qe = this.model) || void 0 === Qe ? void 0 : Qe.indexData) && void 0 !== ee ? ee : []
```

#### 3983. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30806` → after: `L30075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30075) · [Before (L30806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30806)

```diff
-           return null !== (JP = this.getVerticesData(PP)) && void 0 !== JP ? JP : void 0
+           return null !== (Qe = this.getVerticesData(ee)) && void 0 !== Qe ? Qe : void 0
```

#### 3984. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30812` → after: `L30081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30081) · [Before (L30812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30812)

```diff
-         return (0, lP.h)({
+         return (0, Ye.f)({
```

#### 3985. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30815` → after: `L30084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30084) · [Before (L30815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30815)

```diff
-           indices: null !== (JP = this.model.indexData) && void 0 !== JP ? JP : [],
+           indices: null !== (Qe = this.model.indexData) && void 0 !== Qe ? Qe : [],
```

#### 3986. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30828` → after: `L30097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30097) · [Before (L30828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30828)

```diff
-         return this.position = AP.Cy.ZeroReadOnly, this.rotation = AP.Cy.ZeroReadOnly, this.rg = AP.Cy.OneReadOnly, PP && (this.rotationQuaternion = {
+         return this.position = le.Qf.ZeroReadOnly, this.rotation = le.Qf.ZeroReadOnly, this.JK = le.Qf.OneReadOnly, ee && (this.rotationQuaternion = {
```

#### 3987. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30837` → after: `L30106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30106) · [Before (L30837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30837)

```diff
-         RP.set(JP), (0, GP.A)(this.model, RP)
+         je.set(Qe), (0, ne.s)(this.model, je)
```

#### 3988. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30840` → after: `L30109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30109) · [Before (L30840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30840)

```diff
-         (0, GP.q)(PP), this.owned && (0, GP.w)(this.model), this.model = PP, this.owned = !0, JP !== this.Dp && (this.Dp = JP, this.materialIndices = new Array(JP.length / 4).fill(0), this.partBoxes = null), this.og.model.meshes.setBounds(this.row, PP.boundsMin, PP.boundsMax), th … [truncated]
+         (0, ne.i)(ee), this.owned && (0, ne.r)(this.model), this.model = ee, this.owned = !0, Qe !== this.tN && (this.tN = Qe, this.materialIndices = new Array(Qe.length / 4).fill(0), this.partBoxes = null), this.CK.model.meshes.setBounds(this.row, ee.boundsMin, ee.boundsMax), th … [truncated]
```

#### 3989. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30843` → after: `L30112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30112) · [Before (L30843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30843)

```diff
-         return new yP(this, this.og, PP, this.og.YM().getUniqueId(), this.model, !1, this.Dp)
+         return new we(this, this.CK, ee, this.CK.yE().getUniqueId(), this.model, !1, this.tN)
```

#### 3990. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30846` → after: `L30115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30115) · [Before (L30846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30846)

```diff
-         const JP = new gP(this.og, PP, this.og.YM().getUniqueId(), this.model, !1, this.Dp);
+         const Qe = new Ke(this.CK, ee, this.CK.yE().getUniqueId(), this.model, !1, this.tN);
```

#### 3991. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30848` → after: `L30117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30117) · [Before (L30848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30848)

```diff
-         return vP(RP = this, AP = JP), AP.parent = RP.parent, AP.lD(RP.isEnabled(!1)),
+         return Ae(je = this, le = Qe), le.parent = je.parent, le.sG(je.isEnabled(!1)),
```

#### 3992. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30856` → after: `L30125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30125) · [Before (L30856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30856)

```diff
-         (0, fP.e)()
+         (0, Me.d)()
```

#### 3993. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30864` → after: `L30133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30133) · [Before (L30864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30864)

```diff
-         for (const sP of [this, ...this.instances]) sP.sE[PP] = null;
+         for (const ae of [this, ...this.instances]) ae.eZ[ee] = null;
```

#### 3994. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30887-L30888` → after: `L30156-L30157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30156-L30157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30156-L30157) · [Before (L30887-L30888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30887-L30888)

```diff
-         const JP = null === (PP = this.uIP) || void 0 === PP ? void 0 : PP.instances;
-         null === JP || void 0 === JP || JP.splice(JP.indexOf(this), 1), this.owned && (0, GP.w)(this.model)
+         const Qe = null === (ee = this.Foe) || void 0 === ee ? void 0 : ee.instances;
+         null === Qe || void 0 === Qe || Qe.splice(Qe.indexOf(this), 1), this.owned && (0, ne.r)(this.model)
```

#### 3995. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30904` → after: `L30173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30173) · [Before (L30904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30904)

```diff
-           const PP = null !== JP && void 0 !== JP ? JP : jP.length / fP;
+           const ee = null !== Qe && void 0 !== Qe ? Qe : ie.length / Me;
```

#### 3996. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30917-L30918` → after: `L30186-L30187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30186-L30187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30186-L30187) · [Before (L30917-L30918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30917-L30918)

```diff
-         } = PP, IP = wP ? (0, GP.s)(fP, ((PP, JP) => wP[3 * PP + JP])) : [sP, SP];
-         this.replaceModel(new GP.g(lP, AP, fP, IP[0], IP[1]), this.Dp)
+         } = ee, oe = re ? (0, ne.o)(Me, ((ee, Qe) => re[3 * ee + Qe])) : [ae, Re];
+         this.replaceModel(new ne.d(Ye, le, Me, oe[0], oe[1]), this.tN)
```

#### 3997. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30925` → after: `L30194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30194) · [Before (L30925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30925)

```diff
-         return 0 !== (this.og.model.meshes.flags[this.row] & PP)
+         return 0 !== (this.CK.model.meshes.flags[this.row] & ee)
```

#### 3998. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30928` → after: `L30197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30197) · [Before (L30928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30928)

```diff
-     const jP = ["billboardMode", "infiniteDistance", "isVisible", "sp", "Qy", "visibility", "renderingGroupId", "sideOrientation", "wsP", "hasVertexAlpha", "applyFog", "useVertexColors", "layerMask", "isUnIndexed", "receiveShadows", "Uy", "metadata"];
+     const ie = ["billboardMode", "infiniteDistance", "isVisible", "AN", "ef", "visibility", "renderingGroupId", "sideOrientation", "uMe", "hasVertexAlpha", "applyFog", "useVertexColors", "layerMask", "isUnIndexed", "receiveShadows", "lf", "metadata"];
```

#### 3999. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30931` → after: `L30200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30200) · [Before (L30931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30931)

```diff
-       JP.position = PP.position, JP.rotation = PP.rotation, PP.rotationQuaternion && (JP.rotationQuaternion = PP.rotationQuaternion), JP.rg = PP.rg
+       Qe.position = ee.position, Qe.rotation = ee.rotation, ee.rotationQuaternion && (Qe.rotationQuaternion = ee.rotationQuaternion), Qe.JK = ee.JK
```

#### 4000. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30936` → after: `L30205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30205) · [Before (L30936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30936)

```diff
-         super(...RP), this.uIP = PP, this.jU = !0, PP.instances.push(this);
+         super(...je), this.Foe = ee, this.OE = !0, ee.instances.push(this);
```

#### 4001. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30939-L30940` → after: `L30208-L30209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30208-L30209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30208-L30209) · [Before (L30939-L30940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30939-L30940)

```diff
-         } = this.og.model;
-         fP.setParts(this.row, fP.parts[PP.row]), this.partBoxes = PP.partBoxes, fP.setVisibility(this.row, PP.visibility), fP.setLayer(this.row, PP.renderingGroupId), vP(PP, this), this.infiniteDistance = PP.infiniteDistance, Object.assign(this.sE, PP.sE), this.parent = PP.parent
+         } = this.CK.model;
+         Me.setParts(this.row, Me.parts[ee.row]), this.partBoxes = ee.partBoxes, Me.setVisibility(this.row, ee.visibility), Me.setLayer(this.row, ee.renderingGroupId), Ae(ee, this), this.infiniteDistance = ee.infiniteDistance, Object.assign(this.eZ, ee.eZ), this.parent = ee.parent
```

#### 4002. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30943` → after: `L30212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30212) · [Before (L30943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30943)

```diff
-         return this.uIP.visibility
+         return this.Foe.visibility
```

#### 4003. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30947` → after: `L30216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30216) · [Before (L30947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30947)

```diff
-         return this.uIP.renderingGroupId
+         return this.Foe.renderingGroupId
```

#### 4004. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30951` → after: `L30220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30220) · [Before (L30951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30951)

```diff
-         return this.uIP.material
+         return this.Foe.material
```

#### 4005. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30956` → after: `L30225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30225) · [Before (L30956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30956)

```diff
-   41252: (PP, JP, RP) => {
+   41208: (ee, Qe, je) => {
```

#### 4006. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30958-L30960` → after: `L30227-L30229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30227-L30229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30227-L30229) · [Before (L30958-L30960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30958-L30960)

```diff
-       c: () => gP,
-       f: () => wP,
-       j: () => jP
+       e: () => Ke,
+       h: () => re,
+       i: () => ie
```

#### 4007. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30962-L30964` → after: `L30231-L30233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30231-L30233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30231-L30233) · [Before (L30962-L30964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30962-L30964)

```diff
-     var AP = RP(40965),
-       fP = RP(41255),
-       sP = RP(41279);
+     var le = je(40907),
+       Me = je(41212),
+       ae = je(41233);
```

#### 4008. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30966` → after: `L30235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30235) · [Before (L30966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30966)

```diff
-       GP = new AP.Cy;
+       ne = new le.Qf;
```

#### 4009. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30990` → after: `L30259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30259) · [Before (L30990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30990)

```diff
-       BRP(PP) {
+       yje(ee) {
```

#### 4010. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30993` → after: `L30262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30262) · [Before (L30993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30993)

```diff
-       GgP(PP, JP, RP) {
+       qoe(ee, Qe, je) {
```

#### 4011. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30996` → after: `L30265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30265) · [Before (L30996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L30996)

```diff
-       sGP() {
+       XRe() {
```

#### 4012. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31004` → after: `L30273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30273) · [Before (L31004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31004)

```diff
-         return new AP.Cy(this.x, this.y, this.z)
+         return new le.Qf(this.x, this.y, this.z)
```

#### 4013. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31007` → after: `L30276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30276) · [Before (L31007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31007)

```diff
-         return new AP.Cy(this.x * PP, this.y * PP, this.z * PP)
+         return new le.Qf(this.x * ee, this.y * ee, this.z * ee)
```

#### 4014. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31047` → after: `L30316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30316) · [Before (L31047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31047)

```diff
-         this.og = PP, this.name = JP, this.uniqueId = RP, this.row = void 0, this.metadata = null, this.scalingDeterminant = 1, this.PU = new IP, this.onEffectiveEnabledStateChangedObservable = new IP, this.ggP = !1, this.rowPosition = void 0, this.rowScaling = void 0, this.rowRo … [truncated]
+         this.CK = ee, this.name = Qe, this.uniqueId = je, this.row = void 0, this.metadata = null, this.scalingDeterminant = 1, this.sE = new oe, this.onEffectiveEnabledStateChangedObservable = new oe, this.yoe = !1, this.rowPosition = void 0, this.rowScaling = void 0, this.rowRo … [truncated]
```

#### 4015. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31055` → after: `L30324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30324) · [Before (L31055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31055)

```diff
-         })), this.rowScaling = new lP((() => fP.rg), 3 * sP, ((PP, JP, RP) => {
+         })), this.rowScaling = new Ye((() => Me.JK), 3 * ae, ((ee, Qe, je) => {
```

#### 4016. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31090` → after: `L30359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30359) · [Before (L31090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31090)

```diff
-         } = this.og.model, RP = this.row;
+         } = this.CK.model, je = this.row;
```

#### 4017. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31108` → after: `L30377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30377) · [Before (L31108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31108)

```diff
-         return 0 !== (this.og.model.nodes.flags[this.row] & sP.f.infiniteDistance)
+         return 0 !== (this.CK.model.nodes.flags[this.row] & ae.g.infiniteDistance)
```

#### 4018. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31111` → after: `L30380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30380) · [Before (L31111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31111)

```diff
-         this.og.model.nodes.setInfiniteDistance(this.row, PP)
+         this.CK.model.nodes.setInfiniteDistance(this.row, ee)
```

#### 4019. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31118` → after: `L30387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30387) · [Before (L31118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31118)

```diff
-         this.billboard = PP, this.og.model.nodes.setBillboard(this.row, null !== (JP = fP.e[PP]) && void 0 !== JP ? JP : sP.b.none)
+         this.billboard = ee, this.CK.model.nodes.setBillboard(this.row, null !== (Qe = Me.b[ee]) && void 0 !== Qe ? Qe : ae.c.none)
```

#### 4020. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31124` → after: `L30393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30393) · [Before (L31124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31124)

```diff
-         if (PP === this.parentNode || this.Yy) return;
+         if (ee === this.parentNode || this.sw) return;
```

#### 4021. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31126` → after: `L30395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30395) · [Before (L31126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31126)

```diff
-         this.leaveParent(), this.parentNode = PP, PP && wP(PP) && PP.children.push(this), this.og.model.nodes.setParent(this.row, -1), (0, fP.m)(this.og, this, this.row), this.syncEnabled(JP)
+         this.leaveParent(), this.parentNode = ee, ee && re(ee) && ee.children.push(this), this.CK.model.nodes.setParent(this.row, -1), (0, Me.f)(this.CK, this, this.row), this.syncEnabled(Qe)
```

#### 4022. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31134` → after: `L30403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30403) · [Before (L31134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31134)

```diff
-         return 0 !== (this.og.model.nodes.flags[this.row] & sP.f.enabled) && (!PP || null === this.parentNode || this.parentNode.isEnabled())
+         return 0 !== (this.CK.model.nodes.flags[this.row] & ae.g.enabled) && (!ee || null === this.parentNode || this.parentNode.isEnabled())
```

#### 4023. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31139` → after: `L30408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30408) · [Before (L31139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31139)

```diff
-           this.og.model.nodes.lD(this.row, PP), this.syncEnabled(JP)
+           this.CK.model.nodes.sG(this.row, ee), this.syncEnabled(Qe)
```

#### 4024. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31143` → after: `L30412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30412) · [Before (L31143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31143)

```diff
-         return this.og.model.nodes.worldNow(this.row, this.og.model.view, SP), AP.Matrix.FromArrayToRef(SP, 0, this.dg)
+         return this.CK.model.nodes.worldNow(this.row, this.CK.model.view, Re), le.Matrix.FromArrayToRef(Re, 0, this.dK)
```

#### 4025. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31152-L31153` → after: `L30421-L30422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30421-L30422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30421-L30422) · [Before (L31152-L31153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31152-L31153)

```diff
-           SP = AP.Cy.TransformNormal(this.rowPosition.clone(), sP.clone().invert()).add(PP.scale(JP));
-         return this.position = AP.Cy.TransformNormal(SP, sP), this
+           Re = le.Qf.TransformNormal(this.rowPosition.clone(), ae.clone().invert()).add(ee.scale(Qe));
+         return this.position = le.Qf.TransformNormal(Re, ae), this
```

#### 4026. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31161` → after: `L30430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30430) · [Before (L31161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31161)

```diff
-       LsP() {}
+       Yae() {}
```

#### 4027. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31164-L31165` → after: `L30433-L30434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30433-L30434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30433-L30434) · [Before (L31164-L31165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31164-L31165)

```diff
-         const RP = jP(this.og, PP);
-         return this.og.model.nodes.setWorldSource(RP.row, JP), RP
+         const je = ie(this.CK, ee);
+         return this.CK.model.nodes.setWorldSource(je.row, Qe), je
```

#### 4028. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31177` → after: `L30446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30446) · [Before (L31177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31177)

```diff
-         const PP = new AP.Cy(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         const ee = new le.Qf(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
```

#### 4029. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31185-L31186` → after: `L30454-L30455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30454-L30455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30454-L30455) · [Before (L31185-L31186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31185-L31186)

```diff
-             } = fP.yE();
-             AP.Cy.CheckExtends(RP.minimumWorld, PP, JP), AP.Cy.CheckExtends(RP.maximumWorld, PP, JP)
+             } = Me.wZ();
+             le.Qf.CheckExtends(je.minimumWorld, ee, Qe), le.Qf.CheckExtends(je.maximumWorld, ee, Qe)
```

#### 4030. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31199` → after: `L30468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30468) · [Before (L31199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31199)

```diff
-         return this.og.YM()
+         return this.CK.yE()
```

#### 4031. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31205` → after: `L30474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30474) · [Before (L31205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31205)

```diff
-         return this.Yy
+         return this.sw
```

#### 4032. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31210` → after: `L30479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30479) · [Before (L31210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31210)

```diff
-         if (!this.Yy) {
+         if (!this.sw) {
```

#### 4033. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31212` → after: `L30481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30481) · [Before (L31212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31212)

```diff
-           this.Yy = !0, (0, fP.q)(this.og, this), this.leaveParent(), this.release(), this.PU.notify(), this.PU.clear()
+           this.sw = !0, (0, Me.j)(this.CK, this), this.leaveParent(), this.release(), this.sE.notify(), this.sE.clear()
```

#### 4034. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31232` → after: `L30501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30501) · [Before (L31232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31232)

```diff
-       return new gP(PP, JP, PP.YM().getUniqueId())
+       return new Ke(ee, Qe, ee.yE().getUniqueId())
```

#### 4035. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31235` → after: `L30504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30504) · [Before (L31235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31235)

```diff
-   41361: (PP, JP, RP) => {
+   41305: (ee, Qe, je) => {
```

#### 4036. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31237` → after: `L30506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30506) · [Before (L31237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31237)

```diff
-       e: () => GP,
+       b: () => ne,
```

#### 4037. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31243` → after: `L30512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30512) · [Before (L31243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31243)

```diff
-     var AP = RP(41350);
+     var le = je(41299);
```

#### 4038. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31247` → after: `L30516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30516) · [Before (L31247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31247)

```diff
-     AP.i;
+     le.l;
```

#### 4039. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31258` → after: `L30527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30527) · [Before (L31258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31258)

```diff
-       const SP = AP.k;
+       const Re = le.o;
```

#### 4040. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31267` → after: `L30536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30536) · [Before (L31267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31267)

```diff
-         for (let JP = 0; JP < AP.l.length; JP++) {
+         for (let Qe = 0; Qe < le.r.length; Qe++) {
```

#### 4041. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31269-L31270` → after: `L30538-L30539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30538-L30539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30538-L30539) · [Before (L31269-L31270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31269-L31270)

```diff
-           for (let fP = JP + 1; fP <= AP.l.length; fP++) {
-             const sP = 1 << AP.l[fP - 1];
+           for (let Me = Qe + 1; Me <= le.r.length; Me++) {
+             const ae = 1 << le.r[Me - 1];
```

#### 4042. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31275` → after: `L30544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30544) · [Before (L31275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31275)

```diff
-               yJ: RP
+               vQ: je
```

#### 4043. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31284` → after: `L30553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30553) · [Before (L31284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31284)

```diff
-       const RP = AP.g[JP];
+       const je = le.h[Qe];
```

#### 4044. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31290` → after: `L30559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30559) · [Before (L31290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31290)

```diff
-       for (let SP = 0; SP < AP.i; SP++) vP(PP, SP) > 0 && (fP |= 1 << SP);
+       for (let Re = 0; Re < le.l; Re++) Ae(ee, Re) > 0 && (Me |= 1 << Re);
```

#### 4045. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31302` → after: `L30571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30571) · [Before (L31302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31302)

```diff
-                 yJ: PP,
+                 vQ: ee,
```

#### 4046. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31307-L31308` → after: `L30576-L30577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30576-L30577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30576-L30577) · [Before (L31307-L31308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31307-L31308)

```diff
-             if ((sP.yJ & PP) === PP && AP(sP.yJ, [sP.start, sP.end]), 0 !== (sP.yJ & PP))
-               for (const JP of gP) JP.start < sP.end || 0 !== (sP.yJ & JP.yJ) || 0 === (JP.yJ & PP) || ((sP.yJ | JP.yJ) & PP) !== PP || AP(sP.yJ | JP.yJ, [sP.start, sP.end, JP.start, JP.end]);
+             if ((ae.vQ & ee) === ee && le(ae.vQ, [ae.start, ae.end]), 0 !== (ae.vQ & ee))
+               for (const Qe of Ke) Qe.start < ae.end || 0 !== (ae.vQ & Qe.vQ) || 0 === (Qe.vQ & ee) || ((ae.vQ | Qe.vQ) & ee) !== ee || le(ae.vQ | Qe.vQ, [ae.start, ae.end, Qe.start, Qe.end]);
```

#### 4047. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31310` → after: `L30579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30579) · [Before (L31310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31310)

```diff
-           return JP = fP.filter((PP => !fP.some((JP => JP !== PP && (JP.yJ & PP.yJ) === JP.yJ && JP.windows.length <= PP.windows.length)))), jP[PP] = JP, JP
+           return Qe = Me.filter((ee => !Me.some((Qe => Qe !== ee && (Qe.vQ & ee.vQ) === Qe.vQ && Qe.windows.length <= ee.windows.length)))), ie[ee] = Qe, Qe
```

#### 4048. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31313-L31314` → after: `L30582-L30583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30582-L30583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30582-L30583) · [Before (L31313-L31314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31313-L31314)

```diff
-         const lP = wP.yJ & ~JP & fP;
-         for (let JP = 0; JP < AP.i; JP++) lP & 1 << JP && (RP += vP(PP, JP));
+         const Ye = re.vQ & ~Qe & Me;
+         for (let Qe = 0; Qe < le.l; Qe++) Ye & 1 << Qe && (je += Ae(ee, Qe));
```

#### 4049. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31325` → after: `L30594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30594) · [Before (L31325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31325)

```diff
-   41288: (PP, JP, RP) => {
+   41240: (ee, Qe, je) => {
```

#### 4050. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31327-L31329` → after: `L30596-L30598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30596-L30598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30596-L30598) · [Before (L31327-L31329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31327-L31329)

```diff
-       d: () => SP,
-       h: () => wP,
-       l: () => lP
+       b: () => Re,
+       f: () => re,
+       j: () => Ye
```

#### 4051. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31370` → after: `L30639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30639) · [Before (L31370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31370)

```diff
-         this.capacity = void 0, this.count = 0, this.enabled = 0, this.matrices = void 0, this.attributes = void 0, this.rowStride = void 0, this.kinds = void 0, this.Ey = void 0, this.stale = void 0, this.released = !1, this.matrixRow = new Float32Array(16), this.attributeRow =  … [truncated]
+         this.capacity = void 0, this.count = 0, this.enabled = 0, this.matrices = void 0, this.attributes = void 0, this.rowStride = void 0, this.kinds = void 0, this.Rf = void 0, this.stale = void 0, this.released = !1, this.matrixRow = new Float32Array(16), this.attributeRow =  … [truncated]
```

#### 4052. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31378` → after: `L30647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30647) · [Before (L31378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31378)

```diff
-         this.capacity = PP, this.kinds = RP, this.rowStride = SP, this.matrices = new Float32Array(16 * PP), this.attributes = SP > 0 ? new Float32Array(PP * SP) : null, this.attributeRow = new Float32Array(SP), this.Ey = new AP(PP), this.stale = new fP(PP), sP++
+         this.capacity = ee, this.kinds = je, this.rowStride = Re, this.matrices = new Float32Array(16 * ee), this.attributes = Re > 0 ? new Float32Array(ee * Re) : null, this.attributeRow = new Float32Array(Re), this.Rf = new le(ee), this.stale = new Me(ee), ae++
```

#### 4053. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31381` → after: `L30650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30650) · [Before (L31381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31381)

```diff
-         this.Ey.grow(this.capacity, PP), this.stale.grow(PP);
+         this.Rf.grow(this.capacity, ee), this.stale.grow(ee);
```

#### 4054. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31414` → after: `L30683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30683) · [Before (L31414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31414)

```diff
-   41761: (PP, JP, RP) => {
+   41692: (ee, Qe, je) => {
```

#### 4055. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31416-L31418` → after: `L30685-L30687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30685-L30687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30685-L30687) · [Before (L31416-L31418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31416-L31418)

```diff
-       e: () => jP,
-       h: () => gP,
-       j: () => IP
+       b: () => ie,
+       d: () => Ke,
+       f: () => oe
```

#### 4056. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31420-L31424` → after: `L30689-L30693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30689-L30693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30689-L30693) · [Before (L31420-L31424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31420-L31424)

```diff
-     var AP = RP(41192),
-       fP = RP(41101),
-       sP = RP(41199),
-       SP = RP(41104),
-       GP = RP(41113);
+     var le = je(41158),
+       Me = je(41061),
+       ae = je(41160),
+       Re = je(41069),
+       ne = je(41077);
```

#### 4057. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31440` → after: `L30709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30709) · [Before (L31440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31440)

```diff
-         ticksPerAnimState: Math.max(1, JP / AP.d)
+         ticksPerAnimState: Math.max(1, Qe / le.b)
```

#### 4058. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31445` → after: `L30714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30714) · [Before (L31445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31445)

```diff
-       return `floor(${(0,SP.Y)(PP,"animTick","uAnimTick")} / ${(0,SP.Nb)(PP,"uTicksPerAnimState")})`
+       return `floor(${(0,Re.M)(ee,"animTick","uAnimTick")} / ${(0,Re.pb)(ee,"uTicksPerAnimState")})`
```

#### 4059. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31451-L31452` → after: `L30720-L30721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30720-L30721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30720-L30721) · [Before (L31451-L31452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31451-L31452)

```diff
-       defines: () => (0, fP.e)("ANIMATED"),
-       getUniforms: PP => (0, sP.c)((0, SP.db)(PP) ? wP : lP, "vertex", PP),
+       defines: () => (0, Me.b)("ANIMATED"),
+       getUniforms: ee => (0, ae.d)((0, Re.T)(ee) ? re : Ye, "vertex", ee),
```

#### 4060. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31454` → after: `L30723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30723) · [Before (L31454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31454)

```diff
-         PP.updateFloat("uAnimTick", (0, AP.f)(JP)), PP.updateFloat("uAnimStatesNum", this.numAnimStates), PP.updateFloat("uTicksPerAnimState", this.ticksPerAnimState)
+         ee.updateFloat("uAnimTick", (0, le.j)(Qe)), ee.updateFloat("uAnimStatesNum", this.numAnimStates), ee.updateFloat("uTicksPerAnimState", this.ticksPerAnimState)
```

#### 4061. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31458-L31459` → after: `L30727-L30728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30727-L30728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30727-L30728) · [Before (L31458-L31459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31458-L31459)

```diff
-         const RP = (0, SP.Nb)(JP, "uAnimStatesNum"),
-           AP = (0, SP._b)(JP, "vMainUV1");
+         const je = (0, Re.pb)(Qe, "uAnimStatesNum"),
+           le = (0, Re.zb)(Qe, "vMainUV1");
```

#### 4062. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31461` → after: `L30730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30730) · [Before (L31461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31461)

```diff
-           CUSTOM_VERTEX_MAIN_END: `\n                ${(0,SP.C)(JP,"float","frameTick",gP(JP))}\n                ${(0,SP.C)(JP,"float","animTexIndex",(0,SP.lb)(JP,"frameTick",RP))}\n                ${AP}.y = (${AP}.y + animTexIndex) / ${RP};\n            `
+           CUSTOM_VERTEX_MAIN_END: `\n                ${(0,Re.w)(Qe,"float","frameTick",Ke(Qe))}\n                ${(0,Re.w)(Qe,"float","animTexIndex",(0,Re.Z)(Qe,"frameTick",je))}\n                ${le}.y = (${le}.y + animTexIndex) / ${je};\n            `
```

#### 4063. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31463` → after: `L30732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30732) · [Before (L31463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31463)

```diff
-           [(0, SP.F)(JP)]: `baseColor = ${(0,SP.tb)(JP,"diffuseSampler",(0,SP.X)(JP,"vMainUV1"))};`
+           [(0, Re.x)(Qe)]: `baseColor = ${(0,Re.db)(Qe,"diffuseSampler",(0,Re.J)(Qe,"vMainUV1"))};`
```

#### 4064. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31469` → after: `L30738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30738) · [Before (L31469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31469)

```diff
-   41950: (PP, JP, RP) => {
+   41874: (ee, Qe, je) => {
```

#### 4065. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31471` → after: `L30740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30740) · [Before (L31471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31471)

```diff
-       c: () => wP
+       e: () => re
```

#### 4066. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31473-L31477` → after: `L30742-L30746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30742-L30746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30742-L30746) · [Before (L31473-L31477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31473-L31477)

```diff
-     var AP = RP(41215),
-       fP = RP(41101),
-       sP = RP(41199),
-       SP = RP(41104),
-       GP = RP(41113);
+     var le = je(41175),
+       Me = je(41061),
+       ae = je(41160),
+       Re = je(41069),
+       ne = je(41077);
```

#### 4067. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31486-L31487` → after: `L30755-L30756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30755-L30756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30755-L30756) · [Before (L31486-L31487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31486-L31487)

```diff
-         defines: () => (0, fP.e)("ARMOUR"),
-         getUniforms: PP => (0, sP.c)(lP, "vertex", PP),
+         defines: () => (0, Me.b)("ARMOUR"),
+         getUniforms: ee => (0, ae.d)(Ye, "vertex", ee),
```

#### 4068. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31497` → after: `L30766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30766) · [Before (L31497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31497)

```diff
-             const PP = (0, SP._b)(JP, "vMainUV1");
+             const ee = (0, Re.zb)(Qe, "vMainUV1");
```

#### 4069. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31499-L31500` → after: `L30768-L30769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30768-L30769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30768-L30769) · [Before (L31499-L31500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31499-L31500)

```diff
-               CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,SP.g)(JP,"aAtlasIdx1","float","highp")}\n\t\t\t\t\t${(0,SP.g)(JP,"aArmourTint","vec4","lowp")}\n\n\t\t\t\t\t${(0,AP._)(JP)}\n\t\t\t\t`,
-               CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${PP}.x = (${PP}.x + ${(0,SP.Yb)(JP,"aAtlasIdx1")}) / ${(0,SP.Nb)(JP,"uArmourAtlasTexNum")};\n\t\t\t\t\t${(0,SP.Bb)(JP,(0,SP._b)(JP,"vTintAndOpacity"),`${(0,SP.Yb)(JP,"aArmourTint")}.xyz`)}\n\t\t\t\t`
+               CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,Re.e)(Qe,"aAtlasIdx1","float","highp")}\n\t\t\t\t\t${(0,Re.e)(Qe,"aArmourTint","vec4","lowp")}\n\n\t\t\t\t\t${(0,le.ob)(Qe)}\n\t\t\t\t`,
+               CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${ee}.x = (${ee}.x + ${(0,Re.vb)(Qe,"aAtlasIdx1")}) / ${(0,Re.pb)(Qe,"uArmourAtlasTexNum")};\n\t\t\t\t\t${(0,Re.ib)(Qe,(0,Re.zb)(Qe,"vTintAndOpacity"),`${(0,Re.vb)(Qe,"aArmourTint")}.xyz`)}\n\t\t\t\t`
```

#### 4070. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31504-L31505` → after: `L30773-L30774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30773-L30774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30773-L30774) · [Before (L31504-L31505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31504-L31505)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,AP._)(JP)}\n\t\t\t\t`,
-             [(0, SP.F)(JP)]: `\n\t\t\t\t\t${(0,SP.C)(JP,"vec4","col1",(0,SP.tb)(JP,"diffuseSampler",(0,SP.X)(JP,"vMainUV1")))}\n\t\t\t\t\tbaseColor = ${(0,SP.q)(JP,"vec4",`col1.rgb * ${(0,SP.X)(JP,"vTintAndOpacity")}.xyz`,"col1.a")};\n\t\t\t\t`
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,le.ob)(Qe)}\n\t\t\t\t`,
+             [(0, Re.x)(Qe)]: `\n\t\t\t\t\t${(0,Re.w)(Qe,"vec4","col1",(0,Re.db)(Qe,"diffuseSampler",(0,Re.J)(Qe,"vMainUV1")))}\n\t\t\t\t\tbaseColor = ${(0,Re.k)(Qe,"vec4",`col1.rgb * ${(0,Re.J)(Qe,"vTintAndOpacity")}.xyz`,"col1.a")};\n\t\t\t\t`
```

#### 4071. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31508-L31512` → after: `L30777-L30781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30777-L30781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30777-L30781) · [Before (L31508-L31512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31508-L31512)

```diff
-         xy() {
-           const PP = SP.d.WGSL,
-             JP = (0, SP.Nb)(PP, "uArmourAtlasTexNum"),
-             RP = (0, SP.X)(PP, "vMainUV1"),
-             AP = `${RP}.x * ${JP}`;
+         Uw() {
+           const ee = Re.c.WGSL,
+             Qe = (0, Re.pb)(ee, "uArmourAtlasTexNum"),
+             je = (0, Re.J)(ee, "vMainUV1"),
+             le = `${je}.x * ${Qe}`;
```

#### 4072. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31515-L31517` → after: `L30784-L30786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30784-L30786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30784-L30786) · [Before (L31515-L31517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31515-L31517)

```diff
-               cells: `vec2f(${JP}, 1.0)`,
-               layers: [`floor(${AP})`],
-               uv: `vec2f(fract(${AP}), ${RP}.y)`,
+               cells: `vec2f(${Qe}, 1.0)`,
+               layers: [`floor(${le})`],
+               uv: `vec2f(fract(${le}), ${je}.y)`,
```

#### 4073. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31520` → after: `L30789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30789) · [Before (L31520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31520)

```diff
-             enchantTier: `${(0,SP.Yb)(PP,"aArmourTint")}.w`
+             enchantTier: `${(0,Re.vb)(ee,"aArmourTint")}.w`
```

#### 4074. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31526` → after: `L30795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30795) · [Before (L31526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31526)

```diff
-   41763: (PP, JP, RP) => {
+   41696: (ee, Qe, je) => {
```

#### 4075. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31528-L31530` → after: `L30797-L30799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30797-L30799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30797-L30799) · [Before (L31528-L31530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31528-L31530)

```diff
-       e: () => jP,
-       g: () => LP,
-       h: () => HP
+       d: () => ie,
+       f: () => me,
+       g: () => pe
```

#### 4076. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31532-L31537` → after: `L30801-L30806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30801-L30806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30801-L30806) · [Before (L31532-L31537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31532-L31537)

```diff
-     var AP = RP(41215),
-       fP = RP(41101),
-       sP = RP(41199),
-       SP = RP(41104),
-       GP = RP(41192),
-       lP = RP(41113);
+     var le = je(41175),
+       Me = je(41061),
+       ae = je(41160),
+       Re = je(41069),
+       ne = je(41158),
+       Ye = je(41077);
```

#### 4077. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31542` → after: `L30811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30811) · [Before (L31542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31542)

```diff
-       const JP = (0, SP.q)(PP, "vec3", (0, SP.Yb)(PP, "texAtlasIndices")),
+       const Qe = (0, Re.k)(ee, "vec3", (0, Re.vb)(ee, "texAtlasIndices")),
```

#### 4078. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31545-L31546` → after: `L30814-L30815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30814-L30815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30814-L30815) · [Before (L31545-L31546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31545-L31546)

```diff
-           const sP = (0, SP.q)(PP, "vec3", ...AP);
-           return (0, SP.q)(PP, "vec3", (0, SP.L)(PP, `equal(${JP}, ${sP})`, `${JP} == ${sP}`))
+           const ae = (0, Re.k)(ee, "vec3", ...le);
+           return (0, Re.k)(ee, "vec3", (0, Re.A)(ee, `equal(${Qe}, ${ae})`, `${Qe} == ${ae}`))
```

#### 4079. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31548-L31549` → after: `L30817-L30818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30817-L30818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30817-L30818) · [Before (L31548-L31549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31548-L31549)

```diff
-         AP = [`dot(${(0,SP.Yb)(PP,"aAtlasIdxFaces012")}, ${RP("0.0","1.0","2.0")})`, `dot(${(0,SP.Yb)(PP,"aAtlasIdxFaces345")}, ${RP("3.0","4.0","5.0")})`].join(" + ");
-       return `\n                    #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                        ${(0,SP.C)(PP,"float","atlasIdxIn",AP,"highp")}\n                    #else\n                        ${(0,SP.C)(PP,"float","atlasIdxIn",(0,SP.Yb)(PP,"texAtlasIndices"),"highp")}\n          … [truncated]
+         le = [`dot(${(0,Re.vb)(ee,"aAtlasIdxFaces012")}, ${je("0.0","1.0","2.0")})`, `dot(${(0,Re.vb)(ee,"aAtlasIdxFaces345")}, ${je("3.0","4.0","5.0")})`].join(" + ");
+       return `\n                    #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                        ${(0,Re.w)(ee,"float","atlasIdxIn",le,"highp")}\n                    #else\n                        ${(0,Re.w)(ee,"float","atlasIdxIn",(0,Re.vb)(ee,"texAtlasIndices"),"highp")}\n          … [truncated]
```

#### 4080. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31555-L31556` → after: `L30824-L30825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30824-L30825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30824-L30825) · [Before (L31555-L31556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31555-L31556)

```diff
-         layers: null !== (JP = PP.imagesPerAtlas[0]) && void 0 !== JP ? JP : IP,
-         width: null !== (RP = PP.atlasTexelWidth) && void 0 !== RP ? RP : wP
+         layers: null !== (Qe = ee.imagesPerAtlas[0]) && void 0 !== Qe ? Qe : oe,
+         width: null !== (je = ee.atlasTexelWidth) && void 0 !== je ? je : re
```

#### 4081. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31565` → after: `L30834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30834) · [Before (L31565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31565)

```diff
-       return PP.useWebGL2 && JP > 1 && (0, SP.db)(RP)
+       return ee.useWebGL2 && Qe > 1 && (0, Re.T)(je)
```

#### 4082. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31571-L31573` → after: `L30840-L30842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30840-L30842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30840-L30842) · [Before (L31571-L31573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31571-L31573)

```diff
-       const fP = (0, AP.$)(null !== (RP = PP.atlasTexelWidth) && void 0 !== RP ? RP : wP),
-         sP = (0, SP.X)(JP, "vDiffuseUV");
-       return `\n                        ${(0,SP.C)(JP,"vec2","atlasTexelUV",`${sP} * ${fP}`)}\n                        ${(0,SP.C)(JP,"vec2","atlasDdx",(0,SP.t)(JP,"atlasTexelUV"))}\n                        ${(0,SP.C)(JP,"vec2","atlasDdy",(0,SP.u)(JP,"atlasTexelUV"))}\n            … [truncated]
+       const Me = (0, le.sb)(null !== (je = ee.atlasTexelWidth) && void 0 !== je ? je : re),
+         ae = (0, Re.J)(Qe, "vDiffuseUV");
+       return `\n                        ${(0,Re.w)(Qe,"vec2","atlasTexelUV",`${ae} * ${Me}`)}\n                        ${(0,Re.w)(Qe,"vec2","atlasDdx",(0,Re.l)(Qe,"atlasTexelUV"))}\n                        ${(0,Re.w)(Qe,"vec2","atlasDdy",(0,Re.o)(Qe,"atlasTexelUV"))}\n            … [truncated]
```

#### 4083. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31577-L31578` → after: `L30846-L30847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30846-L30847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30846-L30847) · [Before (L31577-L31578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31577-L31578)

```diff
-       const GP = `textureAtlas${RP}`,
-         lP = (0, SP.X)(JP, "vDiffuseUV"),
+       const ne = `textureAtlas${je}`,
+         Ye = (0, Re.J)(Qe, "vDiffuseUV"),
```

#### 4084. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31580-L31583` → after: `L30849-L30852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30849-L30852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30849-L30852) · [Before (L31580-L31583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31580-L31583)

```diff
-         IP = RP > 0 ? `${sP} - ${AP[0].toFixed(1)} * ${RP.toFixed(1)}` : sP;
-       if (PP.useWebGL2) return (0, SP.sb)(JP, GP, lP, IP, wP);
-       const gP = PP.greedyMeshed ? `vec2(${lP}.x, (fract(${lP}.y) + floor(${IP} + 0.5)) / ${AP[RP].toFixed(1)})` : fP > 1 ? `${lP} - vec2(0.0, ${RP.toFixed(1)})` : lP;
-       return (0, SP.tb)(JP, GP, gP)
+         oe = je > 0 ? `${ae} - ${le[0].toFixed(1)} * ${je.toFixed(1)}` : ae;
+       if (ee.useWebGL2) return (0, Re.ab)(Qe, ne, Ye, oe, re);
+       const Ke = ee.greedyMeshed ? `vec2(${Ye}.x, (fract(${Ye}.y) + floor(${oe} + 0.5)) / ${le[je].toFixed(1)})` : Me > 1 ? `${Ye} - vec2(0.0, ${je.toFixed(1)})` : Ye;
+       return (0, Re.db)(Qe, ne, Ke)
```

#### 4085. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31588` → after: `L30857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30857) · [Before (L31588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31588)

```diff
-       return 1 === fP ? `baseColor = ${pP(PP,JP,0,AP,1,RP)};` : AP.map(((sP, SP) => `\n                        if (${RP} < ${AP[0]*(SP+1)-.5}) {\n                            baseColor = ${pP(PP,JP,SP,AP,fP,RP)};\n                        }${SP+1<fP?" else ":""}`)).join("")
+       return 1 === Me ? `baseColor = ${Ne(ee,Qe,0,le,1,je)};` : le.map(((ae, Re) => `\n                        if (${je} < ${le[0]*(Re+1)-.5}) {\n                            baseColor = ${Ne(ee,Qe,Re,le,Me,je)};\n                        }${Re+1<Me?" else ":""}`)).join("")
```

#### 4086. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31592` → after: `L30861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30861) · [Before (L31592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31592)

```diff
-       return `\n                    ${(0,SP.C)(PP,"float","animParamIndex","3.0 * min(numAnimTextures, floor(atlasIdxIn))")}\n                    ${(0,SP.C)(PP,"float","animStateMask",JP((0,SP.Ib)(PP,"animParamIndex")))}\n                    ${(0,SP.C)(PP,"float","animTexIndexSta … [truncated]
+       return `\n                    ${(0,Re.w)(ee,"float","animParamIndex","3.0 * min(numAnimTextures, floor(atlasIdxIn))")}\n                    ${(0,Re.w)(ee,"float","animStateMask",Qe((0,Re.lb)(ee,"animParamIndex")))}\n                    ${(0,Re.w)(ee,"float","animTexIndexSta … [truncated]
```

#### 4087. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31599` → after: `L30868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30868) · [Before (L31599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31599)

```diff
-         ...(0, fP.e)("ATLAS_TEXTURE"),
+         ...(0, Me.b)("ATLAS_TEXTURE"),
```

#### 4088. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31607` → after: `L30876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30876) · [Before (L31607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31607)

```diff
-         for (let JP = 0; JP < this.textureAtlases.length; JP++) PP.push(`textureAtlas${JP}`)
+         for (let Qe = 0; Qe < this.textureAtlases.length; Qe++) ee.push(`textureAtlas${Qe}`)
```

#### 4089. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31613` → after: `L30882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30882) · [Before (L31613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31613)

```diff
-         return this.animDataPerTex ? (0, sP.c)([{
+         return this.animDataPerTex ? (0, ae.d)([{
```

#### 4090. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31629-L31630` → after: `L30898-L30899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30898-L30899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30898-L30899) · [Before (L31629-L31630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31629-L31630)

```diff
-           if (this.textureAtlases[AP]) PP.setTexture(`textureAtlas${AP}`, this.textureAtlases[AP]);
-           else null === (RP = PP.expectTexture) || void 0 === RP || RP.call(PP, `textureAtlas${AP}`)
+           if (this.textureAtlases[le]) ee.setTexture(`textureAtlas${le}`, this.textureAtlases[le]);
+           else null === (je = ee.expectTexture) || void 0 === je || je.call(ee, `textureAtlas${le}`)
```

#### 4091. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31632` → after: `L30901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30901) · [Before (L31632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31632)

```diff
-         this.animDataPerTex && (this.animData.x = (0, GP.f)(JP), PP.updateVector3("uAnimData", this.animData))
+         this.animDataPerTex && (this.animData.x = (0, ne.j)(Qe), ee.updateVector3("uAnimData", this.animData))
```

#### 4092. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31641` → after: `L30910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30910) · [Before (L31641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31641)

```diff
-             return null !== (RP = this.imagesPerAtlas[JP]) && void 0 !== RP ? RP : IP
+             return null !== (je = this.imagesPerAtlas[Qe]) && void 0 !== je ? je : oe
```

#### 4093. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31643-L31646` → after: `L30912-L30915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30912-L30915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30912-L30915) · [Before (L31643-L31646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31643-L31646)

```diff
-           fP = RP.map(((PP, RP) => (0, SP.Gb)(JP, `textureAtlas${RP}`, this.useWebGL2 ? "2dArray" : "2d"))).join("\n"),
-           sP = (0, SP.Nb)(JP, "uAnimData"),
-           GP = (0, SP.Nb)(JP, "uAnimDataPerTex"),
-           lP = (0, SP.k)(JP),
+           Me = je.map(((ee, je) => (0, Re.kb)(Qe, `textureAtlas${je}`, this.useWebGL2 ? "2dArray" : "2d"))).join("\n"),
+           ae = (0, Re.pb)(Qe, "uAnimData"),
+           ne = (0, Re.pb)(Qe, "uAnimDataPerTex"),
+           Ye = (0, Re.g)(Qe),
```

#### 4094. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31648-L31649` → after: `L30917-L30918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30917-L30918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30917-L30918) · [Before (L31648-L31649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31648-L31649)

```diff
-             const JP = (0, SP.Qb)(PP, "texAtlasIndex", "float", "mediump");
-             return (0, SP.db)(PP) ? JP : `#ifdef WEBGL2\nflat ${(0,SP.Qb)(PP,"texAtlasIndex","float","highp")}\n#else\n${JP}\n#endif`
+             const Qe = (0, Re.rb)(ee, "texAtlasIndex", "float", "mediump");
+             return (0, Re.T)(ee) ? Qe : `#ifdef WEBGL2\nflat ${(0,Re.rb)(ee,"texAtlasIndex","float","highp")}\n#else\n${Qe}\n#endif`
```

#### 4095. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31651` → after: `L30920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30920) · [Before (L31651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31651)

```diff
-           jP = (0, SP.X)(JP, "texAtlasIndex");
+           ie = (0, Re.J)(Qe, "texAtlasIndex");
```

#### 4096. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31654-L31655` → after: `L30923-L30924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30923-L30924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30923-L30924) · [Before (L31654-L31655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31654-L31655)

```diff
-           CUSTOM_VERTEX_MAIN_BEGIN: gP(JP) + (this.animDataPerTex ? `\n                    ${(0,SP.C)(JP,"float","animTick",(0,SP.Y)(JP,"animTick",`${sP}.x`))}\n                    ${(0,SP.C)(JP,"float","animTickStride",`${sP}.y`)}\n                    ${(0,SP.C)(JP,"float","numA … [truncated]
-           CUSTOM_VERTEX_DEFINITIONS: `\n                ${(0,SP.db)(JP)?"":fP}\n                ${(0,SP.g)(JP,"texAtlasIndices","float","mediump")}\n                #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                    ${(0,SP.g)(JP,"aAtlasIdxFaces012","vec3","highp")}\n           … [truncated]
+           CUSTOM_VERTEX_MAIN_BEGIN: Ke(Qe) + (this.animDataPerTex ? `\n                    ${(0,Re.w)(Qe,"float","animTick",(0,Re.M)(Qe,"animTick",`${ae}.x`))}\n                    ${(0,Re.w)(Qe,"float","animTickStride",`${ae}.y`)}\n                    ${(0,Re.w)(Qe,"float","numA … [truncated]
+           CUSTOM_VERTEX_DEFINITIONS: `\n                ${(0,Re.T)(Qe)?"":Me}\n                ${(0,Re.e)(Qe,"texAtlasIndices","float","mediump")}\n                #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                    ${(0,Re.e)(Qe,"aAtlasIdxFaces012","vec3","highp")}\n            … [truncated]
```

#### 4097. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31658-L31659` → after: `L30927-L30928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30927-L30928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30927-L30928) · [Before (L31658-L31659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31658-L31659)

```diff
-           [(0, SP.F)(JP)]: `${zP(this,JP)}${xP(this,JP,jP,AP)}`,
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${fP}\n                ${wP}\n            `
+           [(0, Re.x)(Qe)]: `${fe(this,Qe)}${Pe(this,Qe,ie,le)}`,
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${Me}\n                ${re}\n            `
```

#### 4098. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31665` → after: `L30934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30934) · [Before (L31665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31665)

```diff
-   41785: (PP, JP, RP) => {
+   41725: (ee, Qe, je) => {
```

#### 4099. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31667-L31668` → after: `L30936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30936) · [Before (L31667-L31668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31667-L31668)

```diff
-       c: () => pP,
-       e: () => xP,
+       b: () => Ne,
```

#### 4100. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31670` → after: `L30938-L30939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30938-L30939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30938-L30939) · [Before (L31670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31670)

```diff
-       g: () => gP
+       i: () => fe,
+       j: () => Ke
```

#### 4101. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31672-L31677` → after: `L30941-L30946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30941-L30946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30941-L30946) · [Before (L31672-L31677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31672-L31677)

```diff
-     var AP = RP(41215),
-       fP = RP(41101),
-       sP = RP(41199),
-       SP = RP(41104),
-       GP = RP(41113),
-       lP = RP(41106);
+     var le = je(41175),
+       Me = je(41061),
+       ae = je(41160),
+       Re = je(41069),
+       ne = je(41077),
+       Ye = je(41072);
```

#### 4102. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31693` → after: `L30962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30962) · [Before (L31693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31693)

```diff
-       return `${PP}.r > 0.0 || ${PP}.g > 0.0 || ${PP}.b > 0.0`
+       return `${ee}.r > 0.0 || ${ee}.g > 0.0 || ${ee}.b > 0.0`
```

#### 4103. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31697-L31699` → after: `L30966-L30968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30966-L30968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30966-L30968) · [Before (L31697-L31699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31697-L31699)

```diff
-       const fP = (JP, RP) => (0, SP.C)(PP, "float", JP, RP),
-         sP = (JP, RP) => (0, SP.C)(PP, "vec3", JP, RP);
-       return `\n\t\t${sP("localPos",`rotationY(${JP}.w) * ${RP}.xyz`)}\n\t\t${fP("tickVal",`${RP}.w / 1000.0`)}\n\t\t${fP("mix1","addLine(localPos, tickVal, 1.1)")}\n\t\t${fP("mix2","addLine(localPos / GOLDEN_RATIO, tickVal / GOLDEN_RATIO, 2.4)")}\n\t\t${fP("totalMix","mix1 * 0.7 … [truncated]
+       const Me = (Qe, je) => (0, Re.w)(ee, "float", Qe, je),
+         ae = (Qe, je) => (0, Re.w)(ee, "vec3", Qe, je);
+       return `\n\t\t${ae("localPos",`rotationY(${Qe}.w) * ${je}.xyz`)}\n\t\t${Me("tickVal",`${je}.w / 1000.0`)}\n\t\t${Me("mix1","addLine(localPos, tickVal, 1.1)")}\n\t\t${Me("mix2","addLine(localPos / GOLDEN_RATIO, tickVal / GOLDEN_RATIO, 2.4)")}\n\t\t${Me("totalMix","mix1 * 0.7 … [truncated]
```

#### 4104. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31703-L31705` → after: `L30972-L30974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30972-L30974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30972-L30974) · [Before (L31703-L31705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31703-L31705)

```diff
-       const JP = (0, SP.X)(PP, "vEnchantRgbAndRotY"),
-         RP = (0, SP.X)(PP, "vPositionAndAnimTick");
-       return `\n\t\t\n\t\tif (${vP(JP)}) {\n\t\t\t${yP(PP,JP,RP,"baseColor.xyz")}\n\t\t\t${(0,SP.Bb)(PP,"color","mix(color.xyz, newColor, totalMix)")}\n\t\t}\n\t`
+       const Qe = (0, Re.J)(ee, "vEnchantRgbAndRotY"),
+         je = (0, Re.J)(ee, "vPositionAndAnimTick");
+       return `\n\t\t\n\t\tif (${Ae(Qe)}) {\n\t\t\t${we(ee,Qe,je,"baseColor.xyz")}\n\t\t\t${(0,Re.ib)(ee,"color","mix(color.xyz, newColor, totalMix)")}\n\t\t}\n\t`
```

#### 4105. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31709` → after: `L30978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30978) · [Before (L31709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31709)

```diff
-       return `fn ${PP}(rgbAndRotY: vec4f, posAndTick: vec4f, albedo: vec3f) -> vec4f {\n\tif (!(${vP("rgbAndRotY")})) {\n\t\treturn vec4f(0.0);\n\t}\n\t${yP(SP.d.WGSL,"rgbAndRotY","posAndTick","albedo")}\n\treturn vec4f(newColor, totalMix);\n}\n`
+       return `fn ${ee}(rgbAndRotY: vec4f, posAndTick: vec4f, albedo: vec3f) -> vec4f {\n\tif (!(${Ae("rgbAndRotY")})) {\n\t\treturn vec4f(0.0);\n\t}\n\t${we(Re.c.WGSL,"rgbAndRotY","posAndTick","albedo")}\n\treturn vec4f(newColor, totalMix);\n}\n`
```

#### 4106. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31716` → after: `L30985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30985) · [Before (L31716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31716)

```diff
-         ...(0, fP.e)("ENCHANTMENT"),
+         ...(0, Me.b)("ENCHANTMENT"),
```

#### 4107. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31727` → after: `L30996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L30996) · [Before (L31727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31727)

```diff
-         if (!IP.Lz()) {
+         if (!oe.zf()) {
```

#### 4108. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31734` → after: `L31003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31003) · [Before (L31734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31734)

```diff
-       getUniforms: PP => (0, SP.db)(PP) ? {} : (0, sP.c)(wP, "vertex", PP),
+       getUniforms: ee => (0, Re.T)(ee) ? {} : (0, ae.d)(re, "vertex", ee),
```

#### 4109. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31737-L31741` → after: `L31006-L31010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31006-L31010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31006-L31010) · [Before (L31737-L31741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31737-L31741)

```diff
-           const PP = (0, SP.Y)(JP, "timeMs", "uAnimTick"),
-             RP = (0, SP.Yb)(JP, "aEnchantmentSpeed"),
-             AP = (0, SP.Yb)(JP, "aEnchantmentColour"),
-             fP = (0, SP._b)(JP, "vEnchantRgbAndRotY"),
-             sP = (0, SP._b)(JP, "vPositionAndAnimTick");
+           const ee = (0, Re.M)(Qe, "timeMs", "uAnimTick"),
+             je = (0, Re.vb)(Qe, "aEnchantmentSpeed"),
+             le = (0, Re.vb)(Qe, "aEnchantmentColour"),
+             Me = (0, Re.zb)(Qe, "vEnchantRgbAndRotY"),
+             ae = (0, Re.zb)(Qe, "vPositionAndAnimTick");
```

#### 4110. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31743-L31744` → after: `L31012-L31013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31012-L31013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31012-L31013) · [Before (L31743-L31744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31743-L31744)

```diff
-             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,SP.g)(JP,"aEnchantmentColour","vec3","lowp")}\n\t\t\t\t\t${(0,SP.g)(JP,"aEnchantmentSpeed","float","lowp")}\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${(0,SP.g)(JP,"aPosition","vec3","lowp")}\n\t\t\t\t\t\t${(0,SP. … [truncated]
-             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${fP} = ${(0,SP.q)(JP,"vec4",AP,`${(0,SP.Yb)(JP,"aRotation")}.y`)};\n\n\t\t\t\t\t\t\n\t\t\t\t\t\t${(0,SP.Bb)(JP,sP,`worldPos.xyz - ${(0,SP.Yb)(JP,"aPosition")} + ${(0,SP.Yb)(JP,"aOffset")}`) … [truncated]
+             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,Re.e)(Qe,"aEnchantmentColour","vec3","lowp")}\n\t\t\t\t\t${(0,Re.e)(Qe,"aEnchantmentSpeed","float","lowp")}\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${(0,Re.e)(Qe,"aPosition","vec3","lowp")}\n\t\t\t\t\t\t${(0,Re. … [truncated]
+             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${Me} = ${(0,Re.k)(Qe,"vec4",le,`${(0,Re.vb)(Qe,"aRotation")}.y`)};\n\n\t\t\t\t\t\t\n\t\t\t\t\t\t${(0,Re.ib)(Qe,ae,`worldPos.xyz - ${(0,Re.vb)(Qe,"aPosition")} + ${(0,Re.vb)(Qe,"aOffset")}`) … [truncated]
```

#### 4111. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31748-L31750` → after: `L31017-L31019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31017-L31019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31017-L31019) · [Before (L31748-L31750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31748-L31750)

```diff
-           const PP = (PP, RP) => (0, SP.C)(JP, "float", PP, RP),
-             RP = (PP, RP) => (0, SP.C)(JP, "vec3", PP, RP),
-             fP = (PP, RP) => (0, SP.C)(JP, "vec4", PP, RP);
+           const ee = (ee, je) => (0, Re.w)(Qe, "float", ee, je),
+             je = (ee, je) => (0, Re.w)(Qe, "vec3", ee, je),
+             Me = (ee, je) => (0, Re.w)(Qe, "vec4", ee, je);
```

#### 4112. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31752` → after: `L31021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31021) · [Before (L31752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31752)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,SP.Qb)(JP,"vEnchantRgbAndRotY","vec4","lowp")}\n\t\t\t\t\t${(0,SP.Qb)(JP,"vPositionAndAnimTick","vec4","highp")}\n\n\t\t\t\t\t${(0,SP.x)(JP,"float","GOLDEN_RATIO",(0,AP.$)((1+Math.sqrt(5))/2))}\n\t\t\t\t\t${(0,SP.x)(JP,"f … [truncated]
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,Re.rb)(Qe,"vEnchantRgbAndRotY","vec4","lowp")}\n\t\t\t\t\t${(0,Re.rb)(Qe,"vPositionAndAnimTick","vec4","highp")}\n\n\t\t\t\t\t${(0,Re.r)(Qe,"float","GOLDEN_RATIO",(0,le.sb)((1+Math.sqrt(5))/2))}\n\t\t\t\t\t${(0,Re.r)(Qe," … [truncated]
```

#### 4113. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31757` → after: `L31026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31026) · [Before (L31757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31757)

```diff
-               (0, SP.Fb)(JP, "P.x == 0.0 && P.y == 0.0 && P.z == 0.0", "0.00001", "P.x")
+               (0, Re.jb)(Qe, "P.x == 0.0 && P.y == 0.0 && P.z == 0.0", "0.00001", "P.x")
```

#### 4114. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31759` → after: `L31028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31028) · [Before (L31759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31759)

```diff
-               RP("Pi", `floor(P + dot(P, ${(0,SP.q)(JP,"vec3","SKEWFACTOR")}))`)
+               je("Pi", `floor(P + dot(P, ${(0,Re.k)(Qe,"vec3","SKEWFACTOR")}))`)
```

#### 4115. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31762` → after: `L31031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31031) · [Before (L31762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31762)

```diff
-               RP("x0", `P - Pi + dot(Pi, ${(0,SP.q)(JP,"vec3","UNSKEWFACTOR")})`)
+               je("x0", `P - Pi + dot(Pi, ${(0,Re.k)(Qe,"vec3","UNSKEWFACTOR")})`)
```

#### 4116. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31786` → after: `L31055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31055) · [Before (L31786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31786)

```diff
-               fP("v1234_x", (0, SP.q)(JP, "vec4", "x0.x", "x1.x", "x2.x", "x3.x"))
+               Me("v1234_x", (0, Re.k)(Qe, "vec4", "x0.x", "x1.x", "x2.x", "x3.x"))
```

#### 4117. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31789` → after: `L31058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31058) · [Before (L31789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31789)

```diff
-               fP("v1234_y", (0, SP.q)(JP, "vec4", "x0.y", "x1.y", "x2.y", "x3.y"))
+               Me("v1234_y", (0, Re.k)(Qe, "vec4", "x0.y", "x1.y", "x2.y", "x3.y"))
```

#### 4118. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31792` → after: `L31061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31061) · [Before (L31792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31792)

```diff
-               fP("v1234_z", (0, SP.q)(JP, "vec4", "x0.z", "x1.z", "x2.z", "x3.z"))
+               Me("v1234_z", (0, Re.k)(Qe, "vec4", "x0.z", "x1.z", "x2.z", "x3.z"))
```

#### 4119. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31795` → after: `L31064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31064) · [Before (L31795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31795)

```diff
-               RP("Pi_inc1", `step(Pi, ${(0,SP.q)(JP,"vec3","69.0 - 1.5")}) * (Pi + 1.0)`)
+               je("Pi_inc1", `step(Pi, ${(0,Re.k)(Qe,"vec3","69.0 - 1.5")}) * (Pi + 1.0)`)
```

#### 4120. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31798` → after: `L31067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31067) · [Before (L31798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31798)

```diff
-               fP("Pt", `${(0,SP.q)(JP,"vec4","Pi.xy","Pi_inc1.xy")} + ${(0,SP.q)(JP,"vec2","50.0","161.0")}.xyxy`)
+               Me("Pt", `${(0,Re.k)(Qe,"vec4","Pi.xy","Pi_inc1.xy")} + ${(0,Re.k)(Qe,"vec2","50.0","161.0")}.xyxy`)
```

#### 4121. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31801` → after: `L31070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31070) · [Before (L31801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31801)

```diff
-               fP("V1xy_V2xy", `mix(Pt.xyxy, Pt.zwzw, ${(0,SP.q)(JP,"vec4","Pi_1.xy","Pi_2.xy")})`)
+               Me("V1xy_V2xy", `mix(Pt.xyxy, Pt.zwzw, ${(0,Re.k)(Qe,"vec4","Pi_1.xy","Pi_2.xy")})`)
```

#### 4122. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31804` → after: `L31073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31073) · [Before (L31804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31804)

```diff
-               (0, SP.q)(JP, "vec4", "Pt.x", "V1xy_V2xy.xz", "Pt.z")
+               (0, Re.k)(Qe, "vec4", "Pt.x", "V1xy_V2xy.xz", "Pt.z")
```

#### 4123. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31806` → after: `L31075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31075) · [Before (L31806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31806)

```diff
-               (0, SP.q)(JP, "vec4", "Pt.y", "V1xy_V2xy.yw", "Pt.w")
+               (0, Re.k)(Qe, "vec4", "Pt.y", "V1xy_V2xy.yw", "Pt.w")
```

#### 4124. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31808` → after: `L31077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31077) · [Before (L31808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31808)

```diff
-               (0, SP.x)(JP, "vec3", "SOMELARGEFLOATS", (0, SP.q)(JP, "vec3", "635.298681", "682.357502", "668.926525"))
+               (0, Re.r)(Qe, "vec3", "SOMELARGEFLOATS", (0, Re.k)(Qe, "vec3", "635.298681", "682.357502", "668.926525"))
```

#### 4125. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31811` → after: `L31080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31080) · [Before (L31811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31811)

```diff
-               (0, SP.x)(JP, "vec3", "ZINC", (0, SP.q)(JP, "vec3", "48.500388", "65.294118", "63.934599"))
+               (0, Re.r)(Qe, "vec3", "ZINC", (0, Re.k)(Qe, "vec3", "48.500388", "65.294118", "63.934599"))
```

#### 4126. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31820` → after: `L31089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31089) · [Before (L31820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31820)

```diff
-               (0, SP.Fb)(JP, "Pi_1.z < 0.5", "lowz_mods", "highz_mods")
+               (0, Re.jb)(Qe, "Pi_1.z < 0.5", "lowz_mods", "highz_mods")
```

#### 4127. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31822` → after: `L31091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31091) · [Before (L31822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31822)

```diff
-               (0, SP.Fb)(JP, "Pi_2.z < 0.5", "lowz_mods", "highz_mods")
+               (0, Re.jb)(Qe, "Pi_2.z < 0.5", "lowz_mods", "highz_mods")
```

#### 4128. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31824` → after: `L31093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31093) · [Before (L31824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31824)

```diff
-               fP("hash_0", `fract( Pt * ${(0,SP.q)(JP,"vec4","lowz_mods.x","Pi_1.x","Pi_2.x","highz_mods.x")} ) - 0.49999`)
+               Me("hash_0", `fract( Pt * ${(0,Re.k)(Qe,"vec4","lowz_mods.x","Pi_1.x","Pi_2.x","highz_mods.x")} ) - 0.49999`)
```

#### 4129. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31827` → after: `L31096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31096) · [Before (L31827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31827)

```diff
-               fP("hash_1", `fract( Pt * ${(0,SP.q)(JP,"vec4","lowz_mods.y","Pi_1.y","Pi_2.y","highz_mods.y")} ) - 0.49999`)
+               Me("hash_1", `fract( Pt * ${(0,Re.k)(Qe,"vec4","lowz_mods.y","Pi_1.y","Pi_2.y","highz_mods.y")} ) - 0.49999`)
```

#### 4130. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31830` → after: `L31099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31099) · [Before (L31830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31830)

```diff
-               fP("hash_2", `fract( Pt * ${(0,SP.q)(JP,"vec4","lowz_mods.z","Pi_1.z","Pi_2.z","highz_mods.z")} ) - 0.49999`)
+               Me("hash_2", `fract( Pt * ${(0,Re.k)(Qe,"vec4","lowz_mods.z","Pi_1.z","Pi_2.z","highz_mods.z")} ) - 0.49999`)
```

#### 4131. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31833` → after: `L31102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31102) · [Before (L31833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31833)

```diff
-               fP("grad_results", `${(0,SP.$)(JP,"hash_0 * hash_0 + hash_1 * hash_1 + hash_2 * hash_2")} * ( hash_0 * v1234_x + hash_1 * v1234_y + hash_2 * v1234_z )`)
+               Me("grad_results", `${(0,Re.P)(Qe,"hash_0 * hash_0 + hash_1 * hash_1 + hash_2 * hash_2")} * ( hash_0 * v1234_x + hash_1 * v1234_y + hash_2 * v1234_z )`)
```

#### 4132. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31836` → after: `L31105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31105) · [Before (L31836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31836)

```diff
-               (0, SP.x)(JP, "float", "FINAL_NORMALIZATION", "37.837227241611314102871574478976")
+               (0, Re.r)(Qe, "float", "FINAL_NORMALIZATION", "37.837227241611314102871574478976")
```

#### 4133. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31842-L31843` → after: `L31111-L31112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31111-L31112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31111-L31112) · [Before (L31842-L31843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31842-L31843)

```diff
-               (0, SP.q)(JP, "vec4", "0.0")
-             });\n\ t\ t\ t\ t\ t\ tkernel_weights = kernel_weights * kernel_weights * kernel_weights;\n\ t\ t\ t\ t\ t\ treturn dot(kernel_weights, grad_results) * FINAL_NORMALIZATION;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,SP.z)(JP,"mat3","rotationY",[{name:"y",type:" … [truncated]
+               (0, Re.k)(Qe, "vec4", "0.0")
+             });\n\ t\ t\ t\ t\ t\ tkernel_weights = kernel_weights * kernel_weights * kernel_weights;\n\ t\ t\ t\ t\ t\ treturn dot(kernel_weights, grad_results) * FINAL_NORMALIZATION;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,Re.s)(Qe,"mat3","rotationY",[{name:"y",type:" … [truncated]
```

#### 4134. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31845-L31846` → after: `L31114-L31115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31114-L31115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31114-L31115) · [Before (L31845-L31846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31845-L31846)

```diff
-               (0, SP.q)(JP, "mat3", "-cos(y)", "0.0", "-sin(y)", "0.0", "1.0", "0.0", "sin(y)", "0.0", "-cos(y)")
-             };\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t\n\t\t\t\t\t${(0,SP.z)(JP,"float","pcurve",[{name:"x",type:"float"},{name:"a",type:"float"},{name:"b",type:"float"}],`\
+               (0, Re.k)(Qe, "mat3", "-cos(y)", "0.0", "-sin(y)", "0.0", "1.0", "0.0", "sin(y)", "0.0", "-cos(y)")
+             };\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t\n\t\t\t\t\t${(0,Re.s)(Qe,"float","pcurve",[{name:"x",type:"float"},{name:"a",type:"float"},{name:"b",type:"float"}],`\
```

#### 4135. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31850` → after: `L31119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31119) · [Before (L31850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31850)

```diff
-             n\ t\ t\ t\ t\ t\ treturn k * pow(x, a) * pow(1.0 - x, b);\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,SP.z)(JP,"float","addLine",[{name:"localPos",type:"vec3"},{name:"tickVal",type:"float"},{name:"tiltScale",type:"float"}],`\
+             n\ t\ t\ t\ t\ t\ treturn k * pow(x, a) * pow(1.0 - x, b);\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,Re.s)(Qe,"float","addLine",[{name:"localPos",type:"vec3"},{name:"tickVal",type:"float"},{name:"tiltScale",type:"float"}],`\
```

#### 4136. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31858` → after: `L31127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31127) · [Before (L31858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31858)

```diff
-               PP("intersection", `dot(\n\t\t\t\t\t\t\tlocalPos * ${(0,SP.q)(JP,"vec3","tiltScale","1.0","tiltScale")},\n\t\t\t\t\t\t\tnormalize(${(0,SP.q)(JP,"vec3","sin(planeAnim) * PLANE_TILT_AMOUNT","1.0","cos(planeAnim) * PLANE_TILT_AMOUNT")})\n\t\t\t\t\t\t)`)
+               ee("intersection", `dot(\n\t\t\t\t\t\t\tlocalPos * ${(0,Re.k)(Qe,"vec3","tiltScale","1.0","tiltScale")},\n\t\t\t\t\t\t\tnormalize(${(0,Re.k)(Qe,"vec3","sin(planeAnim) * PLANE_TILT_AMOUNT","1.0","cos(planeAnim) * PLANE_TILT_AMOUNT")})\n\t\t\t\t\t\t)`)
```

#### 4137. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31861` → after: `L31130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31130) · [Before (L31861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31861)

```diff
-               PP("sawtooth", (0, SP.lb)(JP, "intersection - loopedTickVal", "1.0"))
+               ee("sawtooth", (0, Re.Z)(Qe, "intersection - loopedTickVal", "1.0"))
```

#### 4138. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31864` → after: `L31133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31133) · [Before (L31864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31864)

```diff
-               RP("noisePos", `localPos * 4.0 - ${(0,SP.q)(JP,"vec3","0.0","tickVal * GOLDEN_RATIO * GOLDEN_RATIO","0.0")}`)
+               je("noisePos", `localPos * 4.0 - ${(0,Re.k)(Qe,"vec3","0.0","tickVal * GOLDEN_RATIO * GOLDEN_RATIO","0.0")}`)
```

#### 4139. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31875` → after: `L31144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31144) · [Before (L31875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31875)

```diff
-             n\ n\ t\ t\ t\ t\ t\ treturn ramp;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,lP.d)(JP,"enchantment")}\n\t\t\t\t`,
+             n\ n\ t\ t\ t\ t\ t\ treturn ramp;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,Ye.b)(Qe,"enchantment")}\n\t\t\t\t`,
```

#### 4140. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31884` → after: `L31153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31153) · [Before (L31884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31884)

```diff
-   41229: (PP, JP, RP) => {
+   41183: (ee, Qe, je) => {
```

#### 4141. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31889` → after: `L31157-L31158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31157-L31158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31157-L31158) · [Before (L31889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31889)

```diff
-       i: () => jP
+       j: () => we,
+       n: () => ie
```

#### 4142. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31891-L31898` → after: `L31160-L31167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31160-L31167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31160-L31167) · [Before (L31891-L31898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31891-L31898)

```diff
-     var AP = RP(41215),
-       fP = RP(41237),
-       sP = RP(41243),
-       SP = RP(41101),
-       GP = RP(41199),
-       lP = RP(41104),
-       wP = RP(41131),
-       IP = RP(41113);
+     var le = je(41175),
+       Me = je(41186),
+       ae = je(41193),
+       Re = je(41061),
+       ne = je(41160),
+       Ye = je(41069),
+       re = je(41087),
+       oe = je(41077);
```

#### 4143. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31901` → after: `L31170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31170) · [Before (L31901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31901)

```diff
-       const AP = (0, wP.s)(PP, zP, function(PP, JP, RP, AP) {
+       const le = (0, re.p)(ee, fe, function(ee, Qe, je, le) {
```

#### 4144. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31903-L31904` → after: `L31172-L31173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31172-L31173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31172-L31173) · [Before (L31903-L31904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31903-L31904)

```diff
-           og: PP,
-           uniformWriter: new sP.i(PP),
+           CK: ee,
+           uniformWriter: new ae.h(ee),
```

#### 4145. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31917` → after: `L31186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31186) · [Before (L31917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31917)

```diff
-       (0, AP.O)(RP.x, RP.y, RP.z, RP.w, JP) && (RP.x = JP[0], RP.y = JP[1], RP.z = JP[2], RP.w = JP[3], PP.uniformLightVersion++)
+       (0, le.Y)(je.x, je.y, je.z, je.w, Qe) && (je.x = Qe[0], je.y = Qe[1], je.z = Qe[2], je.w = Qe[3], ee.uniformLightVersion++)
```

#### 4146. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31929` → after: `L31198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31198) · [Before (L31929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31929)

```diff
-         ...(0, SP.e)("ENTITY_LIGHT"),
+         ...(0, Re.b)("ENTITY_LIGHT"),
```

#### 4147. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31936` → after: `L31205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31205) · [Before (L31936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31936)

```diff
-         (0, fP.e)(PP, this.og.bz);
+         (0, Me.e)(ee, this.CK.RN);
```

#### 4148. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31938` → after: `L31207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31207) · [Before (L31938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31938)

```diff
-         AP ? (0, IP.f)(PP, AP) : vP.disableUnusedSpecularTerm(PP, sP);
+         le ? (0, oe.e)(ee, le) : Ae.disableUnusedSpecularTerm(ee, ae);
```

#### 4149. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31943` → after: `L31212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31212) · [Before (L31943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31943)

```diff
-         return (0, GP.c)(this.uniformLevels ? [...sP.e, {
+         return (0, ne.d)(this.uniformLevels ? [...ae.d, {
```

#### 4150. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31946` → after: `L31215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31215) · [Before (L31946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31946)

```diff
-         }] : sP.e, "both", PP)
+         }] : ae.d, "both", ee)
```

#### 4151. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31952` → after: `L31221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31221) · [Before (L31952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31952)

```diff
-         return (0, sP.t)(this.og) + this.uniformLightVersion
+         return (0, ae.q)(this.CK) + this.uniformLightVersion
```

#### 4152. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31955` → after: `L31224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31224) · [Before (L31955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31955)

```diff
-         this.og.bz && !this.uniformLevels && PP.push("aLightLevels")
+         this.CK.RN && !this.uniformLevels && ee.push("aLightLevels")
```

#### 4153. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31959` → after: `L31228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31228) · [Before (L31959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31959)

```diff
-           const PP = this.uniformLevels ? (0, lP.Nb)(JP, "uEntityLightLevels") : (0, lP.Yb)(JP, "aLightLevels");
+           const ee = this.uniformLevels ? (0, Ye.pb)(Qe, "uEntityLightLevels") : (0, Ye.vb)(Qe, "aLightLevels");
```

#### 4154. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31961-L31962` → after: `L31230-L31231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31230-L31231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31230-L31231) · [Before (L31961-L31962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31961-L31962)

```diff
-             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${this.uniformLevels?"":(0,lP.g)(JP,"aLightLevels","vec4","mediump")}\n\t\t\t\t\t\t${(0,AP.K)(JP)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
-             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t{\n\t\t\t\t\t\t${(0,AP.J)(JP,PP)}\n\t\t\t\t\t\t${(0,lP.C)(JP,"vec3","blockLightContrib",(0,AP.m)(JP,"lightLevels.rgb"))}\n\t\t\t\t\t\t${(0,lP.C)(JP,"vec3","skyContrib",`mix(${(0,lP.Nb)(JP,"uAmbientL … [truncated]
+             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${this.uniformLevels?"":(0,Ye.e)(Qe,"aLightLevels","vec4","mediump")}\n\t\t\t\t\t\t${(0,le.Q)(Qe)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
+             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t{\n\t\t\t\t\t\t${(0,le.M)(Qe,ee)}\n\t\t\t\t\t\t${(0,Ye.w)(Qe,"vec3","blockLightContrib",(0,le.m)(Qe,"lightLevels.rgb"))}\n\t\t\t\t\t\t${(0,Ye.w)(Qe,"vec3","skyContrib",`mix(${(0,Ye.pb)(Qe,"uAmbientL … [truncated]
```

#### 4155. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31966-L31967` → after: `L31235-L31236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31235-L31236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31235-L31236) · [Before (L31966-L31967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31966-L31967)

```diff
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${(0,AP.K)(JP)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
-           CUSTOM_FRAGMENT_BEFORE_FOG: (0, AP.I)(JP)
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${(0,le.Q)(Qe)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
+           CUSTOM_FRAGMENT_BEFORE_FOG: (0, le.L)(Qe)
```

#### 4156. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31973` → after: `L31242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31242) · [Before (L31973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31973)

```diff
-   41113: (PP, JP, RP) => {
+   41077: (ee, Qe, je) => {
```

#### 4157. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31982` → after: `L31251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31251) · [Before (L31982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L31982)

```diff
-       j: () => wP,
+       h: () => re,
```

#### 4158. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32016` → after: `L31285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31285) · [Before (L32016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32016)

```diff
-   41106: (PP, JP, RP) => {
+   41072: (ee, Qe, je) => {
```

#### 4159. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32018` → after: `L31287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31287) · [Before (L32018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32018)

```diff
-       d: () => fP
+       b: () => Me
```

#### 4160. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32020` → after: `L31289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31289) · [Before (L32020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32020)

```diff
-     var AP = RP(41104);
+     var le = je(41069);
```

#### 4161. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32023` → after: `L31292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31292) · [Before (L32023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32023)

```diff
-       return `\n\t\t${(0,AP.z)(PP,"vec3",`${JP}Rgb2hsv`,[{name:"c",type:"vec3"}],`\
+       return `\n\t\t${(0,le.s)(ee,"vec3",`${Qe}Rgb2hsv`,[{name:"c",type:"vec3"}],`\
```

#### 4162. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32025` → after: `L31294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31294) · [Before (L32025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32025)

```diff
-         (0, AP.C)(PP, "vec4", "K", (0, AP.q)(PP, "vec4", "0.0", "-1.0 / 3.0", "2.0 / 3.0", "-1.0"))
+         (0, le.w)(ee, "vec4", "K", (0, le.k)(ee, "vec4", "0.0", "-1.0 / 3.0", "2.0 / 3.0", "-1.0"))
```

#### 4163. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32028` → after: `L31297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31297) · [Before (L32028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32028)

```diff
-         (0, AP.C)(PP, "vec4", "p", `mix(${(0,AP.q)(PP,"vec4","c.bg","K.wz")}, ${(0,AP.q)(PP,"vec4","c.gb","K.xy")}, step(c.b, c.g))`)
+         (0, le.w)(ee, "vec4", "p", `mix(${(0,le.k)(ee,"vec4","c.bg","K.wz")}, ${(0,le.k)(ee,"vec4","c.gb","K.xy")}, step(c.b, c.g))`)
```

#### 4164. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32031` → after: `L31300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31300) · [Before (L32031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32031)

```diff
-         (0, AP.C)(PP, "vec4", "q", `mix(${(0,AP.q)(PP,"vec4","p.xyw","c.r")}, ${(0,AP.q)(PP,"vec4","c.r","p.yzx")}, step(p.x, c.r))`)
+         (0, le.w)(ee, "vec4", "q", `mix(${(0,le.k)(ee,"vec4","p.xyw","c.r")}, ${(0,le.k)(ee,"vec4","c.r","p.yzx")}, step(p.x, c.r))`)
```

#### 4165. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32034` → after: `L31303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31303) · [Before (L32034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32034)

```diff
-         (0, AP.C)(PP, "float", "d", "q.x - min(q.w, q.y)")
+         (0, le.w)(ee, "float", "d", "q.x - min(q.w, q.y)")
```

#### 4166. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32037` → after: `L31306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31306) · [Before (L32037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32037)

```diff
-         (0, AP.C)(PP, "float", "e", "1.0e-10")
+         (0, le.w)(ee, "float", "e", "1.0e-10")
```

#### 4167. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32040` → after: `L31309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31309) · [Before (L32040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32040)

```diff
-         (0, AP.q)(PP, "vec3", "abs(q.z + (q.w - q.y) / (6.0 * d + e))", "d / (q.x + e)", "q.x")
+         (0, le.k)(ee, "vec3", "abs(q.z + (q.w - q.y) / (6.0 * d + e))", "d / (q.x + e)", "q.x")
```

#### 4168. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32042` → after: `L31311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31311) · [Before (L32042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32042)

```diff
-       n\ t\ t`)}\n\n\t\t${(0,AP.z)(PP,"vec3",`${JP}Hsv2rgb`,[{name:"c",type:"vec3"}],`\
+       n\ t\ t`)}\n\n\t\t${(0,le.s)(ee,"vec3",`${Qe}Hsv2rgb`,[{name:"c",type:"vec3"}],`\
```

#### 4169. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32044` → after: `L31313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31313) · [Before (L32044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32044)

```diff
-         (0, AP.C)(PP, "vec4", "K", (0, AP.q)(PP, "vec4", "1.0", "2.0 / 3.0", "1.0 / 3.0", "3.0"))
+         (0, le.w)(ee, "vec4", "K", (0, le.k)(ee, "vec4", "1.0", "2.0 / 3.0", "1.0 / 3.0", "3.0"))
```

#### 4170. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32047` → after: `L31316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31316) · [Before (L32047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32047)

```diff
-         (0, AP.C)(PP, "vec3", "p", "abs(fract(c.xxx + K.xyz) * 6.0 - K.www)")
+         (0, le.w)(ee, "vec3", "p", "abs(fract(c.xxx + K.xyz) * 6.0 - K.www)")
```

#### 4171. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32050` → after: `L31319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31319) · [Before (L32050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32050)

```diff
-         (0, AP.q)(PP, "vec3", "0.0")
+         (0, le.k)(ee, "vec3", "0.0")
```

#### 4172. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32052` → after: `L31321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31321) · [Before (L32052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32052)

```diff
-         (0, AP.q)(PP, "vec3", "1.0")
+         (0, le.k)(ee, "vec3", "1.0")
```

#### 4173. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32057` → after: `L31326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31326) · [Before (L32057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32057)

```diff
-   41769: (PP, JP, RP) => {
+   41699: (ee, Qe, je) => {
```

#### 4174. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32061` → after: `L31330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31330) · [Before (L32061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32061)

```diff
-       h: () => wP
+       i: () => re
```

#### 4175. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32063-L32067` → after: `L31332-L31336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31332-L31336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31332-L31336) · [Before (L32063-L32067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32063-L32067)

```diff
-     var AP = RP(41215),
-       fP = RP(41101),
-       sP = RP(41104),
-       SP = RP(41131),
-       GP = RP(41113);
+     var le = je(41175),
+       Me = je(41061),
+       ae = je(41069),
+       Re = je(41087),
+       ne = je(41077);
```

#### 4176. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32074` → after: `L31343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31343) · [Before (L32074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32074)

```diff
-           ...(0, fP.e)("TERRAIN_FADE"),
+           ...(0, Me.b)("TERRAIN_FADE"),
```

#### 4177. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32082` → after: `L31351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31351) · [Before (L32082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32082)

```diff
-           const RP = (0, sP.hb)(JP);
+           const je = (0, ae.V)(Qe);
```

#### 4178. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32084-L32085` → after: `L31353-L31354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31353-L31354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31353-L31354) · [Before (L32084-L32085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32084-L32085)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${(0,AP.s)(JP)}\n            `,
-             CUSTOM_FRAGMENT_MAIN_BEGIN: `\n                #ifdef ${lP}\n                if (${RP} < 255.0 / 256.0 && ${RP} < bayerDither(${(0,sP.S)(JP)}.xy)) {\n                    discard;\n                }\n                #endif\n            `,
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${(0,le.q)(Qe)}\n            `,
+             CUSTOM_FRAGMENT_MAIN_BEGIN: `\n                #ifdef ${Ye}\n                if (${je} < 255.0 / 256.0 && ${je} < bayerDither(${(0,ae.G)(Qe)}.xy)) {\n                    discard;\n                }\n                #endif\n            `,
```

#### 4179. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32093-L32096` → after: `L31362-L31365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31362-L31365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31362-L31365) · [Before (L32093-L32096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32093-L32096)

```diff
-         const JP = (0, SP.X)(PP, 1, !1),
-           RP = (0, SP.Y)(PP, 1, !1);
-         (0, SP.pb)(PP, {
-           transparencyMode: JP ? SP.q.alphaBlend : RP ? SP.q.alphaTest : SP.q.opaque
+         const Qe = (0, Re.Z)(ee, 1, !1),
+           je = (0, Re._)(ee, 1, !1);
+         (0, Re.nb)(ee, {
+           transparencyMode: Qe ? Re.o.alphaBlend : je ? Re.o.alphaTest : Re.o.opaque
```

#### 4180. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32098` → after: `L31367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31367) · [Before (L32098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32098)

```diff
-       }(0, SP.s)(PP, wP, {
+       }(0, Re.p)(ee, re, {
```

#### 4181. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32104` → after: `L31373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31373) · [Before (L32104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32104)

```diff
-   41773: (PP, JP, RP) => {
+   41708: (ee, Qe, je) => {
```

#### 4182. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32112-L32119` → after: `L31381-L31388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31381-L31388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31381-L31388) · [Before (L32112-L32119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32112-L32119)

```diff
-     var AP = RP(41215),
-       fP = RP(41237),
-       sP = RP(41243),
-       SP = RP(41101),
-       GP = RP(41199),
-       lP = RP(41104),
-       wP = RP(41131),
-       IP = RP(41113);
+     var le = je(41175),
+       Me = je(41186),
+       ae = je(41193),
+       Re = je(41061),
+       ne = je(41160),
+       Ye = je(41069),
+       re = je(41087),
+       oe = je(41077);
```

#### 4183. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32135` → after: `L31404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31404) · [Before (L32135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32135)

```diff
-         ...(0, SP.e)("TERRAIN_LIGHT"),
+         ...(0, Re.b)("TERRAIN_LIGHT"),
```

#### 4184. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32146` → after: `L31415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31415) · [Before (L32146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32146)

```diff
-         (0, fP.e)(PP, this.og.bz), PP.BLOXD_LIGHT_WORD = vP.has(RP);
+         (0, Me.e)(ee, this.CK.RN), ee.BLOXD_LIGHT_WORD = Ae.has(je);
```

#### 4185. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32148` → after: `L31417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31417) · [Before (L32148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32148)

```diff
-         sP || this.warnedMissingNormals || (this.warnedMissingNormals = !0, console.error(`Material "${this.material.name}" has the terrain directional light but a mesh with no normals; it will render without a directional term. Give the mesh normals.`)), PP.BLOXD_TERRAIN_DIRECTI … [truncated]
+         ae || this.warnedMissingNormals || (this.warnedMissingNormals = !0, console.error(`Material "${this.material.name}" has the terrain directional light but a mesh with no normals; it will render without a directional term. Give the mesh normals.`)), ee.BLOXD_TERRAIN_DIRECTI … [truncated]
```

#### 4186. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32151` → after: `L31420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31420) · [Before (L32151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32151)

```diff
-         this.og.bz && PP.push("aPackedLightLevels")
+         this.CK.RN && ee.push("aPackedLightLevels")
```

#### 4187. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32154` → after: `L31423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31423) · [Before (L32154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32154)

```diff
-         const JP = (0, GP.c)(sP.e, "both", PP);
+         const Qe = (0, ne.d)(ae.d, "both", ee);
```

#### 4188. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32156-L32157` → after: `L31425-L31426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31425-L31426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31425-L31426) · [Before (L32156-L32157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32156-L32157)

```diff
-         const RP = (0, GP.c)([...(0, AP.w)(this.dirLightCount), AP.l], "vertex", PP);
-         return (0, lP.db)(PP) ? {
+         const je = (0, ne.d)([...(0, le.C)(this.dirLightCount), le.l], "vertex", ee);
+         return (0, Ye.T)(ee) ? {
```

#### 4189. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32161` → after: `L31430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31430) · [Before (L32161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32161)

```diff
-           vertex: `${JP.vertex}\n${RP.vertex}`,
+           vertex: `${Qe.vertex}\n${je.vertex}`,
```

#### 4190. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32170` → after: `L31439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31439) · [Before (L32170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32170)

```diff
-         return (0, sP.t)(this.og) + (0, sP.v)(this.og).version
+         return (0, ae.q)(this.CK) + (0, ae.y)(this.CK).version
```

#### 4191. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32174-L32175` → after: `L31443-L31444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31443-L31444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31443-L31444) · [Before (L32174-L32175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32174-L32175)

```diff
-           CUSTOM_VERTEX_DEFINITIONS: `\n                    ${(0,AP.P)(JP)}\n                    ${(0,AP.C)(JP)}\n                `,
-           CUSTOM_VERTEX_MAIN_END: `\n                    ${(0,AP.Q)(JP)}\n                    ${(0,AP.G)(JP,this.dirLightCount)}\n                    ${(0,AP.y)(JP)}\n                `
+           CUSTOM_VERTEX_DEFINITIONS: `\n                    ${(0,le.$)(Qe)}\n                    ${(0,le.H)(Qe)}\n                `,
+           CUSTOM_VERTEX_MAIN_END: `\n                    ${(0,le.bb)(Qe)}\n                    ${(0,le.I)(Qe,this.dirLightCount)}\n                    ${(0,le.G)(Qe)}\n                `
```

#### 4192. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32177-L32179` → after: `L31446-L31448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31446-L31448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31446-L31448) · [Before (L32177-L32179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32177-L32179)

```diff
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n                    ${(0,AP.M)(JP)}\n                    ${(0,AP.C)(JP)}\n                `,
-           CUSTOM_FRAGMENT_BEFORE_FOG: (0, AP.L)(JP),
-           [(0, AP.u)(JP)]: `\n                    ${(0,AP.v)(JP)}\n                    ${(0,AP.t)(JP)}\n                `
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n                    ${(0,le.W)(Qe)}\n                    ${(0,le.H)(Qe)}\n                `,
+           CUSTOM_FRAGMENT_BEFORE_FOG: (0, le.U)(Qe),
+           [(0, le.x)(Qe)]: `\n                    ${(0,le.A)(Qe)}\n                    ${(0,le.t)(Qe)}\n                `
```

#### 4193. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32186` → after: `L31455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31455) · [Before (L32186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32186)

```diff
-       const AP = (0, sP.y)(PP.model.view);
+       const le = (0, ae.C)(ee.model.view);
```

#### 4194. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32188-L32189` → after: `L31457-L31458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31457-L31458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31457-L31458) · [Before (L32188-L32189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32188-L32189)

```diff
-         og: PP,
-         uniformWriter: new sP.i(PP),
+         CK: ee,
+         uniformWriter: new ae.h(ee),
```

#### 4195. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32191` → after: `L31460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31460) · [Before (L32191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32191)

```diff
-         unshadedLayersWriter: AP > 0 ? new sP.l((0, sP.v)(PP)) : null,
+         unshadedLayersWriter: le > 0 ? new ae.i((0, ae.y)(ee)) : null,
```

#### 4196. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32193` → after: `L31462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31462) · [Before (L32193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32193)

```diff
-         VJP: RP,
+         uQe: je,
```

#### 4197. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32200-L32201` → after: `L31469-L31470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31469-L31470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31469-L31470) · [Before (L32200-L32201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32200-L32201)

```diff
-       const RP = (0, wP.eb)(PP);
-       (0, wP.z)(RP, zP.name) || (0, wP.s)(RP, zP, pP(JP, PP)), PP.checkReadyOnlyOnce = !0, (0, wP.fb)(PP, !0)
+       const je = (0, re.fb)(ee);
+       (0, re.w)(je, fe.name) || (0, re.p)(je, fe, Ne(Qe, ee)), ee.checkReadyOnlyOnce = !0, (0, re.ib)(ee, !0)
```

#### 4198. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32204` → after: `L31473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31473) · [Before (L32204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32204)

```diff
-   41183: (PP, JP, RP) => {
+   41149: (ee, Qe, je) => {
```

#### 4199. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32206-L32207` → after: `L31475-L31476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31475-L31476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31475-L31476) · [Before (L32206-L32207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32206-L32207)

```diff
-       e: () => pP,
-       i: () => IP
+       b: () => Ne,
+       c: () => oe
```

#### 4200. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32209-L32213` → after: `L31478-L31482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31478-L31482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31478-L31482) · [Before (L32209-L32213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32209-L32213)

```diff
-     var AP = RP(41192),
-       fP = RP(41101),
-       sP = RP(41199),
-       SP = RP(41104),
-       GP = RP(41113);
+     var le = je(41158),
+       Me = je(41061),
+       ae = je(41160),
+       Re = je(41069),
+       ne = je(41077);
```

#### 4201. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32249` → after: `L31518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31518) · [Before (L32249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32249)

```diff
-       return PP > 0 ? PP / AP.d : 1
+       return ee > 0 ? ee / le.b : 1
```

#### 4202. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32253-L32256` → after: `L31522-L31525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31522-L31525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31522-L31525) · [Before (L32253-L32256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32253-L32256)

```diff
-       const JP = `floor(${(0,SP.Y)(PP,"animTick","uStripTick")} / ${(0,SP.Nb)(PP,"uStripTicksPerFrame")})`,
-         RP = (0, SP.Nb)(PP, "uStripFrames"),
-         AP = `(${JP} - ${RP} * floor(${JP} / ${RP}))`;
-       return `clamp(${AP} - ${RP} * step(${RP}, ${AP}) + ${RP} * step(${AP}, -0.5), 0.0, ${RP} - 1.0)`
+       const Qe = `floor(${(0,Re.M)(ee,"animTick","uStripTick")} / ${(0,Re.pb)(ee,"uStripTicksPerFrame")})`,
+         je = (0, Re.pb)(ee, "uStripFrames"),
+         le = `(${Qe} - ${je} * floor(${Qe} / ${je}))`;
+       return `clamp(${le} - ${je} * step(${je}, ${le}) + ${je} * step(${le}, -0.5), 0.0, ${je} - 1.0)`
```

#### 4203. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32260` → after: `L31529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31529) · [Before (L32260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32260)

```diff
-       return `clamp(${JP}, ${(0,SP.q)(PP,"vec2","0.0")}, ${(0,SP.q)(PP,"vec2","1.0 - 1.0 / 2048.0")})`
+       return `clamp(${Qe}, ${(0,Re.k)(ee,"vec2","0.0")}, ${(0,Re.k)(ee,"vec2","1.0 - 1.0 / 2048.0")})`
```

#### 4204. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32264` → after: `L31533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31533) · [Before (L32264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32264)

```diff
-       return (0, SP.q)(PP, "vec2", `${JP}.x / ${(0,SP.Nb)(PP,"uStripColumns")}`, `(${JP}.y + ${RP}) / ${(0,SP.Nb)(PP,"uStripRows")}`)
+       return (0, Re.k)(ee, "vec2", `${Qe}.x / ${(0,Re.pb)(ee,"uStripColumns")}`, `(${Qe}.y + ${je}) / ${(0,Re.pb)(ee,"uStripRows")}`)
```

#### 4205. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32271-L32272` → after: `L31540-L31541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31540-L31541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31540-L31541) · [Before (L32271-L32272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32271-L32272)

```diff
-         defines: () => (0, fP.e)("TEXTURE_STRIP"),
-         getUniforms: PP => (0, sP.c)((0, SP.db)(PP) ? wP : lP, "fragment", PP),
+         defines: () => (0, Me.b)("TEXTURE_STRIP"),
+         getUniforms: ee => (0, ae.d)((0, Re.T)(ee) ? re : Ye, "fragment", ee),
```

#### 4206. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32274` → after: `L31543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31543) · [Before (L32274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32274)

```diff
-           PP.updateFloat("uStripTick", (0, AP.f)(JP) % (this.frames * this.ticksPerFrame)), PP.updateFloat("uStripFrames", this.frames), PP.updateFloat("uStripRows", this.rows), PP.updateFloat("uStripColumns", this.columns), PP.updateFloat("uStripTicksPerFrame", this.ticksPerFram … [truncated]
+           ee.updateFloat("uStripTick", (0, le.j)(Qe) % (this.frames * this.ticksPerFrame)), ee.updateFloat("uStripFrames", this.frames), ee.updateFloat("uStripRows", this.rows), ee.updateFloat("uStripColumns", this.columns), ee.updateFloat("uStripTicksPerFrame", this.ticksPerFram … [truncated]
```

#### 4207. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32281-L32283` → after: `L31550-L31552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31550-L31552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31550-L31552) · [Before (L32281-L32283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32281-L32283)

```diff
-           const RP = (0, SP.Nb)(JP, "uStripColumns"),
-             AP = yP(JP, vP(JP, (0, SP.X)(JP, "vMainUV1")), "stripFrame"),
-             fP = `(${RP} - 1.0) * ${(0,SP.tb)(JP,"diffuseSampler",`stripUv + ${(0,SP.q)(JP,"vec2",`1.0 / ${RP}`,"0.0")}`)}.r`;
+           const je = (0, Re.pb)(Qe, "uStripColumns"),
+             le = we(Qe, Ae(Qe, (0, Re.J)(Qe, "vMainUV1")), "stripFrame"),
+             Me = `(${je} - 1.0) * ${(0,Re.db)(Qe,"diffuseSampler",`stripUv + ${(0,Re.k)(Qe,"vec2",`1.0 / ${je}`,"0.0")}`)}.r`;
```

#### 4208. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32285-L32286` → after: `L31554-L31555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31554-L31555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31554-L31555) · [Before (L32285-L32286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32285-L32286)

```diff
-             [(0, SP.F)(JP)]: `\n                ${(0,SP.C)(JP,"float","stripFrame",jP(JP))}\n                ${(0,SP.C)(JP,"vec2","stripUv",AP)}\n                baseColor = ${(0,SP.tb)(JP,"diffuseSampler","stripUv")};\n                ${(0,SP.C)(JP,"float",zP,fP)}\n            ` … [truncated]
-             CUSTOM_FRAGMENT_BEFORE_FOG: `\n                ${(0,SP.xb)(JP,"color",`mix(color.rgb, baseColor.rgb, ${zP})`)}\n            `
+             [(0, Re.x)(Qe)]: `\n                ${(0,Re.w)(Qe,"float","stripFrame",ie(Qe))}\n                ${(0,Re.w)(Qe,"vec2","stripUv",le)}\n                baseColor = ${(0,Re.db)(Qe,"diffuseSampler","stripUv")};\n                ${(0,Re.w)(Qe,"float",fe,Me)}\n            ` … [truncated]
+             CUSTOM_FRAGMENT_BEFORE_FOG: `\n                ${(0,Re.gb)(Qe,"color",`mix(color.rgb, baseColor.rgb, ${fe})`)}\n            `
```

#### 4209. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32289-L32291` → after: `L31558-L31560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31558-L31560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31558-L31560) · [Before (L32289-L32291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32289-L32291)

```diff
-         xy() {
-           const PP = SP.d.WGSL,
-             JP = (0, SP.Nb)(PP, "uStripColumns"),
+         Uw() {
+           const ee = Re.c.WGSL,
+             Qe = (0, Re.pb)(ee, "uStripColumns"),
```

#### 4210. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32293` → after: `L31562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31562) · [Before (L32293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32293)

```diff
-             AP = (0, SP.X)(PP, "vMainUV1");
+             le = (0, Re.J)(ee, "vMainUV1");
```

#### 4211. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32296-L32297` → after: `L31565-L31566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31565-L31566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31565-L31566) · [Before (L32296-L32297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32296-L32297)

```diff
-               cells: `vec2f(${JP}, ${(0,SP.Nb)(PP,"uStripRows")})`,
-               layers: [`${RP} * ${JP}`],
+               cells: `vec2f(${Qe}, ${(0,Re.pb)(ee,"uStripRows")})`,
+               layers: [`${je} * ${Qe}`],
```

#### 4212. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32299` → after: `L31568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31568) · [Before (L32299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32299)

```diff
-               levelUv: yP(PP, AP, `(${RP})`)
+               levelUv: we(ee, le, `(${je})`)
```

#### 4213. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32307` → after: `L31576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31576) · [Before (L32307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32307)

```diff
-   41250: (PP, JP, RP) => {
+   41199: (ee, Qe, je) => {
```

#### 4214. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32309-L32311` → after: `L31578-L31580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31578-L31580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31578-L31580) · [Before (L32309-L32311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32309-L32311)

```diff
-       d: () => sP,
-       h: () => AP,
-       j: () => fP,
+       b: () => ae,
+       e: () => le,
+       g: () => Me,
```

#### 4215. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32328` → after: `L31597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31597) · [Before (L32328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32328)

```diff
-         this.matrices = new Float32Array(64), this.worldMatrix = this.matrices.subarray(0, 16), this.viewMatrix = this.matrices.subarray(16, 32), this.projectionMatrix = this.matrices.subarray(32, 48), this.viewProjectionMatrix = this.matrices.subarray(48, 64), this.eye = new Flo … [truncated]
+         this.matrices = new Float32Array(64), this.worldMatrix = this.matrices.subarray(0, 16), this.viewMatrix = this.matrices.subarray(16, 32), this.projectionMatrix = this.matrices.subarray(32, 48), this.viewProjectionMatrix = this.matrices.subarray(48, 64), this.eye = new Flo … [truncated]
```

#### 4216. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32332` → after: `L31601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31601) · [Before (L32332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32332)

```diff
-   41822: (PP, JP, RP) => {
+   41780: (ee, Qe, je) => {
```

#### 4217. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32335-L32336` → after: `L31604-L31605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31604-L31605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31604-L31605) · [Before (L32335-L32336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32335-L32336)

```diff
-       e: () => vP,
-       h: () => jP
+       d: () => Ae,
+       f: () => ie
```

#### 4218. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32338` → after: `L31607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31607) · [Before (L32338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32338)

```diff
-     var AP = RP(41273);
+     var le = je(41231);
```

#### 4219. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32343` → after: `L31612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31612) · [Before (L32343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32343)

```diff
-       const lP = "position" === JP ? AP.E : AP.F;
+       const Ye = "position" === Qe ? le.A : le.B;
```

#### 4220. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32347` → after: `L31616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31616) · [Before (L32347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32347)

```diff
-           SP = GP && "position" !== JP && 0 !== fP && 1 !== fP ? 1 / fP : 1;
+           Re = ne && "position" !== Qe && 0 !== Me && 1 !== Me ? 1 / Me : 1;
```

#### 4221. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32423` → after: `L31692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31692) · [Before (L32423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32423)

```diff
-             return null !== (JP = lP(RP)[GP]) && void 0 !== JP ? JP : []
+             return null !== (Qe = Ye(je)[ne]) && void 0 !== Qe ? Qe : []
```

#### 4222. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32459` → after: `L31728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31728) · [Before (L32459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32459)

```diff
-   41427: (PP, JP, RP) => {
+   41369: (ee, Qe, je) => {
```

#### 4223. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32538` → after: `L31807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31807) · [Before (L32538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32538)

```diff
-         const [JP, RP, AP, SP] = null !== (jP = null === sP || void 0 === sP ? void 0 : sP[PP / 4]) && void 0 !== jP ? jP : [0, 0, 1, 1];
+         const [Qe, je, le, Re] = null !== (ie = null === ae || void 0 === ae ? void 0 : ae[ee / 4]) && void 0 !== ie ? ie : [0, 0, 1, 1];
```

#### 4224. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32558` → after: `L31827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31827) · [Before (L32558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32558)

```diff
-       c: () => sP,
+       d: () => ae,
```

#### 4225. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32560-L32561` → after: `L31829-L31830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31829-L31830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31829-L31830) · [Before (L32560-L32561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32560-L32561)

```diff
-       h: () => fP,
-       i: () => SP
+       k: () => Me,
+       n: () => Re
```

#### 4226. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32564` → after: `L31833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31833) · [Before (L32564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32564)

```diff
-   41265: (PP, JP, RP) => {
+   41222: (ee, Qe, je) => {
```

#### 4227. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32566-L32567` → after: `L31835-L31838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31835-L31838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31835-L31838) · [Before (L32566-L32567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32566-L32567)

```diff
-       d: () => sP,
-       h: () => gP,
+       e: () => ae,
+       f: () => Ke,
+       g: () => oe,
+       i: () => re,
```

#### 4228. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32569-L32572` → after: `L31840-L31841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31840-L31841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31840-L31841) · [Before (L32569-L32572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32569-L32572)

```diff
-       o: () => wP,
-       s: () => lP,
-       v: () => GP,
-       x: () => SP
+       m: () => ne,
+       p: () => Re
```

#### 4229. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32638` → after: `L31907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31907) · [Before (L32638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32638)

```diff
-       return (ArrayBuffer.isView(RP) ? (RP.byteOffset + AP) % 4 === 0 && fP % 4 === 0 : 12 === fP && AP % 4 === 0) ? JP : null
+       return (ArrayBuffer.isView(je) ? (je.byteOffset + le) % 4 === 0 && Me % 4 === 0 : 12 === Me && le % 4 === 0) ? Qe : null
```

#### 4230. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32694` → after: `L31963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31963) · [Before (L32694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32694)

```diff
-   41282: (PP, JP, RP) => {
+   41238: (ee, Qe, je) => {
```

#### 4231. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32698` → after: `L31966-L31969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31966-L31969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31966-L31969) · [Before (L32698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32698)

```diff
-       g: () => sP,
+       d: () => ae,
+       f: () => Ke,
+       h: () => Ae,
+       i: () => we,
```

#### 4232. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32700-L32701` → after: `L31971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31971) · [Before (L32700-L32701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32700-L32701)

```diff
-       n: () => vP,
-       q: () => yP,
+       o: () => ie,
```

#### 4233. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32703-L32704` → after: `L31973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31973) · [Before (L32703-L32704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32703-L32704)

```diff
-       s: () => jP,
-       w: () => zP
+       s: () => Re
```

#### 4234. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32706` → after: `L31975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L31975) · [Before (L32706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32706)

```diff
-     var AP = RP(41139);
+     var le = je(41099);
```

#### 4235. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32790` → after: `L32059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32059) · [Before (L32790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32790)

```diff
-       PP.live && (PP.live = !1, fP--), PP.released = !0, (0, AP.H)(PP.gpu)
+       ee.live && (ee.live = !1, Me--), ee.released = !0, (0, le.P)(ee.gpu)
```

#### 4236. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32797` → after: `L32066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32066) · [Before (L32797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32797)

```diff
-   41133: (PP, JP, RP) => {
+   41092: (ee, Qe, je) => {
```

#### 4237. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32799` → after: `L32068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32068) · [Before (L32799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32799)

```diff
-       d: () => AP
+       b: () => le
```

#### 4238. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32823` → after: `L32092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32092) · [Before (L32823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32823)

```diff
-   41137: (PP, JP, RP) => {
+   41094: (ee, Qe, je) => {
```

#### 4239. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32825` → after: `L32094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32094) · [Before (L32825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32825)

```diff
-       b: () => sP,
+       d: () => ae,
```

#### 4240. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32837` → after: `L32106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32106) · [Before (L32837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32837)

```diff
-       return null !== (JP = PP && fP.get(PP)) && void 0 !== JP ? JP : AP
+       return null !== (Qe = ee && Me.get(ee)) && void 0 !== Qe ? Qe : le
```

#### 4241. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32840` → after: `L32109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32109) · [Before (L32840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32840)

```diff
-   41131: (PP, JP, RP) => {
+   41087: (ee, Qe, je) => {
```

#### 4242. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32843-L32844` → after: `L32113-L32115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32113-L32115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32113-L32115) · [Before (L32843-L32844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32843-L32844)

```diff
-       D: () => jP,
-       H: () => NP,
+       C: () => ie,
+       G: () => Je,
+       I: () => Pe,
```

#### 4243. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32847-L32849` → after: `L32118-L32119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32118-L32119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32118-L32119) · [Before (L32847-L32849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32847-L32849)

```diff
-       O: () => pP,
-       S: () => nP,
-       U: () => HP,
+       R: () => ve,
+       T: () => pe,
```

#### 4244. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32851-L32853` → after: `L32121-L32122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32121-L32122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32121-L32122) · [Before (L32851-L32853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32851-L32853)

```diff
-       X: () => qP,
-       Y: () => eP,
-       ab: () => oP,
+       Z: () => Ie,
+       _: () => He,
```

#### 4245. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32859-L32861` → after: `L32128-L32132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32128-L32132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32128-L32132) · [Before (L32859-L32861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32859-L32861)

```diff
-       jb: () => DP,
-       k: () => lP,
-       m: () => TP,
+       ib: () => ce,
+       j: () => he,
+       lb: () => Se,
+       mb: () => ye,
+       n: () => oe,
```

#### 4246. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32864-L32865` → after: `L32135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32135) · [Before (L32864-L32865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32864-L32865)

```diff
-       pb: () => WP,
-       q: () => SP,
+       p: () => Te,
```

#### 4247. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32867-L32868` → after: `L32137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32137) · [Before (L32867-L32868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32867-L32868)

```diff
-       v: () => iP,
-       z: () => mP
+       w: () => ze
```

#### 4248. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32870-L32872` → after: `L32139-L32141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32139-L32141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32139-L32141) · [Before (L32870-L32872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32870-L32872)

```diff
-     var AP = RP(41133),
-       fP = RP(41137),
-       sP = RP(41139);
+     var le = je(41092),
+       Me = je(41094),
+       ae = je(41099);
```

#### 4249. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32940` → after: `L32209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32209) · [Before (L32940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32940)

```diff
-       AP !== RP && (RP && (0, sP.N)(RP), PP[JP] = RP, AP && (0, sP.J)(AP), PP.version++)
+       le !== je && (je && (0, ae.W)(je), ee[Qe] = je, le && (0, ae.S)(le), ee.version++)
```

#### 4250. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32956` → after: `L32225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32225) · [Before (L32956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32956)

```diff
-       const GP = null !== (RP = null === SP || void 0 === SP ? void 0 : SP.create(sP, JP)) && void 0 !== RP ? RP : AP.d.defines();
+       const ne = null !== (je = null === Re || void 0 === Re ? void 0 : Re.create(ae, Qe)) && void 0 !== je ? je : le.b.defines();
```

#### 4251. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32958` → after: `L32227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32227) · [Before (L32958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32958)

```diff
-         feature: AP.d,
+         feature: le.b,
```

#### 4252. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32970` → after: `L32239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32239) · [Before (L32970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32970)

```diff
-         for (const PP of [JP.diffuseTexture, JP.opacityTexture, JP.emissiveTexture, JP.reflectionTexture]) PP && ((0, sP.N)(PP), fP.push(PP));
+         for (const ee of [Qe.diffuseTexture, Qe.opacityTexture, Qe.emissiveTexture, Qe.reflectionTexture]) ee && ((0, ae.W)(ee), Me.push(ee));
```

#### 4253. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32976` → after: `L32245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32245) · [Before (L32976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32976)

```diff
-           if ("diffuseTexture" === fP || "opacityTexture" === fP || "emissiveTexture" === fP || "reflectionTexture" === fP) DP(PP, fP, null !== (SP = sP) && void 0 !== SP ? SP : null);
+           if ("diffuseTexture" === Me || "opacityTexture" === Me || "emissiveTexture" === Me || "reflectionTexture" === Me) Se(ee, Me, null !== (Re = ae) && void 0 !== Re ? Re : null);
```

#### 4254. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32981` → after: `L32250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32250) · [Before (L32981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L32981)

```diff
-         for (const PP of fP)(0, sP.J)(PP)
+         for (const ee of Me)(0, ae.S)(ee)
```

#### 4255. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33024` → after: `L32293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32293) · [Before (L33024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33024)

```diff
-       --PP.refs > 0 || (wP--, (0, sP.H)(PP.gpu), DP(PP, "diffuseTexture", null), DP(PP, "opacityTexture", null), DP(PP, "emissiveTexture", null), DP(PP, "reflectionTexture", null), PP.mirror && (gP.delete(PP.mirror), PP.mirror = null))
+       --ee.refs > 0 || (re--, (0, ae.P)(ee.gpu), Se(ee, "diffuseTexture", null), Se(ee, "opacityTexture", null), Se(ee, "emissiveTexture", null), Se(ee, "reflectionTexture", null), ee.mirror && (Ke.delete(ee.mirror), ee.mirror = null))
```

#### 4256. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33059` → after: `L32328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32328) · [Before (L33059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33059)

```diff
-   41139: (PP, JP, RP) => {
+   41099: (ee, Qe, je) => {
```

#### 4257. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33061-L33064` → after: `L32330-L32332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32330-L32332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32330-L32332) · [Before (L33061-L33064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33061-L33064)

```diff
-       A: () => LP,
-       C: () => OP,
-       E: () => oP,
-       H: () => XP,
+       D: () => Pe,
+       G: () => Ge,
+       I: () => me,
```

#### 4258. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33068` → after: `L32335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32335) · [Before (L33068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33068)

```diff
-       R: () => aP,
+       P: () => Ue,
```

#### 4259. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33070` → after: `L32337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32337) · [Before (L33070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33070)

```diff
-       U: () => ZP,
+       T: () => Se,
```

#### 4260. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33072` → after: `L32339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32339) · [Before (L33072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33072)

```diff
-       b: () => SP,
+       _: () => Fe,
```

#### 4261. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33074` → after: `L32341-L32344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32341-L32344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32341-L32344) · [Before (L33074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33074)

```diff
-       d: () => sP,
+       cb: () => Te,
+       fb: () => ce,
+       g: () => Me,
+       gb: () => ve,
```

#### 4262. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33081` → after: `L32349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32349) · [Before (L33081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33081)

```diff
-       r: () => GP,
+       t: () => Ne,
```

#### 4263. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33083` → after: `L32351-L32352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32351-L32352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32351-L32352) · [Before (L33083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33083)

```diff
-       y: () => hP
+       x: () => Ye,
+       z: () => ne
```

#### 4264. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33085` → after: `L32354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32354) · [Before (L33085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33085)

```diff
-     var AP = RP(41137);
+     var le = je(41094);
```

#### 4265. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33137-L33138` → after: `L32406-L32407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32406-L32407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32406-L32407) · [Before (L33137-L33138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33137-L33138)

```diff
-         wrapU: null !== (RP = yP.wrapU) && void 0 !== RP ? RP : wP,
-         wrapV: null !== (fP = yP.wrapV) && void 0 !== fP ? fP : wP,
+         wrapU: null !== (je = we.wrapU) && void 0 !== je ? je : re,
+         wrapV: null !== (Me = we.wrapV) && void 0 !== Me ? Me : re,
```

#### 4266. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33197` → after: `L32466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32466) · [Before (L33197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33197)

```diff
-       return JP instanceof Error ? JP : new Error(PP || "Failed to load texture")
+       return Qe instanceof Error ? Qe : new Error(ee || "Failed to load texture")
```

#### 4267. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33216` → after: `L32485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32485) · [Before (L33216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33216)

```diff
-       return null !== (JP = null === (RP = TP) || void 0 === RP ? void 0 : RP.loaded(PP)) && void 0 !== JP ? JP : null
+       return null !== (Qe = null === (je = he) || void 0 === je ? void 0 : je.loaded(ee)) && void 0 !== Qe ? Qe : null
```

#### 4268. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33253` → after: `L32522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32522) · [Before (L33253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33253)

```diff
-   41273: (PP, JP, RP) => {
+   41231: (ee, Qe, je) => {
```

#### 4269. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33456-L33457` → after: `L32725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32725) · [Before (L33456-L33457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33456-L33457)

```diff
-       E: () => wP,
-       F: () => IP,
+       B: () => oe,
```

#### 4270. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33469` → after: `L32738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32738) · [Before (L33469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33469)

```diff
-   41259: (PP, JP, RP) => {
+   41218: (ee, Qe, je) => {
```

#### 4271. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33472-L33474` → after: `L32741-L32743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32741-L32743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32741-L32743) · [Before (L33472-L33474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33472-L33474)

```diff
-       g: () => GP,
-       j: () => lP,
-       m: () => wP
+       h: () => ne,
+       k: () => Ye,
+       n: () => re
```

#### 4272. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33476-L33478` → after: `L32745-L32747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32745-L32747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32745-L32747) · [Before (L33476-L33478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33476-L33478)

```diff
-     var AP = RP(41265),
-       fP = RP(41273),
-       sP = RP(41279);
+     var le = je(41222),
+       Me = je(41231),
+       ae = je(41233);
```

#### 4273. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33488` → after: `L32757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32757) · [Before (L33488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33488)

```diff
-         this.owner = PP, this.geometry = JP, this.Dp = RP, this.materials = AP, this.gpu = []
+         this.owner = ee, this.geometry = Qe, this.tN = je, this.materials = le, this.gpu = []
```

#### 4274. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33493` → after: `L32762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32762) · [Before (L33493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33493)

```diff
-         this.model = void 0, this.position = void 0, this.count = 0, this.Dp = new Int32Array(2), this.boxes = new Float64Array(6)
+         this.model = void 0, this.position = void 0, this.count = 0, this.tN = new Int32Array(2), this.boxes = new Float64Array(6)
```

#### 4275. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33496` → after: `L32765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32765) · [Before (L33496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33496)

```diff
-         this.count = PP, this.Dp.length < 2 * PP && (this.Dp = new Int32Array(2 * PP), this.boxes = new Float64Array(6 * PP))
+         this.count = ee, this.tN.length < 2 * ee && (this.tN = new Int32Array(2 * ee), this.boxes = new Float64Array(6 * ee))
```

#### 4276. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33507` → after: `L32776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32776) · [Before (L33507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33507)

```diff
-         this.flags.length < SP && (this.layer = (0, sP.l)(this.layer, SP), this.flags = (0, sP.l)(this.flags, SP), this.version = (0, sP.l)(this.version, SP), this.radius = (0, sP.l)(this.radius, SP), this.visibility = (0, sP.l)(this.visibility, SP), this.sphere = (0, sP.l)(this. … [truncated]
+         this.flags.length < Re && (this.layer = (0, ae.j)(this.layer, Re), this.flags = (0, ae.j)(this.flags, Re), this.version = (0, ae.j)(this.version, Re), this.radius = (0, ae.j)(this.radius, Re), this.visibility = (0, ae.j)(this.visibility, Re), this.sphere = (0, ae.j)(this. … [truncated]
```

#### 4277. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33528` → after: `L32797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32797) · [Before (L33528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33528)

```diff
-         this.looseIndex.length < this.nodes.capacity && (this.loose = (0, sP.l)(this.loose, this.nodes.capacity), this.looseIndex = (0, sP.l)(this.looseIndex, this.nodes.capacity));
+         this.looseIndex.length < this.nodes.capacity && (this.loose = (0, ae.j)(this.loose, this.nodes.capacity), this.looseIndex = (0, ae.j)(this.looseIndex, this.nodes.capacity));
```

#### 4278. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33544` → after: `L32813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32813) · [Before (L33544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33544)

```diff
-           rg: RP,
+           JK: je,
```

#### 4279. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33546` → after: `L32815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32815) · [Before (L33546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33546)

```diff
-           dg: fP
+           dK: Me
```

#### 4280. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33548` → after: `L32817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32817) · [Before (L33548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33548)

```diff
-         if (0 === (this.nodes.flags[PP] & sP.f.mesh) || 0 === AP[PP] || RP[lP] * RP[lP + 1] * RP[lP + 2] === 0 || 0 === (GP & SP.isVisible) || !(this.visibility[PP] > 0)) return !1;
+         if (0 === (this.nodes.flags[ee] & ae.g.mesh) || 0 === le[ee] || je[Ye] * je[Ye + 1] * je[Ye + 2] === 0 || 0 === (ne & Re.isVisible) || !(this.visibility[ee] > 0)) return !1;
```

#### 4281. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33570` → after: `L32839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32839) · [Before (L33570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33570)

```diff
-           rg: GP,
+           JK: ne,
```

#### 4282. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33575` → after: `L32844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32844) · [Before (L33575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33575)

```diff
-           if (0 === (wP[SP] & sP.f.mesh) || (RP[SP] & IP) !== IP || 0 === lP[SP] || Number.isNaN(AP[SP])) continue;
+           if (0 === (re[Re] & ae.g.mesh) || (je[Re] & oe) !== oe || 0 === Ye[Re] || Number.isNaN(le[Re])) continue;
```

#### 4283. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33594` → after: `L32863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32863) · [Before (L33594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33594)

```diff
-         const JP = sP.f.mesh | sP.f.enabled;
+         const Qe = ae.g.mesh | ae.g.enabled;
```

#### 4284. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33604` → after: `L32873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32873) · [Before (L33604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33604)

```diff
-         if (this.nodes.worldNow(PP, sP, lP), (0, fP.i)(lP, 0, wP), (0, fP.E)(JP, 0, wP, IP, 0), (0, fP.F)(JP, 3, wP, IP, 3), IP[6] = JP[6], (0, AP.x)(IP), !(0, AP.v)(IP, this.sphere, 4 * PP) || !(0, AP.s)(IP, this.box, 6 * PP)) return -1;
+         if (this.nodes.worldNow(ee, ae, Ye), (0, Me.j)(Ye, 0, re), (0, Me.A)(Qe, 0, re, oe, 0), (0, Me.B)(Qe, 3, re, oe, 3), oe[6] = Qe[6], (0, le.p)(oe), !(0, le.m)(oe, this.sphere, 4 * ee) || !(0, le.l)(oe, this.box, 6 * ee)) return -1;
```

#### 4285. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33607-L33608` → after: `L32876-L32877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32876-L32877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32876-L32877) · [Before (L33607-L33608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33607-L33608)

```diff
-           if (SP.count > 1 && !(0, AP.s)(IP, SP.boxes, 6 * fP)) continue;
-           const PP = (0, AP.l)(SP.model, SP.position, IP, RP, SP.Dp[2 * fP], SP.Dp[2 * fP + 1]); - 1 !== PP && (-1 === jP || PP < jP) && (jP = PP)
+           if (Re.count > 1 && !(0, le.l)(oe, Re.boxes, 6 * Me)) continue;
+           const ee = (0, le.g)(Re.model, Re.position, oe, je, Re.tN[2 * Me], Re.tN[2 * Me + 1]); - 1 !== ee && (-1 === ie || ee < ie) && (ie = ee)
```

#### 4286. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33611` → after: `L32880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32880) · [Before (L33611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33611)

```diff
-         (0, fP.E)(IP, 0, lP, gP, 0), gP[3] = IP[3] * jP, gP[4] = IP[4] * jP, gP[5] = IP[5] * jP, (0, fP.F)(gP, 3, lP, GP, 0), GP[0] += gP[0], GP[1] += gP[1], GP[2] += gP[2];
+         (0, Me.A)(oe, 0, Ye, Ke, 0), Ke[3] = oe[3] * ie, Ke[4] = oe[4] * ie, Ke[5] = oe[5] * ie, (0, Me.B)(Ke, 3, Ye, ne, 0), ne[0] += Ke[0], ne[1] += Ke[1], ne[2] += Ke[2];
```

#### 4287. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33621` → after: `L32890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32890) · [Before (L33621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33621)

```diff
-         const AP = RP ? this.flags[PP] | JP : this.flags[PP] & ~JP;
+         const le = je ? this.flags[ee] | Qe : this.flags[ee] & ~Qe;
```

#### 4288. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33627` → after: `L32896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32896) · [Before (L33627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33627)

```diff
-         for (let RP = 0; RP < PP.length; RP++) 0 !== (PP[RP] & sP.f.mesh) && JP++;
+         for (let je = 0; je < ee.length; je++) 0 !== (ee[je] & ae.g.mesh) && Qe++;
```

#### 4289. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33632` → after: `L32901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32901) · [Before (L33632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33632)

```diff
-   41279: (PP, JP, RP) => {
+   41233: (ee, Qe, je) => {
```

#### 4290. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33634-L33635` → after: `L32903-L32904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32903-L32904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32903-L32904) · [Before (L33634-L33635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33634-L33635)

```diff
-       b: () => fP,
-       f: () => sP,
+       c: () => Me,
+       g: () => ae,
```

#### 4291. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33637` → after: `L32906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32906) · [Before (L33637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33637)

```diff
-       l: () => lP
+       j: () => Ye
```

#### 4292. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33639` → after: `L32908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32908) · [Before (L33639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33639)

```diff
-     var AP = RP(41273);
+     var le = je(41231);
```

#### 4293. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33657` → after: `L32926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32926) · [Before (L33657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33657)

```diff
-         this.capacity = 0, this.liveCount = 0, this.parent = new Int32Array(0), this.position = new Float64Array(0), this.rotation = new Float64Array(0), this.rg = new Float64Array(0), this.dg = new Float32Array(0), this.flags = new Uint8Array(0), this.billboard = new Uint8Array( … [truncated]
+         this.capacity = 0, this.liveCount = 0, this.parent = new Int32Array(0), this.position = new Float64Array(0), this.rotation = new Float64Array(0), this.JK = new Float64Array(0), this.dK = new Float32Array(0), this.flags = new Uint8Array(0), this.billboard = new Uint8Array( … [truncated]
```

#### 4294. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33661` → after: `L32930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32930) · [Before (L33661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33661)

```diff
-         return this.freeCount > 0 ? PP = this.free[--this.freeCount] : (this.rows === this.capacity && this.grow(Math.max(16, 2 * this.capacity)), PP = this.rows++), this.parent[PP] = JP, this.position.fill(0, 3 * PP, 3 * PP + 3), this.rotation.set(SP, 4 * PP), this.rg.fill(1, 3  … [truncated]
+         return this.freeCount > 0 ? ee = this.free[--this.freeCount] : (this.rows === this.capacity && this.grow(Math.max(16, 2 * this.capacity)), ee = this.rows++), this.parent[ee] = Qe, this.position.fill(0, 3 * ee, 3 * ee + 3), this.rotation.set(Re, 4 * ee), this.JK.fill(1, 3  … [truncated]
```

#### 4295. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33664` → after: `L32933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32933) · [Before (L33664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33664)

```diff
-         0 !== (this.flags[PP] & sP.live) && (this.flags[PP] = 0, this.sources[PP] = null, this.enabled[PP] = 0, this.Yy[this.disposedCount + this.pendingCount++] = PP, this.orderStale = !0, this.liveCount--)
+         0 !== (this.flags[ee] & ae.live) && (this.flags[ee] = 0, this.sources[ee] = null, this.enabled[ee] = 0, this.sw[this.disposedCount + this.pendingCount++] = ee, this.orderStale = !0, this.liveCount--)
```

#### 4296. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33667` → after: `L32936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32936) · [Before (L33667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33667)

```diff
-         this.parent[PP] = JP, this.Ey[PP] = 1, this.orderStale = !0
+         this.parent[ee] = Qe, this.Rf[ee] = 1, this.orderStale = !0
```

#### 4297. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33671` → after: `L32940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32940) · [Before (L33671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33671)

```diff
-         this.position[fP] = JP, this.position[fP + 1] = RP, this.position[fP + 2] = AP, this.Ey[PP] = 1
+         this.position[Me] = Qe, this.position[Me + 1] = je, this.position[Me + 2] = le, this.Rf[ee] = 1
```

#### 4298. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33675` → after: `L32944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32944) · [Before (L33675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33675)

```diff
-         this.rotation[sP] = JP, this.rotation[sP + 1] = RP, this.rotation[sP + 2] = AP, this.rotation[sP + 3] = fP, this.Ey[PP] = 1
+         this.rotation[ae] = Qe, this.rotation[ae + 1] = je, this.rotation[ae + 2] = le, this.rotation[ae + 3] = Me, this.Rf[ee] = 1
```

#### 4299. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33679` → after: `L32948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32948) · [Before (L33679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33679)

```diff
-         sP[0] = RP, sP[1] = JP, sP[2] = fP, (0, AP.v)(sP, 0, this.rotation, 4 * PP), this.Ey[PP] = 1
+         ae[0] = je, ae[1] = Qe, ae[2] = Me, (0, le.r)(ae, 0, this.rotation, 4 * ee), this.Rf[ee] = 1
```

#### 4300. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33683` → after: `L32952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32952) · [Before (L33683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33683)

```diff
-         this.rg[fP] = JP, this.rg[fP + 1] = RP, this.rg[fP + 2] = AP, this.Ey[PP] = 1
+         this.JK[Me] = Qe, this.JK[Me + 1] = je, this.JK[Me + 2] = le, this.Rf[ee] = 1
```

#### 4301. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33689` → after: `L32958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32958) · [Before (L33689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33689)

```diff
-         this.billboard[PP] = JP, this.Ey[PP] = 1
+         this.billboard[ee] = Qe, this.Rf[ee] = 1
```

#### 4302. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33692` → after: `L32961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32961) · [Before (L33692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33692)

```diff
-         this.setFlag(PP, sP.infiniteDistance, JP), this.Ey[PP] = 1
+         this.setFlag(ee, ae.infiniteDistance, Qe), this.Rf[ee] = 1
```

#### 4303. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33698` → after: `L32967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32967) · [Before (L33698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33698)

```diff
-         this.sources[PP] = JP, this.setFlag(PP, sP.copied, null !== JP), this.Ey[PP] = 1
+         this.sources[ee] = Qe, this.setFlag(ee, ae.copied, null !== Qe), this.Rf[ee] = 1
```

#### 4304. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33703-L33704` → after: `L32972-L32973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32972-L32973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32972-L32973) · [Before (L33703-L33704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33703-L33704)

```diff
-         for (let fP = 0; fP < this.disposedCount; fP++) this.free[this.freeCount++] = this.Yy[fP];
-         this.Yy.copyWithin(0, this.disposedCount, this.disposedCount + this.pendingCount), this.disposedCount = this.pendingCount, this.pendingCount = 0, this.orderStale && this.sortParentsFirst(), this.cameraBillboards(JP);
+         for (let Me = 0; Me < this.disposedCount; Me++) this.free[this.freeCount++] = this.sw[Me];
+         this.sw.copyWithin(0, this.disposedCount, this.disposedCount + this.pendingCount), this.disposedCount = this.pendingCount, this.pendingCount = 0, this.orderStale && this.sortParentsFirst(), this.cameraBillboards(Qe);
```

#### 4305. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33710` → after: `L32979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32979) · [Before (L33710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33710)

```diff
-           Ey: lP,
+           Rf: Ye,
```

#### 4306. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33723` → after: `L32992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32992) · [Before (L33723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33723)

```diff
-           0 === lP[PP] && !xP && (vP < 0 || IP[PP] === wP[vP]) || (lP[PP] = 0, vP >= 0 && (IP[PP] = wP[vP]), pP ? this.out.set(this.sources[PP]) : this.computeWorld(PP, vP, zP, JP, this.dg, 16 * vP), this.storeWorld(PP) && wP[PP]++)
+           0 === Ye[ee] && !Pe && (Ae < 0 || oe[ee] === re[Ae]) || (Ye[ee] = 0, Ae >= 0 && (oe[ee] = re[Ae]), Ne ? this.out.set(this.sources[ee]) : this.computeWorld(ee, Ae, fe, Qe, this.dK, 16 * Ae), this.storeWorld(ee) && re[ee]++)
```

#### 4307. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33727` → after: `L32996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32996) · [Before (L33727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33727)

```diff
-         this.flags[PP] = RP ? this.flags[PP] | JP : this.flags[PP] & ~JP
+         this.flags[ee] = je ? this.flags[ee] | Qe : this.flags[ee] & ~Qe
```

#### 4308. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33730` → after: `L32999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L32999) · [Before (L33730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33730)

```diff
-         this.capacity = PP, this.parent = lP(this.parent, PP), this.position = lP(this.position, 3 * PP), this.rotation = lP(this.rotation, 4 * PP), this.rg = lP(this.rg, 3 * PP), this.dg = lP(this.dg, 16 * PP), this.worldBits = new Uint32Array(this.dg.buffer), this.flags = lP(th … [truncated]
+         this.capacity = ee, this.parent = Ye(this.parent, ee), this.position = Ye(this.position, 3 * ee), this.rotation = Ye(this.rotation, 4 * ee), this.JK = Ye(this.JK, 3 * ee), this.dK = Ye(this.dK, 16 * ee), this.worldBits = new Uint32Array(this.dK.buffer), this.flags = Ye(th … [truncated]
```

#### 4309. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33736` → after: `L33005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L33005) · [Before (L33736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33736)

```diff
-           Ey: RP,
+           Rf: je,
```

#### 4310. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33761` → after: `L33030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L33030) · [Before (L33761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33761)

```diff
-         JP.set(PP.viewMatrix), JP[12] = 0, JP[13] = 0, JP[14] = 0, (0, AP.i)(JP, 0, RP), (0, AP.z)(RP, this.scale, this.facing, fP), sP[0] = 0, (0, AP.h)(fP, sP, 1), sP[2] = 0, (0, AP.v)(sP, 0, fP, 0), (0, AP.w)(fP, this.billboardY)
+         Qe.set(ee.viewMatrix), Qe[12] = 0, Qe[13] = 0, Qe[14] = 0, (0, le.j)(Qe, 0, je), (0, le.v)(je, this.scale, this.facing, Me), ae[0] = 0, (0, le.h)(Me, ae, 1), ae[2] = 0, (0, le.r)(ae, 0, Me, 0), (0, le.s)(Me, this.billboardY)
```

#### 4311. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33767` → after: `L33036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L33036) · [Before (L33767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33767)

```diff
-           Ey: SP,
+           Rf: Re,
```

#### 4312. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33774` → after: `L33043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L33043) · [Before (L33774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33774)

```diff
-           const JP = this.dg,
+           const Qe = this.dK,
```

#### 4313. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33781` → after: `L33050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L33050) · [Before (L33781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33781)

```diff
-             0 !== (fP[PP] & sP.copied) ? this.out.set(this.sources[PP]) : this.computeWorld(PP, SP, this.billboard[PP], JP, IP === wP ? this.dg : RP, IP === wP ? 16 * SP : 0), RP.set(this.out)
+             0 !== (Me[ee] & ae.copied) ? this.out.set(this.sources[ee]) : this.computeWorld(ee, Re, this.billboard[ee], Qe, oe === re ? this.dK : je, oe === re ? 16 * Re : 0), je.set(this.out)
```

#### 4314. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33794` → after: `L33063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L33063) · [Before (L33794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33794)

```diff
-         }(0, AP.e)(this.rg, gP, this.rotation, 4 * PP, jP, vP, JP < 0 ? wP : IP), JP >= 0 && (RP === fP.none ? (0, AP.n)(IP, GP, lP, wP) : ((0, AP.A)(GP, lP, this.scale, this.inverse, this.parentPart), (0, AP.n)(IP, this.parentPart, 0, wP))), RP === fP.all ? this.turn(this.billbo … [truncated]
+         }(0, le.e)(this.JK, Ke, this.rotation, 4 * ee, ie, Ae, Qe < 0 ? re : oe), Qe >= 0 && (je === Me.none ? (0, le.n)(oe, ne, Ye, re) : ((0, le.z)(ne, Ye, this.scale, this.inverse, this.parentPart), (0, le.n)(oe, this.parentPart, 0, re))), je === Me.all ? this.turn(this.billbo … [truncated]
```

#### 4315. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33805` → after: `L33074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L33074) · [Before (L33805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33805)

```diff
-         (0, AP.i)(this.out, 0, JP);
+         (0, le.j)(this.out, 0, Qe);
```

#### 4316. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33819` → after: `L33088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L33088) · [Before (L33819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33819)

```diff
-         gP[0] = -Math.atan2(lP, Math.sqrt(GP * GP + wP * wP)), gP[1] = -Math.atan2(wP, GP) + Math.PI / 2, (0, AP.v)(gP, 0, this.quaternion, 0), (0, AP.w)(this.quaternion, this.facing), this.turn(this.facing)
+         Ke[0] = -Math.atan2(Ye, Math.sqrt(ne * ne + re * re)), Ke[1] = -Math.atan2(re, ne) + Math.PI / 2, (0, le.r)(Ke, 0, this.quaternion, 0), (0, le.s)(this.quaternion, this.facing), this.turn(this.facing)
```

#### 4317. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33827` → after: `L33096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L33096) · [Before (L33827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33827)

```diff
-           if (JP[AP + fP] !== RP[fP]) return this.dg.set(this.out, AP), !0;
+           if (Qe[le + Me] !== je[Me]) return this.dK.set(this.out, le), !0;
```

#### 4318. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33837` → after: `L33106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L33106) · [Before (L33837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33837)

```diff
-   41159: (PP, JP, RP) => {
+   41128: (ee, Qe, je) => {
```

#### 4319. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33839-L33840` → after: `L33108-L33109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33108-L33109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L33108-L33109) · [Before (L33839-L33840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33839-L33840)

```diff
-       e: () => fP,
-       h: () => sP
+       b: () => Me,
+       d: () => ae
```

#### 4320. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33853` → after: `L33122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L33122) · [Before (L33853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33853)

```diff
-   42143: (PP, JP, RP) => {
+   42075: (ee, Qe, je) => {
```

#### 4321. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33855` → after: `L33124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L33124) · [Before (L33855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L33855)

```diff
-       e: () => lP,
+       b: () => Ye,
```
