# Changed — Bundle Modifications Report (Part 011 / 168)

- **Updated at**: `2026-12-10T21:20 JST`
- **Part**: `11 / 168` (**421** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (hvkwon.28d2233f → usu52f.2792ba6c · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (5002 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 3919. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30573` → after: `L30002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30002) · [Before (L30573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30573)

```diff
-           this.Qd.emit("removingTerrainMesh", NN), eN.removeChunkMesh(NN), NN.dispose()
+           this.YZ.emit("removingTerrainMesh", ss), Gs.removeChunkMesh(ss), ss.dispose()
```

#### 3920. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30577-L30578` → after: `L30006-L30007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30006-L30007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30006-L30007) · [Before (L30577-L30578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30577-L30578)

```diff
-         const eN = NN.Aj;
-         if (nN.length !== eN.length) return console.warn(`Light-only update submesh count mismatch: ${nN.length} light arrays vs ${eN.length} meshes`), !1;
+         const Gs = ss.Eq;
+         if (ws.length !== Gs.length) return console.warn(`Light-only update submesh count mismatch: ${ws.length} light arrays vs ${Gs.length} meshes`), !1;
```

#### 3921. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30583` → after: `L30012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30012) · [Before (L30583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30583)

```diff
-           if (HN.length !== FN) return console.warn(`Light-only update vertex count mismatch on submesh ${KN}: ${HN.length} vs ${FN}`), !1;
+           if (bs.length !== os) return console.warn(`Light-only update vertex count mismatch on submesh ${Ks}: ${bs.length} vs ${os}`), !1;
```

#### 3922. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30585` → after: `L30014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30014) · [Before (L30585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30585)

```diff
-           if (NN instanceof BN) HN.length > 0 && (null === (tN = this.Qd.Ir.Rj) || void 0 === tN || null === (ON = tN.terrain) || void 0 === ON || ON.setChunkMeshLight(NN, (0, rN.h)(HN)));
+           if (ss instanceof qs) bs.length > 0 && (null === (us = this.YZ.Vo.Mx) || void 0 === us || null === (ns = us.terrain) || void 0 === ns || ns.setChunkMeshLight(ss, (0, Us.g)(bs)));
```

#### 3923. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30588` → after: `L30017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30017) · [Before (L30588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30588)

```diff
-             const nN = (0, rN.c)(HN),
+             const ws = (0, Us.b)(bs),
```

#### 3924. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30590` → after: `L30019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30019) · [Before (L30590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30590)

```diff
-             eN && eN.isUpdatable() ? eN.updateDirectly(nN, 0) : NN.setVerticesData("aPackedLightLevels", nN, !0, 1), this.meshBuilder.releaseCpuCopies(NN), null === (VN = this.Qd.Ir.Rj) || void 0 === VN || null === (uN = VN.terrain) || void 0 === uN || uN.setChunkMeshLight(NN, (0 … [truncated]
+             Gs && Gs.isUpdatable() ? Gs.updateDirectly(ws, 0) : ss.setVerticesData("aPackedLightLevels", ws, !0, 1), this.meshBuilder.releaseCpuCopies(ss), null === (cs = this.YZ.Vo.Mx) || void 0 === cs || null === (Es = cs.terrain) || void 0 === Es || Es.setChunkMeshLight(ss, (0 … [truncated]
```

#### 3925. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30596` → after: `L30025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30025) · [Before (L30596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30596)

```diff
-         return this.Qd.Ir.NT && !NN.oB && !(0, KN.I)(NN.pB, NN.j, nN)
+         return this.YZ.Vo.Jq && !ss.OP && !(0, Ks.z)(ss.HP, ss.j, ws)
```

#### 3926. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30599` → after: `L30028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30028) · [Before (L30599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30599)

```diff
-         this.providedLightEligible(NN, this.Qd.ar.UB(NN.i, NN.k)) && (NN.eT = !0, this.storeAndPropagateLight(NN, nN, eN, !0), NN.nT = !0)
+         this.providedLightEligible(ss, this.YZ.Xo.RP(ss.i, ss.k)) && (ss.jq = !0, this.storeAndPropagateLight(ss, ws, Gs, !0), ss.Kq = !0)
```

#### 3927. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30603-L30605` → after: `L30032-L30034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30032-L30034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30032-L30034) · [Before (L30603-L30605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30603-L30605)

```diff
-         const ON = NN.CB,
-           VN = NN.vB;
-         if ((0, uN.s)(NN, nN, eN), !NN.oB) {
+         const ns = ss.eP,
+           cs = ss.TP;
+         if ((0, Es.n)(ss, ws, Gs), !ss.OP) {
```

#### 3928. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30609` → after: `L30038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30038) · [Before (L30609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30609)

```diff
-             const [eN, ON, VN] = KN.g[nN], FN = NN.kB.get(eN, ON, VN);
+             const [Gs, ns, cs] = Ks.e[ws], os = ss.tP.get(Gs, ns, cs);
```

#### 3929. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30612-L30613` → after: `L30041-L30042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30041-L30042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30041-L30042) · [Before (L30612-L30613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30612-L30613)

```diff
-             FN.LT > 0 && (FN.Dj ? this.Qd.ar.pj(FN) : fN = !0);
-             const rN = !tN && FN.nT;
+             os.lq > 0 && (os.Sx ? this.YZ.Xo.tx(os) : Zs = !0);
+             const Us = !us && os.Kq;
```

#### 3930. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30617` → after: `L30046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30046) · [Before (L30617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30617)

```diff
-             const FN = (0, KN.w)(NN.size, ON, VN, nN, eN, uN);
+             const os = (0, Ks.r)(ss.size, ns, cs, ws, Gs, Es);
```

#### 3931. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30621` → after: `L30050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30050) · [Before (L30621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30621)

```diff
-               eN && (tN || this.invalidateProvidedLightFrom(NN, eN), eN.LT > 0 && (eN.Dj = !0, NN.jj && (eN.jj = !0), this.Qd.ar.pj(eN, NN.jj)))
+               Gs && (us || this.invalidateProvidedLightFrom(ss, Gs), Gs.lq > 0 && (Gs.Sx = !0, ss.qx && (Gs.qx = !0), this.YZ.Xo.tx(Gs, ss.qx)))
```

#### 3932. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30625-L30626` → after: `L30054-L30055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30054-L30055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30054-L30055) · [Before (L30625-L30626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30625-L30626)

```diff
-         const HN = (0, KN.O)(NN.size, KN.m, ON, VN, nN, eN);
-         this.requeueSkySeedReaders(NN, HN, !tN, !NN.Dj), ON && (0, uN.u)(ON), this.Qd.Wj.zj(NN)
+         const bs = (0, Ks.H)(ss.size, Ks.i, ns, cs, ws, Gs);
+         this.requeueSkySeedReaders(ss, bs, !us, !ss.Sx), ns && (0, Es.r)(ns), this.YZ.uq.nq(ss)
```

#### 3933. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30629` → after: `L30058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30058) · [Before (L30629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30629)

```diff
-         nN.nT = !1, NN.eT || (nN.eT = !1)
+         ws.Kq = !1, ss.jq || (ws.jq = !1)
```

#### 3934. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30635-L30636` → after: `L30064-L30065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30064-L30065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30064-L30065) · [Before (L30635-L30636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30635-L30636)

```diff
-               const tN = nN >> 3 * (VN + 1) + eN + 1 & 1 ? NN.kB.get(VN, -1, eN) : null;
-               null !== tN && void 0 !== tN && tN.nT && this.invalidateProvidedLightFrom(NN, tN)
+               const us = ws >> 3 * (cs + 1) + Gs + 1 & 1 ? ss.tP.get(cs, -1, Gs) : null;
+               null !== us && void 0 !== us && us.Kq && this.invalidateProvidedLightFrom(ss, us)
```

#### 3935. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30639` → after: `L30068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30068) · [Before (L30639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30639)

```diff
-         if (ON && (nN = KN.e), nN)
+         if (ns && (ws = Ks.d), ws)
```

#### 3936. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30645-L30646` → after: `L30074-L30075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30074-L30075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30074-L30075) · [Before (L30645-L30646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30645-L30646)

```diff
-                 const ON = NN.kB.get(eN, -1, tN);
-                 ON && 0 !== ON.LT && !ON.Dj && (ON.fj ? this.skySeedRecheck.add(ON) : this.skySeedStale(ON, NN) && (ON.Dj = !0, this.Qd.ar.pj(ON)))
+                 const ns = ss.tP.get(Gs, -1, us);
+                 ns && 0 !== ns.lq && !ns.Sx && (ns.bx ? this.skySeedRecheck.add(ns) : this.skySeedStale(ns, ss) && (ns.Sx = !0, this.YZ.Xo.tx(ns)))
```

#### 3937. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30655` → after: `L30084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30084) · [Before (L30655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30655)

```diff
-         this.skySeedRecheck.delete(NN), nN && (this.checkHeldSkySeedReaders(NN), eN && this.skySeedStale(NN, null) && (NN.Dj = !0, this.Qd.ar.pj(NN)))
+         this.skySeedRecheck.delete(ss), ws && (this.checkHeldSkySeedReaders(ss), Gs && this.skySeedStale(ss, null) && (ss.Sx = !0, this.YZ.Xo.tx(ss)))
```

#### 3938. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30658` → after: `L30087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30087) · [Before (L30658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30658)

```diff
-         this.requeueSkySeedReaders(NN, KN.e, !1, !NN.Dj)
+         this.requeueSkySeedReaders(ss, Ks.d, !1, !ss.Sx)
```

#### 3939. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30661-L30662` → after: `L30090-L30091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30090-L30091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30090-L30091) · [Before (L30661-L30662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30661-L30662)

```diff
-         const eN = NN.CB;
-         if (!eN || NN.oB) return !1;
+         const Gs = ss.eP;
+         if (!Gs || ss.OP) return !1;
```

#### 3940. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30664` → after: `L30093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30093) · [Before (L30664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30664)

```diff
-         if (void 0 === tN) return !NN.nT;
+         if (void 0 === us) return !ss.Kq;
```

#### 3941. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30670-L30671` → after: `L30099-L30100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30099-L30100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30099-L30100) · [Before (L30670-L30671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30670-L30671)

```diff
-             const HN = NN.kB.get(uN, 1, eN);
-             if ((!nN || HN === nN) && (0, KN.M)(tN, null !== (VN = null === HN || void 0 === HN ? void 0 : HN.CB) && void 0 !== VN ? VN : null, !(null === HN || void 0 === HN || !HN.vB), uN, eN, ON, KN.m, 255)) return !0
+             const bs = ss.tP.get(Es, 1, Gs);
+             if ((!ws || bs === ws) && (0, Ks.D)(us, null !== (cs = null === bs || void 0 === bs ? void 0 : bs.eP) && void 0 !== cs ? cs : null, !(null === bs || void 0 === bs || !bs.TP), Es, Gs, ns, Ks.i, 255)) return !0
```

#### 3942. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30681` → after: `L30110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30110) · [Before (L30681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30681)

```diff
-         const eN = null !== (NN = null === (nN = this.busynessTracker) || void 0 === nN ? void 0 : nN.sample()) && void 0 !== NN ? NN : null,
+         const Gs = null !== (ss = null === (ws = this.busynessTracker) || void 0 === ws ? void 0 : ws.sample()) && void 0 !== ss ? ss : null,
```

#### 3943. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30712-L30714` → after: `L30141-L30143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30141-L30143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30141-L30143) · [Before (L30712-L30714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30712-L30714)

```diff
-         this.Qd.ar.jT.Rr.forEach((NN => {
-           const nN = this.Qd.ar.vj.Ij(NN[0], NN[1], NN[2]);
-           nN && nN.Aj.length > 0 && (this.disposeChunkMeshes(nN), this.chunksToRemeshOnRestore.add(nN))
+         this.YZ.Xo.mq.qo.forEach((ss => {
+           const ws = this.YZ.Xo.Rx.Wx(ss[0], ss[1], ss[2]);
+           ws && ws.Eq.length > 0 && (this.disposeChunkMeshes(ws), this.chunksToRemeshOnRestore.add(ws))
```

#### 3944. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30719` → after: `L30148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30148) · [Before (L30719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30719)

```diff
-         this.chunksToRemeshOnRestore.clear(), this.requeueKnownChunks((nN => !(!NN.has(nN) && 0 === nN.Aj.length) && (this.retryDroppedChunk(nN), !0)), !0)
+         this.chunksToRemeshOnRestore.clear(), this.requeueKnownChunks((ws => !(!ss.has(ws) && 0 === ws.Eq.length) && (this.retryDroppedChunk(ws), !0)), !0)
```

#### 3945. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30722` → after: `L30151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30151) · [Before (L30722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30722)

```diff
-         this.requeueKnownChunks((NN => 0 !== NN.Aj.length && (this.retryDroppedChunk(NN), !0)), !0)
+         this.requeueKnownChunks((ss => 0 !== ss.Eq.length && (this.retryDroppedChunk(ss), !0)), !0)
```

#### 3946. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30732` → after: `L30161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30161) · [Before (L30732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30732)

```diff
-         this.requeueKnownChunks((NN => !NN.Pj && NN.LT > 0), !1)
+         this.requeueKnownChunks((ss => !ss.ix && ss.lq > 0), !1)
```

#### 3947. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30735-L30737` → after: `L30164-L30166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30164-L30166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30164-L30166) · [Before (L30735-L30737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30735-L30737)

```diff
-         this.Qd.ar.jT.Rr.forEach((eN => {
-           const tN = this.Qd.ar.vj.Ij(eN[0], eN[1], eN[2]);
-           tN && NN(tN) && (tN.Dj = !0, nN && (tN.kj = !0), this.Qd.ar.pj(tN))
+         this.YZ.Xo.mq.qo.forEach((Gs => {
+           const us = this.YZ.Xo.Rx.Wx(Gs[0], Gs[1], Gs[2]);
+           us && ss(us) && (us.Sx = !0, ws && (us.Lx = !0), this.YZ.Xo.tx(us))
```

#### 3948. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30748` → after: `L30177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30177) · [Before (L30748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30748)

```diff
-   41618: (NN, nN, eN) => {
+   41409: (ss, ws, Gs) => {
```

#### 3949. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30750-L30751` → after: `L30179-L30180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30179-L30180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30179-L30180) · [Before (L30750-L30751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30750-L30751)

```diff
-       b: () => ON,
-       d: () => VN
+       d: () => ns,
+       h: () => cs
```

#### 3950. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30765` → after: `L30194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30194) · [Before (L30765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30765)

```diff
-   41609: (NN, nN, eN) => {
+   41407: (ss, ws, Gs) => {
```

#### 3951. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30768-L30770` → after: `L30197-L30199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30197-L30199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30197-L30199) · [Before (L30768-L30770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30768-L30770)

```diff
-       f: () => tN,
-       i: () => ON,
-       m: () => VN
+       d: () => us,
+       h: () => ns,
+       j: () => cs
```

#### 3952. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30773` → after: `L30202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30202) · [Before (L30773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30773)

```diff
-       Ze: 0,
+       FG: 0,
```

#### 3953. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30791` → after: `L30220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30220) · [Before (L30791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30791)

```diff
-   41972: (NN, nN, eN) => {
+   41752: (ss, ws, Gs) => {
```

#### 3954. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30793-L30794` → after: `L30222-L30223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30222-L30223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30222-L30223) · [Before (L30793-L30794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30793-L30794)

```diff
-       b: () => ON,
-       d: () => VN
+       e: () => ns,
+       i: () => cs
```

#### 3955. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30796` → after: `L30225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30225) · [Before (L30796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30796)

```diff
-     var tN = eN(41582);
+     var us = Gs(41378);
```

#### 3956. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30799-L30800` → after: `L30228-L30229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30228-L30229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30228-L30229) · [Before (L30799-L30800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30799-L30800)

```diff
-       const eN = NN.pr,
-         ON = NN.metadata[tN.B] * Math.max(Math.abs(eN.x), Math.abs(eN.y), Math.abs(eN.z)),
+       const Gs = ss.Ro,
+         ns = ss.metadata[us.I] * Math.max(Math.abs(Gs.x), Math.abs(Gs.y), Math.abs(Gs.z)),
```

#### 3957. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30812` → after: `L30241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30241) · [Before (L30812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30812)

```diff
-       return void 0 !== (null === (eN = NN.metadata) || void 0 === eN ? void 0 : eN[tN.B]) ? ON(NN, nN) : (NN.computeWorldMatrix(), NN.isInFrustum(nN))
+       return void 0 !== (null === (Gs = ss.metadata) || void 0 === Gs ? void 0 : Gs[us.I]) ? ns(ss, ws) : (ss.computeWorldMatrix(), ss.isInFrustum(ws))
```

#### 3958. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30815` → after: `L30244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30244) · [Before (L30815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30815)

```diff
-   41863: (NN, nN, eN) => {
+   41644: (ss, ws, Gs) => {
```

#### 3959. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30817-L30820` → after: `L30246-L30249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30246-L30249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30246-L30249) · [Before (L30817-L30820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30817-L30820)

```diff
-       c: () => uN,
-       f: () => VN,
-       j: () => KN,
-       k: () => HN
+       e: () => Es,
+       g: () => cs,
+       h: () => Ks,
+       i: () => bs
```

#### 3960. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30839` → after: `L30268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30268) · [Before (L30839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30839)

```diff
-       return "function" === typeof NN && null !== (nN = NN[ON]) && void 0 !== nN ? nN : null
+       return "function" === typeof ss && null !== (ws = ss[ns]) && void 0 !== ws ? ws : null
```

#### 3961. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30842` → after: `L30271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30271) · [Before (L30842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30842)

```diff
-   41601: (NN, nN, eN) => {
+   41393: (ss, ws, Gs) => {
```

#### 3962. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30844` → after: `L30273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30273) · [Before (L30844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30844)

```diff
-       e: () => tN
+       d: () => us
```

#### 3963. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30890` → after: `L30319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30319) · [Before (L30890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30890)

```diff
-   42127: (NN, nN, eN) => {
+   41903: (ss, ws, Gs) => {
```

#### 3964. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30892` → after: `L30321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30321) · [Before (L30892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30892)

```diff
-       c: () => rN
+       e: () => Us
```

#### 3965. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30894-L30899` → after: `L30323-L30328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30323-L30328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30323-L30328) · [Before (L30894-L30899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30894-L30899)

```diff
-     var tN = eN(41252),
-       ON = eN(42121),
-       VN = eN(41558),
-       uN = eN(41416),
-       KN = eN(41577),
-       HN = eN(42110);
+     var us = Gs(41090),
+       ns = Gs(41901),
+       cs = Gs(41335),
+       Es = Gs(41229),
+       Ks = Gs(41363),
+       bs = Gs(41891);
```

#### 3966. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30901` → after: `L30330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30330) · [Before (L30901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30901)

```diff
-     var fN = eN(41553);
+     var Zs = Gs(41324);
```

#### 3967. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30904` → after: `L30333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30333) · [Before (L30904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30904)

```diff
-         super(NN, nN, eN), this.model = tN, this.owned = ON, this.bT = uN, this.sideOrientation = void 0, this.r_ = {}, this._userInstancedBuffersStorage = void 0, this.zW = !1, this.LfN = null, this.instances = [], this._thinInstanceDataStorage = {
+         super(ss, ws, Gs), this.model = us, this.owned = ns, this.Sq = Es, this.sideOrientation = void 0, this.U_ = {}, this._userInstancedBuffersStorage = void 0, this.kN = !1, this.dbs = null, this.instances = [], this._thinInstanceDataStorage = {
```

#### 3968. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30909` → after: `L30338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30338) · [Before (L30909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30909)

```diff
-         }, this.NVN = !1, this.forcedInstanceCount = 0, this.isUnIndexed = !1, this.hasVertexAlpha = !1, this.applyFog = !0, this.useVertexColors = !0, this.nj = !1, this.receiveShadows = !1, this.skeleton = null, this.morphTargetManager = null, this.isBlocked = !1, this.geometry … [truncated]
+         }, this.mcs = !1, this.forcedInstanceCount = 0, this.isUnIndexed = !1, this.hasVertexAlpha = !1, this.applyFog = !0, this.useVertexColors = !0, this.iP = !1, this.receiveShadows = !1, this.skeleton = null, this.morphTargetManager = null, this.isBlocked = !1, this.geometry … [truncated]
```

#### 3969. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30913` → after: `L30342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30342) · [Before (L30913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30913)

```diff
-         KN.create(this.row, 0, VN.b.isVisible), tN && KN.setBounds(this.row, tN.boundsMin, tN.boundsMax), this.materialIndices = new Array(uN.length / 4).fill(0), this.sideOrientation = NN.UW().useRightHandedSystem ? 0 : 1, this.material = null
+         Ks.create(this.row, 0, cs.e.isVisible), us && Ks.setBounds(this.row, us.boundsMin, us.boundsMax), this.materialIndices = new Array(Es.length / 4).fill(0), this.sideOrientation = ss.RY().useRightHandedSystem ? 0 : 1, this.material = null
```

#### 3970. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30916` → after: `L30345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30345) · [Before (L30916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30916)

```diff
-         return this.meshFlag(VN.b.alwaysSelect)
+         return this.meshFlag(cs.e.alwaysSelect)
```

#### 3971. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30919` → after: `L30348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30348) · [Before (L30919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30919)

```diff
-         this.Ir.model.meshes.setFlag(this.row, VN.b.alwaysSelect, NN)
+         this.Vo.model.meshes.setFlag(this.row, cs.e.alwaysSelect, ss)
```

#### 3972. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30922` → after: `L30351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30351) · [Before (L30922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30922)

```diff
-         return this.meshFlag(VN.b.isVisible)
+         return this.meshFlag(cs.e.isVisible)
```

#### 3973. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30925` → after: `L30354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30354) · [Before (L30925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30925)

```diff
-         this.Ir.model.meshes.setFlag(this.row, VN.b.isVisible, NN)
+         this.Vo.model.meshes.setFlag(this.row, cs.e.isVisible, ss)
```

#### 3974. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30927` → after: `L30356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30356) · [Before (L30927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30927)

```diff
-       get dfN() {
+       get Abs() {
```

#### 3975. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30931` → after: `L30360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30360) · [Before (L30931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30931)

```diff
-         return this.Ir.model.meshes.visibility[this.row]
+         return this.Vo.model.meshes.visibility[this.row]
```

#### 3976. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30934` → after: `L30363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30363) · [Before (L30934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30934)

```diff
-         for (const nN of [this, ...this.instances]) this.Ir.model.meshes.setVisibility(nN.row, NN)
+         for (const ws of [this, ...this.instances]) this.Vo.model.meshes.setVisibility(ws.row, ss)
```

#### 3977. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30937` → after: `L30366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30366) · [Before (L30937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30937)

```diff
-         return this.Ir.model.meshes.layer[this.row]
+         return this.Vo.model.meshes.layer[this.row]
```

#### 3978. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30940` → after: `L30369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30369) · [Before (L30940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30940)

```diff
-         for (const nN of [this, ...this.instances]) this.Ir.model.meshes.setLayer(nN.row, NN)
+         for (const ws of [this, ...this.instances]) this.Vo.model.meshes.setLayer(ws.row, ss)
```

#### 3979. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30943` → after: `L30372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30372) · [Before (L30943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30943)

```diff
-         return this.meshFlag(VN.b.pickable)
+         return this.meshFlag(cs.e.pickable)
```

#### 3980. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30946` → after: `L30375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30375) · [Before (L30946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30946)

```diff
-         this.Ir.model.meshes.setFlag(this.row, VN.b.pickable, NN)
+         this.Vo.model.meshes.setFlag(this.row, cs.e.pickable, ss)
```

#### 3981. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30953` → after: `L30382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30382) · [Before (L30953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30953)

```diff
-         const nN = "MultiMaterial" === (null === NN || void 0 === NN ? void 0 : NN.getClassName()) ? NN.BtN : null,
+         const ws = "MultiMaterial" === (null === ss || void 0 === ss ? void 0 : ss.getClassName()) ? ss.Ous : null,
```

#### 3982. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30957` → after: `L30386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30386) · [Before (L30957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30957)

```diff
-             return null !== (tN = ON && (0, uN.lb)(ON)) && void 0 !== tN ? tN : null
+             return null !== (us = ns && (0, Es.hb)(ns)) && void 0 !== us ? us : null
```

#### 3983. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30959-L30960` → after: `L30388-L30389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30388-L30389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30388-L30389) · [Before (L30959-L30960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30959-L30960)

```diff
-           tN = new VN.f(this, this.model, this.bT, eN);
-         for (const ON of [this, ...this.instances]) this.Ir.model.meshes.setParts(ON.row, tN)
+           us = new cs.f(this, this.model, this.Sq, Gs);
+         for (const ns of [this, ...this.instances]) this.Vo.model.meshes.setParts(ns.row, us)
```

#### 3984. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30962` → after: `L30391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30391) · [Before (L30962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30962)

```diff
-       get WeN() {
+       get Kus() {
```

#### 3985. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30965` → after: `L30394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30394) · [Before (L30965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30965)

```diff
-       set WeN(NN) {
+       set Kus(ss) {
```

#### 3986. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30972` → after: `L30401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30401) · [Before (L30972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30972)

```diff
-         return (this.forcedInstanceCount || this.WeN) > 0
+         return (this.forcedInstanceCount || this.Kus) > 0
```

#### 3987. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30976` → after: `L30405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30405) · [Before (L30976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30976)

```diff
-         return this.Ir.UW().zB()
+         return this.Vo.RY().NP()
```

#### 3988. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30979` → after: `L30408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30408) · [Before (L30979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30979)

```diff
-         return this.Ir.model.meshes.parts[this.row]
+         return this.Vo.model.meshes.parts[this.row]
```

#### 3989. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30986` → after: `L30415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30415) · [Before (L30986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30986)

```diff
-         } = null !== (NN = this.model) && void 0 !== NN ? NN : {
+         } = null !== (ss = this.model) && void 0 !== ss ? ss : {
```

#### 3990. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30995` → after: `L30424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30424) · [Before (L30995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30995)

```diff
-             HN = .5 * tN.AB.Distance(NN, nN);
+             bs = .5 * us.AP.Distance(ss, ws);
```

#### 3991. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30997` → after: `L30426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30426) · [Before (L30997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L30997)

```diff
-             VN.QeN(Number.MAX_VALUE), uN.QeN(-Number.MAX_VALUE);
+             cs.wus(Number.MAX_VALUE), Es.wus(-Number.MAX_VALUE);
```

#### 3992. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31002` → after: `L30431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30431) · [Before (L31002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31002)

```diff
-               tN.AB.CheckExtends(tN.AB.TransformCoordinatesFromFloatsToRef(KN, HN, FN, eN, new tN.AB), VN, uN)
+               us.AP.CheckExtends(us.AP.TransformCoordinatesFromFloatsToRef(Ks, bs, os, Gs, new us.AP), cs, Es)
```

#### 3993. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31004-L31005` → after: `L30433-L30434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30433-L30434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30433-L30434) · [Before (L31004-L31005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31004-L31005)

```diff
-             KN = tN.AB.TransformCoordinates(ON, eN);
-             const fN = tN.AB.TransformNormalFromFloatsToRef(1, 1, 1, eN, new tN.AB);
+             Ks = us.AP.TransformCoordinates(ns, Gs);
+             const Zs = us.AP.TransformNormalFromFloatsToRef(1, 1, 1, Gs, new us.AP);
```

#### 3994. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31019` → after: `L30448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30448) · [Before (L31019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31019)

```diff
-             xFN: {
+             ybs: {
```

#### 3995. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31027` → after: `L30456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30456) · [Before (L31027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31027)

```diff
-         }(tN.AB.FromArray(nN), tN.AB.FromArray(eN), this.getWorldMatrix())
+         }(us.AP.FromArray(ws), us.AP.FromArray(Gs), this.getWorldMatrix())
```

#### 3996. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31030` → after: `L30459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30459) · [Before (L31030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31030)

```diff
-         return this.L_().xFN.isInFrustum(NN)
+         return this.P_().ybs.isInFrustum(ss)
```

#### 3997. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31034` → after: `L30463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30463) · [Before (L31034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31034)

```diff
-         return null !== (NN = null === (nN = this.model) || void 0 === nN ? void 0 : nN.vertexCount) && void 0 !== NN ? NN : 0
+         return null !== (ss = null === (ws = this.model) || void 0 === ws ? void 0 : ws.vertexCount) && void 0 !== ss ? ss : 0
```

#### 3998. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31053` → after: `L30482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30482) · [Before (L31053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31053)

```diff
-         return uN === KN.c && 0 === tN && ON === 4 * VN && (Array.isArray(eN) || eN instanceof Float32Array) && eN.length === this.model.vertexCount * VN ? eN : (0, KN.i)(nN, this.model.vertexCount)
+         return Es === Ks.d && 0 === us && ns === 4 * cs && (Array.isArray(Gs) || Gs instanceof Float32Array) && Gs.length === this.model.vertexCount * cs ? Gs : (0, Ks.j)(ws, this.model.vertexCount)
```

#### 3999. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31062` → after: `L30491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30491) · [Before (L31062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31062)

```diff
-         }))) && void 0 !== NN ? NN : []
+         }))) && void 0 !== ss ? ss : []
```

#### 4000. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31064` → after: `L30493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30493) · [Before (L31064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31064)

```diff
-       WuN() {
+       lJs() {
```

#### 4001. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31066` → after: `L30495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30495) · [Before (L31066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31066)

```diff
-         return null !== (NN = null === (nN = this.model) || void 0 === nN ? void 0 : nN.indexData) && void 0 !== NN ? NN : []
+         return null !== (ss = null === (ws = this.model) || void 0 === ws ? void 0 : ws.indexData) && void 0 !== ss ? ss : []
```

#### 4002. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31078` → after: `L30507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30507) · [Before (L31078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31078)

```diff
-           return null !== (nN = this.getVerticesData(NN)) && void 0 !== nN ? nN : void 0
+           return null !== (ws = this.getVerticesData(ss)) && void 0 !== ws ? ws : void 0
```

#### 4003. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31084` → after: `L30513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30513) · [Before (L31084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31084)

```diff
-         return (0, HN.i)({
+         return (0, bs.g)({
```

#### 4004. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31087` → after: `L30516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30516) · [Before (L31087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31087)

```diff
-           indices: null !== (nN = this.model.indexData) && void 0 !== nN ? nN : [],
+           indices: null !== (ws = this.model.indexData) && void 0 !== ws ? ws : [],
```

#### 4005. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31100` → after: `L30529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30529) · [Before (L31100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31100)

```diff
-         return this.position = tN.AB.ZeroReadOnly, this.rotation = tN.AB.ZeroReadOnly, this.pr = tN.AB.OneReadOnly, NN && (this.rotationQuaternion = {
+         return this.position = us.AP.ZeroReadOnly, this.rotation = us.AP.ZeroReadOnly, this.Ro = us.AP.OneReadOnly, ss && (this.rotationQuaternion = {
```

#### 4006. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31109` → after: `L30538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30538) · [Before (L31109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31109)

```diff
-         eN.set(nN), (0, KN.z)(this.model, eN)
+         Gs.set(ws), (0, Ks.s)(this.model, Gs)
```

#### 4007. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31112` → after: `L30541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30541) · [Before (L31112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31112)

```diff
-         (0, KN.n)(NN), this.owned && (0, KN.v)(this.model), this.model = NN, this.owned = !0, nN !== this.bT && (this.bT = nN, this.materialIndices = new Array(nN.length / 4).fill(0), this.partBoxes = null), this.Ir.model.meshes.setBounds(this.row, NN.boundsMin, NN.boundsMax), th … [truncated]
+         (0, Ks.m)(ss), this.owned && (0, Ks.r)(this.model), this.model = ss, this.owned = !0, ws !== this.Sq && (this.Sq = ws, this.materialIndices = new Array(ws.length / 4).fill(0), this.partBoxes = null), this.Vo.model.meshes.setBounds(this.row, ss.boundsMin, ss.boundsMax), th … [truncated]
```

#### 4008. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31115` → after: `L30544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30544) · [Before (L31115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31115)

```diff
-         return new BN(this, this.Ir, NN, this.Ir.UW().getUniqueId(), this.model, !1, this.bT)
+         return new qs(this, this.Vo, ss, this.Vo.RY().getUniqueId(), this.model, !1, this.Sq)
```

#### 4009. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31118` → after: `L30547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30547) · [Before (L31118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31118)

```diff
-         const nN = new rN(this.Ir, NN, this.Ir.UW().getUniqueId(), this.model, !1, this.bT);
+         const ws = new Us(this.Vo, ss, this.Vo.RY().getUniqueId(), this.model, !1, this.Sq);
```

#### 4010. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31120` → after: `L30549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30549) · [Before (L31120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31120)

```diff
-         return LN(eN = this, tN = nN), tN.parent = eN.parent, tN.bJ(eN.isEnabled(!1)),
+         return xs(Gs = this, us = ws), us.parent = Gs.parent, us.Rm(Gs.isEnabled(!1)),
```

#### 4011. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31128` → after: `L30557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30557) · [Before (L31128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31128)

```diff
-         (0, ON.c)()
+         (0, ns.e)()
```

#### 4012. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31136` → after: `L30565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30565) · [Before (L31136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31136)

```diff
-         for (const VN of [this, ...this.instances]) VN.r_[NN] = null;
+         for (const cs of [this, ...this.instances]) cs.U_[ss] = null;
```

#### 4013. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31159-L31160` → after: `L30588-L30589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30588-L30589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30588-L30589) · [Before (L31159-L31160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31159-L31160)

```diff
-         const nN = null === (NN = this.LfN) || void 0 === NN ? void 0 : NN.instances;
-         null === nN || void 0 === nN || nN.splice(nN.indexOf(this), 1), this.owned && (0, KN.v)(this.model)
+         const ws = null === (ss = this.dbs) || void 0 === ss ? void 0 : ss.instances;
+         null === ws || void 0 === ws || ws.splice(ws.indexOf(this), 1), this.owned && (0, Ks.r)(this.model)
```

#### 4014. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31176` → after: `L30605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30605) · [Before (L31176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31176)

```diff
-           const NN = null !== nN && void 0 !== nN ? nN : dN.length / ON;
+           const ss = null !== ws && void 0 !== ws ? ws : Ps.length / ns;
```

#### 4015. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31183` → after: `L30612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30612) · [Before (L31183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31183)

```diff
-             glType: KN.c,
+             glType: Ks.d,
```

#### 4016. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31189-L31190` → after: `L30618-L30619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30618-L30619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30618-L30619) · [Before (L31189-L31190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31189-L31190)

```diff
-         } = NN, fN = FN ? (0, KN.t)(ON, ((NN, nN) => FN[3 * NN + nN])) : [VN, uN];
-         this.replaceModel(new KN.e(HN, tN, ON, fN[0], fN[1]), this.bT)
+         } = ss, Zs = os ? (0, Ks.p)(ns, ((ss, ws) => os[3 * ss + ws])) : [cs, Es];
+         this.replaceModel(new Ks.g(bs, us, ns, Zs[0], Zs[1]), this.Sq)
```

#### 4017. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31197` → after: `L30626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30626) · [Before (L31197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31197)

```diff
-         return 0 !== (this.Ir.model.meshes.flags[this.row] & NN)
+         return 0 !== (this.Vo.model.meshes.flags[this.row] & ss)
```

#### 4018. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31200` → after: `L30629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30629) · [Before (L31200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31200)

```diff
-     const dN = ["billboardMode", "infiniteDistance", "isVisible", "KT", "qB", "visibility", "renderingGroupId", "sideOrientation", "NVN", "hasVertexAlpha", "applyFog", "useVertexColors", "layerMask", "isUnIndexed", "receiveShadows", "nj", "metadata"];
+     const Ps = ["billboardMode", "infiniteDistance", "isVisible", "Pq", "XP", "visibility", "renderingGroupId", "sideOrientation", "mcs", "hasVertexAlpha", "applyFog", "useVertexColors", "layerMask", "isUnIndexed", "receiveShadows", "iP", "metadata"];
```

#### 4019. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31203` → after: `L30632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30632) · [Before (L31203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31203)

```diff
-       nN.position = NN.position, nN.rotation = NN.rotation, NN.rotationQuaternion && (nN.rotationQuaternion = NN.rotationQuaternion), nN.pr = NN.pr
+       ws.position = ss.position, ws.rotation = ss.rotation, ss.rotationQuaternion && (ws.rotationQuaternion = ss.rotationQuaternion), ws.Ro = ss.Ro
```

#### 4020. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31208` → after: `L30637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30637) · [Before (L31208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31208)

```diff
-         super(...eN), this.LfN = NN, this.zW = !0, NN.instances.push(this);
+         super(...Gs), this.dbs = ss, this.kN = !0, ss.instances.push(this);
```

#### 4021. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31211-L31212` → after: `L30640-L30641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30640-L30641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30640-L30641) · [Before (L31211-L31212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31211-L31212)

```diff
-         } = this.Ir.model;
-         ON.setParts(this.row, ON.parts[NN.row]), this.partBoxes = NN.partBoxes, ON.setVisibility(this.row, NN.visibility), ON.setLayer(this.row, NN.renderingGroupId), LN(NN, this), this.infiniteDistance = NN.infiniteDistance, Object.assign(this.r_, NN.r_), this.parent = NN.parent
+         } = this.Vo.model;
+         ns.setParts(this.row, ns.parts[ss.row]), this.partBoxes = ss.partBoxes, ns.setVisibility(this.row, ss.visibility), ns.setLayer(this.row, ss.renderingGroupId), xs(ss, this), this.infiniteDistance = ss.infiniteDistance, Object.assign(this.U_, ss.U_), this.parent = ss.parent
```

#### 4022. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31215` → after: `L30644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30644) · [Before (L31215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31215)

```diff
-         return this.LfN.visibility
+         return this.dbs.visibility
```

#### 4023. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31219` → after: `L30648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30648) · [Before (L31219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31219)

```diff
-         return this.LfN.renderingGroupId
+         return this.dbs.renderingGroupId
```

#### 4024. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31223` → after: `L30652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30652) · [Before (L31223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31223)

```diff
-         return this.LfN.material
+         return this.dbs.material
```

#### 4025. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31228` → after: `L30657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30657) · [Before (L31228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31228)

```diff
-   41553: (NN, nN, eN) => {
+   41324: (ss, ws, Gs) => {
```

#### 4026. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31232` → after: `L30661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30661) · [Before (L31232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31232)

```diff
-       k: () => dN
+       h: () => Ps
```

#### 4027. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31234-L31236` → after: `L30663-L30665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30663-L30665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30663-L30665) · [Before (L31234-L31236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31234-L31236)

```diff
-     var tN = eN(41252),
-       ON = eN(41555),
-       VN = eN(41575);
+     var us = Gs(41090),
+       ns = Gs(41331),
+       cs = Gs(41357);
```

#### 4028. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31238` → after: `L30667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30667) · [Before (L31238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31238)

```diff
-       KN = new tN.AB;
+       Ks = new us.AP;
```

#### 4029. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31262` → after: `L30691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30691) · [Before (L31262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31262)

```diff
-       QeN(NN) {
+       wus(ss) {
```

#### 4030. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31265` → after: `L30694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30694) · [Before (L31265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31265)

```diff
-       RfN(NN, nN, eN) {
+       Eos(ss, ws, Gs) {
```

#### 4031. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31268` → after: `L30697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30697) · [Before (L31268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31268)

```diff
-       muN() {
+       MJs() {
```

#### 4032. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31276` → after: `L30705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30705) · [Before (L31276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31276)

```diff
-         return new tN.AB(this.x, this.y, this.z)
+         return new us.AP(this.x, this.y, this.z)
```

#### 4033. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31279` → after: `L30708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30708) · [Before (L31279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31279)

```diff
-         return new tN.AB(this.x * NN, this.y * NN, this.z * NN)
+         return new us.AP(this.x * ss, this.y * ss, this.z * ss)
```

#### 4034. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31319` → after: `L30748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30748) · [Before (L31319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31319)

```diff
-         this.Ir = NN, this.name = nN, this.uniqueId = eN, this.row = void 0, this.metadata = null, this.scalingDeterminant = 1, this.xW = new fN, this.onEffectiveEnabledStateChangedObservable = new fN, this.JfN = !1, this.rowPosition = void 0, this.rowScaling = void 0, this.rowRo … [truncated]
+         this.Vo = ss, this.name = ws, this.uniqueId = Gs, this.row = void 0, this.metadata = null, this.scalingDeterminant = 1, this.VY = new Zs, this.onEffectiveEnabledStateChangedObservable = new Zs, this.bos = !1, this.rowPosition = void 0, this.rowScaling = void 0, this.rowRo … [truncated]
```

#### 4035. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31327` → after: `L30756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30756) · [Before (L31327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31327)

```diff
-         })), this.rowScaling = new HN((() => ON.pr), 3 * VN, ((NN, nN, eN) => {
+         })), this.rowScaling = new bs((() => ns.Ro), 3 * cs, ((ss, ws, Gs) => {
```

#### 4036. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31362` → after: `L30791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30791) · [Before (L31362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31362)

```diff
-         } = this.Ir.model, eN = this.row;
+         } = this.Vo.model, Gs = this.row;
```

#### 4037. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31380` → after: `L30809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30809) · [Before (L31380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31380)

```diff
-         return 0 !== (this.Ir.model.nodes.flags[this.row] & VN.f.infiniteDistance)
+         return 0 !== (this.Vo.model.nodes.flags[this.row] & cs.g.infiniteDistance)
```

#### 4038. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31383` → after: `L30812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30812) · [Before (L31383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31383)

```diff
-         this.Ir.model.nodes.setInfiniteDistance(this.row, NN)
+         this.Vo.model.nodes.setInfiniteDistance(this.row, ss)
```

#### 4039. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31390` → after: `L30819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30819) · [Before (L31390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31390)

```diff
-         this.billboard = NN, this.Ir.model.nodes.setBillboard(this.row, null !== (nN = ON.c[NN]) && void 0 !== nN ? nN : VN.e.none)
+         this.billboard = ss, this.Vo.model.nodes.setBillboard(this.row, null !== (ws = ns.d[ss]) && void 0 !== ws ? ws : cs.d.none)
```

#### 4040. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31396` → after: `L30825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30825) · [Before (L31396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31396)

```diff
-         if (NN === this.parentNode || this.SB) return;
+         if (ss === this.parentNode || this.SP) return;
```

#### 4041. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31398` → after: `L30827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30827) · [Before (L31398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31398)

```diff
-         this.leaveParent(), this.parentNode = NN, NN && FN(NN) && NN.children.push(this), this.Ir.model.nodes.setParent(this.row, -1), (0, ON.h)(this.Ir, this, this.row), this.syncEnabled(nN)
+         this.leaveParent(), this.parentNode = ss, ss && os(ss) && ss.children.push(this), this.Vo.model.nodes.setParent(this.row, -1), (0, ns.i)(this.Vo, this, this.row), this.syncEnabled(ws)
```

#### 4042. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31406` → after: `L30835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30835) · [Before (L31406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31406)

```diff
-         return 0 !== (this.Ir.model.nodes.flags[this.row] & VN.f.enabled) && (!NN || null === this.parentNode || this.parentNode.isEnabled())
+         return 0 !== (this.Vo.model.nodes.flags[this.row] & cs.g.enabled) && (!ss || null === this.parentNode || this.parentNode.isEnabled())
```

#### 4043. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31411` → after: `L30840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30840) · [Before (L31411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31411)

```diff
-           this.Ir.model.nodes.bJ(this.row, NN), this.syncEnabled(nN)
+           this.Vo.model.nodes.Rm(this.row, ss), this.syncEnabled(ws)
```

#### 4044. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31415` → after: `L30844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30844) · [Before (L31415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31415)

```diff
-         return this.Ir.model.nodes.worldNow(this.row, this.Ir.model.view, uN), tN.Matrix.FromArrayToRef(uN, 0, this.ar)
+         return this.Vo.model.nodes.worldNow(this.row, this.Vo.model.view, Es), us.Matrix.FromArrayToRef(Es, 0, this.Xo)
```

#### 4045. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31424-L31425` → after: `L30853-L30854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30853-L30854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30853-L30854) · [Before (L31424-L31425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31424-L31425)

```diff
-           uN = tN.AB.TransformNormal(this.rowPosition.clone(), VN.clone().invert()).add(NN.scale(nN));
-         return this.position = tN.AB.TransformNormal(uN, VN), this
+           Es = us.AP.TransformNormal(this.rowPosition.clone(), cs.clone().invert()).add(ss.scale(ws));
+         return this.position = us.AP.TransformNormal(Es, cs), this
```

#### 4046. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31433` → after: `L30862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30862) · [Before (L31433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31433)

```diff
-       FVN() {}
+       hcs() {}
```

#### 4047. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31436-L31437` → after: `L30865-L30866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30865-L30866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30865-L30866) · [Before (L31436-L31437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31436-L31437)

```diff
-         const eN = dN(this.Ir, NN);
-         return this.Ir.model.nodes.setWorldSource(eN.row, nN), eN
+         const Gs = Ps(this.Vo, ss);
+         return this.Vo.model.nodes.setWorldSource(Gs.row, ws), Gs
```

#### 4048. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31449` → after: `L30878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30878) · [Before (L31449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31449)

```diff
-         const NN = new tN.AB(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         const ss = new us.AP(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
```

#### 4049. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31457-L31458` → after: `L30886-L30887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30886-L30887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30886-L30887) · [Before (L31457-L31458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31457-L31458)

```diff
-             } = ON.L_();
-             tN.AB.CheckExtends(eN.minimumWorld, NN, nN), tN.AB.CheckExtends(eN.maximumWorld, NN, nN)
+             } = ns.P_();
+             us.AP.CheckExtends(Gs.minimumWorld, ss, ws), us.AP.CheckExtends(Gs.maximumWorld, ss, ws)
```

#### 4050. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31471` → after: `L30900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30900) · [Before (L31471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31471)

```diff
-         return this.Ir.UW()
+         return this.Vo.RY()
```

#### 4051. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31477` → after: `L30906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30906) · [Before (L31477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31477)

```diff
-         return this.SB
+         return this.SP
```

#### 4052. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31482` → after: `L30911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30911) · [Before (L31482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31482)

```diff
-         if (!this.SB) {
+         if (!this.SP) {
```

#### 4053. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31484` → after: `L30913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30913) · [Before (L31484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31484)

```diff
-           this.SB = !0, (0, ON.i)(this.Ir, this), this.leaveParent(), this.release(), this.xW.notify(), this.xW.clear()
+           this.SP = !0, (0, ns.l)(this.Vo, this), this.leaveParent(), this.release(), this.VY.notify(), this.VY.clear()
```

#### 4054. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31504` → after: `L30933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30933) · [Before (L31504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31504)

```diff
-       return new rN(NN, nN, NN.UW().getUniqueId())
+       return new Us(ss, ws, ss.RY().getUniqueId())
```

#### 4055. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31507` → after: `L30936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30936) · [Before (L31507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31507)

```diff
-   41646: (NN, nN, eN) => {
+   41437: (ss, ws, Gs) => {
```

#### 4056. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31509` → after: `L30938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30938) · [Before (L31509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31509)

```diff
-       d: () => KN,
+       b: () => Ks,
```

#### 4057. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31511-L31513` → after: `L30940-L30942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30940-L30942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30940-L30942) · [Before (L31511-L31513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31511-L31513)

```diff
-       h: () => fN,
-       k: () => FN,
-       o: () => BN
+       g: () => Zs,
+       i: () => os,
+       j: () => qs
```

#### 4058. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31515` → after: `L30944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30944) · [Before (L31515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31515)

```diff
-     var tN = eN(41642);
+     var us = Gs(41431);
```

#### 4059. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31519` → after: `L30948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30948) · [Before (L31519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31519)

```diff
-     tN.l;
+     us.o;
```

#### 4060. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31530` → after: `L30959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30959) · [Before (L31530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31530)

```diff
-       const uN = tN.n;
+       const Es = us.p;
```

#### 4061. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31539` → after: `L30968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30968) · [Before (L31539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31539)

```diff
-         for (let nN = 0; nN < tN.p.length; nN++) {
+         for (let ws = 0; ws < us.t.length; ws++) {
```

#### 4062. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31541-L31542` → after: `L30970-L30971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30970-L30971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30970-L30971) · [Before (L31541-L31542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31541-L31542)

```diff
-           for (let ON = nN + 1; ON <= tN.p.length; ON++) {
-             const VN = 1 << tN.p[ON - 1];
+           for (let ns = ws + 1; ns <= us.t.length; ns++) {
+             const cs = 1 << us.t[ns - 1];
```

#### 4063. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31547` → after: `L30976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30976) · [Before (L31547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31547)

```diff
-               ge: eN
+               rG: Gs
```

#### 4064. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31556` → after: `L30985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30985) · [Before (L31556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31556)

```diff
-       const eN = tN.j[nN];
+       const Gs = us.l[ws];
```

#### 4065. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31562` → after: `L30991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L30991) · [Before (L31562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31562)

```diff
-       for (let uN = 0; uN < tN.l; uN++) LN(NN, uN) > 0 && (ON |= 1 << uN);
+       for (let Es = 0; Es < us.o; Es++) xs(ss, Es) > 0 && (ns |= 1 << Es);
```

#### 4066. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31574` → after: `L31003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31003) · [Before (L31574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31574)

```diff
-                 ge: NN,
+                 rG: ss,
```

#### 4067. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31579-L31580` → after: `L31008-L31009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31008-L31009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31008-L31009) · [Before (L31579-L31580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31579-L31580)

```diff
-             if ((VN.ge & NN) === NN && tN(VN.ge, [VN.start, VN.end]), 0 !== (VN.ge & NN))
-               for (const nN of rN) nN.start < VN.end || 0 !== (VN.ge & nN.ge) || 0 === (nN.ge & NN) || ((VN.ge | nN.ge) & NN) !== NN || tN(VN.ge | nN.ge, [VN.start, VN.end, nN.start, nN.end]);
+             if ((cs.rG & ss) === ss && us(cs.rG, [cs.start, cs.end]), 0 !== (cs.rG & ss))
+               for (const ws of Us) ws.start < cs.end || 0 !== (cs.rG & ws.rG) || 0 === (ws.rG & ss) || ((cs.rG | ws.rG) & ss) !== ss || us(cs.rG | ws.rG, [cs.start, cs.end, ws.start, ws.end]);
```

#### 4068. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31582` → after: `L31011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31011) · [Before (L31582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31582)

```diff
-           return nN = ON.filter((NN => !ON.some((nN => nN !== NN && (nN.ge & NN.ge) === nN.ge && nN.windows.length <= NN.windows.length)))), dN[NN] = nN, nN
+           return ws = ns.filter((ss => !ns.some((ws => ws !== ss && (ws.rG & ss.rG) === ws.rG && ws.windows.length <= ss.windows.length)))), Ps[ss] = ws, ws
```

#### 4069. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31585-L31586` → after: `L31014-L31015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31014-L31015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31014-L31015) · [Before (L31585-L31586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31585-L31586)

```diff
-         const HN = FN.ge & ~nN & ON;
-         for (let nN = 0; nN < tN.l; nN++) HN & 1 << nN && (eN += LN(NN, nN));
+         const bs = os.rG & ~ws & ns;
+         for (let ws = 0; ws < us.o; ws++) bs & 1 << ws && (Gs += xs(ss, ws));
```

#### 4070. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31597` → after: `L31026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31026) · [Before (L31597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31597)

```diff
-   41580: (NN, nN, eN) => {
+   41369: (ss, ws, Gs) => {
```

#### 4071. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31601` → after: `L31030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31030) · [Before (L31601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31601)

```diff
-       j: () => HN
+       i: () => bs
```

#### 4072. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31642` → after: `L31071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31071) · [Before (L31642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31642)

```diff
-         this.capacity = void 0, this.count = 0, this.enabled = 0, this.matrices = void 0, this.attributes = void 0, this.rowStride = void 0, this.kinds = void 0, this.Oj = void 0, this.stale = void 0, this.released = !1, this.matrixRow = new Float32Array(16), this.attributeRow =  … [truncated]
+         this.capacity = void 0, this.count = 0, this.enabled = 0, this.matrices = void 0, this.attributes = void 0, this.rowStride = void 0, this.kinds = void 0, this.Gx = void 0, this.stale = void 0, this.released = !1, this.matrixRow = new Float32Array(16), this.attributeRow =  … [truncated]
```

#### 4073. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31650` → after: `L31079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31079) · [Before (L31650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31650)

```diff
-         this.capacity = NN, this.kinds = eN, this.rowStride = uN, this.matrices = new Float32Array(16 * NN), this.attributes = uN > 0 ? new Float32Array(NN * uN) : null, this.attributeRow = new Float32Array(uN), this.Oj = new tN(NN), this.stale = new ON(NN), VN++
+         this.capacity = ss, this.kinds = Gs, this.rowStride = Es, this.matrices = new Float32Array(16 * ss), this.attributes = Es > 0 ? new Float32Array(ss * Es) : null, this.attributeRow = new Float32Array(Es), this.Gx = new us(ss), this.stale = new ns(ss), cs++
```

#### 4074. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31653` → after: `L31082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31082) · [Before (L31653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31653)

```diff
-         this.Oj.grow(this.capacity, NN), this.stale.grow(NN);
+         this.Gx.grow(this.capacity, ss), this.stale.grow(ss);
```

#### 4075. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31686` → after: `L31115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31115) · [Before (L31686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31686)

```diff
-   42032: (NN, nN, eN) => {
+   41814: (ss, ws, Gs) => {
```

#### 4076. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31692-L31696` → after: `L31121-L31125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31121-L31125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31121-L31125) · [Before (L31692-L31696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31692-L31696)

```diff
-     var tN = eN(41493),
-       ON = eN(41377),
-       VN = eN(41499),
-       uN = eN(41385),
-       KN = eN(41397);
+     var us = Gs(41284),
+       ns = Gs(41199),
+       cs = Gs(41289),
+       Es = Gs(41203),
+       Ks = Gs(41210);
```

#### 4077. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31712` → after: `L31141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31141) · [Before (L31712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31712)

```diff
-         ticksPerAnimState: Math.max(1, nN / tN.d)
+         ticksPerAnimState: Math.max(1, ws / us.c)
```

#### 4078. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31717` → after: `L31146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31146) · [Before (L31717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31717)

```diff
-       return `floor(${(0,uN.ab)(NN,"animTick","uAnimTick")} / ${(0,uN.Db)(NN,"uTicksPerAnimState")})`
+       return `floor(${(0,Es.Z)(ss,"animTick","uAnimTick")} / ${(0,Es.Gb)(ss,"uTicksPerAnimState")})`
```

#### 4079. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31723-L31724` → after: `L31152-L31153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31152-L31153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31152-L31153) · [Before (L31723-L31724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31723-L31724)

```diff
-       defines: () => (0, ON.d)("ANIMATED"),
-       getUniforms: NN => (0, VN.d)((0, uN.gb)(NN) ? FN : HN, "vertex", NN),
+       defines: () => (0, ns.e)("ANIMATED"),
+       getUniforms: ss => (0, cs.b)((0, Es.cb)(ss) ? os : bs, "vertex", ss),
```

#### 4080. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31730-L31731` → after: `L31159-L31160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31159-L31160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31159-L31160) · [Before (L31730-L31731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31730-L31731)

```diff
-         const eN = (0, uN.Db)(nN, "uAnimStatesNum"),
-           tN = (0, uN.Nb)(nN, "vMainUV1");
+         const Gs = (0, Es.Gb)(ws, "uAnimStatesNum"),
+           us = (0, Es.Sb)(ws, "vMainUV1");
```

#### 4081. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31733` → after: `L31162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31162) · [Before (L31733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31733)

```diff
-           CUSTOM_VERTEX_MAIN_END: `\n                ${(0,uN.E)(nN,"float","frameTick",rN(nN))}\n                ${(0,uN.E)(nN,"float","animTexIndex",(0,uN.kb)(nN,"frameTick",eN))}\n                ${tN}.y = (${tN}.y + animTexIndex) / ${eN};\n            `
+           CUSTOM_VERTEX_MAIN_END: `\n                ${(0,Es.I)(ws,"float","frameTick",Us(ws))}\n                ${(0,Es.I)(ws,"float","animTexIndex",(0,Es.gb)(ws,"frameTick",Gs))}\n                ${us}.y = (${us}.y + animTexIndex) / ${Gs};\n            `
```

#### 4082. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31735` → after: `L31164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31164) · [Before (L31735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31735)

```diff
-           [(0, uN.H)(nN)]: `baseColor = ${(0,uN.nb)(nN,"diffuseSampler",(0,uN._)(nN,"vMainUV1"))};`
+           [(0, Es.M)(ws)]: `baseColor = ${(0,Es.nb)(ws,"diffuseSampler",(0,Es.W)(ws,"vMainUV1"))};`
```

#### 4083. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31739` → after: `L31168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31168) · [Before (L31739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31739)

```diff
-     (0, KN.j)(dN)
+     (0, Ks.m)(Ps)
```

#### 4084. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31741` → after: `L31170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31170) · [Before (L31741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31741)

```diff
-   42226: (NN, nN, eN) => {
+   41991: (ss, ws, Gs) => {
```

#### 4085. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31743` → after: `L31172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31172) · [Before (L31743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31743)

```diff
-       b: () => FN
+       c: () => os
```

#### 4086. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31745-L31749` → after: `L31174-L31178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31174-L31178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31174-L31178) · [Before (L31745-L31749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31745-L31749)

```diff
-     var tN = eN(41512),
-       ON = eN(41377),
-       VN = eN(41499),
-       uN = eN(41385),
-       KN = eN(41397);
+     var us = Gs(41302),
+       ns = Gs(41199),
+       cs = Gs(41289),
+       Es = Gs(41203),
+       Ks = Gs(41210);
```

#### 4087. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31758-L31759` → after: `L31187-L31188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31187-L31188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31187-L31188) · [Before (L31758-L31759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31758-L31759)

```diff
-         defines: () => (0, ON.d)("ARMOUR"),
-         getUniforms: NN => (0, VN.d)(HN, "vertex", NN),
+         defines: () => (0, ns.e)("ARMOUR"),
+         getUniforms: ss => (0, cs.b)(bs, "vertex", ss),
```

#### 4088. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31769` → after: `L31198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31198) · [Before (L31769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31769)

```diff
-             const NN = (0, uN.Nb)(nN, "vMainUV1");
+             const ss = (0, Es.Sb)(ws, "vMainUV1");
```

#### 4089. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31771-L31772` → after: `L31200-L31201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31200-L31201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31200-L31201) · [Before (L31771-L31772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31771-L31772)

```diff
-               CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,uN.i)(nN,"aAtlasIdx1","float","highp")}\n\t\t\t\t\t${(0,uN.i)(nN,"aArmourTint","vec4","lowp")}\n\n\t\t\t\t\t${(0,tN.mb)(nN)}\n\t\t\t\t`,
-               CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${NN}.x = (${NN}.x + ${(0,uN.Lb)(nN,"aAtlasIdx1")}) / ${(0,uN.Db)(nN,"uArmourAtlasTexNum")};\n\t\t\t\t\t${(0,uN.rb)(nN,(0,uN.Nb)(nN,"vTintAndOpacity"),`${(0,uN.Lb)(nN,"aArmourTint")}.xyz`)}\n\t\t\t\t`
+               CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,Es.g)(ws,"aAtlasIdx1","float","highp")}\n\t\t\t\t\t${(0,Es.g)(ws,"aArmourTint","vec4","lowp")}\n\n\t\t\t\t\t${(0,us.pb)(ws)}\n\t\t\t\t`,
+               CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${ss}.x = (${ss}.x + ${(0,Es.Pb)(ws,"aAtlasIdx1")}) / ${(0,Es.Gb)(ws,"uArmourAtlasTexNum")};\n\t\t\t\t\t${(0,Es.rb)(ws,(0,Es.Sb)(ws,"vTintAndOpacity"),`${(0,Es.Pb)(ws,"aArmourTint")}.xyz`)}\n\t\t\t\t`
```

#### 4090. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31776-L31777` → after: `L31205-L31206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31205-L31206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31205-L31206) · [Before (L31776-L31777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31776-L31777)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,tN.mb)(nN)}\n\t\t\t\t`,
-             [(0, uN.H)(nN)]: `\n\t\t\t\t\t${(0,uN.E)(nN,"vec4","col1",(0,uN.nb)(nN,"diffuseSampler",(0,uN._)(nN,"vMainUV1")))}\n\t\t\t\t\tbaseColor = ${(0,uN.s)(nN,"vec4",`col1.rgb * ${(0,uN._)(nN,"vTintAndOpacity")}.xyz`,"col1.a")};\n\t\t\t\t`
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,us.pb)(ws)}\n\t\t\t\t`,
+             [(0, Es.M)(ws)]: `\n\t\t\t\t\t${(0,Es.I)(ws,"vec4","col1",(0,Es.nb)(ws,"diffuseSampler",(0,Es.W)(ws,"vMainUV1")))}\n\t\t\t\t\tbaseColor = ${(0,Es.p)(ws,"vec4",`col1.rgb * ${(0,Es.W)(ws,"vTintAndOpacity")}.xyz`,"col1.a")};\n\t\t\t\t`
```

#### 4091. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31780-L31784` → after: `L31209-L31213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31209-L31213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31209-L31213) · [Before (L31780-L31784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31780-L31784)

```diff
-         cB() {
-           const NN = uN.e.WGSL,
-             nN = (0, uN.Db)(NN, "uArmourAtlasTexNum"),
-             eN = (0, uN._)(NN, "vMainUV1"),
-             tN = `${eN}.x * ${nN}`;
+         zP() {
+           const ss = Es.d.WGSL,
+             ws = (0, Es.Gb)(ss, "uArmourAtlasTexNum"),
+             Gs = (0, Es.W)(ss, "vMainUV1"),
+             us = `${Gs}.x * ${ws}`;
```

#### 4092. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31787-L31789` → after: `L31216-L31218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31216-L31218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31216-L31218) · [Before (L31787-L31789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31787-L31789)

```diff
-               cells: `vec2f(${nN}, 1.0)`,
-               layers: [`floor(${tN})`],
-               uv: `vec2f(fract(${tN}), ${eN}.y)`,
+               cells: `vec2f(${ws}, 1.0)`,
+               layers: [`floor(${us})`],
+               uv: `vec2f(fract(${us}), ${Gs}.y)`,
```

#### 4093. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31792` → after: `L31221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31221) · [Before (L31792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31792)

```diff
-             enchantTier: `${(0,uN.Lb)(NN,"aArmourTint")}.w`
+             enchantTier: `${(0,Es.Pb)(ss,"aArmourTint")}.w`
```

#### 4094. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31796` → after: `L31225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31225) · [Before (L31796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31796)

```diff
-     (0, KN.j)(FN)
+     (0, Ks.m)(os)
```

#### 4095. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31798` → after: `L31227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31227) · [Before (L31798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31798)

```diff
-   42034: (NN, nN, eN) => {
+   41822: (ss, ws, Gs) => {
```

#### 4096. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31802` → after: `L31230-L31231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31230-L31231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31230-L31231) · [Before (L31802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31802)

```diff
-       g: () => XN
+       f: () => ls,
+       j: () => Cs
```

#### 4097. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31804-L31809` → after: `L31233-L31238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31233-L31238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31233-L31238) · [Before (L31804-L31809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31804-L31809)

```diff
-     var tN = eN(41512),
-       ON = eN(41377),
-       VN = eN(41499),
-       uN = eN(41385),
-       KN = eN(41493),
-       HN = eN(41397);
+     var us = Gs(41302),
+       ns = Gs(41199),
+       cs = Gs(41289),
+       Es = Gs(41203),
+       Ks = Gs(41284),
+       bs = Gs(41210);
```

#### 4098. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31814` → after: `L31243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31243) · [Before (L31814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31814)

```diff
-       const nN = (0, uN.s)(NN, "vec3", (0, uN.Lb)(NN, "texAtlasIndices")),
+       const ws = (0, Es.p)(ss, "vec3", (0, Es.Pb)(ss, "texAtlasIndices")),
```

#### 4099. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31817-L31818` → after: `L31246-L31247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31246-L31247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31246-L31247) · [Before (L31817-L31818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31817-L31818)

```diff
-           const VN = (0, uN.s)(NN, "vec3", ...tN);
-           return (0, uN.s)(NN, "vec3", (0, uN.O)(NN, `equal(${nN}, ${VN})`, `${nN} == ${VN}`))
+           const cs = (0, Es.p)(ss, "vec3", ...us);
+           return (0, Es.p)(ss, "vec3", (0, Es.O)(ss, `equal(${ws}, ${cs})`, `${ws} == ${cs}`))
```

#### 4100. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31820-L31821` → after: `L31249-L31250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31249-L31250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31249-L31250) · [Before (L31820-L31821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31820-L31821)

```diff
-         tN = [`dot(${(0,uN.Lb)(NN,"aAtlasIdxFaces012")}, ${eN("0.0","1.0","2.0")})`, `dot(${(0,uN.Lb)(NN,"aAtlasIdxFaces345")}, ${eN("3.0","4.0","5.0")})`].join(" + ");
-       return `\n                    #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                        ${(0,uN.E)(NN,"float","atlasIdxIn",tN,"highp")}\n                    #else\n                        ${(0,uN.E)(NN,"float","atlasIdxIn",(0,uN.Lb)(NN,"texAtlasIndices"),"highp")}\n          … [truncated]
+         us = [`dot(${(0,Es.Pb)(ss,"aAtlasIdxFaces012")}, ${Gs("0.0","1.0","2.0")})`, `dot(${(0,Es.Pb)(ss,"aAtlasIdxFaces345")}, ${Gs("3.0","4.0","5.0")})`].join(" + ");
+       return `\n                    #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                        ${(0,Es.I)(ss,"float","atlasIdxIn",us,"highp")}\n                    #else\n                        ${(0,Es.I)(ss,"float","atlasIdxIn",(0,Es.Pb)(ss,"texAtlasIndices"),"highp")}\n          … [truncated]
```

#### 4101. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31827-L31828` → after: `L31256-L31257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31256-L31257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31256-L31257) · [Before (L31827-L31828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31827-L31828)

```diff
-         layers: null !== (nN = NN.imagesPerAtlas[0]) && void 0 !== nN ? nN : fN,
-         width: null !== (eN = NN.atlasTexelWidth) && void 0 !== eN ? eN : FN
+         layers: null !== (ws = ss.imagesPerAtlas[0]) && void 0 !== ws ? ws : Zs,
+         width: null !== (Gs = ss.atlasTexelWidth) && void 0 !== Gs ? Gs : os
```

#### 4102. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31837` → after: `L31266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31266) · [Before (L31837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31837)

```diff
-       return NN.useWebGL2 && nN > 1 && (0, uN.gb)(eN)
+       return ss.useWebGL2 && ws > 1 && (0, Es.cb)(Gs)
```

#### 4103. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31843-L31845` → after: `L31272-L31274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31272-L31274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31272-L31274) · [Before (L31843-L31845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31843-L31845)

```diff
-       const ON = (0, tN.ob)(null !== (eN = NN.atlasTexelWidth) && void 0 !== eN ? eN : FN),
-         VN = (0, uN._)(nN, "vDiffuseUV");
-       return `\n                        ${(0,uN.E)(nN,"vec2","atlasTexelUV",`${VN} * ${ON}`)}\n                        ${(0,uN.E)(nN,"vec2","atlasDdx",(0,uN.u)(nN,"atlasTexelUV"))}\n                        ${(0,uN.E)(nN,"vec2","atlasDdy",(0,uN.x)(nN,"atlasTexelUV"))}\n            … [truncated]
+       const ns = (0, us.sb)(null !== (Gs = ss.atlasTexelWidth) && void 0 !== Gs ? Gs : os),
+         cs = (0, Es.W)(ws, "vDiffuseUV");
+       return `\n                        ${(0,Es.I)(ws,"vec2","atlasTexelUV",`${cs} * ${ns}`)}\n                        ${(0,Es.I)(ws,"vec2","atlasDdx",(0,Es.t)(ws,"atlasTexelUV"))}\n                        ${(0,Es.I)(ws,"vec2","atlasDdy",(0,Es.w)(ws,"atlasTexelUV"))}\n            … [truncated]
```

#### 4104. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31849-L31850` → after: `L31278-L31279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31278-L31279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31278-L31279) · [Before (L31849-L31850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31849-L31850)

```diff
-       const KN = `textureAtlas${eN}`,
-         HN = (0, uN._)(nN, "vDiffuseUV"),
+       const Ks = `textureAtlas${Gs}`,
+         bs = (0, Es.W)(ws, "vDiffuseUV"),
```

#### 4105. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31852-L31854` → after: `L31281-L31283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31281-L31283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31281-L31283) · [Before (L31852-L31854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31852-L31854)

```diff
-         fN = eN > 0 ? `${VN} - ${tN[0].toFixed(1)} * ${eN.toFixed(1)}` : VN;
-       if (NN.useWebGL2) return (0, uN.mb)(nN, KN, HN, fN, FN);
-       const rN = NN.greedyMeshed ? `vec2(${HN}.x, (fract(${HN}.y) + floor(${fN} + 0.5)) / ${tN[eN].toFixed(1)})` : ON > 1 ? `${HN} - vec2(0.0, ${eN.toFixed(1)})` : HN;
+         Zs = Gs > 0 ? `${cs} - ${us[0].toFixed(1)} * ${Gs.toFixed(1)}` : cs;
+       if (ss.useWebGL2) return (0, Es.jb)(ws, Ks, bs, Zs, os);
+       const Us = ss.greedyMeshed ? `vec2(${bs}.x, (fract(${bs}.y) + floor(${Zs} + 0.5)) / ${us[Gs].toFixed(1)})` : ns > 1 ? `${bs} - vec2(0.0, ${Gs.toFixed(1)})` : bs;
```

#### 4106. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31860` → after: `L31289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31289) · [Before (L31860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31860)

```diff
-       return 1 === ON ? `baseColor = ${TN(NN,nN,0,tN,1,eN)};` : tN.map(((VN, uN) => `\n                        if (${eN} < ${tN[0]*(uN+1)-.5}) {\n                            baseColor = ${TN(NN,nN,uN,tN,ON,eN)};\n                        }${uN+1<ON?" else ":""}`)).join("")
+       return 1 === ns ? `baseColor = ${Qs(ss,ws,0,us,1,Gs)};` : us.map(((cs, Es) => `\n                        if (${Gs} < ${us[0]*(Es+1)-.5}) {\n                            baseColor = ${Qs(ss,ws,Es,us,ns,Gs)};\n                        }${Es+1<ns?" else ":""}`)).join("")
```

#### 4107. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31864` → after: `L31293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31293) · [Before (L31864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31864)

```diff
-       return `\n                    ${(0,uN.E)(NN,"float","animParamIndex","3.0 * min(numAnimTextures, floor(atlasIdxIn))")}\n                    ${(0,uN.E)(NN,"float","animStateMask",nN((0,uN.zb)(NN,"animParamIndex")))}\n                    ${(0,uN.E)(NN,"float","animTexIndexSta … [truncated]
+       return `\n                    ${(0,Es.I)(ss,"float","animParamIndex","3.0 * min(numAnimTextures, floor(atlasIdxIn))")}\n                    ${(0,Es.I)(ss,"float","animStateMask",ws((0,Es.Ab)(ss,"animParamIndex")))}\n                    ${(0,Es.I)(ss,"float","animTexIndexSta … [truncated]
```

#### 4108. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31871` → after: `L31300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31300) · [Before (L31871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31871)

```diff
-         ...(0, ON.d)("ATLAS_TEXTURE"),
+         ...(0, ns.e)("ATLAS_TEXTURE"),
```

#### 4109. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31879` → after: `L31308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31308) · [Before (L31879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31879)

```diff
-         for (let nN = 0; nN < this.textureAtlases.length; nN++) NN.push(`textureAtlas${nN}`)
+         for (let ws = 0; ws < this.textureAtlases.length; ws++) ss.push(`textureAtlas${ws}`)
```

#### 4110. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31885` → after: `L31314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31314) · [Before (L31885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31885)

```diff
-         return this.animDataPerTex ? (0, VN.d)([{
+         return this.animDataPerTex ? (0, cs.b)([{
```

#### 4111. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31901-L31902` → after: `L31330-L31331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31330-L31331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31330-L31331) · [Before (L31901-L31902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31901-L31902)

```diff
-           if (this.textureAtlases[tN]) NN.setTexture(`textureAtlas${tN}`, this.textureAtlases[tN]);
-           else null === (eN = NN.expectTexture) || void 0 === eN || eN.call(NN, `textureAtlas${tN}`)
+           if (this.textureAtlases[us]) ss.setTexture(`textureAtlas${us}`, this.textureAtlases[us]);
+           else null === (Gs = ss.expectTexture) || void 0 === Gs || Gs.call(ss, `textureAtlas${us}`)
```

#### 4112. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31913` → after: `L31342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31342) · [Before (L31913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31913)

```diff
-             return null !== (eN = this.imagesPerAtlas[nN]) && void 0 !== eN ? eN : fN
+             return null !== (Gs = this.imagesPerAtlas[ws]) && void 0 !== Gs ? Gs : Zs
```

#### 4113. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31915-L31918` → after: `L31344-L31347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31344-L31347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31344-L31347) · [Before (L31915-L31918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31915-L31918)

```diff
-           ON = eN.map(((NN, eN) => (0, uN.xb)(nN, `textureAtlas${eN}`, this.useWebGL2 ? "2dArray" : "2d"))).join("\n"),
-           VN = (0, uN.Db)(nN, "uAnimData"),
-           KN = (0, uN.Db)(nN, "uAnimDataPerTex"),
-           HN = (0, uN.k)(nN),
+           ns = Gs.map(((ss, Gs) => (0, Es.wb)(ws, `textureAtlas${Gs}`, this.useWebGL2 ? "2dArray" : "2d"))).join("\n"),
+           cs = (0, Es.Gb)(ws, "uAnimData"),
+           Ks = (0, Es.Gb)(ws, "uAnimDataPerTex"),
+           bs = (0, Es.j)(ws),
```

#### 4114. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31920-L31921` → after: `L31349-L31350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31349-L31350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31349-L31350) · [Before (L31920-L31921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31920-L31921)

```diff
-             const nN = (0, uN.Gb)(NN, "texAtlasIndex", "float", "mediump");
-             return (0, uN.gb)(NN) ? nN : `#ifdef WEBGL2\nflat ${(0,uN.Gb)(NN,"texAtlasIndex","float","highp")}\n#else\n${nN}\n#endif`
+             const ws = (0, Es.Kb)(ss, "texAtlasIndex", "float", "mediump");
+             return (0, Es.cb)(ss) ? ws : `#ifdef WEBGL2\nflat ${(0,Es.Kb)(ss,"texAtlasIndex","float","highp")}\n#else\n${ws}\n#endif`
```

#### 4115. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31923` → after: `L31352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31352) · [Before (L31923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31923)

```diff
-           dN = (0, uN._)(nN, "texAtlasIndex");
+           Ps = (0, Es.W)(ws, "texAtlasIndex");
```

#### 4116. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31926-L31927` → after: `L31355-L31356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31355-L31356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31355-L31356) · [Before (L31926-L31927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31926-L31927)

```diff
-           CUSTOM_VERTEX_MAIN_BEGIN: rN(nN) + (this.animDataPerTex ? `\n                    ${(0,uN.E)(nN,"float","animTick",(0,uN.ab)(nN,"animTick",`${VN}.x`))}\n                    ${(0,uN.E)(nN,"float","animTickStride",`${VN}.y`)}\n                    ${(0,uN.E)(nN,"float","num … [truncated]
-           CUSTOM_VERTEX_DEFINITIONS: `\n                ${(0,uN.gb)(nN)?"":ON}\n                ${(0,uN.i)(nN,"texAtlasIndices","float","mediump")}\n                #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                    ${(0,uN.i)(nN,"aAtlasIdxFaces012","vec3","highp")}\n           … [truncated]
+           CUSTOM_VERTEX_MAIN_BEGIN: Us(ws) + (this.animDataPerTex ? `\n                    ${(0,Es.I)(ws,"float","animTick",(0,Es.Z)(ws,"animTick",`${cs}.x`))}\n                    ${(0,Es.I)(ws,"float","animTickStride",`${cs}.y`)}\n                    ${(0,Es.I)(ws,"float","numA … [truncated]
+           CUSTOM_VERTEX_DEFINITIONS: `\n                ${(0,Es.cb)(ws)?"":ns}\n                ${(0,Es.g)(ws,"texAtlasIndices","float","mediump")}\n                #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                    ${(0,Es.g)(ws,"aAtlasIdxFaces012","vec3","highp")}\n           … [truncated]
```

#### 4117. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31930-L31931` → after: `L31359-L31360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31359-L31360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31359-L31360) · [Before (L31930-L31931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31930-L31931)

```diff
-           [(0, uN.H)(nN)]: `${jN(this,nN)}${hN(this,nN,dN,tN)}`,
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${ON}\n                ${FN}\n            `
+           [(0, Es.M)(ws)]: `${ks(this,ws)}${Ms(this,ws,Ps,us)}`,
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${ns}\n                ${os}\n            `
```

#### 4118. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31935` → after: `L31364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31364) · [Before (L31935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31935)

```diff
-     (0, HN.j)(XN)
+     (0, bs.m)(Cs)
```

#### 4119. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31937` → after: `L31366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31366) · [Before (L31937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31937)

```diff
-   42061: (NN, nN, eN) => {
+   41839: (ss, ws, Gs) => {
```

#### 4120. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31941-L31942` → after: `L31371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31371) · [Before (L31941-L31942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31941-L31942)

```diff
-       j: () => jN,
-       m: () => rN
+       i: () => Us
```

#### 4121. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31944-L31949` → after: `L31373-L31378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31373-L31378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31373-L31378) · [Before (L31944-L31949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31944-L31949)

```diff
-     var tN = eN(41512),
-       ON = eN(41377),
-       VN = eN(41499),
-       uN = eN(41385),
-       KN = eN(41397),
-       HN = eN(41393);
+     var us = Gs(41302),
+       ns = Gs(41199),
+       cs = Gs(41289),
+       Es = Gs(41203),
+       Ks = Gs(41210),
+       bs = Gs(41207);
```

#### 4122. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31965` → after: `L31394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31394) · [Before (L31965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31965)

```diff
-       return `${NN}.r > 0.0 || ${NN}.g > 0.0 || ${NN}.b > 0.0`
+       return `${ss}.r > 0.0 || ${ss}.g > 0.0 || ${ss}.b > 0.0`
```

#### 4123. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31969-L31971` → after: `L31398-L31400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31398-L31400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31398-L31400) · [Before (L31969-L31971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31969-L31971)

```diff
-       const ON = (nN, eN) => (0, uN.E)(NN, "float", nN, eN),
-         VN = (nN, eN) => (0, uN.E)(NN, "vec3", nN, eN);
-       return `\n\t\t${VN("localPos",`rotationY(${nN}.w) * ${eN}.xyz`)}\n\t\t${ON("tickVal",`${eN}.w / 1000.0`)}\n\t\t${ON("mix1","addLine(localPos, tickVal, 1.1)")}\n\t\t${ON("mix2","addLine(localPos / GOLDEN_RATIO, tickVal / GOLDEN_RATIO, 2.4)")}\n\t\t${ON("totalMix","mix1 * 0.7 … [truncated]
+       const ns = (ws, Gs) => (0, Es.I)(ss, "float", ws, Gs),
+         cs = (ws, Gs) => (0, Es.I)(ss, "vec3", ws, Gs);
+       return `\n\t\t${cs("localPos",`rotationY(${ws}.w) * ${Gs}.xyz`)}\n\t\t${ns("tickVal",`${Gs}.w / 1000.0`)}\n\t\t${ns("mix1","addLine(localPos, tickVal, 1.1)")}\n\t\t${ns("mix2","addLine(localPos / GOLDEN_RATIO, tickVal / GOLDEN_RATIO, 2.4)")}\n\t\t${ns("totalMix","mix1 * 0.7 … [truncated]
```

#### 4124. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31975-L31977` → after: `L31404-L31406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31404-L31406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31404-L31406) · [Before (L31975-L31977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31975-L31977)

```diff
-       const nN = (0, uN._)(NN, "vEnchantRgbAndRotY"),
-         eN = (0, uN._)(NN, "vPositionAndAnimTick");
-       return `\n\t\t\n\t\tif (${LN(nN)}) {\n\t\t\t${BN(NN,nN,eN,"baseColor.xyz")}\n\t\t\t${(0,uN.rb)(NN,"color","mix(color.xyz, newColor, totalMix)")}\n\t\t}\n\t`
+       const ws = (0, Es.W)(ss, "vEnchantRgbAndRotY"),
+         Gs = (0, Es.W)(ss, "vPositionAndAnimTick");
+       return `\n\t\t\n\t\tif (${xs(ws)}) {\n\t\t\t${qs(ss,ws,Gs,"baseColor.xyz")}\n\t\t\t${(0,Es.rb)(ss,"color","mix(color.xyz, newColor, totalMix)")}\n\t\t}\n\t`
```

#### 4125. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31981` → after: `L31410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31410) · [Before (L31981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31981)

```diff
-       return `fn ${NN}(rgbAndRotY: vec4f, posAndTick: vec4f, albedo: vec3f) -> vec4f {\n\tif (!(${LN("rgbAndRotY")})) {\n\t\treturn vec4f(0.0);\n\t}\n\t${BN(uN.e.WGSL,"rgbAndRotY","posAndTick","albedo")}\n\treturn vec4f(newColor, totalMix);\n}\n`
+       return `fn ${ss}(rgbAndRotY: vec4f, posAndTick: vec4f, albedo: vec3f) -> vec4f {\n\tif (!(${xs("rgbAndRotY")})) {\n\t\treturn vec4f(0.0);\n\t}\n\t${qs(Es.d.WGSL,"rgbAndRotY","posAndTick","albedo")}\n\treturn vec4f(newColor, totalMix);\n}\n`
```

#### 4126. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31988` → after: `L31417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31417) · [Before (L31988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31988)

```diff
-         ...(0, ON.d)("ENCHANTMENT"),
+         ...(0, ns.e)("ENCHANTMENT"),
```

#### 4127. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31999` → after: `L31428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31428) · [Before (L31999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L31999)

```diff
-         if (!fN.wj()) {
+         if (!Zs.yx()) {
```

#### 4128. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32006` → after: `L31435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31435) · [Before (L32006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32006)

```diff
-       getUniforms: NN => (0, uN.gb)(NN) ? {} : (0, VN.d)(FN, "vertex", NN),
+       getUniforms: ss => (0, Es.cb)(ss) ? {} : (0, cs.b)(os, "vertex", ss),
```

#### 4129. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32009-L32013` → after: `L31438-L31442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31438-L31442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31438-L31442) · [Before (L32009-L32013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32009-L32013)

```diff
-           const NN = (0, uN.ab)(nN, "timeMs", "uAnimTick"),
-             eN = (0, uN.Lb)(nN, "aEnchantmentSpeed"),
-             tN = (0, uN.Lb)(nN, "aEnchantmentColour"),
-             ON = (0, uN.Nb)(nN, "vEnchantRgbAndRotY"),
-             VN = (0, uN.Nb)(nN, "vPositionAndAnimTick");
+           const ss = (0, Es.Z)(ws, "timeMs", "uAnimTick"),
+             Gs = (0, Es.Pb)(ws, "aEnchantmentSpeed"),
+             us = (0, Es.Pb)(ws, "aEnchantmentColour"),
+             ns = (0, Es.Sb)(ws, "vEnchantRgbAndRotY"),
+             cs = (0, Es.Sb)(ws, "vPositionAndAnimTick");
```

#### 4130. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32015-L32016` → after: `L31444-L31445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31444-L31445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31444-L31445) · [Before (L32015-L32016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32015-L32016)

```diff
-             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,uN.i)(nN,"aEnchantmentColour","vec3","lowp")}\n\t\t\t\t\t${(0,uN.i)(nN,"aEnchantmentSpeed","float","lowp")}\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${(0,uN.i)(nN,"aPosition","vec3","lowp")}\n\t\t\t\t\t\t${(0,uN. … [truncated]
-             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${ON} = ${(0,uN.s)(nN,"vec4",tN,`${(0,uN.Lb)(nN,"aRotation")}.y`)};\n\n\t\t\t\t\t\t\n\t\t\t\t\t\t${(0,uN.rb)(nN,VN,`worldPos.xyz - ${(0,uN.Lb)(nN,"aPosition")} + ${(0,uN.Lb)(nN,"aOffset")}`) … [truncated]
+             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,Es.g)(ws,"aEnchantmentColour","vec3","lowp")}\n\t\t\t\t\t${(0,Es.g)(ws,"aEnchantmentSpeed","float","lowp")}\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${(0,Es.g)(ws,"aPosition","vec3","lowp")}\n\t\t\t\t\t\t${(0,Es. … [truncated]
+             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${ns} = ${(0,Es.p)(ws,"vec4",us,`${(0,Es.Pb)(ws,"aRotation")}.y`)};\n\n\t\t\t\t\t\t\n\t\t\t\t\t\t${(0,Es.rb)(ws,cs,`worldPos.xyz - ${(0,Es.Pb)(ws,"aPosition")} + ${(0,Es.Pb)(ws,"aOffset")}`) … [truncated]
```

#### 4131. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32020-L32022` → after: `L31449-L31451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31449-L31451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31449-L31451) · [Before (L32020-L32022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32020-L32022)

```diff
-           const NN = (NN, eN) => (0, uN.E)(nN, "float", NN, eN),
-             eN = (NN, eN) => (0, uN.E)(nN, "vec3", NN, eN),
-             ON = (NN, eN) => (0, uN.E)(nN, "vec4", NN, eN);
+           const ss = (ss, Gs) => (0, Es.I)(ws, "float", ss, Gs),
+             Gs = (ss, Gs) => (0, Es.I)(ws, "vec3", ss, Gs),
+             ns = (ss, Gs) => (0, Es.I)(ws, "vec4", ss, Gs);
```

#### 4132. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32024` → after: `L31453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31453) · [Before (L32024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32024)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,uN.Gb)(nN,"vEnchantRgbAndRotY","vec4","lowp")}\n\t\t\t\t\t${(0,uN.Gb)(nN,"vPositionAndAnimTick","vec4","highp")}\n\n\t\t\t\t\t${(0,uN.z)(nN,"float","GOLDEN_RATIO",(0,tN.ob)((1+Math.sqrt(5))/2))}\n\t\t\t\t\t${(0,uN.z)(nN," … [truncated]
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,Es.Kb)(ws,"vEnchantRgbAndRotY","vec4","lowp")}\n\t\t\t\t\t${(0,Es.Kb)(ws,"vPositionAndAnimTick","vec4","highp")}\n\n\t\t\t\t\t${(0,Es.z)(ws,"float","GOLDEN_RATIO",(0,us.sb)((1+Math.sqrt(5))/2))}\n\t\t\t\t\t${(0,Es.z)(ws," … [truncated]
```

#### 4133. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32029` → after: `L31458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31458) · [Before (L32029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32029)

```diff
-               (0, uN.tb)(nN, "P.x == 0.0 && P.y == 0.0 && P.z == 0.0", "0.00001", "P.x")
+               (0, Es.sb)(ws, "P.x == 0.0 && P.y == 0.0 && P.z == 0.0", "0.00001", "P.x")
```

#### 4134. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32031` → after: `L31460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31460) · [Before (L32031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32031)

```diff
-               eN("Pi", `floor(P + dot(P, ${(0,uN.s)(nN,"vec3","SKEWFACTOR")}))`)
+               Gs("Pi", `floor(P + dot(P, ${(0,Es.p)(ws,"vec3","SKEWFACTOR")}))`)
```

#### 4135. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32034` → after: `L31463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31463) · [Before (L32034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32034)

```diff
-               eN("x0", `P - Pi + dot(Pi, ${(0,uN.s)(nN,"vec3","UNSKEWFACTOR")})`)
+               Gs("x0", `P - Pi + dot(Pi, ${(0,Es.p)(ws,"vec3","UNSKEWFACTOR")})`)
```

#### 4136. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32058` → after: `L31487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31487) · [Before (L32058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32058)

```diff
-               ON("v1234_x", (0, uN.s)(nN, "vec4", "x0.x", "x1.x", "x2.x", "x3.x"))
+               ns("v1234_x", (0, Es.p)(ws, "vec4", "x0.x", "x1.x", "x2.x", "x3.x"))
```

#### 4137. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32061` → after: `L31490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31490) · [Before (L32061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32061)

```diff
-               ON("v1234_y", (0, uN.s)(nN, "vec4", "x0.y", "x1.y", "x2.y", "x3.y"))
+               ns("v1234_y", (0, Es.p)(ws, "vec4", "x0.y", "x1.y", "x2.y", "x3.y"))
```

#### 4138. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32064` → after: `L31493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31493) · [Before (L32064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32064)

```diff
-               ON("v1234_z", (0, uN.s)(nN, "vec4", "x0.z", "x1.z", "x2.z", "x3.z"))
+               ns("v1234_z", (0, Es.p)(ws, "vec4", "x0.z", "x1.z", "x2.z", "x3.z"))
```

#### 4139. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32067` → after: `L31496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31496) · [Before (L32067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32067)

```diff
-               eN("Pi_inc1", `step(Pi, ${(0,uN.s)(nN,"vec3","69.0 - 1.5")}) * (Pi + 1.0)`)
+               Gs("Pi_inc1", `step(Pi, ${(0,Es.p)(ws,"vec3","69.0 - 1.5")}) * (Pi + 1.0)`)
```

#### 4140. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32070` → after: `L31499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31499) · [Before (L32070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32070)

```diff
-               ON("Pt", `${(0,uN.s)(nN,"vec4","Pi.xy","Pi_inc1.xy")} + ${(0,uN.s)(nN,"vec2","50.0","161.0")}.xyxy`)
+               ns("Pt", `${(0,Es.p)(ws,"vec4","Pi.xy","Pi_inc1.xy")} + ${(0,Es.p)(ws,"vec2","50.0","161.0")}.xyxy`)
```

#### 4141. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32073` → after: `L31502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31502) · [Before (L32073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32073)

```diff
-               ON("V1xy_V2xy", `mix(Pt.xyxy, Pt.zwzw, ${(0,uN.s)(nN,"vec4","Pi_1.xy","Pi_2.xy")})`)
+               ns("V1xy_V2xy", `mix(Pt.xyxy, Pt.zwzw, ${(0,Es.p)(ws,"vec4","Pi_1.xy","Pi_2.xy")})`)
```

#### 4142. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32076` → after: `L31505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31505) · [Before (L32076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32076)

```diff
-               (0, uN.s)(nN, "vec4", "Pt.x", "V1xy_V2xy.xz", "Pt.z")
+               (0, Es.p)(ws, "vec4", "Pt.x", "V1xy_V2xy.xz", "Pt.z")
```

#### 4143. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32078` → after: `L31507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31507) · [Before (L32078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32078)

```diff
-               (0, uN.s)(nN, "vec4", "Pt.y", "V1xy_V2xy.yw", "Pt.w")
+               (0, Es.p)(ws, "vec4", "Pt.y", "V1xy_V2xy.yw", "Pt.w")
```

#### 4144. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32080` → after: `L31509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31509) · [Before (L32080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32080)

```diff
-               (0, uN.z)(nN, "vec3", "SOMELARGEFLOATS", (0, uN.s)(nN, "vec3", "635.298681", "682.357502", "668.926525"))
+               (0, Es.z)(ws, "vec3", "SOMELARGEFLOATS", (0, Es.p)(ws, "vec3", "635.298681", "682.357502", "668.926525"))
```

#### 4145. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32083` → after: `L31512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31512) · [Before (L32083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32083)

```diff
-               (0, uN.z)(nN, "vec3", "ZINC", (0, uN.s)(nN, "vec3", "48.500388", "65.294118", "63.934599"))
+               (0, Es.z)(ws, "vec3", "ZINC", (0, Es.p)(ws, "vec3", "48.500388", "65.294118", "63.934599"))
```

#### 4146. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32092` → after: `L31521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31521) · [Before (L32092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32092)

```diff
-               (0, uN.tb)(nN, "Pi_1.z < 0.5", "lowz_mods", "highz_mods")
+               (0, Es.sb)(ws, "Pi_1.z < 0.5", "lowz_mods", "highz_mods")
```

#### 4147. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32094` → after: `L31523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31523) · [Before (L32094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32094)

```diff
-               (0, uN.tb)(nN, "Pi_2.z < 0.5", "lowz_mods", "highz_mods")
+               (0, Es.sb)(ws, "Pi_2.z < 0.5", "lowz_mods", "highz_mods")
```

#### 4148. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32096` → after: `L31525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31525) · [Before (L32096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32096)

```diff
-               ON("hash_0", `fract( Pt * ${(0,uN.s)(nN,"vec4","lowz_mods.x","Pi_1.x","Pi_2.x","highz_mods.x")} ) - 0.49999`)
+               ns("hash_0", `fract( Pt * ${(0,Es.p)(ws,"vec4","lowz_mods.x","Pi_1.x","Pi_2.x","highz_mods.x")} ) - 0.49999`)
```

#### 4149. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32099` → after: `L31528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31528) · [Before (L32099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32099)

```diff
-               ON("hash_1", `fract( Pt * ${(0,uN.s)(nN,"vec4","lowz_mods.y","Pi_1.y","Pi_2.y","highz_mods.y")} ) - 0.49999`)
+               ns("hash_1", `fract( Pt * ${(0,Es.p)(ws,"vec4","lowz_mods.y","Pi_1.y","Pi_2.y","highz_mods.y")} ) - 0.49999`)
```

#### 4150. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32102` → after: `L31531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31531) · [Before (L32102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32102)

```diff
-               ON("hash_2", `fract( Pt * ${(0,uN.s)(nN,"vec4","lowz_mods.z","Pi_1.z","Pi_2.z","highz_mods.z")} ) - 0.49999`)
+               ns("hash_2", `fract( Pt * ${(0,Es.p)(ws,"vec4","lowz_mods.z","Pi_1.z","Pi_2.z","highz_mods.z")} ) - 0.49999`)
```

#### 4151. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32105` → after: `L31534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31534) · [Before (L32105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32105)

```diff
-               ON("grad_results", `${(0,uN.db)(nN,"hash_0 * hash_0 + hash_1 * hash_1 + hash_2 * hash_2")} * ( hash_0 * v1234_x + hash_1 * v1234_y + hash_2 * v1234_z )`)
+               ns("grad_results", `${(0,Es._)(ws,"hash_0 * hash_0 + hash_1 * hash_1 + hash_2 * hash_2")} * ( hash_0 * v1234_x + hash_1 * v1234_y + hash_2 * v1234_z )`)
```

#### 4152. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32114-L32115` → after: `L31543-L31544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31543-L31544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31543-L31544) · [Before (L32114-L32115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32114-L32115)

```diff
-               (0, uN.s)(nN, "vec4", "0.0")
-             });\n\ t\ t\ t\ t\ t\ tkernel_weights = kernel_weights * kernel_weights * kernel_weights;\n\ t\ t\ t\ t\ t\ treturn dot(kernel_weights, grad_results) * FINAL_NORMALIZATION;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,uN.C)(nN,"mat3","rotationY",[{name:"y",type:" … [truncated]
+               (0, Es.p)(ws, "vec4", "0.0")
+             });\n\ t\ t\ t\ t\ t\ tkernel_weights = kernel_weights * kernel_weights * kernel_weights;\n\ t\ t\ t\ t\ t\ treturn dot(kernel_weights, grad_results) * FINAL_NORMALIZATION;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,Es.B)(ws,"mat3","rotationY",[{name:"y",type:" … [truncated]
```

#### 4153. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32117-L32118` → after: `L31546-L31547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31546-L31547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31546-L31547) · [Before (L32117-L32118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32117-L32118)

```diff
-               (0, uN.s)(nN, "mat3", "-cos(y)", "0.0", "-sin(y)", "0.0", "1.0", "0.0", "sin(y)", "0.0", "-cos(y)")
-             };\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t\n\t\t\t\t\t${(0,uN.C)(nN,"float","pcurve",[{name:"x",type:"float"},{name:"a",type:"float"},{name:"b",type:"float"}],`\
+               (0, Es.p)(ws, "mat3", "-cos(y)", "0.0", "-sin(y)", "0.0", "1.0", "0.0", "sin(y)", "0.0", "-cos(y)")
+             };\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t\n\t\t\t\t\t${(0,Es.B)(ws,"float","pcurve",[{name:"x",type:"float"},{name:"a",type:"float"},{name:"b",type:"float"}],`\
```

#### 4154. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32122` → after: `L31551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31551) · [Before (L32122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32122)

```diff
-             n\ t\ t\ t\ t\ t\ treturn k * pow(x, a) * pow(1.0 - x, b);\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,uN.C)(nN,"float","addLine",[{name:"localPos",type:"vec3"},{name:"tickVal",type:"float"},{name:"tiltScale",type:"float"}],`\
+             n\ t\ t\ t\ t\ t\ treturn k * pow(x, a) * pow(1.0 - x, b);\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,Es.B)(ws,"float","addLine",[{name:"localPos",type:"vec3"},{name:"tickVal",type:"float"},{name:"tiltScale",type:"float"}],`\
```

#### 4155. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32130` → after: `L31559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31559) · [Before (L32130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32130)

```diff
-               NN("intersection", `dot(\n\t\t\t\t\t\t\tlocalPos * ${(0,uN.s)(nN,"vec3","tiltScale","1.0","tiltScale")},\n\t\t\t\t\t\t\tnormalize(${(0,uN.s)(nN,"vec3","sin(planeAnim) * PLANE_TILT_AMOUNT","1.0","cos(planeAnim) * PLANE_TILT_AMOUNT")})\n\t\t\t\t\t\t)`)
+               ss("intersection", `dot(\n\t\t\t\t\t\t\tlocalPos * ${(0,Es.p)(ws,"vec3","tiltScale","1.0","tiltScale")},\n\t\t\t\t\t\t\tnormalize(${(0,Es.p)(ws,"vec3","sin(planeAnim) * PLANE_TILT_AMOUNT","1.0","cos(planeAnim) * PLANE_TILT_AMOUNT")})\n\t\t\t\t\t\t)`)
```

#### 4156. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32133` → after: `L31562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31562) · [Before (L32133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32133)

```diff
-               NN("sawtooth", (0, uN.kb)(nN, "intersection - loopedTickVal", "1.0"))
+               ss("sawtooth", (0, Es.gb)(ws, "intersection - loopedTickVal", "1.0"))
```

#### 4157. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32136` → after: `L31565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31565) · [Before (L32136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32136)

```diff
-               eN("noisePos", `localPos * 4.0 - ${(0,uN.s)(nN,"vec3","0.0","tickVal * GOLDEN_RATIO * GOLDEN_RATIO","0.0")}`)
+               Gs("noisePos", `localPos * 4.0 - ${(0,Es.p)(ws,"vec3","0.0","tickVal * GOLDEN_RATIO * GOLDEN_RATIO","0.0")}`)
```

#### 4158. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32147` → after: `L31576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31576) · [Before (L32147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32147)

```diff
-             n\ n\ t\ t\ t\ t\ t\ treturn ramp;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,HN.c)(nN,"enchantment")}\n\t\t\t\t`,
+             n\ n\ t\ t\ t\ t\ t\ treturn ramp;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,bs.c)(ws,"enchantment")}\n\t\t\t\t`,
```

#### 4159. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32154` → after: `L31583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31583) · [Before (L32154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32154)

```diff
-     (0, KN.j)(hN)
+     (0, Ks.m)(Ms)
```

#### 4160. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32156` → after: `L31585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31585) · [Before (L32156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32156)

```diff
-   41524: (NN, nN, eN) => {
+   41309: (ss, ws, Gs) => {
```

#### 4161. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32159` → after: `L31588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31588) · [Before (L32159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32159)

```diff
-       f: () => jN,
+       h: () => ks,
```

#### 4162. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32163-L32170` → after: `L31592-L31599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31592-L31599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31592-L31599) · [Before (L32163-L32170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32163-L32170)

```diff
-     var tN = eN(41512),
-       ON = eN(41533),
-       VN = eN(41542),
-       uN = eN(41377),
-       KN = eN(41499),
-       HN = eN(41385),
-       FN = eN(41416),
-       fN = eN(41397);
+     var us = Gs(41302),
+       ns = Gs(41312),
+       cs = Gs(41319),
+       Es = Gs(41199),
+       Ks = Gs(41289),
+       bs = Gs(41203),
+       os = Gs(41229),
+       Zs = Gs(41210);
```

#### 4163. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32173` → after: `L31602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31602) · [Before (L32173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32173)

```diff
-       const tN = (0, FN.r)(NN, jN, function(NN, nN, eN, tN) {
+       const us = (0, os.o)(ss, ks, function(ss, ws, Gs, us) {
```

#### 4164. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32175` → after: `L31604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31604) · [Before (L32175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32175)

```diff
-           Ir: NN,
+           Vo: ss,
```

#### 4165. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32189` → after: `L31618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31618) · [Before (L32189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32189)

```diff
-       (0, tN.X)(eN.x, eN.y, eN.z, eN.w, nN) && (eN.x = nN[0], eN.y = nN[1], eN.z = nN[2], eN.w = nN[3], NN.uniformLightVersion++)
+       (0, us._)(Gs.x, Gs.y, Gs.z, Gs.w, ws) && (Gs.x = ws[0], Gs.y = ws[1], Gs.z = ws[2], Gs.w = ws[3], ss.uniformLightVersion++)
```

#### 4166. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32201` → after: `L31630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31630) · [Before (L32201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32201)

```diff
-         ...(0, uN.d)("ENTITY_LIGHT"),
+         ...(0, Es.e)("ENTITY_LIGHT"),
```

#### 4167. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32208` → after: `L31637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31637) · [Before (L32208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32208)

```diff
-         (0, ON.c)(NN, this.Ir.NT);
+         (0, ns.b)(ss, this.Vo.Jq);
```

#### 4168. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32210` → after: `L31639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31639) · [Before (L32210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32210)

```diff
-         tN ? (0, fN.c)(NN, tN) : LN.disableUnusedSpecularTerm(NN, VN);
+         us ? (0, Zs.d)(ss, us) : xs.disableUnusedSpecularTerm(ss, cs);
```

#### 4169. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32215` → after: `L31644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31644) · [Before (L32215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32215)

```diff
-         return (0, KN.d)(this.uniformLevels ? [...VN.g, {
+         return (0, Ks.b)(this.uniformLevels ? [...cs.f, {
```

#### 4170. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32218` → after: `L31647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31647) · [Before (L32218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32218)

```diff
-         }] : VN.g, "both", NN)
+         }] : cs.f, "both", ss)
```

#### 4171. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32224` → after: `L31653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31653) · [Before (L32224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32224)

```diff
-         return (0, VN.v)(this.Ir) + this.uniformLightVersion
+         return (0, cs.v)(this.Vo) + this.uniformLightVersion
```

#### 4172. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32227` → after: `L31656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31656) · [Before (L32227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32227)

```diff
-         this.Ir.NT && !this.uniformLevels && NN.push("aLightLevels")
+         this.Vo.Jq && !this.uniformLevels && ss.push("aLightLevels")
```

#### 4173. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32231` → after: `L31660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31660) · [Before (L32231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32231)

```diff
-           const NN = this.uniformLevels ? (0, HN.Db)(nN, "uEntityLightLevels") : (0, HN.Lb)(nN, "aLightLevels");
+           const ss = this.uniformLevels ? (0, bs.Gb)(ws, "uEntityLightLevels") : (0, bs.Pb)(ws, "aLightLevels");
```

#### 4174. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32233-L32234` → after: `L31662-L31663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31662-L31663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31662-L31663) · [Before (L32233-L32234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32233-L32234)

```diff
-             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${this.uniformLevels?"":(0,HN.i)(nN,"aLightLevels","vec4","mediump")}\n\t\t\t\t\t\t${(0,tN.P)(nN)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
-             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t{\n\t\t\t\t\t\t${(0,tN.M)(nN,NN)}\n\t\t\t\t\t\t${(0,HN.E)(nN,"vec3","blockLightContrib",(0,tN.q)(nN,"lightLevels.rgb"))}\n\t\t\t\t\t\t${(0,HN.E)(nN,"vec3","skyContrib",`mix(${(0,HN.Db)(nN,"uAmbientL … [truncated]
+             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${this.uniformLevels?"":(0,bs.g)(ws,"aLightLevels","vec4","mediump")}\n\t\t\t\t\t\t${(0,us.W)(ws)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
+             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t{\n\t\t\t\t\t\t${(0,us.T)(ws,ss)}\n\t\t\t\t\t\t${(0,bs.I)(ws,"vec3","blockLightContrib",(0,us.o)(ws,"lightLevels.rgb"))}\n\t\t\t\t\t\t${(0,bs.I)(ws,"vec3","skyContrib",`mix(${(0,bs.Gb)(ws,"uAmbientL … [truncated]
```

#### 4175. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32238-L32239` → after: `L31667-L31668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31667-L31668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31667-L31668) · [Before (L32238-L32239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32238-L32239)

```diff
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${(0,tN.P)(nN)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
-           CUSTOM_FRAGMENT_BEFORE_FOG: (0, tN.L)(nN)
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${(0,us.W)(ws)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
+           CUSTOM_FRAGMENT_BEFORE_FOG: (0, us.P)(ws)
```

#### 4176. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32243` → after: `L31672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31672) · [Before (L32243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32243)

```diff
-     (0, fN.j)(jN)
+     (0, Zs.m)(ks)
```

#### 4177. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32245` → after: `L31674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31674) · [Before (L32245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32245)

```diff
-   41397: (NN, nN, eN) => {
+   41210: (ss, ws, Gs) => {
```

#### 4178. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32252-L32255` → after: `L31681-L31684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31681-L31684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31681-L31684) · [Before (L32252-L32255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32252-L32255)

```diff
-       c: () => tN,
-       f: () => VN,
-       g: () => FN,
-       j: () => HN
+       d: () => us,
+       h: () => cs,
+       i: () => os,
+       m: () => bs
```

#### 4179. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32288` → after: `L31717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31717) · [Before (L32288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32288)

```diff
-   41393: (NN, nN, eN) => {
+   41207: (ss, ws, Gs) => {
```

#### 4180. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32292` → after: `L31721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31721) · [Before (L32292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32292)

```diff
-     var tN = eN(41385);
+     var us = Gs(41203);
```

#### 4181. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32295` → after: `L31724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31724) · [Before (L32295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32295)

```diff
-       return `\n\t\t${(0,tN.C)(NN,"vec3",`${nN}Rgb2hsv`,[{name:"c",type:"vec3"}],`\
+       return `\n\t\t${(0,us.B)(ss,"vec3",`${ws}Rgb2hsv`,[{name:"c",type:"vec3"}],`\
```

#### 4182. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32297` → after: `L31726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31726) · [Before (L32297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32297)

```diff
-         (0, tN.E)(NN, "vec4", "K", (0, tN.s)(NN, "vec4", "0.0", "-1.0 / 3.0", "2.0 / 3.0", "-1.0"))
+         (0, us.I)(ss, "vec4", "K", (0, us.p)(ss, "vec4", "0.0", "-1.0 / 3.0", "2.0 / 3.0", "-1.0"))
```

#### 4183. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32300` → after: `L31729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31729) · [Before (L32300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32300)

```diff
-         (0, tN.E)(NN, "vec4", "p", `mix(${(0,tN.s)(NN,"vec4","c.bg","K.wz")}, ${(0,tN.s)(NN,"vec4","c.gb","K.xy")}, step(c.b, c.g))`)
+         (0, us.I)(ss, "vec4", "p", `mix(${(0,us.p)(ss,"vec4","c.bg","K.wz")}, ${(0,us.p)(ss,"vec4","c.gb","K.xy")}, step(c.b, c.g))`)
```

#### 4184. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32303` → after: `L31732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31732) · [Before (L32303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32303)

```diff
-         (0, tN.E)(NN, "vec4", "q", `mix(${(0,tN.s)(NN,"vec4","p.xyw","c.r")}, ${(0,tN.s)(NN,"vec4","c.r","p.yzx")}, step(p.x, c.r))`)
+         (0, us.I)(ss, "vec4", "q", `mix(${(0,us.p)(ss,"vec4","p.xyw","c.r")}, ${(0,us.p)(ss,"vec4","c.r","p.yzx")}, step(p.x, c.r))`)
```

#### 4185. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32306` → after: `L31735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31735) · [Before (L32306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32306)

```diff
-         (0, tN.E)(NN, "float", "d", "q.x - min(q.w, q.y)")
+         (0, us.I)(ss, "float", "d", "q.x - min(q.w, q.y)")
```

#### 4186. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32309` → after: `L31738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31738) · [Before (L32309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32309)

```diff
-         (0, tN.E)(NN, "float", "e", "1.0e-10")
+         (0, us.I)(ss, "float", "e", "1.0e-10")
```

#### 4187. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32312` → after: `L31741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31741) · [Before (L32312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32312)

```diff
-         (0, tN.s)(NN, "vec3", "abs(q.z + (q.w - q.y) / (6.0 * d + e))", "d / (q.x + e)", "q.x")
+         (0, us.p)(ss, "vec3", "abs(q.z + (q.w - q.y) / (6.0 * d + e))", "d / (q.x + e)", "q.x")
```

#### 4188. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32314` → after: `L31743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31743) · [Before (L32314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32314)

```diff
-       n\ t\ t`)}\n\n\t\t${(0,tN.C)(NN,"vec3",`${nN}Hsv2rgb`,[{name:"c",type:"vec3"}],`\
+       n\ t\ t`)}\n\n\t\t${(0,us.B)(ss,"vec3",`${ws}Hsv2rgb`,[{name:"c",type:"vec3"}],`\
```

#### 4189. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32316` → after: `L31745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31745) · [Before (L32316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32316)

```diff
-         (0, tN.E)(NN, "vec4", "K", (0, tN.s)(NN, "vec4", "1.0", "2.0 / 3.0", "1.0 / 3.0", "3.0"))
+         (0, us.I)(ss, "vec4", "K", (0, us.p)(ss, "vec4", "1.0", "2.0 / 3.0", "1.0 / 3.0", "3.0"))
```

#### 4190. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32319` → after: `L31748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31748) · [Before (L32319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32319)

```diff
-         (0, tN.E)(NN, "vec3", "p", "abs(fract(c.xxx + K.xyz) * 6.0 - K.www)")
+         (0, us.I)(ss, "vec3", "p", "abs(fract(c.xxx + K.xyz) * 6.0 - K.www)")
```

#### 4191. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32322` → after: `L31751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31751) · [Before (L32322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32322)

```diff
-         (0, tN.s)(NN, "vec3", "0.0")
+         (0, us.p)(ss, "vec3", "0.0")
```

#### 4192. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32324` → after: `L31753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31753) · [Before (L32324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32324)

```diff
-         (0, tN.s)(NN, "vec3", "1.0")
+         (0, us.p)(ss, "vec3", "1.0")
```

#### 4193. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32329` → after: `L31758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31758) · [Before (L32329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32329)

```diff
-   42037: (NN, nN, eN) => {
+   41828: (ss, ws, Gs) => {
```

#### 4194. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32332-L32333` → after: `L31761-L31762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31761-L31762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31761-L31762) · [Before (L32332-L32333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32332-L32333)

```diff
-       d: () => fN,
-       e: () => FN
+       e: () => Zs,
+       g: () => os
```

#### 4195. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32335-L32339` → after: `L31764-L31768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31764-L31768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31764-L31768) · [Before (L32335-L32339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32335-L32339)

```diff
-     var tN = eN(41512),
-       ON = eN(41377),
-       VN = eN(41385),
-       uN = eN(41416),
-       KN = eN(41397);
+     var us = Gs(41302),
+       ns = Gs(41199),
+       cs = Gs(41203),
+       Es = Gs(41229),
+       Ks = Gs(41210);
```

#### 4196. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32346` → after: `L31775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31775) · [Before (L32346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32346)

```diff
-           ...(0, ON.d)("TERRAIN_FADE"),
+           ...(0, ns.e)("TERRAIN_FADE"),
```

#### 4197. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32354` → after: `L31783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31783) · [Before (L32354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32354)

```diff
-           const eN = (0, VN.jb)(nN);
+           const Gs = (0, cs.eb)(ws);
```

#### 4198. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32356-L32357` → after: `L31785-L31786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31785-L31786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31785-L31786) · [Before (L32356-L32357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32356-L32357)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${(0,tN.t)(nN)}\n            `,
-             CUSTOM_FRAGMENT_MAIN_BEGIN: `\n                #ifdef ${HN}\n                if (${eN} < 255.0 / 256.0 && ${eN} < bayerDither(${(0,VN.U)(nN)}.xy)) {\n                    discard;\n                }\n                #endif\n            `,
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${(0,us.s)(ws)}\n            `,
+             CUSTOM_FRAGMENT_MAIN_BEGIN: `\n                #ifdef ${bs}\n                if (${Gs} < 255.0 / 256.0 && ${Gs} < bayerDither(${(0,cs.U)(ws)}.xy)) {\n                    discard;\n                }\n                #endif\n            `,
```

#### 4199. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32365-L32368` → after: `L31794-L31797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31794-L31797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31794-L31797) · [Before (L32365-L32368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32365-L32368)

```diff
-         const nN = (0, uN._)(NN, 1, !1),
-           eN = (0, uN.cb)(NN, 1, !1);
-         (0, uN.wb)(NN, {
-           transparencyMode: nN ? uN.q.alphaBlend : eN ? uN.q.alphaTest : uN.q.opaque
+         const ws = (0, Es.U)(ss, 1, !1),
+           Gs = (0, Es.Y)(ss, 1, !1);
+         (0, Es.rb)(ss, {
+           transparencyMode: ws ? Es.n.alphaBlend : Gs ? Es.n.alphaTest : Es.n.opaque
```

#### 4200. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32370` → after: `L31799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31799) · [Before (L32370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32370)

```diff
-       }(0, uN.r)(NN, FN, {
+       }(0, Es.o)(ss, os, {
```

#### 4201. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32374` → after: `L31803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31803) · [Before (L32374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32374)

```diff
-     }(0, KN.j)(FN)
+     }(0, Ks.m)(os)
```

#### 4202. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32376` → after: `L31805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31805) · [Before (L32376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32376)

```diff
-   42045: (NN, nN, eN) => {
+   41830: (ss, ws, Gs) => {
```

#### 4203. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32381-L32382` → after: `L31811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31811) · [Before (L32381-L32382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32381-L32382)

```diff
-       o: () => TN,
-       q: () => BN
+       p: () => qs
```

#### 4204. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32384-L32391` → after: `L31813-L31820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31813-L31820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31813-L31820) · [Before (L32384-L32391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32384-L32391)

```diff
-     var tN = eN(41512),
-       ON = eN(41533),
-       VN = eN(41542),
-       uN = eN(41377),
-       KN = eN(41499),
-       HN = eN(41385),
-       FN = eN(41416),
-       fN = eN(41397);
+     var us = Gs(41302),
+       ns = Gs(41312),
+       cs = Gs(41319),
+       Es = Gs(41199),
+       Ks = Gs(41289),
+       bs = Gs(41203),
+       os = Gs(41229),
+       Zs = Gs(41210);
```

#### 4205. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32407` → after: `L31836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31836) · [Before (L32407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32407)

```diff
-         ...(0, uN.d)("TERRAIN_LIGHT"),
+         ...(0, Es.e)("TERRAIN_LIGHT"),
```

#### 4206. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32418` → after: `L31847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31847) · [Before (L32418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32418)

```diff
-         (0, ON.c)(NN, this.Ir.NT), NN.BLOXD_LIGHT_WORD = LN.has(eN);
+         (0, ns.b)(ss, this.Vo.Jq), ss.BLOXD_LIGHT_WORD = xs.has(Gs);
```

#### 4207. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32420` → after: `L31849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31849) · [Before (L32420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32420)

```diff
-         VN || this.warnedMissingNormals || (this.warnedMissingNormals = !0, console.error(`Material "${this.material.name}" has the terrain directional light but a mesh with no normals; it will render without a directional term. Give the mesh normals.`)), NN.BLOXD_TERRAIN_DIRECTI … [truncated]
+         cs || this.warnedMissingNormals || (this.warnedMissingNormals = !0, console.error(`Material "${this.material.name}" has the terrain directional light but a mesh with no normals; it will render without a directional term. Give the mesh normals.`)), ss.BLOXD_TERRAIN_DIRECTI … [truncated]
```

#### 4208. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32423` → after: `L31852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31852) · [Before (L32423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32423)

```diff
-         this.Ir.NT && NN.push("aPackedLightLevels")
+         this.Vo.Jq && ss.push("aPackedLightLevels")
```

#### 4209. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32426` → after: `L31855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31855) · [Before (L32426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32426)

```diff
-         const nN = (0, KN.d)(VN.g, "both", NN);
+         const ws = (0, Ks.b)(cs.f, "both", ss);
```

#### 4210. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32428-L32429` → after: `L31857-L31858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31857-L31858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31857-L31858) · [Before (L32428-L32429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32428-L32429)

```diff
-         const eN = (0, KN.d)([...(0, tN.C)(this.dirLightCount), tN.o], "vertex", NN);
-         return (0, HN.gb)(NN) ? {
+         const Gs = (0, Ks.b)([...(0, us.D)(this.dirLightCount), us.l], "vertex", ss);
+         return (0, bs.cb)(ss) ? {
```

#### 4211. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32433` → after: `L31862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31862) · [Before (L32433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32433)

```diff
-           vertex: `${nN.vertex}\n${eN.vertex}`,
+           vertex: `${ws.vertex}\n${Gs.vertex}`,
```

#### 4212. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32442` → after: `L31871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31871) · [Before (L32442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32442)

```diff
-         return (0, VN.v)(this.Ir) + (0, VN.z)(this.Ir).version
+         return (0, cs.v)(this.Vo) + (0, cs.y)(this.Vo).version
```

#### 4213. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32446-L32447` → after: `L31875-L31876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31875-L31876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31875-L31876) · [Before (L32446-L32447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32446-L32447)

```diff
-           CUSTOM_VERTEX_DEFINITIONS: `\n                    ${(0,tN._)(nN)}\n                    ${(0,tN.H)(nN)}\n                `,
-           CUSTOM_VERTEX_MAIN_END: `\n                    ${(0,tN.ab)(nN)}\n                    ${(0,tN.K)(nN,this.dirLightCount)}\n                    ${(0,tN.F)(nN)}\n                `
+           CUSTOM_VERTEX_DEFINITIONS: `\n                    ${(0,us.$)(ws)}\n                    ${(0,us.I)(ws)}\n                `,
+           CUSTOM_VERTEX_MAIN_END: `\n                    ${(0,us.db)(ws)}\n                    ${(0,us.L)(ws,this.dirLightCount)}\n                    ${(0,us.E)(ws)}\n                `
```

#### 4214. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32449-L32451` → after: `L31878-L31880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31878-L31880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31878-L31880) · [Before (L32449-L32451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32449-L32451)

```diff
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n                    ${(0,tN.V)(nN)}\n                    ${(0,tN.H)(nN)}\n                `,
-           CUSTOM_FRAGMENT_BEFORE_FOG: (0, tN.T)(nN),
-           [(0, tN.w)(nN)]: `\n                    ${(0,tN.A)(nN)}\n                    ${(0,tN.u)(nN)}\n                `
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n                    ${(0,us.Z)(ws)}\n                    ${(0,us.I)(ws)}\n                `,
+           CUSTOM_FRAGMENT_BEFORE_FOG: (0, us.X)(ws),
+           [(0, us.x)(ws)]: `\n                    ${(0,us.B)(ws)}\n                    ${(0,us.w)(ws)}\n                `
```

#### 4215. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32458` → after: `L31887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31887) · [Before (L32458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32458)

```diff
-       const tN = (0, VN.C)(NN.model.view);
+       const us = (0, cs.B)(ss.model.view);
```

#### 4216. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32460` → after: `L31889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31889) · [Before (L32460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32460)

```diff
-         Ir: NN,
+         Vo: ss,
```

#### 4217. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32462-L32463` → after: `L31891-L31892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31891-L31892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31891-L31892) · [Before (L32462-L32463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32462-L32463)

```diff
-         dirLightWriter: tN > 0 ? new VN.d(NN.model.view, tN) : null,
-         unshadedLayersWriter: tN > 0 ? new VN.l((0, VN.z)(NN)) : null,
+         dirLightWriter: us > 0 ? new cs.b(ss.model.view, us) : null,
+         unshadedLayersWriter: us > 0 ? new cs.l((0, cs.y)(ss)) : null,
```

#### 4218. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32465` → after: `L31894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31894) · [Before (L32465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32465)

```diff
-         NeN: eN,
+         ZGs: Gs,
```

#### 4219. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32472-L32474` → after: `L31901-L31903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31901-L31903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31901-L31903) · [Before (L32472-L32474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32472-L32474)

```diff
-       const eN = (0, FN.lb)(NN);
-       (0, FN.u)(eN, jN.name) || (0, FN.r)(eN, jN, TN(nN, NN)), NN.checkReadyOnlyOnce = !0, (0, FN.ob)(NN, !0)
-     }(0, fN.j)(jN)
+       const Gs = (0, os.hb)(ss);
+       (0, os.s)(Gs, ks.name) || (0, os.o)(Gs, ks, Qs(ws, ss)), ss.checkReadyOnlyOnce = !0, (0, os.ib)(ss, !0)
+     }(0, Zs.m)(ks)
```

#### 4220. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32476` → after: `L31905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31905) · [Before (L32476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32476)

```diff
-   41488: (NN, nN, eN) => {
+   41278: (ss, ws, Gs) => {
```

#### 4221. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32478-L32479` → after: `L31907-L31908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31907-L31908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31907-L31908) · [Before (L32478-L32479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32478-L32479)

```diff
-       c: () => TN,
-       e: () => fN
+       e: () => Qs,
+       g: () => Zs
```

#### 4222. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32481-L32485` → after: `L31910-L31914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31910-L31914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31910-L31914) · [Before (L32481-L32485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32481-L32485)

```diff
-     var tN = eN(41493),
-       ON = eN(41377),
-       VN = eN(41499),
-       uN = eN(41385),
-       KN = eN(41397);
+     var us = Gs(41284),
+       ns = Gs(41199),
+       cs = Gs(41289),
+       Es = Gs(41203),
+       Ks = Gs(41210);
```

#### 4223. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32521` → after: `L31950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31950) · [Before (L32521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32521)

```diff
-       return NN > 0 ? NN / tN.d : 1
+       return ss > 0 ? ss / us.c : 1
```

#### 4224. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32525-L32528` → after: `L31954-L31957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31954-L31957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31954-L31957) · [Before (L32525-L32528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32525-L32528)

```diff
-       const nN = `floor(${(0,uN.ab)(NN,"animTick","uStripTick")} / ${(0,uN.Db)(NN,"uStripTicksPerFrame")})`,
-         eN = (0, uN.Db)(NN, "uStripFrames"),
-         tN = `(${nN} - ${eN} * floor(${nN} / ${eN}))`;
-       return `clamp(${tN} - ${eN} * step(${eN}, ${tN}) + ${eN} * step(${tN}, -0.5), 0.0, ${eN} - 1.0)`
+       const ws = `floor(${(0,Es.Z)(ss,"animTick","uStripTick")} / ${(0,Es.Gb)(ss,"uStripTicksPerFrame")})`,
+         Gs = (0, Es.Gb)(ss, "uStripFrames"),
+         us = `(${ws} - ${Gs} * floor(${ws} / ${Gs}))`;
+       return `clamp(${us} - ${Gs} * step(${Gs}, ${us}) + ${Gs} * step(${us}, -0.5), 0.0, ${Gs} - 1.0)`
```

#### 4225. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32532` → after: `L31961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31961) · [Before (L32532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32532)

```diff
-       return `clamp(${nN}, ${(0,uN.s)(NN,"vec2","0.0")}, ${(0,uN.s)(NN,"vec2","1.0 - 1.0 / 2048.0")})`
+       return `clamp(${ws}, ${(0,Es.p)(ss,"vec2","0.0")}, ${(0,Es.p)(ss,"vec2","1.0 - 1.0 / 2048.0")})`
```

#### 4226. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32536` → after: `L31965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31965) · [Before (L32536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32536)

```diff
-       return (0, uN.s)(NN, "vec2", `${nN}.x / ${(0,uN.Db)(NN,"uStripColumns")}`, `(${nN}.y + ${eN}) / ${(0,uN.Db)(NN,"uStripRows")}`)
+       return (0, Es.p)(ss, "vec2", `${ws}.x / ${(0,Es.Gb)(ss,"uStripColumns")}`, `(${ws}.y + ${Gs}) / ${(0,Es.Gb)(ss,"uStripRows")}`)
```

#### 4227. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32543-L32544` → after: `L31972-L31973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31972-L31973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31972-L31973) · [Before (L32543-L32544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32543-L32544)

```diff
-         defines: () => (0, ON.d)("TEXTURE_STRIP"),
-         getUniforms: NN => (0, VN.d)((0, uN.gb)(NN) ? FN : HN, "fragment", NN),
+         defines: () => (0, ns.e)("TEXTURE_STRIP"),
+         getUniforms: ss => (0, cs.b)((0, Es.cb)(ss) ? os : bs, "fragment", ss),
```

#### 4228. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32553-L32555` → after: `L31982-L31984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31982-L31984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31982-L31984) · [Before (L32553-L32555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32553-L32555)

```diff
-           const eN = (0, uN.Db)(nN, "uStripColumns"),
-             tN = BN(nN, LN(nN, (0, uN._)(nN, "vMainUV1")), "stripFrame"),
-             ON = `(${eN} - 1.0) * ${(0,uN.nb)(nN,"diffuseSampler",`stripUv + ${(0,uN.s)(nN,"vec2",`1.0 / ${eN}`,"0.0")}`)}.r`;
+           const Gs = (0, Es.Gb)(ws, "uStripColumns"),
+             us = qs(ws, xs(ws, (0, Es.W)(ws, "vMainUV1")), "stripFrame"),
+             ns = `(${Gs} - 1.0) * ${(0,Es.nb)(ws,"diffuseSampler",`stripUv + ${(0,Es.p)(ws,"vec2",`1.0 / ${Gs}`,"0.0")}`)}.r`;
```

#### 4229. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32557-L32558` → after: `L31986-L31987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31986-L31987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31986-L31987) · [Before (L32557-L32558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32557-L32558)

```diff
-             [(0, uN.H)(nN)]: `\n                ${(0,uN.E)(nN,"float","stripFrame",dN(nN))}\n                ${(0,uN.E)(nN,"vec2","stripUv",tN)}\n                baseColor = ${(0,uN.nb)(nN,"diffuseSampler","stripUv")};\n                ${(0,uN.E)(nN,"float",jN,ON)}\n            ` … [truncated]
-             CUSTOM_FRAGMENT_BEFORE_FOG: `\n                ${(0,uN.ob)(nN,"color",`mix(color.rgb, baseColor.rgb, ${jN})`)}\n            `
+             [(0, Es.M)(ws)]: `\n                ${(0,Es.I)(ws,"float","stripFrame",Ps(ws))}\n                ${(0,Es.I)(ws,"vec2","stripUv",us)}\n                baseColor = ${(0,Es.nb)(ws,"diffuseSampler","stripUv")};\n                ${(0,Es.I)(ws,"float",ks,ns)}\n            ` … [truncated]
+             CUSTOM_FRAGMENT_BEFORE_FOG: `\n                ${(0,Es.pb)(ws,"color",`mix(color.rgb, baseColor.rgb, ${ks})`)}\n            `
```

#### 4230. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32561-L32563` → after: `L31990-L31992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31990-L31992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31990-L31992) · [Before (L32561-L32563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32561-L32563)

```diff
-         cB() {
-           const NN = uN.e.WGSL,
-             nN = (0, uN.Db)(NN, "uStripColumns"),
+         zP() {
+           const ss = Es.d.WGSL,
+             ws = (0, Es.Gb)(ss, "uStripColumns"),
```

#### 4231. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32565` → after: `L31994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31994) · [Before (L32565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32565)

```diff
-             tN = (0, uN._)(NN, "vMainUV1");
+             us = (0, Es.W)(ss, "vMainUV1");
```

#### 4232. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32568-L32569` → after: `L31997-L31998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31997-L31998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L31997-L31998) · [Before (L32568-L32569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32568-L32569)

```diff
-               cells: `vec2f(${nN}, ${(0,uN.Db)(NN,"uStripRows")})`,
-               layers: [`${eN} * ${nN}`],
+               cells: `vec2f(${ws}, ${(0,Es.Gb)(ss,"uStripRows")})`,
+               layers: [`${Gs} * ${ws}`],
```

#### 4233. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32571` → after: `L32000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32000) · [Before (L32571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32571)

```diff
-               levelUv: BN(NN, tN, `(${eN})`)
+               levelUv: qs(ss, us, `(${Gs})`)
```

#### 4234. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32577` → after: `L32006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32006) · [Before (L32577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32577)

```diff
-     (0, KN.j)(TN)
+     (0, Ks.m)(Qs)
```

#### 4235. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32579` → after: `L32008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32008) · [Before (L32579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32579)

```diff
-   41546: (NN, nN, eN) => {
+   41322: (ss, ws, Gs) => {
```

#### 4236. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32581-L32582` → after: `L32010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32010) · [Before (L32581-L32582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32581-L32582)

```diff
-       b: () => VN,
-       d: () => tN,
+       e: () => cs,
```

#### 4237. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32584` → after: `L32012-L32013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32012-L32013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32012-L32013) · [Before (L32584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32584)

```diff
-       h: () => uN
+       i: () => ns,
+       m: () => Es
```

#### 4238. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32600` → after: `L32029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32029) · [Before (L32600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32600)

```diff
-         this.matrices = new Float32Array(64), this.worldMatrix = this.matrices.subarray(0, 16), this.viewMatrix = this.matrices.subarray(16, 32), this.projectionMatrix = this.matrices.subarray(32, 48), this.viewProjectionMatrix = this.matrices.subarray(48, 64), this.eye = new Flo … [truncated]
+         this.matrices = new Float32Array(64), this.worldMatrix = this.matrices.subarray(0, 16), this.viewMatrix = this.matrices.subarray(16, 32), this.projectionMatrix = this.matrices.subarray(32, 48), this.viewProjectionMatrix = this.matrices.subarray(48, 64), this.eye = new Flo … [truncated]
```

#### 4239. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32604` → after: `L32033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32033) · [Before (L32604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32604)

```diff
-   42110: (NN, nN, eN) => {
+   41891: (ss, ws, Gs) => {
```

#### 4240. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32606-L32608` → after: `L32035-L32037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32035-L32037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32035-L32037) · [Before (L32606-L32608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32606-L32608)

```diff
-       d: () => rN,
-       h: () => LN,
-       i: () => dN
+       b: () => Us,
+       f: () => xs,
+       g: () => Ps
```

#### 4241. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32610` → after: `L32039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32039) · [Before (L32610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32610)

```diff
-     var tN = eN(41569);
+     var us = Gs(41351);
```

#### 4242. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32615` → after: `L32044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32044) · [Before (L32615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32615)

```diff
-       const HN = "position" === nN ? tN.I : tN.L;
+       const bs = "position" === ws ? us.x : us.z;
```

#### 4243. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32619` → after: `L32048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32048) · [Before (L32619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32619)

```diff
-           uN = KN && "position" !== nN && 0 !== ON && 1 !== ON ? 1 / ON : 1;
+           Es = Ks && "position" !== ws && 0 !== ns && 1 !== ns ? 1 / ns : 1;
```

#### 4244. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32695` → after: `L32124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32124) · [Before (L32695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32695)

```diff
-             return null !== (nN = HN(eN)[KN]) && void 0 !== nN ? nN : []
+             return null !== (ws = bs(Gs)[Ks]) && void 0 !== ws ? ws : []
```

#### 4245. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32731` → after: `L32160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32160) · [Before (L32731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32731)

```diff
-   41705: (NN, nN, eN) => {
+   41506: (ss, ws, Gs) => {
```

#### 4246. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32810` → after: `L32239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32239) · [Before (L32810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32810)

```diff
-         const [nN, eN, tN, uN] = null !== (dN = null === VN || void 0 === VN ? void 0 : VN[NN / 4]) && void 0 !== dN ? dN : [0, 0, 1, 1];
+         const [ws, Gs, us, Es] = null !== (Ps = null === cs || void 0 === cs ? void 0 : cs[ss / 4]) && void 0 !== Ps ? Ps : [0, 0, 1, 1];
```

#### 4247. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32832-L32833` → after: `L32260-L32262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32260-L32262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32260-L32262) · [Before (L32832-L32833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32832-L32833)

```diff
-       h: () => ON,
-       j: () => uN
+       f: () => us,
+       g: () => ns,
+       h: () => Es
```

#### 4248. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32836` → after: `L32265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32265) · [Before (L32836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32836)

```diff
-   41561: (NN, nN, eN) => {
+   41343: (ss, ws, Gs) => {
```

#### 4249. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32839-L32841` → after: `L32268-L32269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32268-L32269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32268-L32269) · [Before (L32839-L32841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32839-L32841)

```diff
-       d: () => rN,
-       f: () => fN,
-       h: () => FN,
+       g: () => Us,
+       j: () => Zs,
```

#### 4250. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32843-L32844` → after: `L32271-L32273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32271-L32273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32271-L32273) · [Before (L32843-L32844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32843-L32844)

```diff
-       l: () => KN,
-       n: () => uN
+       o: () => bs,
+       p: () => Ks,
+       r: () => Es
```

#### 4251. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32910` → after: `L32339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32339) · [Before (L32910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32910)

```diff
-       return (ArrayBuffer.isView(eN) ? (eN.byteOffset + tN) % 4 === 0 && ON % 4 === 0 : 12 === ON && tN % 4 === 0) ? nN : null
+       return (ArrayBuffer.isView(Gs) ? (Gs.byteOffset + us) % 4 === 0 && ns % 4 === 0 : 12 === ns && us % 4 === 0) ? ws : null
```

#### 4252. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32966` → after: `L32395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32395) · [Before (L32966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32966)

```diff
-   41577: (NN, nN, eN) => {
+   41363: (ss, ws, Gs) => {
```

#### 4253. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32968-L32970` → after: `L32397-L32399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32397-L32399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32397-L32399) · [Before (L32968-L32970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32968-L32970)

```diff
-       c: () => KN,
-       e: () => VN,
-       i: () => rN,
+       d: () => Ks,
+       g: () => cs,
+       j: () => Us,
```

#### 4254. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32972` → after: `L32401-L32402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32401-L32402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32401-L32402) · [Before (L32972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32972)

```diff
-       n: () => BN,
+       m: () => qs,
+       o: () => Qs,
```

#### 4255. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32974-L32976` → after: `L32404-L32405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32404-L32405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32404-L32405) · [Before (L32974-L32976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32974-L32976)

```diff
-       t: () => dN,
-       v: () => jN,
-       z: () => uN
+       r: () => ks,
+       s: () => Es
```

#### 4256. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32978` → after: `L32407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32407) · [Before (L32978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L32978)

```diff
-     var tN = eN(41437);
+     var us = Gs(41242);
```

#### 4257. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33062` → after: `L32491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32491) · [Before (L33062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33062)

```diff
-       NN.live && (NN.live = !1, ON--), NN.released = !0, (0, tN.K)(NN.gpu)
+       ss.live && (ss.live = !1, ns--), ss.released = !0, (0, us.R)(ss.gpu)
```

#### 4258. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33069` → after: `L32498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32498) · [Before (L33069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33069)

```diff
-   41422: (NN, nN, eN) => {
+   41237: (ss, ws, Gs) => {
```

#### 4259. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33071` → after: `L32500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32500) · [Before (L33071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33071)

```diff
-       c: () => tN
+       e: () => us
```

#### 4260. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33095` → after: `L32524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32524) · [Before (L33095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33095)

```diff
-   41431: (NN, nN, eN) => {
+   41240: (ss, ws, Gs) => {
```

#### 4261. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33109` → after: `L32538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32538) · [Before (L33109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33109)

```diff
-       return null !== (nN = NN && ON.get(NN)) && void 0 !== nN ? nN : tN
+       return null !== (ws = ss && ns.get(ss)) && void 0 !== ws ? ws : us
```

#### 4262. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33112` → after: `L32541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32541) · [Before (L33112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33112)

```diff
-   41416: (NN, nN, eN) => {
+   41229: (ss, ws, Gs) => {
```

#### 4263. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33116-L33117` → after: `L32547-L32548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32547-L32548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32547-L32548) · [Before (L33116-L33117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33116-L33117)

```diff
-       K: () => hN,
-       N: () => jN,
+       J: () => Qs,
+       M: () => gs,
```

#### 4264. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33119-L33124` → after: `L32550-L32553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32550-L32553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32550-L32553) · [Before (L33119-L33124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33119-L33124)

```diff
-       R: () => gN,
-       V: () => XN,
-       Z: () => RN,
-       _: () => SN,
-       c: () => KN,
-       cb: () => kN,
+       S: () => ls,
+       U: () => Vs,
+       Y: () => Ls,
+       b: () => Ks,
```

#### 4265. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33126` → after: `L32555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32555) · [Before (L33126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33126)

```diff
-       g: () => wN,
+       f: () => ys,
```

#### 4266. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33132-L33134` → after: `L32563-L32565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32563-L32565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32563-L32565) · [Before (L33132-L33134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33132-L33134)

```diff
-       ob: () => YN,
-       q: () => uN,
-       r: () => yN,
+       nb: () => Ws,
+       o: () => Hs,
+       p: () => Os,
```

#### 4267. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33137-L33140` → after: `L32568-L32569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32568-L32569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32568-L32569) · [Before (L33137-L33140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33137-L33140)

```diff
-       u: () => cN,
-       vb: () => IN,
-       wb: () => sN,
-       y: () => CN
+       w: () => Ts,
+       z: () => Ps
```

#### 4268. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33142-L33144` → after: `L32571-L32573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32571-L32573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32571-L32573) · [Before (L33142-L33144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33142-L33144)

```diff
-     var tN = eN(41422),
-       ON = eN(41431),
-       VN = eN(41437);
+     var us = Gs(41237),
+       ns = Gs(41240),
+       cs = Gs(41242);
```

#### 4269. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33212` → after: `L32641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32641) · [Before (L33212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33212)

```diff
-       tN !== eN && (eN && (0, VN.O)(eN), NN[nN] = eN, tN && (0, VN.L)(tN), NN.version++)
+       us !== Gs && (Gs && (0, cs.ab)(Gs), ss[ws] = Gs, us && (0, cs.V)(us), ss.version++)
```

#### 4270. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33228` → after: `L32657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32657) · [Before (L33228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33228)

```diff
-       const KN = null !== (eN = null === uN || void 0 === uN ? void 0 : uN.create(VN, nN)) && void 0 !== eN ? eN : tN.c.defines();
+       const Ks = null !== (Gs = null === Es || void 0 === Es ? void 0 : Es.create(cs, ws)) && void 0 !== Gs ? Gs : us.e.defines();
```

#### 4271. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33230` → after: `L32659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32659) · [Before (L33230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33230)

```diff
-         feature: tN.c,
+         feature: us.e,
```

#### 4272. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33242` → after: `L32671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32671) · [Before (L33242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33242)

```diff
-         for (const NN of [nN.diffuseTexture, nN.opacityTexture, nN.emissiveTexture, nN.reflectionTexture]) NN && ((0, VN.O)(NN), ON.push(NN));
+         for (const ss of [ws.diffuseTexture, ws.opacityTexture, ws.emissiveTexture, ws.reflectionTexture]) ss && ((0, cs.ab)(ss), ns.push(ss));
```

#### 4273. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33248` → after: `L32677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32677) · [Before (L33248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33248)

```diff
-           if ("diffuseTexture" === ON || "opacityTexture" === ON || "emissiveTexture" === ON || "reflectionTexture" === ON) JN(NN, ON, null !== (uN = VN) && void 0 !== uN ? uN : null);
+           if ("diffuseTexture" === ns || "opacityTexture" === ns || "emissiveTexture" === ns || "reflectionTexture" === ns) rs(ss, ns, null !== (Es = cs) && void 0 !== Es ? Es : null);
```

#### 4274. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33253` → after: `L32682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32682) · [Before (L33253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33253)

```diff
-         for (const NN of ON)(0, VN.L)(NN)
+         for (const ss of ns)(0, cs.V)(ss)
```

#### 4275. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33296` → after: `L32725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32725) · [Before (L33296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33296)

```diff
-       --NN.refs > 0 || (FN--, (0, VN.K)(NN.gpu), JN(NN, "diffuseTexture", null), JN(NN, "opacityTexture", null), JN(NN, "emissiveTexture", null), JN(NN, "reflectionTexture", null), NN.mirror && (rN.delete(NN.mirror), NN.mirror = null))
+       --ss.refs > 0 || (os--, (0, cs.R)(ss.gpu), rs(ss, "diffuseTexture", null), rs(ss, "opacityTexture", null), rs(ss, "emissiveTexture", null), rs(ss, "reflectionTexture", null), ss.mirror && (Us.delete(ss.mirror), ss.mirror = null))
```

#### 4276. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33331` → after: `L32760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32760) · [Before (L33331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33331)

```diff
-   41437: (NN, nN, eN) => {
+   41242: (ss, ws, Gs) => {
```

#### 4277. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33334` → after: `L32763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32763) · [Before (L33334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33334)

```diff
-       E: () => oN,
+       D: () => ys,
```

#### 4278. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33343` → after: `L32770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32770) · [Before (L33343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33343)

```diff
-       _: () => gN,
+       ab: () => Os,
```

#### 4279. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33345` → after: `L32772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32772) · [Before (L33345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33345)

```diff
-       c: () => ON,
+       db: () => Fs,
```

#### 4280. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33347-L33348` → after: `L32774-L32775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32774-L32775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32774-L32775) · [Before (L33347-L33348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33347-L33348)

```diff
-       h: () => LN,
-       i: () => bN,
+       g: () => cs,
+       hb: () => Hs,
```

#### 4281. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33350-L33352` → after: `L32777-L32781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32777-L32781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32777-L32781) · [Before (L33350-L33352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33350-L33352)

```diff
-       k: () => TN,
-       o: () => BN,
-       s: () => HN,
+       lb: () => ms,
+       n: () => zs,
+       nb: () => gs,
+       p: () => ks,
+       r: () => Qs,
```

#### 4282. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33354` → after: `L32783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32783) · [Before (L33354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33354)

```diff
-       y: () => hN,
+       v: () => bs,
```

#### 4283. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33357` → after: `L32786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32786) · [Before (L33357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33357)

```diff
-     var tN = eN(41431);
+     var us = Gs(41240);
```

#### 4284. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33409-L33410` → after: `L32838-L32839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32838-L32839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32838-L32839) · [Before (L33409-L33410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33409-L33410)

```diff
-         wrapU: null !== (eN = BN.wrapU) && void 0 !== eN ? eN : FN,
-         wrapV: null !== (ON = BN.wrapV) && void 0 !== ON ? ON : FN,
+         wrapU: null !== (Gs = qs.wrapU) && void 0 !== Gs ? Gs : os,
+         wrapV: null !== (ns = qs.wrapV) && void 0 !== ns ? ns : os,
```

#### 4285. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33469` → after: `L32898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32898) · [Before (L33469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33469)

```diff
-       return nN instanceof Error ? nN : new Error(NN || "Failed to load texture")
+       return ws instanceof Error ? ws : new Error(ss || "Failed to load texture")
```

#### 4286. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33488` → after: `L32917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32917) · [Before (L33488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33488)

```diff
-       return null !== (nN = null === (eN = iN) || void 0 === eN ? void 0 : eN.loaded(NN)) && void 0 !== nN ? nN : null
+       return null !== (ws = null === (Gs = Ds) || void 0 === Gs ? void 0 : Gs.loaded(ss)) && void 0 !== ws ? ws : null
```

#### 4287. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33525` → after: `L32954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L32954) · [Before (L33525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33525)

```diff
-   41569: (NN, nN, eN) => {
+   41351: (ss, ws, Gs) => {
```

#### 4288. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33727-L33732` → after: `L33156-L33158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33156-L33158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33156-L33158) · [Before (L33727-L33732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33727-L33732)

```diff
-       B: () => jN,
-       E: () => BN,
-       I: () => FN,
-       L: () => fN,
-       c: () => VN,
-       e: () => ON,
+       b: () => cs,
+       d: () => ns,
+       f: () => bs,
```

#### 4289. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33734` → after: `L33160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33160) · [Before (L33734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33734)

```diff
-       l: () => rN,
+       k: () => Ks,
```

#### 4290. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33737-L33738` → after: `L33164-L33167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33164-L33167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33164-L33167) · [Before (L33737-L33738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33737-L33738)

```diff
-       v: () => tN,
-       y: () => uN
+       t: () => ks,
+       u: () => qs,
+       x: () => os,
+       z: () => Zs
```

#### 4291. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33741` → after: `L33170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33170) · [Before (L33741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33741)

```diff
-   41558: (NN, nN, eN) => {
+   41335: (ss, ws, Gs) => {
```

#### 4292. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33743` → after: `L33172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33172) · [Before (L33743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33743)

```diff
-       b: () => uN,
+       e: () => Es,
```

#### 4293. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33745` → after: `L33174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33174) · [Before (L33745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33745)

```diff
-       i: () => HN,
+       g: () => bs,
```

#### 4294. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33748-L33750` → after: `L33177-L33179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33177-L33179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33177-L33179) · [Before (L33748-L33750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33748-L33750)

```diff
-     var tN = eN(41561),
-       ON = eN(41569),
-       VN = eN(41575);
+     var us = Gs(41343),
+       ns = Gs(41351),
+       cs = Gs(41357);
```

#### 4295. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33760` → after: `L33189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33189) · [Before (L33760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33760)

```diff
-         this.owner = NN, this.geometry = nN, this.bT = eN, this.materials = tN, this.gpu = []
+         this.owner = ss, this.geometry = ws, this.Sq = Gs, this.materials = us, this.gpu = []
```

#### 4296. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33765` → after: `L33194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33194) · [Before (L33765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33765)

```diff
-         this.model = void 0, this.position = void 0, this.count = 0, this.bT = new Int32Array(2), this.boxes = new Float64Array(6)
+         this.model = void 0, this.position = void 0, this.count = 0, this.Sq = new Int32Array(2), this.boxes = new Float64Array(6)
```

#### 4297. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33768` → after: `L33197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33197) · [Before (L33768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33768)

```diff
-         this.count = NN, this.bT.length < 2 * NN && (this.bT = new Int32Array(2 * NN), this.boxes = new Float64Array(6 * NN))
+         this.count = ss, this.Sq.length < 2 * ss && (this.Sq = new Int32Array(2 * ss), this.boxes = new Float64Array(6 * ss))
```

#### 4298. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33779` → after: `L33208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33208) · [Before (L33779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33779)

```diff
-         this.flags.length < uN && (this.layer = (0, VN.k)(this.layer, uN), this.flags = (0, VN.k)(this.flags, uN), this.version = (0, VN.k)(this.version, uN), this.radius = (0, VN.k)(this.radius, uN), this.visibility = (0, VN.k)(this.visibility, uN), this.sphere = (0, VN.k)(this. … [truncated]
+         this.flags.length < Es && (this.layer = (0, cs.m)(this.layer, Es), this.flags = (0, cs.m)(this.flags, Es), this.version = (0, cs.m)(this.version, Es), this.radius = (0, cs.m)(this.radius, Es), this.visibility = (0, cs.m)(this.visibility, Es), this.sphere = (0, cs.m)(this. … [truncated]
```

#### 4299. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33800` → after: `L33229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33229) · [Before (L33800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33800)

```diff
-         this.looseIndex.length < this.nodes.capacity && (this.loose = (0, VN.k)(this.loose, this.nodes.capacity), this.looseIndex = (0, VN.k)(this.looseIndex, this.nodes.capacity));
+         this.looseIndex.length < this.nodes.capacity && (this.loose = (0, cs.m)(this.loose, this.nodes.capacity), this.looseIndex = (0, cs.m)(this.looseIndex, this.nodes.capacity));
```

#### 4300. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33816` → after: `L33245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33245) · [Before (L33816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33816)

```diff
-           pr: eN,
+           Ro: Gs,
```

#### 4301. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33818` → after: `L33247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33247) · [Before (L33818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33818)

```diff
-           ar: ON
+           Xo: ns
```

#### 4302. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33820` → after: `L33249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33249) · [Before (L33820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33820)

```diff
-         if (0 === (this.nodes.flags[NN] & VN.f.mesh) || 0 === tN[NN] || eN[HN] * eN[HN + 1] * eN[HN + 2] === 0 || 0 === (KN & uN.isVisible) || !(this.visibility[NN] > 0)) return !1;
+         if (0 === (this.nodes.flags[ss] & cs.g.mesh) || 0 === us[ss] || Gs[bs] * Gs[bs + 1] * Gs[bs + 2] === 0 || 0 === (Ks & Es.isVisible) || !(this.visibility[ss] > 0)) return !1;
```

#### 4303. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33842` → after: `L33271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33271) · [Before (L33842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33842)

```diff
-           pr: KN,
+           Ro: Ks,
```

#### 4304. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33847` → after: `L33276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33276) · [Before (L33847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33847)

```diff
-           if (0 === (FN[uN] & VN.f.mesh) || (eN[uN] & fN) !== fN || 0 === HN[uN] || Number.isNaN(tN[uN])) continue;
+           if (0 === (os[Es] & cs.g.mesh) || (Gs[Es] & Zs) !== Zs || 0 === bs[Es] || Number.isNaN(us[Es])) continue;
```

#### 4305. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33866` → after: `L33295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33295) · [Before (L33866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33866)

```diff
-         const nN = VN.f.mesh | VN.f.enabled;
+         const ws = cs.g.mesh | cs.g.enabled;
```

#### 4306. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33876` → after: `L33305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33305) · [Before (L33876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33876)

```diff
-         if (this.nodes.worldNow(NN, VN, HN), (0, ON.h)(HN, 0, FN), (0, ON.I)(nN, 0, FN, fN, 0), (0, ON.L)(nN, 3, FN, fN, 3), fN[6] = nN[6], (0, tN.n)(fN), !(0, tN.l)(fN, this.sphere, 4 * NN) || !(0, tN.k)(fN, this.box, 6 * NN)) return -1;
+         if (this.nodes.worldNow(ss, cs, bs), (0, ns.f)(bs, 0, os), (0, ns.x)(ws, 0, os, Zs, 0), (0, ns.z)(ws, 3, os, Zs, 3), Zs[6] = ws[6], (0, us.r)(Zs), !(0, us.p)(Zs, this.sphere, 4 * ss) || !(0, us.o)(Zs, this.box, 6 * ss)) return -1;
```

#### 4307. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33879-L33880` → after: `L33308-L33309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33308-L33309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33308-L33309) · [Before (L33879-L33880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33879-L33880)

```diff
-           if (uN.count > 1 && !(0, tN.k)(fN, uN.boxes, 6 * ON)) continue;
-           const NN = (0, tN.f)(uN.model, uN.position, fN, eN, uN.bT[2 * ON], uN.bT[2 * ON + 1]); - 1 !== NN && (-1 === dN || NN < dN) && (dN = NN)
+           if (Es.count > 1 && !(0, us.o)(Zs, Es.boxes, 6 * ns)) continue;
+           const ss = (0, us.j)(Es.model, Es.position, Zs, Gs, Es.Sq[2 * ns], Es.Sq[2 * ns + 1]); - 1 !== ss && (-1 === Ps || ss < Ps) && (Ps = ss)
```

#### 4308. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33883` → after: `L33312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33312) · [Before (L33883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33883)

```diff
-         (0, ON.I)(fN, 0, HN, rN, 0), rN[3] = fN[3] * dN, rN[4] = fN[4] * dN, rN[5] = fN[5] * dN, (0, ON.L)(rN, 3, HN, KN, 0), KN[0] += rN[0], KN[1] += rN[1], KN[2] += rN[2];
+         (0, ns.x)(Zs, 0, bs, Us, 0), Us[3] = Zs[3] * Ps, Us[4] = Zs[4] * Ps, Us[5] = Zs[5] * Ps, (0, ns.z)(Us, 3, bs, Ks, 0), Ks[0] += Us[0], Ks[1] += Us[1], Ks[2] += Us[2];
```

#### 4309. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33893` → after: `L33322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33322) · [Before (L33893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33893)

```diff
-         const tN = eN ? this.flags[NN] | nN : this.flags[NN] & ~nN;
+         const us = Gs ? this.flags[ss] | ws : this.flags[ss] & ~ws;
```

#### 4310. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33899` → after: `L33328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33328) · [Before (L33899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33899)

```diff
-         for (let eN = 0; eN < NN.length; eN++) 0 !== (NN[eN] & VN.f.mesh) && nN++;
+         for (let Gs = 0; Gs < ss.length; Gs++) 0 !== (ss[Gs] & cs.g.mesh) && ws++;
```

#### 4311. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33904` → after: `L33333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33333) · [Before (L33904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33904)

```diff
-   41575: (NN, nN, eN) => {
+   41357: (ss, ws, Gs) => {
```

#### 4312. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33906-L33909` → after: `L33335-L33338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33335-L33338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33335-L33338) · [Before (L33906-L33909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33906-L33909)

```diff
-       e: () => ON,
-       f: () => VN,
-       j: () => KN,
-       k: () => HN
+       d: () => ns,
+       g: () => cs,
+       k: () => Ks,
+       m: () => bs
```

#### 4313. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33911` → after: `L33340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33340) · [Before (L33911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33911)

```diff
-     var tN = eN(41569);
+     var us = Gs(41351);
```

#### 4314. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33929` → after: `L33358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33358) · [Before (L33929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33929)

```diff
-         this.capacity = 0, this.liveCount = 0, this.parent = new Int32Array(0), this.position = new Float64Array(0), this.rotation = new Float64Array(0), this.pr = new Float64Array(0), this.ar = new Float32Array(0), this.flags = new Uint8Array(0), this.billboard = new Uint8Array( … [truncated]
+         this.capacity = 0, this.liveCount = 0, this.parent = new Int32Array(0), this.position = new Float64Array(0), this.rotation = new Float64Array(0), this.Ro = new Float64Array(0), this.Xo = new Float32Array(0), this.flags = new Uint8Array(0), this.billboard = new Uint8Array( … [truncated]
```

#### 4315. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33933` → after: `L33362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33362) · [Before (L33933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33933)

```diff
-         return this.freeCount > 0 ? NN = this.free[--this.freeCount] : (this.rows === this.capacity && this.grow(Math.max(16, 2 * this.capacity)), NN = this.rows++), this.parent[NN] = nN, this.position.fill(0, 3 * NN, 3 * NN + 3), this.rotation.set(uN, 4 * NN), this.pr.fill(1, 3  … [truncated]
+         return this.freeCount > 0 ? ss = this.free[--this.freeCount] : (this.rows === this.capacity && this.grow(Math.max(16, 2 * this.capacity)), ss = this.rows++), this.parent[ss] = ws, this.position.fill(0, 3 * ss, 3 * ss + 3), this.rotation.set(Es, 4 * ss), this.Ro.fill(1, 3  … [truncated]
```

#### 4316. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33936` → after: `L33365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33365) · [Before (L33936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33936)

```diff
-         0 !== (this.flags[NN] & VN.live) && (this.flags[NN] = 0, this.sources[NN] = null, this.enabled[NN] = 0, this.SB[this.disposedCount + this.pendingCount++] = NN, this.orderStale = !0, this.liveCount--)
+         0 !== (this.flags[ss] & cs.live) && (this.flags[ss] = 0, this.sources[ss] = null, this.enabled[ss] = 0, this.SP[this.disposedCount + this.pendingCount++] = ss, this.orderStale = !0, this.liveCount--)
```

#### 4317. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33939` → after: `L33368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33368) · [Before (L33939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33939)

```diff
-         this.parent[NN] = nN, this.Oj[NN] = 1, this.orderStale = !0
+         this.parent[ss] = ws, this.Gx[ss] = 1, this.orderStale = !0
```

#### 4318. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33943` → after: `L33372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33372) · [Before (L33943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33943)

```diff
-         this.position[ON] = nN, this.position[ON + 1] = eN, this.position[ON + 2] = tN, this.Oj[NN] = 1
+         this.position[ns] = ws, this.position[ns + 1] = Gs, this.position[ns + 2] = us, this.Gx[ss] = 1
```

#### 4319. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33947` → after: `L33376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33376) · [Before (L33947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33947)

```diff
-         this.rotation[VN] = nN, this.rotation[VN + 1] = eN, this.rotation[VN + 2] = tN, this.rotation[VN + 3] = ON, this.Oj[NN] = 1
+         this.rotation[cs] = ws, this.rotation[cs + 1] = Gs, this.rotation[cs + 2] = us, this.rotation[cs + 3] = ns, this.Gx[ss] = 1
```

#### 4320. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33951` → after: `L33380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33380) · [Before (L33951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33951)

```diff
-         VN[0] = eN, VN[1] = nN, VN[2] = ON, (0, tN.v)(VN, 0, this.rotation, 4 * NN), this.Oj[NN] = 1
+         cs[0] = Gs, cs[1] = ws, cs[2] = ns, (0, us.p)(cs, 0, this.rotation, 4 * ss), this.Gx[ss] = 1
```

#### 4321. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33955` → after: `L33384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33384) · [Before (L33955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33955)

```diff
-         this.pr[ON] = nN, this.pr[ON + 1] = eN, this.pr[ON + 2] = tN, this.Oj[NN] = 1
+         this.Ro[ns] = ws, this.Ro[ns + 1] = Gs, this.Ro[ns + 2] = us, this.Gx[ss] = 1
```

#### 4322. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33961` → after: `L33390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33390) · [Before (L33961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33961)

```diff
-         this.billboard[NN] = nN, this.Oj[NN] = 1
+         this.billboard[ss] = ws, this.Gx[ss] = 1
```

#### 4323. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33964` → after: `L33393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33393) · [Before (L33964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33964)

```diff
-         this.setFlag(NN, VN.infiniteDistance, nN), this.Oj[NN] = 1
+         this.setFlag(ss, cs.infiniteDistance, ws), this.Gx[ss] = 1
```

#### 4324. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33970` → after: `L33399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33399) · [Before (L33970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33970)

```diff
-         this.sources[NN] = nN, this.setFlag(NN, VN.copied, null !== nN), this.Oj[NN] = 1
+         this.sources[ss] = ws, this.setFlag(ss, cs.copied, null !== ws), this.Gx[ss] = 1
```

#### 4325. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33975-L33976` → after: `L33404-L33405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33404-L33405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33404-L33405) · [Before (L33975-L33976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33975-L33976)

```diff
-         for (let ON = 0; ON < this.disposedCount; ON++) this.free[this.freeCount++] = this.SB[ON];
-         this.SB.copyWithin(0, this.disposedCount, this.disposedCount + this.pendingCount), this.disposedCount = this.pendingCount, this.pendingCount = 0, this.orderStale && this.sortParentsFirst(), this.cameraBillboards(nN);
+         for (let ns = 0; ns < this.disposedCount; ns++) this.free[this.freeCount++] = this.SP[ns];
+         this.SP.copyWithin(0, this.disposedCount, this.disposedCount + this.pendingCount), this.disposedCount = this.pendingCount, this.pendingCount = 0, this.orderStale && this.sortParentsFirst(), this.cameraBillboards(ws);
```

#### 4326. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33982` → after: `L33411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33411) · [Before (L33982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33982)

```diff
-           Oj: HN,
+           Gx: bs,
```

#### 4327. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33995` → after: `L33424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33424) · [Before (L33995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33995)

```diff
-           0 === HN[NN] && !hN && (LN < 0 || fN[NN] === FN[LN]) || (HN[NN] = 0, LN >= 0 && (fN[NN] = FN[LN]), TN ? this.out.set(this.sources[NN]) : this.computeWorld(NN, LN, jN, nN, this.ar, 16 * LN), this.storeWorld(NN) && FN[NN]++)
+           0 === bs[ss] && !Ms && (xs < 0 || Zs[ss] === os[xs]) || (bs[ss] = 0, xs >= 0 && (Zs[ss] = os[xs]), Qs ? this.out.set(this.sources[ss]) : this.computeWorld(ss, xs, ks, ws, this.Xo, 16 * xs), this.storeWorld(ss) && os[ss]++)
```

#### 4328. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33999` → after: `L33428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33428) · [Before (L33999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L33999)

```diff
-         this.flags[NN] = eN ? this.flags[NN] | nN : this.flags[NN] & ~nN
+         this.flags[ss] = Gs ? this.flags[ss] | ws : this.flags[ss] & ~ws
```

#### 4329. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34002` → after: `L33431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33431) · [Before (L34002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L34002)

```diff
-         this.capacity = NN, this.parent = HN(this.parent, NN), this.position = HN(this.position, 3 * NN), this.rotation = HN(this.rotation, 4 * NN), this.pr = HN(this.pr, 3 * NN), this.ar = HN(this.ar, 16 * NN), this.worldBits = new Uint32Array(this.ar.buffer), this.flags = HN(th … [truncated]
+         this.capacity = ss, this.parent = bs(this.parent, ss), this.position = bs(this.position, 3 * ss), this.rotation = bs(this.rotation, 4 * ss), this.Ro = bs(this.Ro, 3 * ss), this.Xo = bs(this.Xo, 16 * ss), this.worldBits = new Uint32Array(this.Xo.buffer), this.flags = bs(th … [truncated]
```

#### 4330. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34008` → after: `L33437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33437) · [Before (L34008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L34008)

```diff
-           Oj: eN,
+           Gx: Gs,
```

#### 4331. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34033` → after: `L33462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33462) · [Before (L34033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L34033)

```diff
-         nN.set(NN.viewMatrix), nN[12] = 0, nN[13] = 0, nN[14] = 0, (0, tN.h)(nN, 0, eN), (0, tN.B)(eN, this.scale, this.facing, ON), VN[0] = 0, (0, tN.e)(ON, VN, 1), VN[2] = 0, (0, tN.v)(VN, 0, ON, 0), (0, tN.y)(ON, this.billboardY)
+         ws.set(ss.viewMatrix), ws[12] = 0, ws[13] = 0, ws[14] = 0, (0, us.f)(ws, 0, Gs), (0, us.t)(Gs, this.scale, this.facing, ns), cs[0] = 0, (0, us.d)(ns, cs, 1), cs[2] = 0, (0, us.p)(cs, 0, ns, 0), (0, us.s)(ns, this.billboardY)
```

#### 4332. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34039` → after: `L33468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33468) · [Before (L34039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L34039)

```diff
-           Oj: uN,
+           Gx: Es,
```

#### 4333. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34046` → after: `L33475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33475) · [Before (L34046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L34046)

```diff
-           const nN = this.ar,
+           const ws = this.Xo,
```

#### 4334. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34053` → after: `L33482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33482) · [Before (L34053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L34053)

```diff
-             0 !== (ON[NN] & VN.copied) ? this.out.set(this.sources[NN]) : this.computeWorld(NN, uN, this.billboard[NN], nN, fN === FN ? this.ar : eN, fN === FN ? 16 * uN : 0), eN.set(this.out)
+             0 !== (ns[ss] & cs.copied) ? this.out.set(this.sources[ss]) : this.computeWorld(ss, Es, this.billboard[ss], ws, Zs === os ? this.Xo : Gs, Zs === os ? 16 * Es : 0), Gs.set(this.out)
```

#### 4335. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34066` → after: `L33495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33495) · [Before (L34066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L34066)

```diff
-         }(0, tN.c)(this.pr, rN, this.rotation, 4 * NN, dN, LN, nN < 0 ? FN : fN), nN >= 0 && (eN === ON.none ? (0, tN.o)(fN, KN, HN, FN) : ((0, tN.E)(KN, HN, this.scale, this.inverse, this.parentPart), (0, tN.o)(fN, this.parentPart, 0, FN))), eN === ON.all ? this.turn(this.billbo … [truncated]
+         }(0, us.b)(this.Ro, Us, this.rotation, 4 * ss, Ps, xs, ws < 0 ? os : Zs), ws >= 0 && (Gs === ns.none ? (0, us.k)(Zs, Ks, bs, os) : ((0, us.u)(Ks, bs, this.scale, this.inverse, this.parentPart), (0, us.k)(Zs, this.parentPart, 0, os))), Gs === ns.all ? this.turn(this.billbo … [truncated]
```

#### 4336. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34073` → after: `L33502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33502) · [Before (L34073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L34073)

```diff
-         nN[12] = 0, nN[13] = 0, nN[14] = 0, (0, tN.o)(nN, NN, 0, nN), nN[12] = eN, nN[13] = ON, nN[14] = VN
+         ws[12] = 0, ws[13] = 0, ws[14] = 0, (0, us.k)(ws, ss, 0, ws), ws[12] = Gs, ws[13] = ns, ws[14] = cs
```

#### 4337. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34077` → after: `L33506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33506) · [Before (L34077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L34077)

```diff
-         (0, tN.h)(this.out, 0, nN);
+         (0, us.f)(this.out, 0, ws);
```

#### 4338. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34091` → after: `L33520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33520) · [Before (L34091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L34091)

```diff
-         rN[0] = -Math.atan2(HN, Math.sqrt(KN * KN + FN * FN)), rN[1] = -Math.atan2(FN, KN) + Math.PI / 2, (0, tN.v)(rN, 0, this.quaternion, 0), (0, tN.y)(this.quaternion, this.facing), this.turn(this.facing)
+         Us[0] = -Math.atan2(bs, Math.sqrt(Ks * Ks + os * os)), Us[1] = -Math.atan2(os, Ks) + Math.PI / 2, (0, us.p)(Us, 0, this.quaternion, 0), (0, us.s)(this.quaternion, this.facing), this.turn(this.facing)
```

#### 4339. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34099` → after: `L33528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L33528) · [Before (L34099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L34099)

```diff
-           if (nN[tN + ON] !== eN[ON]) return this.ar.set(this.out, tN), !0;
+           if (ws[us + ns] !== Gs[ns]) return this.Xo.set(this.out, us), !0;
```
