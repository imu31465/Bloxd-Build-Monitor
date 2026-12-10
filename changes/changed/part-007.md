# Changed — Bundle Modifications Report (Part 007 / 167)

- **Updated at**: `2026-12-10T19:50 JST`
- **Part**: `7 / 167` (**415** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (8wx45.6e265ffb → hvkwon.28d2233f · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (5015 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 2240. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16671-L16672` → after: `L17228-L17229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17228-L17229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17228-L17229) · [Before (L16671-L16672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16671-L16672)

```diff
-       const Lt = pt.I5;
-       pt._libraryVersion = et.g.version, pt._controller = et.g.createController(pt.target, tt.Wm.QJ, pt.dJ), pt._primed = !1, null === (ht = Zt(tt, Lt)) || void 0 === ht || ht.setRigController(pt._controller), null !== pt._controller && (0, rt.d)(tt).animations.restoreClip(Lt, pt … [truncated]
+       const tN = nN.Z2;
+       nN._libraryVersion = FN.e.version, nN._controller = FN.e.createController(nN.target, NN.Ir.Fq, nN.Yq), nN._primed = !1, null === (eN = kN(NN, tN)) || void 0 === eN || eN.setRigController(nN._controller), null !== nN._controller && (0, BN.e)(NN).animations.restoreClip(tN, nN … [truncated]
```

#### 2241. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16677` → after: `L17234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17234) · [Before (L16677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16677)

```diff
-       return null !== (ht = null === (Lt = Zt(tt, pt)) || void 0 === Lt ? void 0 : Lt.getRigController()) && void 0 !== ht ? ht : null
+       return null !== (eN = null === (tN = kN(NN, nN)) || void 0 === tN ? void 0 : tN.getRigController()) && void 0 !== eN ? eN : null
```

#### 2242. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16681` → after: `L17238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17238) · [Before (L16681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16681)

```diff
-       return tt.rigged.binding.target === et.c
+       return NN.rigged.binding.target === FN.d
```

#### 2243. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16685` → after: `L17242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17242) · [Before (L16685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16685)

```diff
-       const ht = tt.fC.getState(pt, "rigAnimation");
+       const eN = NN.pG.getState(nN, "rigAnimation");
```

#### 2244. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16700` → after: `L17257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17257) · [Before (L16700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16700)

```diff
-       const Lt = tt.fC.getState(pt, "rigAnimation");
+       const tN = NN.pG.getState(nN, "rigAnimation");
```

#### 2245. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16705` → after: `L17262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17262) · [Before (L16705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16705)

```diff
-       const Lt = tt.fC.getState(pt, "rigAnimation");
+       const tN = NN.pG.getState(nN, "rigAnimation");
```

#### 2246. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16713` → after: `L17270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17270) · [Before (L16713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16713)

```diff
-         Lt.setInput(bt.l.HitAngle, null === ht ? 0 : 180 * Ut.d.computeShortestRotation(Rt, ht) / Math.PI)
+         tN.setInput(uN.k.HitAngle, null === eN ? 0 : 180 * KN.d.computeShortestRotation(ON, eN) / Math.PI)
```

#### 2247. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16715` → after: `L17272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17272) · [Before (L16715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16715)

```diff
-       return nt(tt, pt, Gt.n)
+       return IN(NN, nN, HN.q)
```

#### 2248. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16720` → after: `L17277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17277) · [Before (L16720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16720)

```diff
-       return null !== (ht = tt.fC.getState(pt, "animator")) && void 0 !== ht ? ht : null
+       return null !== (eN = NN.pG.getState(nN, "animator")) && void 0 !== eN ? eN : null
```

#### 2249. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16724-L16725` → after: `L17281-L17282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17281-L17282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17281-L17282) · [Before (L16724-L16725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16724-L16725)

```diff
-       const ht = Zt(tt, pt.I5);
-       return null !== ht && ht.Ubt.Gbt && !(0, kt.pausesOutOfView)(tt, pt.I5, pt.dJ)
+       const eN = kN(NN, nN.Z2);
+       return null !== eN && eN.nuN.euN && !(0, fN.pausesOutOfView)(NN, nN.Z2, nN.Yq)
```

#### 2250. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16730` → after: `L17287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17287) · [Before (L16730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16730)

```diff
-         Gt = pt.I5;
+         HN = nN.Z2;
```

#### 2251. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16745` → after: `L17302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17302) · [Before (L16745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16745)

```diff
-           const Lt = null === (ht = tt.fC.WAt(pt)) || void 0 === ht ? void 0 : ht.Cr;
+           const tN = null === (eN = NN.pG.cVN(nN)) || void 0 === eN ? void 0 : eN.yB;
```

#### 2252. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16748` → after: `L17305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17305) · [Before (L16748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16748)

```diff
-         ht && !pt._occupied && (pt._turnHeldSeconds = Ct), pt._occupied = ht, Lt.setInput(bt.l.Occupied, ht ? 1 : 0), Xt[st++] = ht ? At.k : At.l
+         eN && !nN._occupied && (nN._turnHeldSeconds = bN), nN._occupied = eN, tN.setInput(uN.k.Occupied, eN ? 1 : 0), cN[oN++] = eN ? VN.l : VN.n
```

#### 2253. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16751-L16753` → after: `L17308-L17310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17308-L17310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17308-L17310) · [Before (L16751-L16753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16751-L16753)

```diff
-         const ht = tt.fC.zRt(Gt),
-           Rt = null !== (dt = null === ht || void 0 === ht ? void 0 : ht.pose) && void 0 !== dt ? dt : "standing";
-         Lt.setInput(bt.l.Crouching, null !== ht && void 0 !== ht && ht.crouching ? 1 : 0), Lt.setInput(bt.l.Aiming, (0, ft.c)(tt, Gt) ? 1 : 0), "standing" !== Rt && (Xt[st++] = Rt), null !== ht && void 0 !== ht && ht.crouching && (Xt[st++] = At.d), null !== pt._aiState && (Xt[st+ … [truncated]
+         const eN = NN.pG.aON(HN),
+           ON = null !== (yN = null === eN || void 0 === eN ? void 0 : eN.pose) && void 0 !== yN ? yN : "standing";
+         tN.setInput(uN.k.Crouching, null !== eN && void 0 !== eN && eN.crouching ? 1 : 0), tN.setInput(uN.k.Aiming, (0, jN.b)(NN, HN) ? 1 : 0), "standing" !== ON && (cN[oN++] = ON), null !== eN && void 0 !== eN && eN.crouching && (cN[oN++] = VN.e), null !== nN._aiState && (cN[oN+ … [truncated]
```

#### 2254. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16778-L16779` → after: `L17335-L17336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17335-L17336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17335-L17336) · [Before (L16778-L16779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16778-L16779)

```diff
-           tt.setInput(bt.l.GroundSpeed, pt), tt.setInput(bt.l.ForwardSpeed, ht), tt.setInput(bt.l.VerticalSpeed, Lt), tt.setInput(bt.l.TurnRate, Rt), tt.setInput(bt.l.OnGround, Math.abs(Lt) < ot ? 1 : 0)
-         }(Lt, Wt / ht, Pt / ht, Tt / ht, nt / ht), pt._snapNext ? (pt._snapNext = !1, Lt.markDiscontinuity()) : Lt.addTravel(Pt < It * Wt ? -Wt : Wt)
+           NN.setInput(uN.k.GroundSpeed, nN), NN.setInput(uN.k.ForwardSpeed, eN), NN.setInput(uN.k.VerticalSpeed, tN), NN.setInput(uN.k.TurnRate, ON), NN.setInput(uN.k.OnGround, Math.abs(tN) < XN ? 1 : 0)
+         }(tN, CN / eN, DN / eN, dN / eN, IN / eN), nN._snapNext ? (nN._snapNext = !1, tN.markDiscontinuity()) : tN.addTravel(DN < YN * CN ? -CN : CN)
```

#### 2255. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16783-L16784` → after: `L17340-L17341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17340-L17341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17340-L17341) · [Before (L16783-L16784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16783-L16784)

```diff
-       if (!pt._isVehicle || (0, mt.d)(tt, pt.I5)) return Number.NaN;
-       const ht = tt.fC.getState(pt.I5, "meshRotation");
+       if (!nN._isVehicle || (0, rN.e)(NN, nN.Z2)) return Number.NaN;
+       const eN = NN.pG.getState(nN.Z2, "meshRotation");
```

#### 2256. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16788` → after: `L17345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17345) · [Before (L16788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16788)

```diff
-   41948: (tt, pt, ht) => {
+   41953: (NN, nN, eN) => {
```

#### 2257. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16802` → after: `L17359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17359) · [Before (L16802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16802)

```diff
-     var Lt = ht(441),
+     var tN = eN(456),
```

#### 2258. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16804-L16810` → after: `L17361-L17367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17361-L17367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17361-L17367) · [Before (L16804-L16810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16804-L16810)

```diff
-       At = ht(41955),
-       bt = ht(41957),
-       Ut = ht(864),
-       Gt = ht(41964),
-       et = ht(41508),
-       kt = ht(41214);
-     const mt = 1e3 / Ut.e.serverTicksPerSecond,
+       VN = eN(41956),
+       uN = eN(41965),
+       KN = eN(888),
+       HN = eN(41972),
+       FN = eN(41555),
+       fN = eN(41249);
+     const rN = 1e3 / KN.d.serverTicksPerSecond,
```

#### 2259. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16840` → after: `L17397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17397) · [Before (L16840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16840)

```diff
-       return Lt > ht ? ht / Lt : 1
+       return tN > eN ? eN / tN : 1
```

#### 2260. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16906` → after: `L17463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17463) · [Before (L16906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16906)

```diff
-         const Rt = tt.fC.getState(pt, "smoothToServerPos");
+         const ON = NN.pG.getState(nN, "smoothToServerPos");
```

#### 2261. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16908` → after: `L17465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17465) · [Before (L16908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16908)

```diff
-         pt = null === (Lt = tt.fC.WAt(pt)) || void 0 === Lt ? void 0 : Lt.Cr
+         nN = null === (tN = NN.pG.cVN(nN)) || void 0 === tN ? void 0 : tN.yB
```

#### 2262. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16918` → after: `L17475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17475) · [Before (L16918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16918)

```diff
-       return !(null === tt || void 0 === tt || !tt.isEnabled()) && (!("qJ" in tt) || tt.isVisible && (null === pt || (0, Gt.i)(tt, pt)))
+       return !(null === NN || void 0 === NN || !NN.isEnabled()) && (!("zW" in NN) || NN.isVisible && (null === nN || (0, HN.d)(NN, nN)))
```

#### 2263. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16923-L16925` → after: `L17480-L17482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17480-L17482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17480-L17482) · [Before (L16923-L16925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16923-L16925)

```diff
-       const ht = pt.I5;
-       if (tt.fC.WAt(ht)) return;
-       const Lt = tt.fC.Ett(ht).ipt,
+       const eN = nN.Z2;
+       if (NN.pG.cVN(eN)) return;
+       const tN = NN.pG.PNN(eN).LnN,
```

#### 2264. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16929` → after: `L17486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17486) · [Before (L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16929)

```diff
-       tt.fC.setPosition(ht, Mt(pt._skipped, pt._clock.ms, lt)), Bt(pt), nt.clear(), vt(tt, ht, Lt[0] - Rt, Lt[1] - At, Lt[2] - bt)
+       NN.pG.setPosition(eN, ZN(nN._skipped, nN._clock.ms, sN)), iN(nN), IN.clear(), SN(NN, eN, tN[0] - ON, tN[1] - VN, tN[2] - uN)
```

#### 2265. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16933-L16934` → after: `L17490-L17491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17490-L17491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17490-L17491) · [Before (L16933-L16934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16933-L16934)

```diff
-       const Lt = tt.fC.getState(pt, "smoothToServerPos");
-       return null !== Lt && void 0 !== Lt && Lt._skipping && !tt.fC.WAt(pt) ? Mt(Lt._skipped, Lt._clock.ms, ht) : (Rt().copy(ht, tt.fC.EY(pt)), ht)
+       const tN = NN.pG.getState(nN, "smoothToServerPos");
+       return null !== tN && void 0 !== tN && tN._skipping && !NN.pG.cVN(nN) ? ZN(tN._skipped, tN._clock.ms, eN) : (ON().copy(eN, NN.pG.EY(nN)), eN)
```

#### 2266. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16938` → after: `L17495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17495) · [Before (L16938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16938)

```diff
-       return tt.fC.TRt(pt, "smoothToServerPos") ? gt(tt, pt, ht) : Rt().add(ht, tt.fC.Ett(pt).ipt, tt.tO)
+       return NN.pG.uON(nN, "smoothToServerPos") ? pN(NN, nN, eN) : ON().add(eN, NN.pG.PNN(nN).LnN, NN.KL)
```

#### 2267. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16947-L16950` → after: `L17504-L17507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17504-L17507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17504-L17507) · [Before (L16947-L16950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16947-L16950)

```diff
-         fC: Ut
-       } = tt, Gt = tt.Wm.QJ, kt = Ut.Ett(pt).ipt, mt = Ut.NRt(pt);
-       if (null !== mt && void 0 !== mt && mt.Ubt) {
-         if (mt.Ubt.Gbt) {
+         pG: KN
+       } = NN, HN = NN.Ir.Fq, fN = KN.PNN(nN).LnN, rN = KN.SON(nN);
+       if (null !== rN && void 0 !== rN && rN.nuN) {
+         if (rN.nuN.euN) {
```

#### 2268. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16954` → after: `L17511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17511) · [Before (L16954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16954)

```diff
-           Gt.setPosition(mt.dJ, kt[0] + tt[0], kt[1] + tt[1], kt[2] + tt[2])
+           HN.setPosition(rN.Yq, fN[0] + NN[0], fN[1] + NN[1], fN[2] + NN[2])
```

#### 2269. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16960` → after: `L17517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17517) · [Before (L16960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16960)

```diff
-         (0, et.n)(tt, tt.position.x + ht, tt.position.y + Lt, tt.position.z + Rt), tt.TAt()
+         (0, FN.l)(NN, NN.position.x + eN, NN.position.y + tN, NN.position.z + ON), NN.FVN()
```

#### 2270. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16962` → after: `L17519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17519) · [Before (L16962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16962)

```diff
-       const Tt = Ut.getState(pt, Ut.names.Fm);
+       const dN = KN.getState(nN, KN.names.Qr);
```

#### 2271. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16965-L16968` → after: `L17522-L17525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17522-L17525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17522-L17525) · [Before (L16965-L16968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16965-L16968)

```diff
-       Ot && (0, et.n)(Ot, Ot.position.x + ht, Ot.position.y + Lt, Ot.position.z + Rt);
-       for (const et of Ut.o5(Ut.names.eC))
-         if (et.Cr === pt) {
-           const pt = Ut.Ett(et.I5).ipt,
+       LN && (0, FN.l)(LN, LN.position.x + eN, LN.position.y + tN, LN.position.z + ON);
+       for (const FN of KN.Aq(KN.names.JG))
+         if (FN.yB === nN) {
+           const nN = KN.PNN(FN.Z2).LnN,
```

#### 2272. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16972` → after: `L17529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17529) · [Before (L16972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16972)

```diff
-           pt[0] += ht, pt[1] += Lt, pt[2] += Rt, vt(tt, et.I5, pt[0] - At, pt[1] - bt, pt[2] - Gt)
+           nN[0] += eN, nN[1] += tN, nN[2] += ON, SN(NN, FN.Z2, nN[0] - VN, nN[1] - uN, nN[2] - HN)
```

#### 2273. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16977-L16978` → after: `L17534-L17535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17534-L17535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17534-L17535) · [Before (L16977-L16978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16977-L16978)

```diff
-       const Lt = tt.CRt,
-         Rt = tt.ipt,
+       const tN = NN.JON,
+         ON = NN.LnN,
```

#### 2274. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16986-L16987` → after: `L17543-L17544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17543-L17544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17543-L17544) · [Before (L16986-L16987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16986-L16987)

```diff
-       const pt = tt.Wm.QJ,
-         ht = tt.fC.cRt(tt.fC.names.Fm),
+       const nN = NN.Ir.Fq,
+         eN = NN.pG.xON(NN.pG.names.Qr),
```

#### 2275. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16992` → after: `L17549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17549) · [Before (L16992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L16992)

```diff
-       }, (() => new bt.d(0, 0, 0, 0)));
+       }, (() => new uN.e(0, 0, 0, 0)));
```

#### 2276. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17014-L17015` → after: `L17571-L17572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17571-L17572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17571-L17572) · [Before (L17014-L17015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17014-L17015)

```diff
-         const Lt = tt.fC.NRt(ht);
-         return !!Lt && (null !== Lt.dJ ? pt.has(Lt.dJ) && pt.getActuallyVisible(Lt.dJ) : ut(Lt.mesh, et))
+         const tN = NN.pG.SON(eN);
+         return !!tN && (null !== tN.Yq ? nN.has(tN.Yq) && nN.getActuallyVisible(tN.Yq) : MN(tN.mesh, FN))
```

#### 2277. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17021` → after: `L17578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17578) · [Before (L17021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17021)

```diff
-           Lt.add(pt), pt = null === (ht = tt.fC.WAt(pt)) || void 0 === ht ? void 0 : ht.Cr
+           tN.add(nN), nN = null === (eN = NN.pG.cVN(nN)) || void 0 === eN ? void 0 : eN.yB
```

#### 2278. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17029` → after: `L17586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17586) · [Before (L17029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17029)

```diff
-           const ht = tt.Wm.bJ(),
+           const eN = NN.Ir.UW(),
```

#### 2279. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17032-L17034` → after: `L17589-L17591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17589-L17591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17589-L17591) · [Before (L17032-L17034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17032-L17034)

```diff
-           et = null, tt.Wm.Tbt() ? et = null !== (bt = ht.frustumPlanes) && void 0 !== bt ? bt : null : null !== Rt && (At.c.GetPlanesToRef(Rt.getTransformationMatrix(), Gt), et = Gt), Ct(null === (pt = tt.fC.WAt(tt.camera.ctt)) || void 0 === pt ? void 0 : pt.Cr);
-           for (const Lt of tt.fC.o5(tt.fC.names.eC)) Dt(Lt.I5) && Ct(Lt.Cr);
-           for (const Lt of tt.fC.o5("lineToEntity")) ut(Lt._line, et) && (Ct(Lt.I5), Ct(Lt._targetEId))
+           FN = null, NN.Ir.VuN() ? FN = null !== (uN = eN.frustumPlanes) && void 0 !== uN ? uN : null : null !== ON && (VN.e.GetPlanesToRef(ON.getTransformationMatrix(), HN), FN = HN), bN(null === (nN = NN.pG.cVN(NN.camera.xNN)) || void 0 === nN ? void 0 : nN.yB);
+           for (const tN of NN.pG.Aq(NN.pG.names.JG)) wN(tN.Z2) && bN(tN.yB);
+           for (const tN of NN.pG.Aq("lineToEntity")) MN(tN._line, FN) && (bN(tN.Z2), bN(tN._targetEId))
```

#### 2280. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17051` → after: `L17608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17608) · [Before (L17051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17051)

```diff
-         rC: function(tt, pt) {
+         sG: function(NN, nN) {
```

#### 2281. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17054` → after: `L17611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17611) · [Before (L17054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17054)

```diff
-         tV: function(tt, pt) {
+         FQ: function(NN, nN) {
```

#### 2282. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17057` → after: `L17614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17614) · [Before (L17057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17057)

```diff
-         YC: function(pt, ht) {
+         vG: function(nN, eN) {
```

#### 2283. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17060` → after: `L17617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17617) · [Before (L17060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17060)

```diff
-             At = tt.tO;
+             VN = NN.KL;
```

#### 2284. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17069` → after: `L17626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17626) · [Before (L17069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17069)

```diff
-               Lt._awakeIndex >= 0 || Zt(tt.fC.Ett(Lt.I5), Lt.serverPosition, ht) || Bt(Lt)
+               tN._awakeIndex >= 0 || kN(NN.pG.PNN(tN.Z2), tN.serverPosition, eN) || iN(tN)
```

#### 2285. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17076` → after: `L17633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17633) · [Before (L17076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17076)

```diff
-               mt = tt.fC.Ett(ht.I5);
+               rN = NN.pG.PNN(eN.Z2);
```

#### 2286. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17082-L17084` → after: `L17639-L17641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17639-L17641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17639-L17641) · [Before (L17082-L17084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17082-L17084)

```diff
-             const Ot = tt.fC.NRt(ht.I5);
-             if (!Ot || !(null !== (bt = null === (Gt = Ot.Ubt) || void 0 === Gt ? void 0 : Gt.Gbt) && void 0 !== bt ? bt : null === (et = Ot.mesh) || void 0 === et ? void 0 : et.isEnabled())) {
-               ht._skipping = !1, tt.fC.setPosition(ht.I5, kt);
+             const LN = NN.pG.SON(eN.Z2);
+             if (!LN || !(null !== (uN = null === (HN = LN.nuN) || void 0 === HN ? void 0 : HN.euN) && void 0 !== uN ? uN : null === (FN = LN.mesh) || void 0 === FN ? void 0 : FN.isEnabled())) {
+               eN._skipping = !1, NN.pG.setPosition(eN.Z2, fN);
```

#### 2287. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17087-L17088` → after: `L17644-L17645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17644-L17645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17644-L17645) · [Before (L17087-L17088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17087-L17088)

```diff
-             if (null !== Ot.dJ && lt(ht.I5, Ot.dJ)) {
-               jt(ht, mt.position, Lt, pt), tt.fC.setPosition(ht.I5, kt);
+             if (null !== LN.Yq && sN(eN.Z2, LN.Yq)) {
+               GN(eN, rN.position, tN, nN), NN.pG.setPosition(eN.Z2, fN);
```

#### 2288. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17094` → after: `L17651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17651) · [Before (L17094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17094)

```diff
-             (Kt > 100 || Kt < ft) && Rt().copy(rt, kt), tt.fC.setPosition(ht.I5, rt)
+             (TN > 100 || TN < jN) && ON().copy(BN, fN), NN.pG.setPosition(eN.Z2, BN)
```

#### 2289. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17100` → after: `L17657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17657) · [Before (L17100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17100)

```diff
-   41940: (tt, pt, ht) => {
+   41944: (NN, nN, eN) => {
```

#### 2290. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17107-L17110` → after: `L17664-L17667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17664-L17667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17664-L17667) · [Before (L17107-L17110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17107-L17110)

```diff
-     var Lt = ht(2345),
-       Rt = ht(41214);
-     var At = ht(41948),
-       bt = ht(41971);
+     var tN = eN(2378),
+       ON = eN(41249);
+     var VN = eN(41953),
+       uN = eN(41976);
```

#### 2291. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17118-L17119` → after: `L17675-L17676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17675-L17676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17675-L17676) · [Before (L17118-L17119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17118-L17119)

```diff
-           dJ: null,
-           Ubt: null,
+           Yq: null,
+           nuN: null,
```

#### 2292. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17130` → after: `L17687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17687) · [Before (L17130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17130)

```diff
-         rC: function(tt, pt) {
+         sG: function(NN, nN) {
```

#### 2293. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17133-L17134` → after: `L17690-L17691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17690-L17691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17690-L17691) · [Before (L17133-L17134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17133-L17134)

```diff
-         YC: function(pt, ht) {
-           for (const Lt of ht) tt.fC.TRt(Lt.I5, "humanoidMesh") || Gt(tt, Lt, pt), Lt.Ubt.Gbt && ((0, Rt.pausesOutOfView)(tt, Lt.I5, Lt.dJ) ? Lt._pausedDt += pt : Ot(tt, Lt, pt))
+         vG: function(nN, eN) {
+           for (const tN of eN) NN.pG.uON(tN.Z2, "humanoidMesh") || HN(NN, tN, nN), tN.nuN.euN && ((0, ON.pausesOutOfView)(NN, tN.Z2, tN.Yq) ? tN._pausedDt += nN : LN(NN, tN, nN))
```

#### 2294. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17140` → after: `L17697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17697) · [Before (L17140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17140)

```diff
-       const [Lt, Rt, bt] = (0, At.getDrawnPosition)(tt, pt.I5, et), Ut = pt._drawnPosition;
+       const [tN, ON, uN] = (0, VN.getDrawnPosition)(NN, nN.Z2, FN), KN = nN._drawnPosition;
```

#### 2295. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17152` → after: `L17709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17709) · [Before (L17152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17152)

```diff
-       const ht = tt.fC.getState(pt, "updateWalkingState");
+       const eN = NN.pG.getState(nN, "updateWalkingState");
```

#### 2296. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17160-L17161` → after: `L17717-L17718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17717-L17718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17717-L17718) · [Before (L17160-L17161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17160-L17161)

```diff
-           const Rt = pt.I5,
-             At = tt.fC.getState(Rt, "humanoidMesh");
+           const ON = nN.Z2,
+             VN = NN.pG.getState(ON, "humanoidMesh");
```

#### 2297. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17164` → after: `L17721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17721) · [Before (L17164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17164)

```diff
-             const pt = tt.fC.zRt(Rt);
+             const nN = NN.pG.aON(ON);
```

#### 2298. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17167-L17169` → after: `L17724-L17726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17724-L17726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17724-L17726) · [Before (L17167-L17169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17167-L17169)

```diff
-               const At = null === (ht = tt.fC.WAt(pt)) || void 0 === ht ? void 0 : ht.Cr;
-               return null === (Lt = null !== (Rt = At ? tt.fC.zRt(At) : null) && void 0 !== Rt ? Rt : tt.fC.zRt(pt)) || void 0 === Lt ? void 0 : Lt.speed
-             }(tt, Rt)) && void 0 !== bt ? bt : pt.speed, void(mt = null !== (Ut = At.maxWalkingAngleOverride) && void 0 !== Ut ? Ut : pt.crouching ? .5 : null)
+               const VN = null === (eN = NN.pG.cVN(nN)) || void 0 === eN ? void 0 : eN.yB;
+               return null === (tN = null !== (ON = VN ? NN.pG.aON(VN) : null) && void 0 !== ON ? ON : NN.pG.aON(nN)) || void 0 === tN ? void 0 : tN.speed
+             }(NN, ON)) && void 0 !== uN ? uN : nN.speed, void(rN = null !== (KN = VN.maxWalkingAngleOverride) && void 0 !== KN ? KN : nN.crouching ? .5 : null)
```

#### 2299. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17171` → after: `L17728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17728) · [Before (L17171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17171)

```diff
-           kt = pt.drawnSpeed, mt = null !== (ht = null === (Lt = tt.fC.getState(Rt, "fourLeggedMesh")) || void 0 === Lt ? void 0 : Lt.maxWalkingAngleOverride) && void 0 !== ht ? ht : null
+           fN = nN.drawnSpeed, rN = null !== (eN = null === (tN = NN.pG.getState(ON, "fourLeggedMesh")) || void 0 === tN ? void 0 : tN.maxWalkingAngleOverride) && void 0 !== eN ? eN : null
```

#### 2300. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17178` → after: `L17735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17735) · [Before (L17178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17178)

```diff
-       const Ut = (At ? Lt : 1.3 * bt.d) * ht / (2 * pt.walkingLegSwingDuration);
+       const KN = (VN ? tN : 1.3 * uN.d) * eN / (2 * nN.walkingLegSwingDuration);
```

#### 2301. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17183` → after: `L17740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17740) · [Before (L17183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17183)

```diff
-       pt.walkingAngle = Rt * Math.sin(Gt * Math.PI / 2), pt._walkingSwingCoefficient = Gt, At && (pt.walkCycle = (0, bt.h)(pt.walkCycle, pt.walkWeight, Ut, Gt, pt._walkingSwingDirection)), pt.walkWeight = (0, bt.j)(pt.walkWeight, At, Ut)
+       nN.walkingAngle = ON * Math.sin(HN * Math.PI / 2), nN._walkingSwingCoefficient = HN, VN && (nN.walkCycle = (0, uN.h)(nN.walkCycle, nN.walkWeight, KN, HN, nN._walkingSwingDirection)), nN.walkWeight = (0, uN.k)(nN.walkWeight, VN, KN)
```

#### 2302. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17187` → after: `L17744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17744) · [Before (L17187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17187)

```diff
-       return null !== pt ? pt : (0, Lt.c)(.16 * (tt - bt.d) + .9, .9, 1.4)
+       return null !== nN ? nN : (0, tN.g)(.16 * (NN - uN.d) + .9, .9, 1.4)
```

#### 2303. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17195` → after: `L17752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17752) · [Before (L17195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17195)

```diff
-   41890: (tt, pt, ht) => {
+   41891: (NN, nN, eN) => {
```

#### 2304. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17197-L17198` → after: `L17754-L17755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17754-L17755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17754-L17755) · [Before (L17197-L17198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17197-L17198)

```diff
-       b: () => Ut,
-       e: () => bt
+       d: () => KN,
+       f: () => uN
```

#### 2305. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17200` → after: `L17757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17757) · [Before (L17200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17200)

```diff
-     const Lt = new(ht(39773).d)(new URL(ht.p + ht.u(62), ht.b), {
+     const tN = new(eN(39745).c)(new URL(eN.p + eN.u(62), eN.b), {
```

#### 2306. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17204-L17206` → after: `L17761-L17763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17761-L17763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17761-L17763) · [Before (L17204-L17206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17204-L17206)

```diff
-     var Rt = ht(41895),
-       At = ht(5269);
-     const bt = new Rt.d((async () => {
+     var ON = eN(41896),
+       VN = eN(5351);
+     const uN = new ON.c((async () => {
```

#### 2307. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17224` → after: `L17781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17781) · [Before (L17224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17224)

```diff
-         const tt = await ht.e(273).then((() => ht(57699)));
+         const NN = await eN.e(273).then((() => eN(57784)));
```

#### 2308. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17238` → after: `L17795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17795) · [Before (L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17238)

```diff
-         tt instanceof ErrorEvent || (0, At.d)("The world couldn't load. Refresh the page to keep playing.")
+         NN instanceof ErrorEvent || (0, VN.e)("The world couldn't load. Refresh the page to keep playing.")
```

#### 2309. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17243` → after: `L17800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17800) · [Before (L17243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17243)

```diff
-   42160: (tt, pt, ht) => {
+   42169: (NN, nN, eN) => {
```

#### 2310. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17247-L17248` → after: `L17803-L17804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17803-L17804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17803-L17804) · [Before (L17247-L17248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17247-L17248)

```diff
-       h: () => Ut,
-       l: () => ot,
+       g: () => uN,
+       k: () => KN,
```

#### 2311. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17253` → after: `L17810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17810) · [Before (L17253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17253)

```diff
-     var Lt = ht(11967);
+     var tN = eN(12175);
```

#### 2312. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17275` → after: `L17832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17832) · [Before (L17275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17275)

```diff
-         boxes: Lt.k.map(Rt),
+         boxes: tN.p.map(ON),
```

#### 2313. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17280` → after: `L17837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17837) · [Before (L17280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17280)

```diff
-         boxes: Lt.r.map(Rt),
+         boxes: tN.t.map(ON),
```

#### 2314. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17293-L17294` → after: `L17850-L17851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17850-L17851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17850-L17851) · [Before (L17293-L17294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17293-L17294)

```diff
-         inner: et("innerStairs", Lt.o.innerLeft),
-         outer: et("outerStairs", Lt.o.outerLeft)
+         inner: FN("innerStairs", tN.s.innerLeft),
+         outer: FN("outerStairs", tN.s.outerLeft)
```

#### 2315. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17297-L17298` → after: `L17854-L17855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17854-L17855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17854-L17855) · [Before (L17297-L17298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17297-L17298)

```diff
-         inner: et("upsideDownInnerStairs", Lt.v.innerLeft),
-         outer: et("upsideDownOuterStairs", Lt.v.outerLeft)
+         inner: FN("upsideDownInnerStairs", tN.x.innerLeft),
+         outer: FN("upsideDownOuterStairs", tN.x.outerLeft)
```

#### 2316. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17304` → after: `L17861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17861) · [Before (L17304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17304)

```diff
-           if (null === pt) return tt ? Gt : Ut;
+           if (null === nN) return NN ? HN : KN;
```

#### 2317. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17309` → after: `L17866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17866) · [Before (L17309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17309)

```diff
-       return 0 === Rt ? Lt : {
+       return 0 === ON ? tN : {
```

#### 2318. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17311` → after: `L17868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17868) · [Before (L17311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17311)

```diff
-         key: `${Lt.key}|turn${Rt}`,
+         key: `${tN.key}|turn${ON}`,
```

#### 2319. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17352` → after: `L17909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17909) · [Before (L17352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17352)

```diff
-         throw new Error(`Box face ${pt} has no axis for uv ${tt}`)
+         throw new Error(`Box face ${nN} has no axis for uv ${NN}`)
```

#### 2320. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17408` → after: `L17965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17965) · [Before (L17408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17408)

```diff
-   41792: (tt, pt, ht) => {
+   41793: (NN, nN, eN) => {
```

#### 2321. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17412` → after: `L17969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17969) · [Before (L17412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17412)

```diff
-     var Lt = ht(441),
+     var tN = eN(456),
```

#### 2322. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17414` → after: `L17971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17971) · [Before (L17414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17414)

```diff
-       At = ht(41800);
+       VN = eN(41802);
```

#### 2323. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17420` → after: `L17977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17977) · [Before (L17420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17420)

```diff
-       return et.isCameraDetachedFromPlayer(tt) && null !== (pt = bt.get(tt)) && void 0 !== pt ? pt : null
+       return FN.isCameraDetachedFromPlayer(NN) && null !== (nN = uN.get(NN)) && void 0 !== nN ? nN : null
```

#### 2324. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17425` → after: `L17982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17982) · [Before (L17425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17425)

```diff
-         return !tt.fC.WAt(tt.camera.ctt)
+         return !NN.pG.cVN(NN.camera.xNN)
```

#### 2325. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17432` → after: `L17989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17989) · [Before (L17432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17432)

```diff
-         const Ut = tt.fC.WAt(tt.camera.ctt);
+         const KN = NN.pG.cVN(NN.camera.xNN);
```

#### 2326. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17438` → after: `L17995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17995) · [Before (L17438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17438)

```diff
-           et = tt.Wm.vpt().Zpt;
+           FN = NN.Ir.CnN().MnN;
```

#### 2327. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17440-L17441` → after: `L17997-L17998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17997-L17998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L17997-L17998) · [Before (L17440-L17441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17440-L17441)

```diff
-           followEntity: Ut.Cr,
-           vAt: Ut.vAt,
+           followEntity: KN.yB,
+           pVN: KN.pVN,
```

#### 2328. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17443` → after: `L18000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18000) · [Before (L17443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17443)

```diff
-           savedZoomDistance: tt.camera.Stt,
+           savedZoomDistance: NN.camera.ENN,
```

#### 2329. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17445` → after: `L18002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18002) · [Before (L17445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17445)

```diff
-           facingMode: null !== (ht = At.facingMode) && void 0 !== ht ? ht : "frozen",
+           facingMode: null !== (eN = VN.facingMode) && void 0 !== eN ? eN : "frozen",
```

#### 2330. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17448-L17450` → after: `L18005-L18007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18005-L18007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18005-L18007) · [Before (L17448-L17450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17448-L17450)

```diff
-         }), tt.camera.Stt = 0, tt.camera.Jtt = 0, et[0] = 0, et[1] = 0, tt.fC.zRt(tt.LJ).heading = Gt.heading, tt.fC.B5(tt.camera.ctt, tt.fC.names.eC);
-         const kt = null !== (Rt = At.position) && void 0 !== Rt ? Rt : tt.camera.Ypt();
-         return tt.fC.setPosition(tt.camera.ctt, [kt[0], kt[1], kt[2]]), Lt(tt), !0
+         }), NN.camera.ENN = 0, NN.camera.mNN = 0, FN[0] = 0, FN[1] = 0, NN.pG.aON(NN.cW).heading = HN.heading, NN.pG.N_(NN.camera.xNN, NN.pG.names.JG);
+         const fN = null !== (ON = VN.position) && void 0 !== ON ? ON : NN.camera.hnN();
+         return NN.pG.setPosition(NN.camera.xNN, [fN[0], fN[1], fN[2]]), tN(NN), !0
```

#### 2331. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17455` → after: `L18012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18012) · [Before (L17455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17455)

```diff
-         null === (pt = tt.fC.oAt(tt.LJ)) || void 0 === pt || pt.WOt()
+         null === (nN = NN.pG.TVN(NN.cW)) || void 0 === nN || nN.EdN()
```

#### 2332. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17465` → after: `L18022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18022) · [Before (L17465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17465)

```diff
-         return null !== (pt = null === (ht = Gt(tt)) || void 0 === ht ? void 0 : ht.facing.heading) && void 0 !== pt ? pt : tt.camera.heading
+         return null !== (nN = null === (eN = HN(NN)) || void 0 === eN ? void 0 : eN.facing.heading) && void 0 !== nN ? nN : NN.camera.heading
```

#### 2333. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17470` → after: `L18027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18027) · [Before (L17470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17470)

```diff
-         if (!ht) return Rt().copy(pt, tt.camera.jpt());
+         if (!eN) return ON().copy(nN, NN.camera.inN());
```

#### 2334. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17482-L17483` → after: `L18039-L18040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18039-L18040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18039-L18040) · [Before (L17482-L17483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17482-L17483)

```diff
-         tt.fC.Y5(tt.camera.ctt, tt.fC.names.eC, {
-           Cr: ht.followEntity,
+         NN.pG.K8(NN.camera.xNN, NN.pG.names.JG, {
+           yB: eN.followEntity,
```

#### 2335. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17485-L17487` → after: `L18042-L18044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18042-L18044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18042-L18044) · [Before (L17485-L17487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17485-L17487)

```diff
-           vAt: ht.vAt
-         }), tt.camera.Stt = ht.savedZoomDistance, tt.camera.Jtt = ht.savedZoomDistance;
-         const Rt = tt.Wm.vpt().Zpt;
+           pVN: eN.pVN
+         }), NN.camera.ENN = eN.savedZoomDistance, NN.camera.mNN = eN.savedZoomDistance;
+         const ON = NN.Ir.CnN().MnN;
```

#### 2336. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17491` → after: `L18048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18048) · [Before (L17491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17491)

```diff
-         return null !== (pt = null === (ht = Gt(tt)) || void 0 === ht ? void 0 : ht.savedZoomDistance) && void 0 !== pt ? pt : 0
+         return null !== (nN = null === (eN = HN(NN)) || void 0 === eN ? void 0 : eN.savedZoomDistance) && void 0 !== nN ? nN : 0
```

#### 2337. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17494` → after: `L18051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18051) · [Before (L17494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17494)

```diff
-         return null !== (pt = null === (ht = Gt(tt)) || void 0 === ht ? void 0 : ht.savedRigShift) && void 0 !== pt ? pt : Ut
+         return null !== (nN = null === (eN = HN(NN)) || void 0 === eN ? void 0 : eN.savedRigShift) && void 0 !== nN ? nN : KN
```

#### 2338. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17497-L17498` → after: `L18054-L18055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18054-L18055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18054-L18055) · [Before (L17497-L17498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17497-L17498)

```diff
-           Lt = ht && tt.fC.Ett(ht.followEntity);
-         return !!Lt && (ht.vAt ? ht.vAt(pt, !0, ht.followOffset) : Rt().copy(pt, ht.followOffset), Rt().add(pt, Lt.ipt, pt), !0)
+           tN = eN && NN.pG.PNN(eN.followEntity);
+         return !!tN && (eN.pVN ? eN.pVN(nN, !0, eN.followOffset) : ON().copy(nN, eN.followOffset), ON().add(nN, tN.LnN, nN), !0)
```

#### 2339. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17507` → after: `L18064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18064) · [Before (L17507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17507)

```diff
-         return null !== (pt = null === (ht = Gt(tt)) || void 0 === ht ? void 0 : ht.facing.pitch) && void 0 !== pt ? pt : tt.camera.pitch
+         return null !== (nN = null === (eN = HN(NN)) || void 0 === eN ? void 0 : eN.facing.pitch) && void 0 !== nN ? nN : NN.camera.pitch
```

#### 2340. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17511` → after: `L18068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18068) · [Before (L17511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17511)

```diff
-         return Tt(tt) ? mt(tt, pt) : Rt().copy(pt, tt.camera.jpt())
+         return dN(NN) ? rN(NN, nN) : ON().copy(nN, NN.camera.inN())
```

#### 2341. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17520` → after: `L18077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18077) · [Before (L17520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17520)

```diff
-         pt(tt) ? tt.fC.setPosition(tt.camera.ctt, Lt) : ht(tt, {
+         nN(NN) ? NN.pG.setPosition(NN.camera.xNN, tN) : eN(NN, {
```

#### 2342. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17525` → after: `L18082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18082) · [Before (L17525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17525)

```diff
-         const Gt = tt.fC.zRt(tt.LJ);
+         const HN = NN.pG.aON(NN.cW);
```

#### 2343. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17530` → after: `L18087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18087) · [Before (L17530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17530)

```diff
-   41974: (tt, pt, ht) => {
+   41981: (NN, nN, eN) => {
```

#### 2344. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17536` → after: `L18093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18093) · [Before (L17536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17536)

```diff
-     var Lt = ht(41982);
+     var tN = eN(41986);
```

#### 2345. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17545` → after: `L18102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18102) · [Before (L17545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17545)

```diff
-         sK: Lt
+         oT: tN
```

#### 2346. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17579` → after: `L18136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18136) · [Before (L17579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17579)

```diff
-       return (pt, ht, Rt) => tt.Zm.dtt(pt, ht, Rt) ? "ground" : tt.Zm.qht(pt, ht, Rt) ? "water" === (0, Lt.j)(tt.Zm.stt(pt, ht, Rt)) ? "ground" : "hazard" : "empty"
+       return (nN, eN, ON) => NN.ar.sNN(nN, eN, ON) ? "ground" : NN.ar.deN(nN, eN, ON) ? "water" === (0, tN.k)(NN.ar.GNN(nN, eN, ON)) ? "ground" : "hazard" : "empty"
```

#### 2347. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17582` → after: `L18139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18139) · [Before (L17582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17582)

```diff
-   42643: (tt, pt, ht) => {
+   42661: (NN, nN, eN) => {
```

#### 2348. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17584` → after: `L18141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18141) · [Before (L17584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17584)

```diff
-       e: () => dt
+       b: () => yN
```

#### 2349. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17586-L17587` → after: `L18143-L18144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18143-L18144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18143-L18144) · [Before (L17586-L17587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17586-L17587)

```diff
-     var Lt = ht(42438),
-       Rt = ht(441),
+     var tN = eN(42422),
+       ON = eN(456),
```

#### 2350. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17589-L17597` → after: `L18146-L18154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18146-L18154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18146-L18154) · [Before (L17589-L17597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17589-L17597)

```diff
-       bt = ht(864),
-       Ut = ht(42649),
-       Gt = ht(42458),
-       et = ht(40304),
-       kt = ht(40308),
-       mt = ht(3006),
-       Tt = ht(3132),
-       Ot = ht(709),
-       rt = ht(3658);
+       uN = eN(888),
+       KN = eN(42664),
+       HN = eN(42453),
+       FN = eN(40316),
+       fN = eN(40324),
+       rN = eN(3112),
+       dN = eN(3224),
+       LN = eN(738),
+       BN = eN(3723);
```

#### 2351. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17621` → after: `L18178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18178) · [Before (L17621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17621)

```diff
-           blendMode: rt.h.Standard
+           blendMode: BN.g.Standard
```

#### 2352. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17624` → after: `L18181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18181) · [Before (L17624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17624)

```diff
-           tt.playParticleEffect(pt, Ut ? ht : null)
+           NN.playParticleEffect(nN, KN ? eN : null)
```

#### 2353. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17686-L17688` → after: `L18243-L18245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18243-L18245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18243-L18245) · [Before (L17686-L17688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17686-L17688)

```diff
-     var qt = ht(439),
-       ot = ht(716),
-       It = ht(432);
+     var RN = eN(454),
+       XN = eN(740),
+       YN = eN(448);
```

#### 2354. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17715` → after: `L18272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18272) · [Before (L17715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17715)

```diff
-         ET: 2.5,
+         OL: 2.5,
```

#### 2355. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17746` → after: `L18303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18303) · [Before (L17746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17746)

```diff
-           blendMode: rt.h.OneOne
+           blendMode: BN.g.OneOne
```

#### 2356. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17865` → after: `L18422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18422) · [Before (L17865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17865)

```diff
-           ET: 0,
+           OL: 0,
```

#### 2357. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17883` → after: `L18440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18440) · [Before (L17883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17883)

```diff
-           ET: 0,
+           OL: 0,
```

#### 2358. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17903` → after: `L18460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18460) · [Before (L17903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17903)

```diff
-           ET: 0,
+           OL: 0,
```

#### 2359. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17962` → after: `L18519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18519) · [Before (L17962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L17962)

```diff
-         ...Object.fromEntries(ot.t.map((tt => [(0, It.mc)(tt), {
+         ...Object.fromEntries(XN.y.map((NN => [(0, YN.Dc)(NN), {
```

#### 2360. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18082` → after: `L18639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18639) · [Before (L18082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18082)

```diff
-         ...Object.fromEntries(qt.d.map((tt => [tt, lt]))),
+         ...Object.fromEntries(RN.i.map((NN => [NN, sN]))),
```

#### 2361. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18087` → after: `L18644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18644) · [Before (L18087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18087)

```diff
-           ET: 0,
+           OL: 0,
```

#### 2362. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18096` → after: `L18653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18653) · [Before (L18096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18096)

```diff
-           ET: 0,
+           OL: 0,
```

#### 2363. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18122` → after: `L18679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18679) · [Before (L18122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18122)

```diff
-           ET: .05,
+           OL: .05,
```

#### 2364. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18138` → after: `L18695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18695) · [Before (L18138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18138)

```diff
-         this.bloxd = tt, this.eId = pt, this.FT = void 0, this.type = void 0, this.spawnTime = void 0, this.distToPlayerInterval = void 0, this.autoRemoveTimeout = void 0, this.FT = tt.FT, this.type = (0, Lt.d)(ht).item, this.spawnTime = Date.now()
+         this.bloxd = NN, this.eId = nN, this.Qd = void 0, this.type = void 0, this.spawnTime = void 0, this.distToPlayerInterval = void 0, this.autoRemoveTimeout = void 0, this.Qd = NN.Qd, this.type = (0, tN.e)(eN).item, this.spawnTime = Date.now()
```

#### 2365. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18142` → after: `L18699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18699) · [Before (L18142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18142)

```diff
-         this.FT.fC.deleteEntity(this.eId)
+         this.Qd.pG.deleteEntity(this.eId)
```

#### 2366. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18149` → after: `L18706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18706) · [Before (L18149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18149)

```diff
-           FT: pt
+           Qd: nN
```

#### 2367. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18151` → after: `L18708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18708) · [Before (L18151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18151)

```diff
-           fC: ht
+           pG: eN
```

#### 2368. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18156` → after: `L18713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18713) · [Before (L18156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18156)

```diff
-         ht.add([tt.x, tt.y, tt.z], Rt, At, null, null, !1, !1, this.eId), ht.Y5(this.eId, ht.names.smoothToServerPos);
+         eN.add([NN.x, NN.y, NN.z], ON, VN, null, null, !1, !1, this.eId), eN.K8(this.eId, eN.names.smoothToServerPos);
```

#### 2369. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18159` → after: `L18716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18716) · [Before (L18159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18159)

```diff
-         } = (0, Lt.d)(tt.type);
+         } = (0, tN.e)(NN.type);
```

#### 2370. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18161-L18162` → after: `L18718-L18719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18718-L18719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18718-L18719) · [Before (L18161-L18162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18161-L18162)

```diff
-           if (bt === pt.fS) return;
-           const tt = pt.ti[pt.LJ][bt];
+           if (uN === nN.wW) return;
+           const NN = nN.WT[nN.cW][uN];
```

#### 2371. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18165` → after: `L18722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18722) · [Before (L18165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18165)

```diff
-         ht.Y5(this.eId, "doOnFirstTick", {
+         eN.K8(this.eId, "doOnFirstTick", {
```

#### 2372. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18167` → after: `L18724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18724) · [Before (L18167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18167)

```diff
-             ht.Y5(this.eId, "hidingMeshManager", {
+             eN.K8(this.eId, "hidingMeshManager", {
```

#### 2373. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18169` → after: `L18726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18726) · [Before (L18169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18169)

```diff
-                 ht.Y5(this.eId, ht.names.mesh, {
+                 eN.K8(this.eId, eN.names.mesh, {
```

#### 2374. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18171` → after: `L18728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18728) · [Before (L18171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18171)

```diff
-                   imt: !1
+                   MfN: !1
```

#### 2375. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18175` → after: `L18732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18732) · [Before (L18175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18175)

```diff
-                 ht.B5(this.eId, ht.names.mesh)
+                 eN.N_(this.eId, eN.names.mesh)
```

#### 2376. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18186` → after: `L18743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18743) · [Before (L18186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18186)

```diff
-           FT: Lt
+           Qd: tN
```

#### 2377. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18188-L18189` → after: `L18745-L18746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18745-L18746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18745-L18746) · [Before (L18188-L18189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18188-L18189)

```diff
-           fC: Rt
-         } = Lt, rt = Lt.LJ, qt = this.getSpawnPos(rt), ot = {
+           pG: ON
+         } = tN, BN = tN.cW, RN = this.getSpawnPos(BN), XN = {
```

#### 2378. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18199-L18202` → after: `L18756-L18759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18756-L18759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18756-L18759) · [Before (L18199-L18202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18199-L18202)

```diff
-                 return void(0, mt.sendColyMessage)(Tt.kg, {
-                   zG: this.eId,
-                   aG: Gt,
-                   SG: tt
+                 return void(0, rN.sendColyMessage)(dN.ug, {
+                   eF: this.eId,
+                   tF: HN,
+                   VF: NN
```

#### 2379. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18205` → after: `L18762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18762) · [Before (L18205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18205)

```diff
-               const Yt = null !== (tt = Ut.type) && void 0 !== tt ? tt : ft.Boom;
+               const JN = null !== (NN = KN.type) && void 0 !== NN ? NN : jN.Boom;
```

#### 2380. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18212` → after: `L18769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18769) · [Before (L18212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18212)

```diff
-               At().ub(Bt, Dt) < Mt + 1 && et.c.play((0, kt.e)("cannonFire"), null !== (jt = null !== (lt = Ut.volume) && void 0 !== lt ? lt : Xt[this.type].volume) && void 0 !== jt ? jt : 1, Dt, Mt, Ct).rate(.8 + .2 * Math.random());
+               VN().Uu(iN, wN) < ZN + 1 && FN.e.play((0, fN.e)("cannonFire"), null !== (GN = null !== (sN = KN.volume) && void 0 !== sN ? sN : cN[this.type].volume) && void 0 !== GN ? GN : 1, wN, ZN, bN).rate(.8 + .2 * Math.random());
```

#### 2381. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18216` → after: `L18773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18773) · [Before (L18216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18216)

```diff
-                 if (At().set(Kt, 0, 0, 0), Gt && !Ot.h.includes(ht) && "Mesh" !== ht) return {
+                 if (VN().set(TN, 0, 0, 0), HN && !LN.l.includes(eN) && "Mesh" !== eN) return {
```

#### 2382. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18220` → after: `L18777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18777) · [Before (L18220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18220)

```diff
-                 const et = tt.bloxd.isClient ? [...tt.fC.EY(pt)] : tt.room.api.EY(pt);
+                 const FN = NN.bloxd.isClient ? [...NN.pG.EY(nN)] : NN.room.api.EY(nN);
```

#### 2383. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18226` → after: `L18783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18783) · [Before (L18226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18226)

```diff
-                   const Rt = tt.fC.btt(pt);
+                   const ON = NN.pG.VNN(nN);
```

#### 2384. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18228` → after: `L18785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18785) · [Before (L18228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18228)

```diff
-                   Rt && (At = Rt.lT.vec[1] / 2);
+                   ON && (VN = ON.Md.vec[1] / 2);
```

#### 2385. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18235` → after: `L18792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18792) · [Before (L18235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18235)

```diff
-                   return Lt >= Ut ? bt : At + (Lt - ht) / (Ut - ht) * (bt - At)
+                   return tN >= KN ? uN : VN + (tN - eN) / (KN - eN) * (uN - VN)
```

#### 2386. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18237` → after: `L18794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18794) · [Before (L18237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18237)

```diff
-                 const kt = At().LO(et, Ut),
+                 const fN = VN().fL(FN, KN),
```

#### 2387. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18245-L18249` → after: `L18802-L18806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18802-L18806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18802-L18806) · [Before (L18245-L18249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18245-L18249)

```diff
-               }(this.FT, rt, "Player", Yt, null !== (pt = null === (ht = Ut.knockbackFactor) || void 0 === ht ? void 0 : ht.terrain) && void 0 !== pt ? pt : 1, 2 * Ut.power, Dt, Ut.ignoreProjectiles);
-               At().scale(dt, dt, 1 / bt.e.clientTicksPerSecond), Rt.btt(Lt.LJ).applyImpulse([dt[0], dt[1], dt[2]]), (0, mt.sendColyMessage)(Tt.kg, {
-                 zG: this.eId,
-                 aG: Gt,
-                 SG: dt
+               }(this.Qd, BN, "Player", JN, null !== (nN = null === (eN = KN.knockbackFactor) || void 0 === eN ? void 0 : eN.terrain) && void 0 !== nN ? nN : 1, 2 * KN.power, wN, KN.ignoreProjectiles);
+               VN().scale(yN, yN, 1 / uN.d.clientTicksPerSecond), ON.VNN(tN.cW).applyImpulse([yN[0], yN[1], yN[2]]), (0, rN.sendColyMessage)(dN.ug, {
+                 eF: this.eId,
+                 tF: HN,
+                 VF: yN
```

#### 2388. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18255` → after: `L18812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18812) · [Before (L18255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18255)

```diff
-           Rt.Y5(this.eId, "doOnFirstTick", {
+           ON.K8(this.eId, "doOnFirstTick", {
```

#### 2389. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18264-L18269` → after: `L18821-L18826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18821-L18826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18821-L18826) · [Before (L18264-L18269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18264-L18269)

```diff
-         this.eId = Rt.add(qt, Qt, Yt, null, null, !0, !1).toString(), (0, mt.sendColyMessage)(Tt.lg, {
-             zG: this.eId,
-             wk: this.type,
-             xk: tt,
-             mb: this.FT.camera.Rpt
-           }), et.c.play((0, kt.e)("bow"), .6 * (null !== (pt = Xt[this.type].volume) && void 0 !== pt ? pt : 1)).rate(.6 + .2 * Math.random()), Rt.Y5(this.eId, "doOnFirstTick", {
+         this.eId = ON.add(RN, gN, JN, null, null, !0, !1).toString(), (0, rN.sendColyMessage)(dN.vg, {
+             eF: this.eId,
+             Ef: this.type,
+             mf: NN,
+             Xu: this.Qd.camera.ANN
+           }), FN.e.play((0, fN.e)("bow"), .6 * (null !== (nN = cN[this.type].volume) && void 0 !== nN ? nN : 1)).rate(.6 + .2 * Math.random()), ON.K8(this.eId, "doOnFirstTick", {
```

#### 2390. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18271` → after: `L18828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18828) · [Before (L18271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18271)

```diff
-               Rt.Y5(this.eId, "hidingMeshManager", {
+               ON.K8(this.eId, "hidingMeshManager", {
```

#### 2391. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18273` → after: `L18830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18830) · [Before (L18273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18273)

```diff
-                   Rt.Y5(this.eId, Rt.names.mesh, {
+                   ON.K8(this.eId, ON.names.mesh, {
```

#### 2392. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18275` → after: `L18832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18832) · [Before (L18275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18275)

```diff
-                     imt: !0
+                     MfN: !0
```

#### 2393. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18279` → after: `L18836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18836) · [Before (L18279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18279)

```diff
-                   Rt.B5(this.eId, Rt.names.mesh)
+                   ON.N_(this.eId, ON.names.mesh)
```

#### 2394. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18287-L18288` → after: `L18844-L18845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18844-L18845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18844-L18845) · [Before (L18287-L18288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18287-L18288)

```diff
-             At().sqrDist(Rt.EY(this.eId), Rt.EY(rt)) > 1e4 && ((0, mt.sendColyMessage)(Tt.pg, {
-               zG: this.eId
+             VN().sqrDist(ON.EY(this.eId), ON.EY(BN)) > 1e4 && ((0, rN.sendColyMessage)(dN.yg, {
+               eF: this.eId
```

#### 2395. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18291-L18292` → after: `L18848-L18849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18848-L18849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18848-L18849) · [Before (L18291-L18292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18291-L18292)

```diff
-             (0, mt.sendColyMessage)(Tt.pg, {
-               zG: this.eId
+             (0, rN.sendColyMessage)(dN.yg, {
+               eF: this.eId
```

#### 2396. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18294` → after: `L18851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18851) · [Before (L18294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18294)

```diff
-           }), null !== (ht = Xt[this.type].autoRemoveAfterTime) && void 0 !== ht ? ht : 6e4, this.eId), Rt.Y5(this.eId, "collideTerrain", {
+           }), null !== (eN = cN[this.type].autoRemoveAfterTime) && void 0 !== eN ? eN : 6e4, this.eId), ON.K8(this.eId, "collideTerrain", {
```

#### 2397. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18297` → after: `L18854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18854) · [Before (L18297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18297)

```diff
-               (0, Gt.Xmt)(Rt.getState(this.eId, "physics"), Rt.Ett(this.eId)), Rt.ymt(this.eId, Rt.Ett(this.eId));
+               (0, HN.xfN)(ON.getState(this.eId, "physics"), ON.PNN(this.eId)), ON.trN(this.eId, ON.PNN(this.eId));
```

#### 2398. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18299-L18300` → after: `L18856-L18857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18856-L18857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18856-L18857) · [Before (L18299-L18300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18299-L18300)

```diff
-                 Lt = Rt.btt(this.eId);
-               At().length(Lt.sK) > .1 && ht && ((0, Ut.c)(this.FT, this.eId), !Rt.TRt(this.eId, "collideTerrain")) || (null === (tt = (pt = ot[this.type]).onHitTerrain) || void 0 === tt || tt.call(pt), ht && It())
+                 tN = ON.VNN(this.eId);
+               VN().length(tN.oT) > .1 && eN && ((0, KN.e)(this.Qd, this.eId), !ON.uON(this.eId, "collideTerrain")) || (null === (NN = (nN = XN[this.type]).onHitTerrain) || void 0 === NN || NN.call(nN), eN && YN())
```

#### 2399. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18302` → after: `L18859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18859) · [Before (L18302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18302)

```diff
-           }), Rt.Y5(this.eId, "collideEntitiesProjectile", {
+           }), ON.K8(this.eId, "collideEntitiesProjectile", {
```

#### 2400. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18309-L18310` → after: `L18866-L18867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18866-L18867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18866-L18867) · [Before (L18309-L18310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18309-L18310)

```diff
-             const kt = tt.fC.btt(pt),
-               mt = At().copy(kt.sK, Lt),
+             const fN = NN.pG.VNN(nN),
+               rN = VN().copy(fN.oT, tN),
```

#### 2401. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18312-L18313` → after: `L18869-L18870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18869-L18870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18869-L18870) · [Before (L18312-L18313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18312-L18313)

```diff
-             At().normalize(mt, mt), At().scale(mt, mt, Tt.speed * Gt), kt.gravityMultiplier = (null !== (Rt = Tt.gravityMult) && void 0 !== Rt ? Rt : 1) * et, kt.He = .02, kt.ET = (null !== (bt = Tt.ET) && void 0 !== bt ? bt : .1) * kt.He, kt.fluidDrag = null !== (Ut = Tt.fluidDr … [truncated]
-           }(this.FT, this.eId, this.type, this.FT.camera.Rpt)
+             VN().normalize(rN, rN), VN().scale(rN, rN, dN.speed * HN), fN.gravityMultiplier = (null !== (ON = dN.gravityMult) && void 0 !== ON ? ON : 1) * FN, fN.aF = .02, fN.OL = (null !== (uN = dN.OL) && void 0 !== uN ? uN : .1) * fN.aF, fN.fluidDrag = null !== (KN = dN.fluidDr … [truncated]
+           }(this.Qd, this.eId, this.type, this.Qd.camera.ANN)
```

#### 2402. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18317` → after: `L18874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18874) · [Before (L18317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18317)

```diff
-         if ("torso" === Xt[this.type].spawnOffset) pt = At().clone(this.FT.fC.EY(tt)), pt[1] += bt.e.Di / 2;
+         if ("torso" === cN[this.type].spawnOffset) nN = VN().clone(this.Qd.pG.EY(NN)), nN[1] += uN.d.Xh / 2;
```

#### 2403. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18324-L18325` → after: `L18881-L18882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18881-L18882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18881-L18882) · [Before (L18324-L18325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18324-L18325)

```diff
-           width: null !== (tt = null !== (pt = null === (ht = Xt[this.type]) || void 0 === ht ? void 0 : ht.collisionWidth) && void 0 !== pt ? pt : null === (Lt = Xt[this.type]) || void 0 === Lt ? void 0 : Lt.collisionHeight) && void 0 !== tt ? tt : .1,
-           height: null !== (Rt = null !== (At = null === (bt = Xt[this.type]) || void 0 === bt ? void 0 : bt.collisionHeight) && void 0 !== At ? At : null === (Ut = Xt[this.type]) || void 0 === Ut ? void 0 : Ut.collisionWidth) && void 0 !== Rt ? Rt : .1
+           width: null !== (NN = null !== (nN = null === (eN = cN[this.type]) || void 0 === eN ? void 0 : eN.collisionWidth) && void 0 !== nN ? nN : null === (tN = cN[this.type]) || void 0 === tN ? void 0 : tN.collisionHeight) && void 0 !== NN ? NN : .1,
+           height: null !== (ON = null !== (VN = null === (uN = cN[this.type]) || void 0 === uN ? void 0 : uN.collisionHeight) && void 0 !== VN ? VN : null === (KN = cN[this.type]) || void 0 === KN ? void 0 : KN.collisionWidth) && void 0 !== ON ? ON : .1
```

#### 2404. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18330` → after: `L18887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18887) · [Before (L18330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18330)

```diff
-   41781: (tt, pt, ht) => {
+   41782: (NN, nN, eN) => {
```

#### 2405. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18332-L18335` → after: `L18889-L18892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18889-L18892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18889-L18892) · [Before (L18332-L18335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18332-L18335)

```diff
-       d: () => At,
-       e: () => bt,
-       g: () => Rt,
-       h: () => Ut
+       c: () => VN,
+       f: () => uN,
+       j: () => ON,
+       k: () => KN
```

#### 2406. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18337` → after: `L18894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18894) · [Before (L18337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18337)

```diff
-     var Lt = ht(3028);
+     var tN = eN(3125);
```

#### 2407. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18341-L18342` → after: `L18898-L18899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18898-L18899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18898-L18899) · [Before (L18341-L18342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18341-L18342)

```diff
-       const Rt = (0, Lt.d)();
-       return null !== (pt = null === (ht = Rt.ti[Rt.LJ][tt]) || void 0 === ht ? void 0 : ht.canAttack) && void 0 !== pt && pt || bt(tt)
+       const ON = (0, tN.g)();
+       return null !== (nN = null === (eN = ON.WT[ON.cW][NN]) || void 0 === eN ? void 0 : eN.canAttack) && void 0 !== nN && nN || uN(NN)
```

#### 2408. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18347-L18348` → after: `L18904-L18905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18904-L18905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18904-L18905) · [Before (L18347-L18348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18347-L18348)

```diff
-       const Rt = (0, Lt.d)();
-       return null !== (pt = null === (ht = Rt.ti[Rt.LJ][tt]) || void 0 === ht ? void 0 : ht.interactionPrompt) && void 0 !== pt ? pt : null
+       const ON = (0, tN.g)();
+       return null !== (nN = null === (eN = ON.WT[ON.cW][NN]) || void 0 === eN ? void 0 : eN.interactionPrompt) && void 0 !== nN ? nN : null
```

#### 2409. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18354-L18355` → after: `L18911-L18912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18911-L18912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18911-L18912) · [Before (L18354-L18355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18354-L18355)

```diff
-       const Rt = (0, Lt.d)();
-       return null !== (pt = null === (ht = Rt.ti[Rt.LJ][tt]) || void 0 === ht ? void 0 : ht.interactable) && void 0 !== pt && pt
+       const ON = (0, tN.g)();
+       return null !== (nN = null === (eN = ON.WT[ON.cW][NN]) || void 0 === eN ? void 0 : eN.interactable) && void 0 !== nN && nN
```

#### 2410. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18361-L18362` → after: `L18918-L18919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18918-L18919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18918-L18919) · [Before (L18361-L18362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18361-L18362)

```diff
-           const tt = (0, Lt.d)(),
-             pt = tt.ti[tt.LJ];
+           const NN = (0, tN.g)(),
+             nN = NN.WT[NN.cW];
```

#### 2411. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18369` → after: `L18926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18926) · [Before (L18369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18369)

```diff
-       const At = null !== tt && void 0 !== tt ? tt : Lt.h.localPlayerPickActionHelper;
+       const VN = null !== NN && void 0 !== NN ? NN : tN.h.localPlayerPickActionHelper;
```

#### 2412. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18371-L18373` → after: `L18928-L18930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18928-L18930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18928-L18930) · [Before (L18371-L18373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18371-L18373)

```diff
-       const Ut = (0, Lt.d)(),
-         Gt = null !== (ht = At.getPickEntityResult(null !== (Rt = null !== pt && void 0 !== pt ? pt : Ut.fRt) && void 0 !== Rt ? Rt : Ut.camera.jpt())) && void 0 !== ht ? ht : null;
-       return bt(Gt) ? Gt : null
+       const KN = (0, tN.g)(),
+         HN = null !== (eN = VN.getPickEntityResult(null !== (ON = null !== nN && void 0 !== nN ? nN : KN.fON) && void 0 !== ON ? ON : KN.camera.inN())) && void 0 !== eN ? eN : null;
+       return uN(HN) ? HN : null
```

#### 2413. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18376` → after: `L18933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18933) · [Before (L18376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18376)

```diff
-   41290: (tt, pt, ht) => {
+   41310: (NN, nN, eN) => {
```

#### 2414. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18378` → after: `L18935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18935) · [Before (L18378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18378)

```diff
-       d: () => kt
+       e: () => fN
```

#### 2415. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18380-L18382` → after: `L18937-L18939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18937-L18939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18937-L18939) · [Before (L18380-L18382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18380-L18382)

```diff
-     var Lt = ht(3658),
-       Rt = ht(40455),
-       At = ht(40442);
+     var tN = eN(3723),
+       ON = eN(40486),
+       VN = eN(40475);
```

#### 2416. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18386` → after: `L18943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18943) · [Before (L18386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18386)

```diff
-         this.FT = tt, this.now = pt, this.animations = new Map, this.warned = new Set
+         this.Qd = NN, this.now = nN, this.animations = new Map, this.warned = new Set
```

#### 2417. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18395` → after: `L18952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18952) · [Before (L18395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18395)

```diff
-         "clip" === (null === mt || void 0 === mt ? void 0 : mt.kind) && (null === kt || void 0 === kt || null === (Tt = kt.getRigController()) || void 0 === Tt || Tt.stopClip(mt.zh));
+         "clip" === (null === rN || void 0 === rN ? void 0 : rN.kind) && (null === fN || void 0 === fN || null === (dN = fN.getRigController()) || void 0 === dN || dN.stopClip(rN.ze));
```

#### 2418. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18397-L18398` → after: `L18954-L18955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18954-L18955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18954-L18955) · [Before (L18397-L18398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18397-L18398)

```diff
-           Hh: Lt,
-           Vh: Math.max(At, 0),
+           Pe: tN,
+           Ee: Math.max(VN, 0),
```

#### 2419. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18406` → after: `L18963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18963) · [Before (L18406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18406)

```diff
-         if (null === kt || void 0 === kt || kt.stopAnimation(pt), null === Gt || pt !== Rt.c.Custom) return void this.forget(tt, pt);
+         if (null === fN || void 0 === fN || fN.stopAnimation(nN), null === HN || nN !== ON.i.Custom) return void this.forget(NN, nN);
```

#### 2420. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18409-L18410` → after: `L18966-L18967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18966-L18967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18966-L18967) · [Before (L18409-L18410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18409-L18410)

```diff
-           zh: Gt,
-           ah: Math.max(et, 0),
+           ze: HN,
+           qe: Math.max(FN, 0),
```

#### 2421. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18414` → after: `L18971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18971) · [Before (L18414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18414)

```diff
-         const ft = null !== (Ut = null === kt || void 0 === kt ? void 0 : kt.getRigController()) && void 0 !== Ut ? Ut : null;
+         const jN = null !== (KN = null === fN || void 0 === fN ? void 0 : fN.getRigController()) && void 0 !== KN ? KN : null;
```

#### 2422. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18425-L18426` → after: `L18982-L18983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18982-L18983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18982-L18983) · [Before (L18425-L18426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18425-L18426)

```diff
-             Vh: Ut,
-             Hh: Gt,
+             Ee: KN,
+             Pe: HN,
```

#### 2423. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18434` → after: `L18991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18991) · [Before (L18434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18434)

```diff
-         const Lt = null === (ht = this.animations.get(tt)) || void 0 === ht ? void 0 : ht.get(Rt.c.Custom);
+         const tN = null === (eN = this.animations.get(NN)) || void 0 === eN ? void 0 : eN.get(ON.i.Custom);
```

#### 2424. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18439` → after: `L18996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L18996) · [Before (L18439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18439)

```diff
-         return [...null !== (pt = null === (ht = this.animations.get(tt)) || void 0 === ht ? void 0 : ht.keys()) && void 0 !== pt ? pt : []]
+         return [...null !== (nN = null === (eN = this.animations.get(NN)) || void 0 === eN ? void 0 : eN.keys()) && void 0 !== nN ? nN : []]
```

#### 2425. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18443` → after: `L19000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19000) · [Before (L18443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18443)

```diff
-         for (const [Lt, Rt] of null !== (ht = this.animations.get(tt)) && void 0 !== ht ? ht : []) {
+         for (const [tN, ON] of null !== (eN = this.animations.get(NN)) && void 0 !== eN ? eN : []) {
```

#### 2426. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18447` → after: `L19004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19004) · [Before (L18447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18447)

```diff
-             Vh: Rt.Vh
+             Ee: ON.Ee
```

#### 2427. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18449-L18450` → after: `L19006-L19007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19006-L19007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19006-L19007) · [Before (L18449-L18450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18449-L18450)

```diff
-             zh: Rt.zh,
-             Vh: Rt.Vh
+             ze: ON.ze,
+             Ee: ON.Ee
```

#### 2428. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18463` → after: `L19020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19020) · [Before (L18463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18463)

```diff
-             if (null === Lt || void 0 === Lt || Lt.stopAnimation(pt), "clip" === Rt.kind) null === Lt || void 0 === Lt || null === (tt = Lt.getRigController()) || void 0 === tt || tt.stopClip(Rt.zh)
+             if (null === tN || void 0 === tN || tN.stopAnimation(nN), "clip" === ON.kind) null === tN || void 0 === tN || null === (NN = tN.getRigController()) || void 0 === NN || NN.stopClip(ON.ze)
```

#### 2429. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18470` → after: `L19027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19027) · [Before (L18470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18470)

```diff
-         return null !== (pt = this.FT.fC.getState(tt, "animator")) && void 0 !== pt ? pt : null
+         return null !== (nN = this.Qd.pG.getState(NN, "animator")) && void 0 !== nN ? nN : null
```

#### 2430. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18482-L18485` → after: `L19039-L19042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19039-L19042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19039-L19042) · [Before (L18482-L18485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18482-L18485)

```diff
-           zh: ht,
-           Hh: Lt,
-           Vh: Rt,
-           ah: At,
+           ze: eN,
+           Pe: tN,
+           Ee: ON,
+           qe: VN,
```

#### 2431. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18488` → after: `L19045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19045) · [Before (L18488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18488)

```diff
-         "noClip" === Gt ? this.warnOnce(`${ht}|${et}`, `Can't play "${ht}": ${et} has no clip by that name`) : "ambiguous" === Gt && this.warnOnce(`${ht}|${et}`, `Can't play "${ht}" on ${et}: several clips are called that, so give its full name`)
+         "noClip" === HN ? this.warnOnce(`${eN}|${FN}`, `Can't play "${eN}": ${FN} has no clip by that name`) : "ambiguous" === HN && this.warnOnce(`${eN}|${FN}`, `Can't play "${eN}" on ${FN}: several clips are called that, so give its full name`)
```

#### 2432. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18499` → after: `L19056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19056) · [Before (L18499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18499)

```diff
-         this.now = pt, this.animations = void 0, this.attachments = new Map, this.attachmentGenerations = new Map, this.nextAttachmentGeneration = 0, this.meshRevisions = new Map, this.nextMeshRevision = 0, this.particleSystemUpdates = new Map, this.effects = new Map, this.floati … [truncated]
+         this.now = nN, this.animations = void 0, this.attachments = new Map, this.attachmentGenerations = new Map, this.nextAttachmentGeneration = 0, this.meshRevisions = new Map, this.nextMeshRevision = 0, this.particleSystemUpdates = new Map, this.effects = new Map, this.floati … [truncated]
```

#### 2433. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18502` → after: `L19059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19059) · [Before (L18502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18502)

```diff
-         mt(this.attachments, tt).set(pt.Gh, pt), this.bumpMeshRevision(tt)
+         rN(this.attachments, NN).set(nN.Ke, nN), this.bumpMeshRevision(NN)
```

#### 2434. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18509` → after: `L19066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19066) · [Before (L18509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18509)

```diff
-         return [...null !== (pt = null === (ht = this.attachments.get(tt)) || void 0 === ht ? void 0 : ht.values()) && void 0 !== pt ? pt : []]
+         return [...null !== (nN = null === (eN = this.attachments.get(NN)) || void 0 === eN ? void 0 : eN.values()) && void 0 !== nN ? nN : []]
```

#### 2435. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18527` → after: `L19084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19084) · [Before (L18527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18527)

```diff
-         Rt || (Rt = Object.create(null), this.particleSystemUpdates.set(tt, Rt)), (0, Lt.r)(Rt[pt] ??= {}, ht), this.bumpMeshRevision(tt)
+         ON || (ON = Object.create(null), this.particleSystemUpdates.set(NN, ON)), (0, tN.n)(ON[nN] ??= {}, eN), this.bumpMeshRevision(NN)
```

#### 2436. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18558` → after: `L19115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19115) · [Before (L18558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18558)

```diff
-         return null !== (pt = this.effects.get(tt)) && void 0 !== pt ? pt : Ut
+         return null !== (nN = this.effects.get(NN)) && void 0 !== nN ? nN : KN
```

#### 2437. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18566` → after: `L19123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19123) · [Before (L18566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18566)

```diff
-           Gp: pt ? ht : null
+           Vn: nN ? eN : null
```

#### 2438. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18573` → after: `L19130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19130) · [Before (L18573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18573)

```diff
-         pt ? this.Tt.add(tt) : this.Tt.delete(tt)
+         nN ? this.FN.add(NN) : this.FN.delete(NN)
```

#### 2439. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18576` → after: `L19133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19133) · [Before (L18576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18576)

```diff
-         return this.Tt.has(tt)
+         return this.FN.has(NN)
```

#### 2440. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18583` → after: `L19140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19140) · [Before (L18583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18583)

```diff
-         return null !== (pt = this.healthFracs.get(tt)) && void 0 !== pt ? pt : null
+         return null !== (nN = this.healthFracs.get(NN)) && void 0 !== nN ? nN : null
```

#### 2441. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18586` → after: `L19143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19143) · [Before (L18586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18586)

```diff
-         this.animations.remove(tt), this.attachments.delete(tt), this.attachmentGenerations.delete(tt), this.particleSystemUpdates.delete(tt), this.meshRevisions.delete(tt), this.effects.delete(tt), this.floating.delete(tt), this.Tt.delete(tt), this.healthFracs.delete(tt)
+         this.animations.remove(NN), this.attachments.delete(NN), this.attachmentGenerations.delete(NN), this.particleSystemUpdates.delete(NN), this.meshRevisions.delete(NN), this.effects.delete(NN), this.floating.delete(NN), this.FN.delete(NN), this.healthFracs.delete(NN)
```

#### 2442. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18589` → after: `L19146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19146) · [Before (L18589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18589)

```diff
-         this.animations.clear(), this.attachments.clear(), this.attachmentGenerations.clear(), this.particleSystemUpdates.clear(), this.meshRevisions.clear(), this.effects.clear(), this.floating.clear(), this.Tt.clear(), this.healthFracs.clear()
+         this.animations.clear(), this.attachments.clear(), this.attachmentGenerations.clear(), this.particleSystemUpdates.clear(), this.meshRevisions.clear(), this.effects.clear(), this.floating.clear(), this.FN.clear(), this.healthFracs.clear()
```

#### 2443. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18602-L18605` → after: `L19159-L19162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19159-L19162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19159-L19162) · [Before (L18602-L18605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18602-L18605)

```diff
-               Gh: pt,
-               eh: ht,
-               kh: Lt,
-               mh: Rt
+               Ke: nN,
+               He: eN,
+               Fe: tN,
+               fe: ON
```

#### 2444. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18608-L18610` → after: `L19165-L19167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19165-L19167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19165-L19167) · [Before (L18608-L18610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18608-L18610)

```diff
-               eh: ht,
-               kh: Lt,
-               mh: Rt
+               He: eN,
+               Fe: tN,
+               fe: ON
```

#### 2445. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18614` → after: `L19171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19171) · [Before (L18614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18614)

```diff
-           eW: JSON.parse(JSON.stringify(null !== (pt = this.particleSystemUpdates.get(tt)) && void 0 !== pt ? pt : {})),
+           Sy: JSON.parse(JSON.stringify(null !== (nN = this.particleSystemUpdates.get(NN)) && void 0 !== nN ? nN : {})),
```

#### 2446. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18616-L18618` → after: `L19173-L19175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19173-L19175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19173-L19175) · [Before (L18616-L18618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18616-L18618)

```diff
-           floating: null !== (ht = this.floating.get(tt)) && void 0 !== ht ? ht : null,
-           Tt: this.Tt.has(tt),
-           Ih: this.getHealthFrac(tt)
+           floating: null !== (eN = this.floating.get(NN)) && void 0 !== eN ? eN : null,
+           FN: this.FN.has(NN),
+           Xe: this.getHealthFrac(NN)
```

#### 2447. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18622` → after: `L19179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19179) · [Before (L18622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18622)

```diff
-         return this.animations.retainedTypes(tt).length > 0 || this.attachments.has(tt) || this.attachmentGenerations.has(tt) || this.particleSystemUpdates.has(tt) || this.effects.has(tt) || this.floating.has(tt) || this.Tt.has(tt) || this.healthFracs.has(tt)
+         return this.animations.retainedTypes(NN).length > 0 || this.attachments.has(NN) || this.attachmentGenerations.has(NN) || this.particleSystemUpdates.has(NN) || this.effects.has(NN) || this.floating.has(NN) || this.FN.has(NN) || this.healthFracs.has(NN)
```

#### 2448. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18642` → after: `L19199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19199) · [Before (L18642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18642)

```diff
-   42302: (tt, pt, ht) => {
+   42301: (NN, nN, eN) => {
```

#### 2449. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18644` → after: `L19201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19201) · [Before (L18644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18644)

```diff
-       e: () => Qp,
+       d: () => Yn,
```

#### 2450. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18646` → after: `L19203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19203) · [Before (L18646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18646)

```diff
-       i: () => Wp,
+       h: () => Mn,
```

#### 2451. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18649` → after: `L19206-L19207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19206-L19207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19206-L19207) · [Before (L18649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18649)

```diff
-       t: () => Yp,
+       q: () => gn,
+       r: () => sn,
```

#### 2452. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18651-L18653` → after: `L19209-L19210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19209-L19210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19209-L19210) · [Before (L18651-L18653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18651-L18653)

```diff
-       w: () => Dp,
-       A: () => np,
-       B: () => Xp
+       y: () => In,
+       C: () => cn
```

#### 2453. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18655-L18675` → after: `L19212-L19232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19212-L19232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19212-L19232) · [Before (L18655-L18675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18655-L18675)

```diff
-     var Lt = ht(41327),
-       Rt = ht(41223),
-       At = ht(3006),
-       bt = ht(40324),
-       Ut = ht(42307),
-       Gt = ht(42316),
-       et = ht(41202),
-       kt = ht(41290),
-       mt = ht(41936),
-       Tt = ht(41860),
-       Ot = ht(709),
-       rt = ht(707),
-       ft = ht(42340),
-       Kt = ht(2945),
-       it = ht(4218),
-       qt = ht(2959),
- ... (5 more removed lines; see GitHub link above)
+     var tN = eN(41361),
+       ON = eN(41252),
+       VN = eN(3112),
+       uN = eN(40340),
+       KN = eN(42308),
+       HN = eN(42312),
+       FN = eN(41244),
+       fN = eN(41310),
+       rN = eN(41935),
+       dN = eN(41855),
+       LN = eN(738),
+       BN = eN(730),
+       jN = eN(42343),
+       TN = eN(3064),
+       hN = eN(4275),
+       RN = eN(3075),
+ ... (5 more added lines; see GitHub link above)
```

#### 2454. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18703` → after: `L19260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19260) · [Before (L18703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18703)

```diff
-             Yt = tt => tt === it ? !qt : !At(ft, tt, Kt),
+             JN = NN => NN === hN ? !RN : !VN(jN, NN, TN),
```

#### 2455. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18736-L18746` → after: `L19293-L19303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19293-L19303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19293-L19303) · [Before (L18736-L18746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18736-L18746)

```diff
-       return Gt >= 0 && Gt < et && Gt < 1 ? Gt : 1 / 0
-     }
-     var jt = ht(42672),
-       lt = ht(752),
-       Xt = ht(42680),
-       st = ht(432),
-       dt = ht(3658),
-       Wt = ht(5584),
-       ut = ht(6395),
-       Pt = ht(396),
-       gt = ht(441),
+       return HN >= 0 && HN < FN && HN < 1 ? HN : 1 / 0
+     }
+     var GN = eN(42682),
+       sN = eN(772),
+       cN = eN(42696),
+       oN = eN(448),
+       yN = eN(3723),
+       CN = eN(5665),
+       MN = eN(6452),
+       DN = eN(401),
+       pN = eN(456),
```

#### 2456. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18748-L18754` → after: `L19305-L19311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19305-L19311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19305-L19311) · [Before (L18748-L18754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18748-L18754)

```diff
-       nt = ht(2419);
-     var vt = ht(26),
-       Zt = ht(5543),
-       yt = ht(723),
-       Nt = ht(5546),
-       wt = ht(41318),
-       xt = ht(5600);
+       IN = eN(2468);
+     var SN = eN(27),
+       kN = eN(5629),
+       UN = eN(742),
+       QN = eN(5633),
+       lN = eN(41349),
+       xN = eN(5676);
```

#### 2457. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18756-L18778` → after: `L19313-L19335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19313-L19335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19313-L19335) · [Before (L18756-L18778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18756-L18778)

```diff
-     var Vt = ht(3028),
-       ct = ht(41208),
-       zt = ht(41788),
-       Et = ht(42320),
-       St = ht(41307),
-       Jt = ht(42322),
-       tp = ht(42326),
-       pp = ht(41465),
-       hp = ht(41470),
-       Lp = ht(42218),
-       Rp = ht(42044),
-       Ap = ht(41455),
-       bp = ht(41362),
-       Up = ht(41422),
-       Gp = ht(41301),
-       ep = ht(42349),
- ... (7 more removed lines; see GitHub link above)
+     var PN = eN(3125),
+       EN = eN(41246),
+       mN = eN(41786),
+       WN = eN(42316),
+       zN = eN(41334),
+       qN = eN(42318),
+       AN = eN(42329),
+       Nn = eN(41516),
+       nn = eN(41524),
+       en = eN(42226),
+       tn = eN(42061),
+       On = eN(41509),
+       Vn = eN(41401),
+       un = eN(41471),
+       Kn = eN(41325),
+       Hn = eN(42350),
+ ... (7 more added lines; see GitHub link above)
```

#### 2458. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18781` → after: `L19338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19338) · [Before (L18781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18781)

```diff
-         this.FT = tt, this.vehicleEId = null, this.previousHeading = 0
+         this.Qd = NN, this.vehicleEId = null, this.previousHeading = 0
```

#### 2459. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18786` → after: `L19343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19343) · [Before (L18786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18786)

```diff
-       Tpt() {
+       HnN() {
```

#### 2460. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18789` → after: `L19346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19346) · [Before (L18789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18789)

```diff
-           fC: Rt,
+           pG: ON,
```

#### 2461. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18791` → after: `L19348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19348) · [Before (L18791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18791)

```diff
-           LJ: bt,
+           cW: uN,
```

#### 2462. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18793-L18795` → after: `L19350-L19352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19350-L19352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19350-L19352) · [Before (L18793-L18795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18793-L18795)

```diff
-         } = this.FT, Gt = null === (tt = Rt.zRt(bt)) || void 0 === tt ? void 0 : tt.ridingVehicleEId, et = Gt && (null === (pt = Rt.WAt(bt)) || void 0 === pt ? void 0 : pt.Cr) === Gt, kt = (null === (ht = Rt.WAt(At.ctt)) || void 0 === ht ? void 0 : ht.Cr) === bt;
-         if (!et || !kt || null !== At.mpt || null !== (Lt = Ut.client) && void 0 !== Lt && Lt.isReplayMode()) return this.reset(), 0;
-         const mt = (0, Kp.getCaughtUpMeshRotation)(this.FT, Gt);
+         } = this.Qd, HN = null === (NN = ON.aON(uN)) || void 0 === NN ? void 0 : NN.ridingVehicleEId, FN = HN && (null === (nN = ON.cVN(uN)) || void 0 === nN ? void 0 : nN.yB) === HN, fN = (null === (eN = ON.cVN(VN.xNN)) || void 0 === eN ? void 0 : eN.yB) === uN;
+         if (!FN || !fN || null !== VN.KnN || null !== (tN = KN.client) && void 0 !== tN && tN.isReplayMode()) return this.reset(), 0;
+         const rN = (0, jn.getCaughtUpMeshRotation)(this.Qd, HN);
```

#### 2463. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18802-L18804` → after: `L19359-L19361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19359-L19361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19359-L19361) · [Before (L18802-L18804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18802-L18804)

```diff
-     var qp = ht(41781),
-       op = ht(42283),
-       Ip = ht(6670);
+     var hn = eN(41782),
+       Rn = eN(42281),
+       Xn = eN(6710);
```

#### 2464. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18807-L18808` → after: `L19364-L19365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19364-L19365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19364-L19365) · [Before (L18807-L18808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18807-L18808)

```diff
-       op.g.setPlayerRigCheck((tt => Ot.h.includes(tt) && vp(tt))), (0, Up.k)(), await Zt.b.requiredAssetsAreGenerated();
-       const pt = Zt.b.getGenerationFailure();
+       Rn.e.setPlayerRigCheck((NN => LN.l.includes(NN) && Sn(NN))), (0, un.l)(), await kN.c.requiredAssetsAreGenerated();
+       const nN = kN.c.getGenerationFailure();
```

#### 2465. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18810` → after: `L19367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19367) · [Before (L18810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18810)

```diff
-       const ht = tt.Wm.bJ();
+       const eN = NN.Ir.UW();
```

#### 2466. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18812-L18816` → after: `L19369-L19373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19369-L19373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19369-L19373) · [Before (L18812-L18816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18812-L18816)

```diff
-       const Rt = await Promise.all(Ot.h.map((tt => {
-           const pt = Lt.then((() => (0, Ip.u)(`lifeform ${tt}`)));
-           return Lt = pt, pt.then((() => Dp(tt, ht))).then((tt => (vt.m.bm("matchmakeAndPlayStepCompleted", {
-             step: rt.k.SETUP_LIFEFORMS,
-             totalSubSteps: Ot.h.length
+       const ON = await Promise.all(LN.l.map((NN => {
+           const nN = tN.then((() => (0, Xn.w)(`lifeform ${NN}`)));
+           return tN = nN, nN.then((() => wn(NN, eN))).then((NN => (SN.k.dr("matchmakeAndPlayStepCompleted", {
+             step: BN.n.SETUP_LIFEFORMS,
+             totalSubSteps: LN.l.length
```

#### 2467. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18820-L18821` → after: `L19377-L19378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19377-L19378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19377-L19378) · [Before (L18820-L18821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18820-L18821)

```diff
-       for (let At = 0; At < Ot.h.length; At++) {
-         bt[Ot.h[At]] = Rt[At]
+       for (let VN = 0; VN < LN.l.length; VN++) {
+         uN[LN.l[VN]] = ON[VN]
```

#### 2468. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18823` → after: `L19380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19380) · [Before (L18823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18823)

```diff
-       return Qp = bt, await (0, Ip.u)("local player"),
+       return Yn = uN, await (0, Xn.w)("local player"),
```

#### 2469. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18827-L18828` → after: `L19384-L19385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19384-L19385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19384-L19385) · [Before (L18827-L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18827-L18828)

```diff
-               fC: ht,
-               LJ: Lt
+               pG: eN,
+               cW: tN
```

#### 2470. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18830-L18833` → after: `L19387-L19390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19387-L19390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19387-L19390) · [Before (L18830-L18833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18830-L18833)

```diff
-           lp(pt, tt, Lt), (0, St.v)(tt, Lt), ht.Y5(Lt, ht.names.movementInputs), ht.Y5(Lt, ht.names.movement), ht.Y5(Lt, ht.names.updateServerOfMovement), ht.Y5(Lt, ht.names.playerCameraAdjustment), ht.Y5(Lt, ht.names.crouchingHandler), ht.Y5(Lt, "stepSoundOnWalk"), ht.Y5(Lt, "wa … [truncated]
-           const Rt = ht.btt(Lt);
-           Rt.alwaysApplyHorizFriction = !0, Rt.ET = 0;
-           const bt = ht.WAt(tt.camera.ctt),
+           sn(nN, NN, tN), (0, zN.t)(NN, tN), eN.K8(tN, eN.names.movementInputs), eN.K8(tN, eN.names.movement), eN.K8(tN, eN.names.updateServerOfMovement), eN.K8(tN, eN.names.playerCameraAdjustment), eN.K8(tN, eN.names.crouchingHandler), eN.K8(tN, "stepSoundOnWalk"), eN.K8(tN, "wa … [truncated]
+           const ON = eN.VNN(tN);
+           ON.alwaysApplyHorizFriction = !0, ON.OL = 0;
+           const uN = eN.cVN(NN.camera.xNN),
```

#### 2471. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18835` → after: `L19392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19392) · [Before (L18835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18835)

```diff
-           tt.camera.Tpt = () => Ut.Tpt();
+           NN.camera.HnN = () => KN.HnN();
```

#### 2472. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18837-L18838` → after: `L19394-L19395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19394-L19395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19394-L19395) · [Before (L18837-L18838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18837-L18838)

```diff
-             et = (pt, ht, Lt) => tt.Zm.dtt(pt, ht, Lt);
-           bt.vAt = (pt, Rt, At) => {
+             FN = (nN, eN, tN) => NN.ar.sNN(nN, eN, tN);
+           uN.pVN = (nN, ON, VN) => {
```

#### 2473. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18840-L18845` → after: `L19397-L19402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19397-L19402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19397-L19402) · [Before (L18840-L18845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18840-L18845)

```diff
-             const bt = ht.zRt(Lt).ridingVehicleEId;
-             if (bt && !ht.TRt(Lt, ht.names.eC)) {
-               const At = ht.Ett(Lt),
-                 Ut = Rt ? At.ipt : At.position,
-                 kt = Rt ? tt.tO : jp;
-               Gt[0] = Ut[0] + kt[0], Gt[1] = Ut[1] + kt[1] + tt.bloxd.getLifeformEyeHeight(Lt), Gt[2] = Ut[2] + kt[2], Mt(pt, ht.zRt(Lt).meshOffset, tt.bloxd.getEntityHeading(bt, Rt), Gt, et)
+             const uN = eN.aON(tN).ridingVehicleEId;
+             if (uN && !eN.uON(tN, eN.names.JG)) {
+               const VN = eN.PNN(tN),
+                 KN = ON ? VN.LnN : VN.position,
+                 fN = ON ? NN.KL : Gn;
+               HN[0] = KN[0] + fN[0], HN[1] = KN[1] + fN[1] + NN.bloxd.getLifeformEyeHeight(tN), HN[2] = KN[2] + fN[2], ZN(nN, eN.aON(tN).meshOffset, NN.bloxd.getEntityHeading(uN, ON), HN, FN)
```

#### 2474. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18848` → after: `L19405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19405) · [Before (L18848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18848)

```diff
-             (0, mt.tickMovementInputsPrePhysics)(tt, pt), ht.TRt(Lt, ht.names.eC) || (0, Tt.tickMovementPrePhysics)(tt, pt)
+             (0, rN.tickMovementInputsPrePhysics)(NN, nN), eN.uON(tN, eN.names.JG) || (0, dN.tickMovementPrePhysics)(NN, nN)
```

#### 2475. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18852` → after: `L19409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19409) · [Before (L18852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18852)

```diff
-           } = (0, kp.b)(pt);
+           } = (0, Fn.e)(nN);
```

#### 2476. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18854` → after: `L19411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19411) · [Before (L18854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18854)

```diff
-             Ut.reset(), Ft().set(Rt.sK, 0, 0, 0), Ft().set(Rt.N_, 0, 0, 0), Ft().set(Rt.x_, 0, 0, 0), tt.bloxd.takeHeldPlayerBodySize(Lt), ht.wmt(Lt, ht.names.movement), ht.wmt(Lt, ht.names.moveState);
+             KN.reset(), vN().set(ON.oT, 0, 0, 0), vN().set(ON.W4, 0, 0, 0), vN().set(ON.q4, 0, 0, 0), NN.bloxd.takeHeldPlayerBodySize(tN), eN.OrN(tN, eN.names.movement), eN.OrN(tN, eN.names.moveState);
```

#### 2477. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18858-L18859` → after: `L19415-L19416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19415-L19416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19415-L19416) · [Before (L18858-L18859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18858-L18859)

```diff
-                   dJ: pt,
-                   Ubt: Rt,
+                   Yq: nN,
+                   nuN: ON,
```

#### 2478. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18866-L18868` → after: `L19423-L19425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19423-L19425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19423-L19425) · [Before (L18866-L18868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18866-L18868)

```diff
-               if (ht.wmt(Lt, tt, {
-                   dJ: pt,
-                   Ubt: Rt,
+               if (eN.OrN(tN, NN, {
+                   Yq: nN,
+                   nuN: ON,
```

#### 2479. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18871-L18873` → after: `L19428-L19430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19428-L19430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19428-L19430) · [Before (L18871-L18873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18871-L18873)

```diff
-                 }), ht.wmt(Lt, "animator", {
-                   dJ: pt,
-                   Ubt: Rt,
+                 }), eN.OrN(tN, "animator", {
+                   Yq: nN,
+                   nuN: ON,
```

#### 2480. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18875` → after: `L19432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19432) · [Before (L18875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18875)

```diff
-                 }), ht.TRt(Lt, "rigAnimation")) {
+                 }), eN.uON(tN, "rigAnimation")) {
```

#### 2481. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18879` → after: `L19436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19436) · [Before (L18879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18879)

```diff
-                 ht.wmt(Lt, "rigAnimation", {
+                 eN.OrN(tN, "rigAnimation", {
```

#### 2482. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18881` → after: `L19438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19438) · [Before (L18881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18881)

```diff
-                   dJ: pt
+                   Yq: nN
```

#### 2483. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18885-L18886` → after: `L19442-L19443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19442-L19443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19442-L19443) · [Before (L18885-L18886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18885-L18886)

```diff
-             ht.wmt(Lt, ht.names.meshAttachments)
-           })), ht.Y5(Lt, ht.names.cameraShake), ht.Y5(Lt, "forcedCameraTransition"),
+             eN.OrN(tN, eN.names.meshAttachments)
+           })), eN.K8(tN, eN.names.cameraShake), eN.K8(tN, "forcedCameraTransition"),
```

#### 2484. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18888-L18890` → after: `L19445-L19447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19445-L19447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19445-L19447) · [Before (L18888-L18890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18888-L18890)

```diff
-               const pt = tt.LJ;
-               nt.d.subscribe("useInventory", (ht => {
-                 if (!0 === ht && !tt.fC.JRt(pt)) {
+               const nN = NN.cW;
+               IN.e.subscribe("useInventory", (eN => {
+                 if (!0 === eN && !NN.pG.zON(nN)) {
```

#### 2485. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18892-L18893` → after: `L19449-L19450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19449-L19450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19449-L19450) · [Before (L18892-L18893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18892-L18893)

```diff
-                     const Lt = tt.fC.ERt(pt);
-                     vt.m.bm("updatedInventory", Lt.getItems())
+                     const tN = NN.pG.EON(nN);
+                     SN.k.dr("updatedInventory", tN.getItems())
```

#### 2486. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18895` → after: `L19452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19452) · [Before (L18895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18895)

```diff
-                   tt.fC.Y5(pt, tt.fC.names.inventory, {
+                   NN.pG.K8(nN, NN.pG.names.inventory, {
```

#### 2487. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18898-L18903` → after: `L19455-L19460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19455-L19460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19455-L19460) · [Before (L18898-L18903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18898-L18903)

```diff
-                   }), tt.fC.SRt(tt.LJ).inCreative = tt.uB.creative, vt.m.bm("playerInventoryComponentChanged")
-                 }!1 === ht && tt.fC.JRt(pt) && (tt.fC.B5(pt, tt.fC.names.inventory), vt.m.bm("playerInventoryComponentChanged"))
-               })), nt.d.subscribe("creative", (ht => {
-                 tt.fC.TRt(pt, "inventory") && (tt.fC.SRt(tt.LJ).inCreative = ht)
-               })), vt.m.subscribe("leaveGame", (() => {
-                 tt.fC.JRt(pt) && tt.fC.B5(pt, tt.fC.names.inventory)
+                   }), NN.pG.mON(NN.cW).inCreative = NN.RJ.creative, SN.k.dr("playerInventoryComponentChanged")
+                 }!1 === eN && NN.pG.zON(nN) && (NN.pG.N_(nN, NN.pG.names.inventory), SN.k.dr("playerInventoryComponentChanged"))
+               })), IN.e.subscribe("creative", (eN => {
+                 NN.pG.uON(nN, "inventory") && (NN.pG.mON(NN.cW).inCreative = eN)
+               })), SN.k.subscribe("leaveGame", (() => {
+                 NN.pG.zON(nN) && NN.pG.N_(nN, NN.pG.names.inventory)
```

#### 2488. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18911` → after: `L19468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19468) · [Before (L18911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18911)

```diff
-               fC: Lt
+               pG: tN
```

#### 2489. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18913` → after: `L19470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19470) · [Before (L18913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18913)

```diff
-           nt.d.subscribe("numClosestPlayersVisible", (ht => {
+           IN.e.subscribe("numClosestPlayersVisible", (eN => {
```

#### 2490. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18916-L18917` → after: `L19473-L19474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19473-L19474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19473-L19474) · [Before (L18916-L18917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18916-L18917)

```diff
-               const pt = tt.fC.o5("genericLifeformState");
-               for (const tt of pt) tt.meshEnabledCombinator.removeBoolean("closestVisibleX"), Lt.getState(tt.I5, Lt.names.Fm).enabledCombinator.removeBoolean("closestVisibleX")
+               const nN = NN.pG.Aq("genericLifeformState");
+               for (const NN of nN) NN.meshEnabledCombinator.removeBoolean("closestVisibleX"), tN.getState(NN.Z2, tN.names.Qr).enabledCombinator.removeBoolean("closestVisibleX")
```

#### 2491. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18928` → after: `L19485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19485) · [Before (L18928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18928)

```diff
-             const Ut = Lt.EY(tt.LJ);
+             const KN = tN.EY(NN.cW);
```

#### 2492. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18930` → after: `L19487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19487) · [Before (L18930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18930)

```diff
-             const Gt = Lt.o5("genericLifeformState");
+             const HN = tN.Aq("genericLifeformState");
```

#### 2493. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18932` → after: `L19489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19489) · [Before (L18932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18932)

```diff
-             ht.length = Gt.length, ht.sort(((tt, pt) => Ft().ub(Lt.EY(tt.I5), Ut) - Ft().ub(Lt.EY(pt.I5), Ut)));
+             eN.length = HN.length, eN.sort(((NN, nN) => vN().Uu(tN.EY(NN.Z2), KN) - vN().Uu(tN.EY(nN.Z2), KN)));
```

#### 2494. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18934` → after: `L19491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19491) · [Before (L18934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18934)

```diff
-             for (const Rt of ht) Rt.I5 !== tt.LJ && (et < pt ? (Rt.meshEnabledCombinator.setBooleanType("closestVisibleX", !0), Lt.getState(Rt.I5, Lt.names.Fm).enabledCombinator.setBooleanType("closestVisibleX", !0), et++) : (Rt.meshEnabledCombinator.setBooleanType("closestVisibl … [truncated]
+             for (const ON of eN) ON.Z2 !== NN.cW && (FN < nN ? (ON.meshEnabledCombinator.setBooleanType("closestVisibleX", !0), tN.getState(ON.Z2, tN.names.Qr).enabledCombinator.setBooleanType("closestVisibleX", !0), FN++) : (ON.meshEnabledCombinator.setBooleanType("closestVisibl … [truncated]
```

#### 2495. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18936-L18938` → after: `L19493-L19495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19493-L19495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19493-L19495) · [Before (L18936-L18938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18936-L18938)

```diff
-           tt.on("Pm", (function(pt) {
-             const ht = Lt.EY(tt.LJ),
-               Ut = Ft().ub(ht, Rt);
+           NN.on("kr", (function(nN) {
+             const eN = tN.EY(NN.cW),
+               KN = vN().Uu(eN, ON);
```

#### 2496. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18967-L18968` → after: `L19524-L19525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19524-L19525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19524-L19525) · [Before (L18967-L18968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18967-L18968)

```diff
-       const bt = (0, kp.b)(tt),
-         Ut = null !== (ht = bt.meshMetadata.lifeformTypeForModelOverride) && void 0 !== ht ? ht : tt,
+       const uN = (0, Fn.e)(NN),
+         KN = null !== (eN = uN.meshMetadata.lifeformTypeForModelOverride) && void 0 !== eN ? eN : NN,
```

#### 2497. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18972-L18973` → after: `L19529-L19530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19529-L19530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19529-L19530) · [Before (L18972-L18973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18972-L18973)

```diff
-         for (const tt of ft.e) Gt.push(Kt.d[tt][(0, it.d)(tt)].atlasIdx);
-         et = qt.e
+         for (const NN of jN.d) HN.push(TN.g[NN][(0, hN.c)(NN)].atlasIdx);
+         FN = RN.f
```

#### 2498. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18976-L18977` → after: `L19533-L19534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19533-L19534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19533-L19534) · [Before (L18976-L18977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18976-L18977)

```diff
-           ht = (0, ot.e)(pt, "default");
-         for (Gt.push(ht.atlasIdx1), Gt.push(ht.atlasIdx2), Gt.push(ht.atlasIdx3); et * et < It.o[pt].length;) et *= 2
+           eN = (0, XN.c)(nN, "default");
+         for (HN.push(eN.atlasIdx1), HN.push(eN.atlasIdx2), HN.push(eN.atlasIdx3); FN * FN < YN.q[nN].length;) FN *= 2
```

#### 2499. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18987` → after: `L19544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19544) · [Before (L18987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18987)

```diff
-         } = (0, kp.b)(tt), Lt = (0, Pt.g)() || !1, Rt = null !== (pt = ht.lifeformTypeForModelOverride) && void 0 !== pt ? pt : tt, At = Lt ? Zt.b.getModel(`${Rt}_Model`, Nt.d.LIFEFORM) : null, bt = At && !At.notFound;
+         } = (0, Fn.e)(NN), tN = (0, DN.h)() || !1, ON = null !== (nN = eN.lifeformTypeForModelOverride) && void 0 !== nN ? nN : NN, VN = tN ? kN.c.getModel(`${ON}_Model`, QN.d.LIFEFORM) : null, uN = VN && !VN.notFound;
```

#### 2500. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18990-L18993` → after: `L19547-L19550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19547-L19550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19547-L19550) · [Before (L18990-L18993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18990-L18993)

```diff
-           const tt = bt ? Nt.g.LIFEFORM_ATLAS : Nt.g.PLAYER_ASSET;
-           Ut = Zt.b.getTexture("Player_Atlas", tt).url
-         } else Ut = Zt.b.getTexture(`${tt}_Atlas`, Nt.g.LIFEFORM_ATLAS).url;
-         let Gt = bt ? At.url : (0, St.r)(Rt, `${Rt}_Model.glb`);
+           const NN = uN ? QN.f.LIFEFORM_ATLAS : QN.f.PLAYER_ASSET;
+           KN = kN.c.getTexture("Player_Atlas", NN).url
+         } else KN = kN.c.getTexture(`${NN}_Atlas`, QN.f.LIFEFORM_ATLAS).url;
+         let HN = uN ? VN.url : (0, zN.m)(ON, `${ON}_Model.glb`);
```

#### 2501. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18995` → after: `L19552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19552) · [Before (L18995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18995)

```diff
-         const et = (0, Qt.b)(Rt),
+         const FN = (0, gN.e)(ON),
```

#### 2502. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18999` → after: `L19556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19556) · [Before (L18999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L18999)

```diff
-               Lt = (0, St.r)(tt, `${tt}${Ht}`)
+               tN = (0, zN.m)(NN, `${NN}${aN}`)
```

#### 2503. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19003-L19007` → after: `L19560-L19564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19560-L19564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19560-L19564) · [Before (L19003-L19007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19003-L19007)

```diff
-             const Rt = (0, xt.m)(Lt);
-             if (!Rt) return console.error(`Pre-reconstructed GLB for ${tt} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
-             const At = (0, xt.m)(pt);
-             if (!At) return console.error(`GLB for ${tt} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
-             const bt = (0, xt.e)(Rt.base64),
+             const ON = (0, xN.j)(tN);
+             if (!ON) return console.error(`Pre-reconstructed GLB for ${NN} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
+             const VN = (0, xN.j)(nN);
+             if (!VN) return console.error(`GLB for ${NN} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
+             const uN = (0, xN.b)(ON.base64),
```

#### 2504. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19009` → after: `L19566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19566) · [Before (L19009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19009)

```diff
-             if ((0, wt.H)(bt) !== Ut) return console.error(`Stale pre-reconstructed model for ${tt} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
+             if ((0, lN.D)(uN) !== KN) return console.error(`Stale pre-reconstructed model for ${NN} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
```

#### 2505. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19018` → after: `L19575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19575) · [Before (L19018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19018)

```diff
-       await (0, Ip.u)(`lifeform ${tt} materials`);
+       await (0, Xn.w)(`lifeform ${NN} materials`);
```

#### 2506. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19029` → after: `L19586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19586) · [Before (L19029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19029)

```diff
-       if (!(0, yt.I)(bt.getArmourMetadata)) {
+       if (!(0, UN.G)(uN.getArmourMetadata)) {
```

#### 2507. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19036` → after: `L19593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19593) · [Before (L19036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19036)

```diff
-           return (0, bp.e)({
+           return (0, Vn.c)({
```

#### 2508. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19038` → after: `L19595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19595) · [Before (L19038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19038)

```diff
-             bK: ht,
+             VT: eN,
```

#### 2509. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19040` → after: `L19597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19597) · [Before (L19040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19040)

```diff
-               transparencyMode: mp.b.MATERIAL_OPAQUE,
+               transparencyMode: fn.e.MATERIAL_OPAQUE,
```

#### 2510. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19045` → after: `L19602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19602) · [Before (L19045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19045)

```diff
-                 samplingMode: Op.g.nearest,
+                 samplingMode: dn.e.nearest,
```

#### 2511. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19055` → after: `L19612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19612) · [Before (L19055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19055)

```diff
-               (0, rp.m)(tt, Lp.e, {
+               (0, Ln.r)(NN, en.b, {
```

#### 2512. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19057` → after: `L19614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19614) · [Before (L19057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19057)

```diff
-               }), (0, hp.c)(tt, (0, Vt.d)().Wm), (0, Ap.d)(tt), (0, rp.m)(tt, Rp.h), (0, rp.H)(tt)
+               }), (0, nn.e)(NN, (0, PN.g)().Ir), (0, On.b)(NN), (0, Ln.r)(NN, tn.f), (0, Ln.O)(NN)
```

#### 2513. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19061` → after: `L19618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19618) · [Before (L19061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19061)

```diff
-         }(`${tt}ArmourMaterial`, ht, pt), Ct = ht.textureOffsets, jt = ht.isArmourVisibleByDefault
+         }(`${NN}ArmourMaterial`, eN, nN), bN = eN.textureOffsets, GN = eN.isArmourVisibleByDefault
```

#### 2514. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19063` → after: `L19620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19620) · [Before (L19063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19063)

```diff
-       const lt = (0, Qt.b)(Ut);
+       const sN = (0, gN.e)(KN);
```

#### 2515. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19065` → after: `L19622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19622) · [Before (L19065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19065)

```diff
-         const Rt = await (0, Up.h)(ht, Lt, {}).catch((tt => (console.error(`Failed to parse pre-reconstructed model for ${pt} - falling back to runtime reconstruction.`, tt, ...null !== tt && void 0 !== tt && tt.innerError ? [tt.innerError] : []), null)));
+         const ON = await (0, un.h)(eN, tN, {}).catch((NN => (console.error(`Failed to parse pre-reconstructed model for ${nN} - falling back to runtime reconstruction.`, NN, ...null !== NN && void 0 !== NN && NN.innerError ? [NN.innerError] : []), null)));
```

#### 2516. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19067-L19069` → after: `L19624-L19626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19624-L19626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19624-L19626) · [Before (L19067-L19069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19067-L19069)

```diff
-         await (0, Ip.u)(`lifeform ${tt} model`), Rt.addAllToScene();
-         const At = (0, ep.j)(Rt, Lt);
-         if (!At) return Rt.dispose(), console.error(`Corrupt pre-reconstructed model for ${pt} (no __root__) - falling back to runtime reconstruction.`), null;
+         await (0, Xn.w)(`lifeform ${NN} model`), ON.addAllToScene();
+         const VN = (0, Hn.f)(ON, tN);
+         if (!VN) return ON.dispose(), console.error(`Corrupt pre-reconstructed model for ${nN} (no __root__) - falling back to runtime reconstruction.`), null;
```

#### 2517. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19076` → after: `L19633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19633) · [Before (L19076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19076)

```diff
-         await (0, Ip.u)(`lifeform ${tt} model`), Xt = lt ? ep.g.reconstructModel(ht, lt.reconstructionSchema, pt, mt) : {
+         await (0, Xn.w)(`lifeform ${NN} model`), cN = sN ? Hn.d.reconstructModel(eN, sN.reconstructionSchema, nN, rN) : {
```

#### 2518. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19081-L19082` → after: `L19638-L19639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19638-L19639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19638-L19639) · [Before (L19081-L19082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19081-L19082)

```diff
-       await (0, Ip.u)(`lifeform ${tt} meshes`);
-       const st = (0, Vt.d)(),
+       await (0, Xn.w)(`lifeform ${NN} meshes`);
+       const oN = (0, PN.g)(),
```

#### 2519. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19084` → after: `L19641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19641) · [Before (L19084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19084)

```diff
-           Wm: dt
+           Ir: yN
```

#### 2520. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19086-L19087` → after: `L19643-L19644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19643-L19644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19643-L19644) · [Before (L19086-L19087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19086-L19087)

```diff
-         Wt = dt.QJ,
-         ut = At || !dt.ff;
+         CN = yN.Fq,
+         MN = VN || !yN.Rj;
```

#### 2521. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19090-L19091` → after: `L19647-L19648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19647-L19648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19647-L19648) · [Before (L19090-L19091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19090-L19091)

```diff
-         const tt = (0, St.j)(Rt) ? Mt : null !== (gt = null !== Ot && void 0 !== Ot && Ot.includes(Rt.name) ? Dt : null) && void 0 !== gt ? gt : Bt;
-         tt && ut && (At ? pt.LUt(Rt, !1) : dt.HJ(Rt)), (0, wt.s)(Rt) || (0, wt.D)(Rt, 1 / 512), Rt.WJ(), Rt.material = tt, Rt.sideOrientation = mp.b.CounterClockWiseSideOrientation, (0, Tp.h)(Rt) ? null !== rt && void 0 !== rt && rt.includes(Rt.name) && (Rt.noSunShadowVertices =  … [truncated]
+         const NN = (0, zN.h)(ON) ? ZN : null !== (pN = null !== LN && void 0 !== LN && LN.includes(ON.name) ? wN : null) && void 0 !== pN ? pN : iN;
+         NN && MN && (VN ? nN.auN(ON, !1) : yN.mq(ON)), (0, lN.s)(ON) || (0, lN.A)(ON, 1 / 512), ON.bq(), ON.material = NN, ON.sideOrientation = fn.e.CounterClockWiseSideOrientation, (0, rn.g)(ON) ? null !== BN && void 0 !== BN && BN.includes(ON.name) && (ON.noSunShadowVertices =  … [truncated]
```

#### 2522. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19094` → after: `L19651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19651) · [Before (L19094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19094)

```diff
-         ((0, Tp.h)(Rt) ? !Rt.material : !Rt.bJ().meshes.includes(Rt)) && 0 === Rt.getChildMeshes().length && Rt.RD(!1)
+         ((0, rn.g)(ON) ? !ON.material : !ON.UW().meshes.includes(ON)) && 0 === ON.getChildMeshes().length && ON.bJ(!1)
```

#### 2523. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19100` → after: `L19657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19657) · [Before (L19100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19100)

```diff
-           "ArmLeftMesh" === ft.name && ft.translate(Rt.ar.LeftReadOnly, tt), "ArmRightMesh" === ft.name && ft.translate(Rt.ar.RightReadOnly, tt), "HeadMesh" === ft.name && ft.translate(Rt.ar.DownReadOnly, tt), "LegLeftMesh" === ft.name && ft.translate(Rt.ar.UpReadOnly, tt), "LegR … [truncated]
+           "ArmLeftMesh" === jN.name && jN.translate(ON.AB.LeftReadOnly, NN), "ArmRightMesh" === jN.name && jN.translate(ON.AB.RightReadOnly, NN), "HeadMesh" === jN.name && jN.translate(ON.AB.DownReadOnly, NN), "LegLeftMesh" === jN.name && jN.translate(ON.AB.UpReadOnly, NN), "LegR … [truncated]
```

#### 2524. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19107` → after: `L19664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19664) · [Before (L19107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19107)

```diff
-         for (const Rt of vt) Rt.material && dt.HJ(Rt);
+         for (const ON of SN) ON.material && yN.mq(ON);
```

#### 2525. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19109` → after: `L19666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19666) · [Before (L19109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19109)

```diff
-         const tt = (0, St.r)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
+         const NN = (0, zN.m)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
```

#### 2526. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19116-L19118` → after: `L19673-L19675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19673-L19675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19673-L19675) · [Before (L19116-L19118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19116-L19118)

```diff
-           } = pt.I6();
-           if (Rt.ar.DistanceSquared(tt.minimum, tt.maximum)) {
-             (0, wt.s)(pt) || (0, wt.D)(pt, 1 / 128), pt.name = "Cape", pt.sm = pt.sm.scale(.12), pt.GK = !1, Ft = pt;
+           } = nN.L_();
+           if (ON.AB.DistanceSquared(NN.minimum, NN.maximum)) {
+             (0, lN.s)(nN) || (0, lN.A)(nN, 1 / 128), nN.name = "Cape", nN.pr = nN.pr.scale(.12), nN.KT = !1, vN = nN;
```

#### 2527. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19125` → after: `L19682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19682) · [Before (L19125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19125)

```diff
-           bK: pt,
+           VT: nN,
```

#### 2528. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19131` → after: `L19688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19688) · [Before (L19131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19131)

```diff
-           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (Lt = bt.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== Lt ? Lt : {}).map((pt => {
+           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (tN = uN.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== tN ? tN : {}).map((nN => {
```

#### 2529. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19134` → after: `L19691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19691) · [Before (L19134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19134)

```diff
-               numTexturesInAtlas: "default" === Lt.numTexturesInAtlas ? "Player" === Ut ? et : It.o[tt].length : Lt.numTexturesInAtlas
+               numTexturesInAtlas: "default" === tN.numTexturesInAtlas ? "Player" === KN ? FN : YN.q[NN].length : tN.numTexturesInAtlas
```

#### 2530. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19138` → after: `L19695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19695) · [Before (L19138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19138)

```diff
-         zt = At ? `${tt}Preview` : tt;
+         mN = VN ? `${NN}Preview` : NN;
```

#### 2531. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19164` → after: `L19721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19721) · [Before (L19164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19164)

```diff
-       }), Wt.setPickableForType(zt, !At), Wt.setCullableForType(zt, !At), (0, Gp.o)(nt), {
+       }), CN.setPickableForType(mN, !VN), CN.setCullableForType(mN, !VN), (0, Kn.r)(IN), {
```

#### 2532. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19172-L19174` → after: `L19729-L19731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19729-L19731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19729-L19731) · [Before (L19172-L19174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19172-L19174)

```diff
-       return (0, bp.e)({
-         name: `${tt}SpriteSheet${At?"":"WithVisibleBackFaces"}`,
-         bK: pt,
+       return (0, Vn.c)({
+         name: `${NN}SpriteSheet${VN?"":"WithVisibleBackFaces"}`,
+         VT: nN,
```

#### 2533. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19182` → after: `L19739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19739) · [Before (L19182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19182)

```diff
-             samplingMode: Op.g.nearest
+             samplingMode: dn.e.nearest
```

#### 2534. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19193` → after: `L19750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19750) · [Before (L19193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19193)

```diff
-           (0, tp.d)(tt, Lt, Lt, Rt), (0, rp.m)(tt, pp.b), (0, hp.c)(tt, (0, Vt.d)().Wm), (0, Ap.d)(tt), (0, rp.H)(tt)
+           (0, AN.e)(NN, tN, tN, ON), (0, Ln.r)(NN, Nn.e), (0, nn.e)(NN, (0, PN.g)().Ir), (0, On.b)(NN), (0, Ln.O)(NN)
```

#### 2535. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19203-L19205` → after: `L19760-L19762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19760-L19762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19760-L19762) · [Before (L19203-L19205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19203-L19205)

```diff
-       const At = (0, Vt.d)().Wm.QJ,
-         bt = Rt ? `${tt}Preview` : tt;
-       if (!At.hasType(bt)) throw new Error(`Thin instance manager not set up for ${tt}`);
+       const VN = (0, PN.g)().Ir.Fq,
+         uN = ON ? `${NN}Preview` : NN;
+       if (!VN.hasType(uN)) throw new Error(`Thin instance manager not set up for ${NN}`);
```

#### 2536. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19207` → after: `L19764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19764) · [Before (L19207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19207)

```diff
-       ht && At.RD(Ut, !0);
+       eN && VN.bJ(KN, !0);
```

#### 2537. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19211` → after: `L19768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19768) · [Before (L19211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19211)

```diff
-       return At.setGroupEnabled(Ut, "armour", Gt), Gt && At.setGroup(Ut, "armour", "aArmourTint", 1, 1, 1, 0), Qp[tt].meshApi.updateMeshOverlayColour(Ut, new Lt.d(0, 0, 0, 0)), Qp[tt].meshApi.updateMeshLightLevels(Ut, fp.e), At.getScale(Ut).scaleInPlace(pt), At.setDirty(Ut, 0), U … [truncated]
+       return VN.setGroupEnabled(KN, "armour", HN), HN && VN.setGroup(KN, "armour", "aArmourTint", 1, 1, 1, 0), Yn[NN].meshApi.updateMeshOverlayColour(KN, new tN.c(0, 0, 0, 0)), Yn[NN].meshApi.updateMeshLightLevels(KN, Bn.e), VN.getScale(KN).scaleInPlace(nN), VN.setDirty(KN, 0), K … [truncated]
```

#### 2538. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19218` → after: `L19775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19775) · [Before (L19218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19218)

```diff
-         fC: Qt
+         pG: gN
```

#### 2539. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19221` → after: `L19778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19778) · [Before (L19221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19221)

```diff
-       } = (0, kp.b)(tt), Bt = pt.Wm.QJ, Dt = Cp(tt), Mt = Bt.Bbt(Dt, 0);
+       } = (0, Fn.e)(NN), iN = nN.Ir.Fq, wN = bn(NN), ZN = iN.juN(wN, 0);
```

#### 2540. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19223` → after: `L19780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19780) · [Before (L19223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19223)

```diff
-       "humanoidMesh" === Yt.type ? (Ct = jt.t, Wt = jt.p) : (Ct = jt.h, Wt = jt.f), Qt.Y5(ht, Qt.names.moveState), Qt.Y5(ht, "genericLifeformState"), Qt.Y5(ht, "genericLifeform", {
+       "humanoidMesh" === JN.type ? (bN = GN.n, CN = GN.m) : (bN = GN.k, CN = GN.g), gN.K8(eN, gN.names.moveState), gN.K8(eN, "genericLifeformState"), gN.K8(eN, "genericLifeform", {
```

#### 2541. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19225-L19227` → after: `L19782-L19784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19782-L19784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19782-L19784) · [Before (L19225-L19227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19225-L19227)

```diff
-           dJ: Dt,
-           Ubt: Mt
-         }), Qt.Y5(ht, "bC"), Qt.Y5(ht, "meshRotation", {
+           Yq: wN,
+           nuN: ZN
+         }), gN.K8(eN, "YG"), gN.K8(eN, "meshRotation", {
```

#### 2542. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19233` → after: `L19790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19790) · [Before (L19233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19233)

```diff
-           modelYRotationOffset: null !== (Rt = Yt.modelYRotationOffset) && void 0 !== Rt ? Rt : 0
+           modelYRotationOffset: null !== (ON = JN.modelYRotationOffset) && void 0 !== ON ? ON : 0
```

#### 2543. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19236` → after: `L19793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19793) · [Before (L19236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19236)

```diff
-           const ht = tt.fC.KAt(pt),
+           const eN = NN.pG.BVN(nN),
```

#### 2544. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19238` → after: `L19795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19795) · [Before (L19238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19238)

```diff
-             Rt = tt.uB.showPlayersInUnloadedChunks || !1;
+             ON = NN.RJ.showPlayersInUnloadedChunks || !1;
```

#### 2545. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19242` → after: `L19799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19799) · [Before (L19242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19242)

```diff
-           tt.fC.Y5(pt, "inLoadedChunk", {
+           NN.pG.K8(nN, "inLoadedChunk", {
```

#### 2546. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19244` → after: `L19801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19801) · [Before (L19244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19244)

```diff
-               At = Rt, bt || (Lt.setBooleanType("inLoadedChunk", Rt), pt !== tt.LJ && (ht.isLifeformMeshEnabled = Rt))
+               VN = ON, uN || (tN.setBooleanType("inLoadedChunk", ON), nN !== NN.cW && (eN.isLifeformMeshEnabled = ON))
```

#### 2547. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19247-L19248` → after: `L19804-L19805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19804-L19805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19804-L19805) · [Before (L19247-L19248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19247-L19248)

```diff
-           const Ut = nt.d.subscribe("showPlayersInUnloadedChunks", (Rt => {
-               bt = Rt, bt ? (Lt.setBooleanType("inLoadedChunk", !0), ht.isLifeformMeshEnabled = !0) : (Lt.setBooleanType("inLoadedChunk", At), pt !== tt.LJ && (ht.isLifeformMeshEnabled = At))
+           const KN = IN.e.subscribe("showPlayersInUnloadedChunks", (ON => {
+               uN = ON, uN ? (tN.setBooleanType("inLoadedChunk", !0), eN.isLifeformMeshEnabled = !0) : (tN.setBooleanType("inLoadedChunk", VN), nN !== NN.cW && (eN.isLifeformMeshEnabled = VN))
```

#### 2548. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19250-L19251` → after: `L19807-L19808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19807-L19808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19807-L19808) · [Before (L19250-L19251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19250-L19251)

```diff
-             Gt = vt.m.subscribe(`lifeformDisposed|${pt}`, (() => {
-               Ut(), vt.m.unsubscribe(Gt)
+             HN = SN.k.subscribe(`lifeformDisposed|${nN}`, (() => {
+               KN(), SN.k.unsubscribe(HN)
```

#### 2549. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19253-L19255` → after: `L19810-L19812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19810-L19812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19810-L19812) · [Before (L19253-L19255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19253-L19255)

```diff
-         }(pt, ht), Qt.Y5(ht, "updateWalkingState", {
-           dJ: Dt,
-           Ubt: Mt,
+         }(nN, eN), gN.K8(eN, "updateWalkingState", {
+           Yq: wN,
+           nuN: ZN,
```

#### 2550. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19257-L19266` → after: `L19814-L19823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19814-L19823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19814-L19823) · [Before (L19257-L19266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19257-L19266)

```diff
-         }), Qt.Y5(ht, Qt.names[Yt.type], {
-           dJ: Dt,
-           Ubt: Mt,
-           heldItemPositionParams: null !== (At = Yt.heldItemPositionParams) && void 0 !== At ? At : {},
-           maxWalkingAngleOverride: null !== (mt = Yt.walkingLegSwingAngle) && void 0 !== mt ? mt : null
-         }), Qt.Y5(ht, "animator", {
-           dJ: Dt,
-           Ubt: Mt,
-           modelLifeformType: null !== (Tt = Yt.lifeformTypeForModelOverride) && void 0 !== Tt ? Tt : tt
-         }), op.g.hasAnimation(tt) && Qt.Y5(ht, "rigAnimation", {
+         }), gN.K8(eN, gN.names[JN.type], {
+           Yq: wN,
+           nuN: ZN,
+           heldItemPositionParams: null !== (VN = JN.heldItemPositionParams) && void 0 !== VN ? VN : {},
+           maxWalkingAngleOverride: null !== (rN = JN.walkingLegSwingAngle) && void 0 !== rN ? rN : null
+         }), gN.K8(eN, "animator", {
+           Yq: wN,
+           nuN: ZN,
+           modelLifeformType: null !== (dN = JN.lifeformTypeForModelOverride) && void 0 !== dN ? dN : NN
+         }), Rn.e.hasAnimation(NN) && gN.K8(eN, "rigAnimation", {
```

#### 2551. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19268` → after: `L19825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19825) · [Before (L19268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19268)

```diff
-           dJ: Dt
+           Yq: wN
```

#### 2552. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19272-L19273` → after: `L19829-L19830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19829-L19830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19829-L19830) · [Before (L19272-L19273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19272-L19273)

```diff
-             fC: Lt
-           } = pt, Rt = (0, kp.b)(tt), At = Lt.KAt(ht), Gt = Lt.getState(ht, Lt.names.Fm);
+             pG: tN
+           } = nN, ON = (0, Fn.e)(NN), VN = tN.BVN(eN), HN = tN.getState(eN, tN.names.Qr);
```

#### 2553. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19276` → after: `L19833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19833) · [Before (L19276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19276)

```diff
-               At.meshEnabledCombinator.setBooleanType(tt, pt), Lt.getState(ht, Lt.names.Fm).enabledCombinator.setBooleanType(tt, pt)
+               VN.meshEnabledCombinator.setBooleanType(NN, nN), tN.getState(eN, tN.names.Qr).enabledCombinator.setBooleanType(NN, nN)
```

#### 2554. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19279` → after: `L19836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19836) · [Before (L19279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19279)

```diff
-               const At = Lt.getState((0, bt.b)(ht), Rt.meshMetadata.type);
+               const VN = tN.getState((0, uN.c)(eN), ON.meshMetadata.type);
```

#### 2555. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19281` → after: `L19838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19838) · [Before (L19281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19281)

```diff
-                 pt.Wm.QJ.setVisibility(At.dJ, tt)
+                 nN.Ir.Fq.setVisibility(VN.Yq, NN)
```

#### 2556. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19283` → after: `L19840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19840) · [Before (L19283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19283)

```diff
-               const Ut = (0, Vt.b)().getFollowingEntities(ht);
+               const KN = (0, PN.c)().getFollowingEntities(eN);
```

#### 2557. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19285` → after: `L19842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19842) · [Before (L19285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19285)

```diff
-                 const Rt = Lt.NRt(ht);
+                 const ON = tN.SON(eN);
```

#### 2558. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19288` → after: `L19845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19845) · [Before (L19288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19288)

```diff
-                     dJ: ht
+                     Yq: eN
```

#### 2559. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19291-L19292` → after: `L19848-L19849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19848-L19849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19848-L19849) · [Before (L19291-L19292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19291-L19292)

```diff
-                     pt.Wm.QJ.RD(ht, tt)
-                   } else Rt.mesh.name !== dt.e.SKYBOX && (Rt.mesh.isVisible = tt)
+                     nN.Ir.Fq.bJ(eN, NN)
+                   } else ON.mesh.name !== yN.c.SKYBOX && (ON.mesh.isVisible = NN)
```

#### 2560. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19295` → after: `L19852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19852) · [Before (L19295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19295)

```diff
-               Lt.getState(ht, Lt.names.Fm).enabledCombinator.setBooleanType("visible", tt)
+               tN.getState(eN, tN.names.Qr).enabledCombinator.setBooleanType("visible", NN)
```

#### 2561. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19298-L19299` → after: `L19855-L19856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19855-L19856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19855-L19856) · [Before (L19298-L19299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19298-L19299)

```diff
-               const At = (0, Ut.e)("meshScaling", Lt),
-                 Gt = pt.fC.getState((0, bt.b)(ht), Rt.meshMetadata.type);
+               const VN = (0, KN.c)("meshScaling", tN),
+                 HN = nN.pG.getState((0, uN.c)(eN), ON.meshMetadata.type);
```

#### 2562. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19301` → after: `L19858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19858) · [Before (L19301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19301)

```diff
-               const et = (0, Vt.d)().Wm.QJ,
+               const FN = (0, PN.g)().Ir.Fq,
```

#### 2563. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19303` → after: `L19860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19860) · [Before (L19303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19303)

```diff
-                   dJ: kt
+                   Yq: fN
```

#### 2564. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19306` → after: `L19863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19863) · [Before (L19306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19306)

```diff
-               const mt = pt.fC.getState((0, bt.b)(ht), "animator"),
+               const rN = nN.pG.getState((0, uN.c)(eN), "animator"),
```

#### 2565. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19308` → after: `L19865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19865) · [Before (L19308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19308)

```diff
-                 rt = Tt ? Ot.k : et.getNodeNames(kt);
+                 BN = dN ? LN.m : FN.getNodeNames(fN);
```

#### 2566. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19313` → after: `L19870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19870) · [Before (L19313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19313)

```diff
-                   ht = null !== (ft = At[tt]) && void 0 !== ft ? ft : [1, 1, 1];
+                   eN = null !== (jN = VN[NN]) && void 0 !== jN ? jN : [1, 1, 1];
```

#### 2567. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19317-L19320` → after: `L19874-L19877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19874-L19877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19874-L19877) · [Before (L19317-L19320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19317-L19320)

```diff
-             Tt = pt.ti[pt.LJ][ht];
-           Tt && (et("notDead", (0, Ut.e)("_isAlive", Tt._isAlive)), et("canSeeSetting", (0, Ut.e)("canSee", Tt.canSee)), kt(!Tt._invisibleEffect), mt(Tt.meshScaling));
-           const rt = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|_isAlive`, (tt => {
-               et("notDead", (0, Ut.e)("_isAlive", tt))
+             dN = nN.WT[nN.cW][eN];
+           dN && (FN("notDead", (0, KN.c)("_isAlive", dN._isAlive)), FN("canSeeSetting", (0, KN.c)("canSee", dN.canSee)), fN(!dN._invisibleEffect), rN(dN.meshScaling));
+           const BN = SN.k.subscribe(`otherEntitySettingsClientifiedEId|${eN}|_isAlive`, (NN => {
+               FN("notDead", (0, KN.c)("_isAlive", NN))
```

#### 2568. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19322-L19323` → after: `L19879-L19880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19879-L19880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19879-L19880) · [Before (L19322-L19323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19322-L19323)

```diff
-             ft = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|canSee`, (tt => {
-               et("canSeeSetting", (0, Ut.e)("canSee", tt))
+             jN = SN.k.subscribe(`otherEntitySettingsClientifiedEId|${eN}|canSee`, (NN => {
+               FN("canSeeSetting", (0, KN.c)("canSee", NN))
```

#### 2569. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19325` → after: `L19882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19882) · [Before (L19325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19325)

```diff
-             Kt = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|_invisibleEffect`, (tt => {
+             TN = SN.k.subscribe(`otherEntitySettingsClientifiedEId|${eN}|_invisibleEffect`, (NN => {
```

#### 2570. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19328` → after: `L19885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19885) · [Before (L19328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19328)

```diff
-             it = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|meshScaling`, (tt => {
+             hN = SN.k.subscribe(`otherEntitySettingsClientifiedEId|${eN}|meshScaling`, (NN => {
```

#### 2571. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19332` → after: `L19889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19889) · [Before (L19332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19332)

```diff
-           if (ht === pt.LJ) {
+           if (eN === nN.cW) {
```

#### 2572. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19336-L19338` → after: `L19893-L19895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19893-L19895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19893-L19895) · [Before (L19336-L19338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19336-L19338)

```diff
-             qt = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${pt.LJ}|_isAlive`, (ht => {
-               const Lt = pt.fC.btt(pt.LJ);
-               if ((0, Ut.e)("_isAlive", ht)) {
+             RN = SN.k.subscribe(`otherEntitySettingsClientifiedEId|${nN.cW}|_isAlive`, (eN => {
+               const tN = nN.pG.VNN(nN.cW);
+               if ((0, KN.c)("_isAlive", eN)) {
```

#### 2573. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19341` → after: `L19898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19898) · [Before (L19341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19341)

```diff
-               } else tt.gravityMultiplier = Lt.gravityMultiplier, Lt.gravityMultiplier = 0, Lt.sK[0] = 0, Lt.sK[1] = 0, Lt.sK[2] = 0, Lt.N_[0] = 0, Lt.N_[1] = 0, Lt.N_[2] = 0, Lt.x_[0] = 0, Lt.x_[1] = 0, Lt.x_[2] = 0
+               } else NN.gravityMultiplier = tN.gravityMultiplier, tN.gravityMultiplier = 0, tN.oT[0] = 0, tN.oT[1] = 0, tN.oT[2] = 0, tN.W4[0] = 0, tN.W4[1] = 0, tN.W4[2] = 0, tN.q4[0] = 0, tN.q4[1] = 0, tN.q4[2] = 0
```

#### 2574. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19344-L19345` → after: `L19901-L19902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19901-L19902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19901-L19902) · [Before (L19344-L19345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19344-L19345)

```diff
-           const ot = vt.m.subscribe(`lifeformDisposed|${ht}`, (() => {
-             vt.m.unsubscribe(rt), vt.m.unsubscribe(ft), vt.m.unsubscribe(Kt), vt.m.unsubscribe(it), vt.m.unsubscribe(qt), vt.m.unsubscribe(ot)
+           const XN = SN.k.subscribe(`lifeformDisposed|${eN}`, (() => {
+             SN.k.unsubscribe(BN), SN.k.unsubscribe(jN), SN.k.unsubscribe(TN), SN.k.unsubscribe(hN), SN.k.unsubscribe(RN), SN.k.unsubscribe(XN)
```

#### 2575. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19347-L19348` → after: `L19904-L19905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19904-L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19904-L19905) · [Before (L19347-L19348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19347-L19348)

```diff
-         }(tt, pt, ht), Qt.Y5(ht, Qt.names.mesh, {
-           Kmt: "humanoidMesh" === Yt.type ? tt => {
+         }(NN, nN, eN), gN.K8(eN, gN.names.mesh, {
+           CfN: "humanoidMesh" === JN.type ? NN => {
```

#### 2576. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19350` → after: `L19907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19907) · [Before (L19350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19350)

```diff
-             const Rt = Qt.zRt(ht),
+             const ON = gN.aON(eN),
```

#### 2577. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19354` → after: `L19911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19911) · [Before (L19354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19354)

```diff
-               bt = null !== (Lt = Rt.ridingVehicleEId) && void 0 !== Lt ? Lt : null;
+               uN = null !== (tN = ON.ridingVehicleEId) && void 0 !== tN ? tN : null;
```

#### 2578. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19357-L19358` → after: `L19914-L19915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19914-L19915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19914-L19915) · [Before (L19357-L19358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19357-L19358)

```diff
-               const Lt = pt.bloxd.getEntityHeading(null !== bt && void 0 !== bt ? bt : ht, !0);
-               Ft().qK(tt, At, Ft().ZERO, Lt)
+               const tN = nN.bloxd.getEntityHeading(null !== uN && void 0 !== uN ? uN : eN, !0);
+               vN().RT(NN, VN, vN().ZERO, tN)
```

#### 2579. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19360` → after: `L19917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19917) · [Before (L19360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19360)

```diff
-             null !== bt && (0, Et.b)(pt, bt, tt)
+             null !== uN && (0, WN.d)(nN, uN, NN)
```

#### 2580. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19362-L19363` → after: `L19919-L19920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19919-L19920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19919-L19920) · [Before (L19362-L19363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19362-L19363)

```diff
-           dJ: Dt,
-           Ubt: Mt,
+           Yq: wN,
+           nuN: ZN,
```

#### 2581. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19365-L19369` → after: `L19922-L19926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19922-L19926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19922-L19926) · [Before (L19365-L19369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19365-L19369)

```diff
-           GK: !1,
-           qmt: !1
-         }), Qt.Y5(ht, Qt.names.cape);
-       const ut = (0, kt.d)(pt).getFloating((0, bt.b)(ht));
-       Qt.Y5(ht, "floating", ut ? {
+           KT: !1,
+           DfN: !1
+         }), gN.K8(eN, gN.names.cape);
+       const MN = (0, fN.e)(nN).getFloating((0, uN.c)(eN));
+       gN.K8(eN, "floating", MN ? {
```

#### 2582. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19371` → after: `L19928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19928) · [Before (L19371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19371)

```diff
-         Gp: ut.Gp
+         Vn: MN.Vn
```

#### 2583. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19373-L19375` → after: `L19930-L19932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19930-L19932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19930-L19932) · [Before (L19373-L19375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19373-L19375)

```diff
-       const Pt = Qt.KAt(ht).meshEnabledCombinator.getTotalBooleanVal();
-       if (Bt.RD(Dt, Pt), Bt.setEntityId(Dt, ht), Bt.setPickable(Dt, (0, qp.g)(ht)), vp(tt)) {
-         Qt.Y5(ht, Qt.names.meshAttachments);
+       const DN = gN.BVN(eN).meshEnabledCombinator.getTotalBooleanVal();
+       if (iN.bJ(wN, DN), iN.setEntityId(wN, eN), iN.setPickable(wN, (0, hn.j)(eN)), Sn(NN)) {
+         gN.K8(eN, gN.names.meshAttachments);
```

#### 2584. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19378` → after: `L19935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19935) · [Before (L19378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19378)

```diff
-           for (const pt of Ot.d) {
+           for (const nN of LN.e) {
```

#### 2585. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19383` → after: `L19940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19940) · [Before (L19383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19383)

```diff
-       if ((0, et.h)(pt, (0, bt.b)(ht)), "Player" === tt) {
+       if ((0, FN.g)(nN, (0, uN.c)(eN)), "Player" === NN) {
```

#### 2586. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19386` → after: `L19943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19943) · [Before (L19386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19386)

```diff
-           const pt = (0, bt.b)(ht),
+           const nN = (0, uN.c)(eN),
```

#### 2587. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19388` → after: `L19945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19945) · [Before (L19388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19388)

```diff
-           for (const tt of lt.y) Gt.b[ht][tt] && Lt.updatePlayerCosmetic(pt, Dt, tt, Gt.b[ht][tt])
+           for (const NN of sN.t) HN.b[eN][NN] && tN.updatePlayerCosmetic(nN, wN, NN, HN.b[eN][NN])
```

#### 2588. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19390-L19391` → after: `L19947-L19948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19947-L19948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19947-L19948) · [Before (L19390-L19391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19390-L19391)

```diff
-         ht === pt.LJ || null !== (gt = (0, Vt.b)().client) && void 0 !== gt && gt.isReplayMode() || (Qt.Y5(ht, "proximityHide"), vt.m.bm(`otherPlayerTeleported|${ht}`, {
-           pos: pt.fC.EY(ht)
+         eN === nN.cW || null !== (pN = (0, PN.c)().client) && void 0 !== pN && pN.isReplayMode() || (gN.K8(eN, "proximityHide"), SN.k.dr(`otherPlayerTeleported|${eN}`, {
+           pos: nN.pG.EY(eN)
```

#### 2589. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19394-L19395` → after: `L19951-L19952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19951-L19952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19951-L19952) · [Before (L19394-L19395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19394-L19395)

```diff
-       Qt.getState(ht, Qt.names.Fm).size = Xt.d, Qt.Y5(ht, "proximityFade", {
-         serverOpacity: null !== (rt = null === (ft = pt.ti[pt.LJ][ht]) || void 0 === ft ? void 0 : ft.opacity) && void 0 !== rt ? rt : 1
+       gN.getState(eN, gN.names.Qr).size = cN.c, gN.K8(eN, "proximityFade", {
+         serverOpacity: null !== (BN = null === (jN = nN.WT[nN.cW][eN]) || void 0 === jN ? void 0 : jN.opacity) && void 0 !== BN ? BN : 1
```

#### 2590. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19398-L19399` → after: `L19955-L19956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19955-L19956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19955-L19956) · [Before (L19398-L19399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19398-L19399)

```diff
-       ht === pt.LJ && (Zt = pt.fS, vt.m.subscribe("initInfoReceived", (() => {
-         Zt = pt.fS
+       eN === nN.cW && (kN = nN.wW, SN.k.subscribe("initInfoReceived", (() => {
+         kN = nN.wW
```

#### 2591. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19401-L19403` → after: `L19958-L19960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19958-L19960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19958-L19960) · [Before (L19401-L19403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19401-L19403)

```diff
-       const yt = (0, Vt.b)().Ipt(ht);
-       dp[(0, bt.b)(ht)] = yt, Jt(pt, ht, tt, yt);
-       const Nt = vt.m.subscribe("otherEntitySettings|opacity", (tt => {
+       const UN = (0, PN.c)().jnN(eN);
+       Cn[(0, uN.c)(eN)] = UN, qN(nN, eN, NN, UN);
+       const QN = SN.k.subscribe("otherEntitySettings|opacity", (NN => {
```

#### 2592. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19409-L19410` → after: `L19966-L19967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19966-L19967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19966-L19967) · [Before (L19409-L19410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19409-L19410)

```diff
-           const At = pt.fC.BAt(ht);
-           At && (At.serverOpacity = (0, Ut.e)("opacity", Rt))
+           const VN = nN.pG.YVN(eN);
+           VN && (VN.serverOpacity = (0, KN.c)("opacity", ON))
```

#### 2593. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19412` → after: `L19969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19969) · [Before (L19412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19412)

```diff
-         wt = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|_invincible`, (tt => {
+         lN = SN.k.subscribe(`otherEntitySettingsClientifiedEId|${eN}|_invincible`, (NN => {
```

#### 2594. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19417` → after: `L19974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19974) · [Before (L19417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19417)

```diff
-         !tt && Qt.TRt(ht, "flashingMeshOverlay") && Qt.B5(ht, "flashingMeshOverlay"), tt && !Qt.TRt(ht, "flashingMeshOverlay") && Qt.Y5(ht, "flashingMeshOverlay")
+         !NN && gN.uON(eN, "flashingMeshOverlay") && gN.N_(eN, "flashingMeshOverlay"), NN && !gN.uON(eN, "flashingMeshOverlay") && gN.K8(eN, "flashingMeshOverlay")
```

#### 2595. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19419-L19420` → after: `L19976-L19977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19976-L19977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19976-L19977) · [Before (L19419-L19420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19419-L19420)

```diff
-       xt(null === (Kt = pt.ti[pt.LJ][ht]) || void 0 === Kt ? void 0 : Kt._invincible);
-       const Ht = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|zIndex`, (tt => {
+       xN(null === (TN = nN.WT[nN.cW][eN]) || void 0 === TN ? void 0 : TN._invincible);
+       const aN = SN.k.subscribe(`otherEntitySettingsClientifiedEId|${eN}|zIndex`, (NN => {
```

#### 2596. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19423-L19424` → after: `L19980-L19981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19980-L19981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19980-L19981) · [Before (L19423-L19424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19423-L19424)

```diff
-       Bt.setRenderingGroupId(Dt, null !== (it = null === (qt = pt.ti[pt.LJ][ht]) || void 0 === qt ? void 0 : qt.zIndex) && void 0 !== it ? it : 0);
-       const ct = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|overlayColour`, (tt => {
+       iN.setRenderingGroupId(wN, null !== (hN = null === (RN = nN.WT[nN.cW][eN]) || void 0 === RN ? void 0 : RN.zIndex) && void 0 !== hN ? hN : 0);
+       const EN = SN.k.subscribe(`otherEntitySettingsClientifiedEId|${eN}|overlayColour`, (NN => {
```

#### 2597. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19431-L19432` → after: `L19988-L19989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19988-L19989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19988-L19989) · [Before (L19431-L19432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19431-L19432)

```diff
-           const pt = (0, st.V)(tt);
-           Rt = new Lt.d(pt[0] / 255, pt[1] / 255, pt[2] / 255, .5)
+           const nN = (0, oN.ab)(NN);
+           ON = new tN.c(nN[0] / 255, nN[1] / 255, nN[2] / 255, .5)
```

#### 2598. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19434` → after: `L19991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19991) · [Before (L19434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19434)

```diff
-         pt.fC.mAt(ht).overlayColourOverride = Rt
+         nN.pG.HVN(eN).overlayColourOverride = ON
```

#### 2599. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19436-L19438` → after: `L19993-L19995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19993-L19995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L19993-L19995) · [Before (L19436-L19438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19436-L19438)

```diff
-       zt(null !== (ot = null === (It = pt.ti[pt.LJ][ht]) || void 0 === It ? void 0 : It.overlayColour) && void 0 !== ot ? ot : null);
-       const St = vt.m.subscribe(`entityScale|${ht}`, (Lt => {
-         dp[(0, bt.b)(ht)] = Lt, Jt(pt, ht, tt, Lt)
+       mN(null !== (XN = null === (YN = nN.WT[nN.cW][eN]) || void 0 === YN ? void 0 : YN.overlayColour) && void 0 !== XN ? XN : null);
+       const zN = SN.k.subscribe(`entityScale|${eN}`, (tN => {
+         Cn[(0, uN.c)(eN)] = tN, qN(nN, eN, NN, tN)
```

#### 2600. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19443-L19444` → after: `L20000-L20001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20000-L20001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20000-L20001) · [Before (L19443-L19444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19443-L19444)

```diff
-         const At = (0, kp.b)(ht),
-           Ut = tt.fC.getState((0, bt.b)(pt), At.meshMetadata.type);
+         const VN = (0, Fn.e)(eN),
+           KN = NN.pG.getState((0, uN.c)(nN), VN.meshMetadata.type);
```

#### 2601. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19447` → after: `L20004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20004) · [Before (L19447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19447)

```diff
-           dJ: Gt
+           Yq: HN
```

#### 2602. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19452` → after: `L20009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20009) · [Before (L19452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19452)

```diff
-         } = (0, Xt.f)(Lt, ht), kt = tt.Wm.QJ, mt = (0, bt.b)(pt);
+         } = (0, cN.f)(tN, eN), fN = NN.Ir.Fq, rN = (0, uN.c)(nN);
```

#### 2603. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19455` → after: `L20012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20012) · [Before (L19455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19455)

```diff
-           const tt = kt.Bbt(Gt, 0).scale;
+           const NN = fN.juN(HN, 0).scale;
```

#### 2604. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19458-L19460` → after: `L20015-L20017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20015-L20017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20015-L20017) · [Before (L19458-L19460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19458-L19460)

```diff
-         const Ot = Lt * (null !== (Rt = At.modelScale) && void 0 !== Rt ? Rt : 1);
-         tt.fC.getState(mt, "animator").setNodeOwnScale(0, Tt[0] * Ot, Tt[1] * Ot, Tt[2] * Ot);
-         const rt = tt.fC.getState(mt, tt.fC.names.Fm);
+         const LN = tN * (null !== (ON = VN.modelScale) && void 0 !== ON ? ON : 1);
+         NN.pG.getState(rN, "animator").setNodeOwnScale(0, dN[0] * LN, dN[1] * LN, dN[2] * LN);
+         const BN = NN.pG.getState(rN, NN.pG.names.Qr);
```

#### 2605. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19463-L19464` → after: `L20020-L20021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20020-L20021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20020-L20021) · [Before (L19463-L19464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19463-L19464)

```diff
-       const tp = vt.m.subscribe(`lifeformDisposed|${ht}`, (() => {
-         vt.m.unsubscribe(Nt), vt.m.unsubscribe(wt), vt.m.unsubscribe(Ht), vt.m.unsubscribe(ct), vt.m.unsubscribe(St), vt.m.unsubscribe(tp), ht !== pt.LJ && delete sp[ht]
+       const AN = SN.k.subscribe(`lifeformDisposed|${eN}`, (() => {
+         SN.k.unsubscribe(QN), SN.k.unsubscribe(lN), SN.k.unsubscribe(aN), SN.k.unsubscribe(EN), SN.k.unsubscribe(zN), SN.k.unsubscribe(AN), eN !== nN.cW && delete yn[eN]
```

#### 2606. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19466` → after: `L20023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20023) · [Before (L19466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19466)

```diff
-       vt.m.bm(`lifeformSetupFinished|${ht}`)
+       SN.k.dr(`lifeformSetupFinished|${eN}`)
```

#### 2607. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19472-L19474` → after: `L20029-L20031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20029-L20031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20029-L20031) · [Before (L19472-L19474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19472-L19474)

```diff
-         xL: ht,
-         HL: Lt,
-         VL: Rt
+         nO: eN,
+         eO: tN,
+         tO: ON
```

#### 2608. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19476` → after: `L20033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20033) · [Before (L19476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19476)

```diff
-       const At = (0, bt.b)(ht);
+       const VN = (0, uN.c)(eN);
```

#### 2609. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19484` → after: `L20041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20041) · [Before (L19484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19484)

```diff
-       const Ut = (0, Vt.d)().fC.QAt(At);
+       const KN = (0, PN.g)().pG.RVN(VN);
```

#### 2610. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19486-L19487` → after: `L20043-L20044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20043-L20044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20043-L20044) · [Before (L19486-L19487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19486-L19487)

```diff
-       const et = null !== (pt = Ut.dJ) && void 0 !== pt ? pt : null;
-       null !== et && Qp ? Qp.Player.meshApi.updatePlayerCosmetic(At, Ut.dJ, Lt, Rt) : console.error(`Error: ${At} not ready for updateIngamePlayerCustomisation, ${null!==et} ${!!Qp}`)
+       const FN = null !== (nN = KN.Yq) && void 0 !== nN ? nN : null;
+       null !== FN && Yn ? Yn.Player.meshApi.updatePlayerCosmetic(VN, KN.Yq, tN, ON) : console.error(`Error: ${VN} not ready for updateIngamePlayerCustomisation, ${null!==FN} ${!!Yn}`)
```

#### 2611. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19494` → after: `L20051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20051) · [Before (L19494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19494)

```diff
-       return null !== (pt = sp[(0, bt.b)(tt)]) && void 0 !== pt ? pt : {}
+       return null !== (nN = yn[(0, uN.c)(NN)]) && void 0 !== nN ? nN : {}
```

#### 2612. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19499` → after: `L20056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20056) · [Before (L19499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19499)

```diff
-       return null !== (pt = dp[(0, bt.b)(tt)]) && void 0 !== pt ? pt : 1
+       return null !== (nN = Cn[(0, uN.c)(NN)]) && void 0 !== nN ? nN : 1
```

#### 2613. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19504` → after: `L20061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20061) · [Before (L19504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19504)

```diff
-       return null !== (pt = null === (ht = sp[(0, bt.b)(tt)]) || void 0 === ht || null === (Lt = ht.Helmet) || void 0 === Lt ? void 0 : Lt.itemName) && void 0 !== pt ? pt : null
+       return null !== (nN = null === (eN = yn[(0, uN.c)(NN)]) || void 0 === eN || null === (tN = eN.Helmet) || void 0 === tN ? void 0 : tN.itemName) && void 0 !== nN ? nN : null
```

#### 2614. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19510-L19511` → after: `L20067-L20068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20067-L20068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20067-L20068) · [Before (L19510-L19511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19510-L19511)

```diff
-       const At = (0, Vt.d)(),
-         Ut = (0, bt.b)(tt);
+       const VN = (0, PN.g)(),
+         KN = (0, uN.c)(NN);
```

#### 2615. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19519-L19521` → after: `L20076-L20078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20076-L20078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20076-L20078) · [Before (L19519-L19521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19519-L19521)

```diff
-       const Gt = At.fC.QAt(Ut);
-       if (null === (null !== (Rt = null === Gt || void 0 === Gt ? void 0 : Gt.dJ) && void 0 !== Rt ? Rt : null) || !Qp) return;
-       const et = (0, Vt.b)().getLifeformType(Ut),
+       const HN = VN.pG.RVN(KN);
+       if (null === (null !== (ON = null === HN || void 0 === HN ? void 0 : HN.Yq) && void 0 !== ON ? ON : null) || !Yn) return;
+       const FN = (0, PN.c)().getLifeformType(KN),
```

#### 2616. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19523-L19524` → after: `L20080-L20081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20080-L20081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20080-L20081) · [Before (L19523-L19524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19523-L19524)

```diff
-       if (!(kt instanceof Jt.e)) return;
-       const mt = ht ? Wt.m[ht] : void 0;
+       if (!(fN instanceof qN.c)) return;
+       const rN = eN ? CN.k[eN] : void 0;
```

#### 2617. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19528` → after: `L20085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20085) · [Before (L19528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19528)

```diff
-         const tt = ht ? (0, Wt.k)(ht) : null,
+         const NN = eN ? (0, CN.h)(eN) : null,
```

#### 2618. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19535` → after: `L20092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20092) · [Before (L19535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19535)

```diff
-       return "Player" === tt || "Player" === (0, kp.b)(tt).meshMetadata.lifeformTypeForModelOverride
+       return "Player" === NN || "Player" === (0, Fn.e)(NN).meshMetadata.lifeformTypeForModelOverride
```

#### 2619. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19538-L19540` → after: `L20095-L20097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20095-L20097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20095-L20097) · [Before (L19538-L19540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19538-L19540)

```diff
-         LJ: tt
-       } = (0, Vt.d)();
-       for (const pt of Ot.d) np(tt, pt, null, null);
+         cW: NN
+       } = (0, PN.g)();
+       for (const nN of LN.e) In(NN, nN, null, null);
```

#### 2620. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19544` → after: `L20101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20101) · [Before (L19544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19544)

```diff
-   42324: (tt, pt, ht) => {
+   42322: (NN, nN, eN) => {
```

#### 2621. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19548-L19552` → after: `L20105-L20109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20105-L20109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20105-L20109) · [Before (L19548-L19552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19548-L19552)

```diff
-     var Lt = ht(41327),
-       Rt = ht(3028),
-       At = ht(41659),
-       bt = ht(41223),
-       Ut = ht(42326);
+     var tN = eN(41361),
+       ON = eN(3125),
+       VN = eN(41672),
+       uN = eN(41252),
+       KN = eN(42329);
```

#### 2622. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19566` → after: `L20123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20123) · [Before (L19566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19566)

```diff
-           if (void 0 !== ht[Gt.name]) Gt.I9("aAtlasIdx1", 1), Gt.I9("aArmourTint", 4), Gt.I9("aEnchantmentColour", 3), Gt.I9("aEnchantmentSpeed", 1), Gt.R6.aAtlasIdx1 = 0, Gt.R6.aArmourTint = new Lt.d(1, 1, 1, 0), Gt.R6.aEnchantmentColour = new Lt.Color3(0, 0, 0), Gt.R6.aEnchantm … [truncated]
+           if (void 0 !== eN[HN.name]) HN.f_("aAtlasIdx1", 1), HN.f_("aArmourTint", 4), HN.f_("aEnchantmentColour", 3), HN.f_("aEnchantmentSpeed", 1), HN.r_.aAtlasIdx1 = 0, HN.r_.aArmourTint = new tN.c(1, 1, 1, 0), HN.r_.aEnchantmentColour = new tN.Color3(0, 0, 0), HN.r_.aEnchantm … [truncated]
```

#### 2623. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19568-L19570` → after: `L20125-L20127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20125-L20127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20125-L20127) · [Before (L19568-L19570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19568-L19570)

```diff
-             const tt = (0, Ut.j)(Rt.length);
-             for (let pt = 1; pt <= tt; pt++) Gt.I9((0, Ut.e)(pt), 4);
-             for (let pt = 1; pt <= tt; pt++) Gt.R6[(0, Ut.e)(pt)] = bt.Vector4.FromArray(Rt, 4 * (pt - 1))
+             const NN = (0, KN.i)(ON.length);
+             for (let nN = 1; nN <= NN; nN++) HN.f_((0, KN.g)(nN), 4);
+             for (let nN = 1; nN <= NN; nN++) HN.r_[(0, KN.g)(nN)] = uN.Vector4.FromArray(ON, 4 * (nN - 1))
```

#### 2624. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19572` → after: `L20129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20129) · [Before (L19572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19572)

```diff
-           Gt.I9("aOpacity", 1), Gt.R6.aOpacity = 1, Gt.I9("aLightLevels", 4), Gt.R6.aLightLevels = (0, At.r)()
+           HN.f_("aOpacity", 1), HN.r_.aOpacity = 1, HN.f_("aLightLevels", 4), HN.r_.aLightLevels = (0, VN.p)()
```

#### 2625. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19576` → after: `L20133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20133) · [Before (L19576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19576)

```diff
-         const ht = (0, Rt.d)().Wm.QJ;
+         const eN = (0, ON.g)().Ir.Fq;
```

#### 2626. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19581` → after: `L20138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20138) · [Before (L19581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19581)

```diff
-         (0, Rt.d)().Wm.QJ.setGroupEnabled(tt, pt, ht)
+         (0, ON.g)().Ir.Fq.setGroupEnabled(NN, nN, eN)
```

#### 2627. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19584-L19585` → after: `L20141-L20142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20141-L20142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20141-L20142) · [Before (L19584-L19585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19584-L19585)

```diff
-         const ht = (0, Rt.d)().Wm.QJ;
-         ht.set(tt, "aOpacity", pt), ht.w6(tt, "aOpacity", pt)
+         const eN = (0, ON.g)().Ir.Fq;
+         eN.set(NN, "aOpacity", nN), eN.B_(NN, "aOpacity", nN)
```

#### 2628. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19588-L19589` → after: `L20145-L20146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20145-L20146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20145-L20146) · [Before (L19588-L19589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19588-L19589)

```diff
-         const ht = (0, Rt.d)().Wm.QJ;
-         ht.set(tt, "aLightLevels", pt), ht.w6(tt, "aLightLevels", pt)
+         const eN = (0, ON.g)().Ir.Fq;
+         eN.set(NN, "aLightLevels", nN), eN.B_(NN, "aLightLevels", nN)
```

#### 2629. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19592` → after: `L20149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20149) · [Before (L19592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19592)

```diff
-         const ht = (0, Rt.d)().Wm.QJ;
+         const eN = (0, ON.g)().Ir.Fq;
```

#### 2630. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19598-L19599` → after: `L20155-L20156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20155-L20156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20155-L20156) · [Before (L19598-L19599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19598-L19599)

```diff
-           } = (0, Ut.g)(Number(Lt));
-           this.playerAtlasVec4s[tt][Rt - 1][At] = pt[Lt], ht.setGroup(tt, "notArmour", `aAtlasIdx${Rt}`, this.playerAtlasVec4s[tt][Rt - 1])
+           } = (0, KN.h)(Number(tN));
+           this.playerAtlasVec4s[NN][ON - 1][VN] = nN[tN], eN.setGroup(NN, "notArmour", `aAtlasIdx${ON}`, this.playerAtlasVec4s[NN][ON - 1])
```

#### 2631. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19604` → after: `L20161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20161) · [Before (L19604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19604)

```diff
-   42322: (tt, pt, ht) => {
+   42318: (NN, nN, eN) => {
```

#### 2632. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19606` → after: `L20163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20163) · [Before (L19606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19606)

```diff
-       e: () => qt
+       c: () => RN
```

#### 2633. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19608` → after: `L20165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20165) · [Before (L19608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19608)

```diff
-     var Lt = ht(441),
+     var tN = eN(456),
```

#### 2634. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19610-L19621` → after: `L20167-L20178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20167-L20178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20167-L20178) · [Before (L19610-L19621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19610-L19621)

```diff
-       At = ht(5584),
-       bt = ht(42069),
-       Ut = ht(2945),
-       Gt = ht(42324),
-       et = ht(3028),
-       kt = ht(432),
-       mt = ht(42340),
-       Tt = ht(4218),
-       Ot = ht(41208),
-       rt = ht(41788),
-       ft = ht(42060),
-       Kt = ht(42335);
+       VN = eN(5665),
+       uN = eN(42087),
+       KN = eN(3064),
+       HN = eN(42322),
+       FN = eN(3125),
+       fN = eN(448),
+       rN = eN(42343),
+       dN = eN(4275),
+       LN = eN(41246),
+       BN = eN(41786),
+       jN = eN(42078),
+       TN = eN(42334);
```

#### 2635. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19631` → after: `L20188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20188) · [Before (L19631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19631)

```diff
-           const pt = null === tt || Rt ? null : (0, et.d)().fC.QAt(tt);
+           const nN = null === NN || ON ? null : (0, FN.g)().pG.RVN(NN);
```

#### 2636. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19633` → after: `L20190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20190) · [Before (L19633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19633)

```diff
-           if (pt) pt.walk = (0, Kt.d)(null !== (At = Lt) && void 0 !== At ? At : (0, Tt.d)("walk"));
+           if (nN) nN.walk = (0, TN.c)(null !== (VN = tN) && void 0 !== VN ? VN : (0, dN.c)("walk"));
```

#### 2637. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19636-L19639` → after: `L20193-L20196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20193-L20196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20193-L20196) · [Before (L19636-L19639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19636-L19639)

```diff
-         Lt ??= (0, Tt.d)(ht);
-         const bt = (0, Ut.j)(ht, Lt);
-         if (!bt) return void console.error(`Error: ${Lt} not a valid cosmetic of type ${ht}`);
-         const Gt = (0, et.d)();
+         tN ??= (0, dN.c)(eN);
+         const uN = (0, KN.n)(eN, tN);
+         if (!uN) return void console.error(`Error: ${tN} not a valid cosmetic of type ${eN}`);
+         const HN = (0, FN.g)();
```

#### 2638. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19641` → after: `L20198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20198) · [Before (L19641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19641)

```diff
-         const ft = mt.e.indexOf(ht);
+         const jN = rN.d.indexOf(eN);
```

#### 2639. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19644` → after: `L20201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20201) · [Before (L19644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19644)

```diff
-           const tt = null !== (it = bt.atlasIdx) && void 0 !== it ? it : (0, Ut.j)(ht, `${ht}_none`).atlasIdx;
+           const NN = null !== (hN = uN.atlasIdx) && void 0 !== hN ? hN : (0, KN.n)(eN, `${eN}_none`).atlasIdx;
```

#### 2640. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19651` → after: `L20208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20208) · [Before (L19651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19651)

```diff
-             fC: pt
+             pG: nN
```

#### 2641. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19664-L19666` → after: `L20221-L20223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20221-L20223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20221-L20223) · [Before (L19664-L19666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19664-L19666)

```diff
-         const Gt = (0, et.d)(),
-           mt = Gt.fC.QAt(tt);
-         if (!mt) return void console.error(`Error: ${tt} not ready for updatePlayerArmour, ${mt}`);
+         const HN = (0, FN.g)(),
+           rN = HN.pG.RVN(NN);
+         if (!rN) return void console.error(`Error: ${NN} not ready for updatePlayerArmour, ${rN}`);
```

#### 2642. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19668` → after: `L20225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20225) · [Before (L19668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19668)

```diff
-           Ot = Gt.Wm.QJ,
+           LN = HN.Ir.Fq,
```

#### 2643. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19670` → after: `L20227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20227) · [Before (L19670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19670)

```diff
-             dJ: rt
+             Yq: BN
```

#### 2644. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19676-L19677` → after: `L20233-L20234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20233-L20234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20233-L20234) · [Before (L19676-L19677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19676-L19677)

```diff
-             Ot.setNode(rt, tt, "aAtlasIdx1", At.f[ht]);
-             const pt = (0, ft.e)(Rt);
+             LN.setNode(BN, NN, "aAtlasIdx1", VN.c[eN]);
+             const nN = (0, jN.d)(ON);
```

#### 2645. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19679` → after: `L20236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20236) · [Before (L19679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19679)

```diff
-             const Ut = null !== (Kt = bt.q[Rt]) && void 0 !== Kt ? Kt : bt.q.None;
+             const KN = null !== (TN = uN.o[ON]) && void 0 !== TN ? TN : uN.o.None;
```

#### 2646. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19681` → after: `L20238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20238) · [Before (L19681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19681)

```diff
-             const Gt = null !== (it = kt.qb[Rt]) && void 0 !== it ? it : kt.qb.None;
+             const HN = null !== (hN = fN.zb[ON]) && void 0 !== hN ? hN : fN.zb.None;
```

#### 2647. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19688` → after: `L20245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20245) · [Before (L19688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19688)

```diff
-         const ht = (0, et.d)(),
+         const eN = (0, FN.g)(),
```

#### 2648. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19690` → after: `L20247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20247) · [Before (L19690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19690)

```diff
-             fC: Lt
+             pG: tN
```

#### 2649. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19692-L19694` → after: `L20249-L20251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20249-L20251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20249-L20251) · [Before (L19692-L19694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19692-L19694)

```diff
-           At = tt === ht.LJ ? Lt.Ett(tt).ipt : Lt.EY(tt),
-           bt = tt === ht.LJ ? Rt().ZERO : ht.tO,
-           Ut = ht.Wm.QJ;
+           VN = NN === eN.cW ? tN.PNN(NN).LnN : tN.EY(NN),
+           uN = NN === eN.cW ? ON().ZERO : eN.KL,
+           KN = eN.Ir.Fq;
```

#### 2650. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19699` → after: `L20256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20256) · [Before (L19699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19699)

```diff
-           At = tt.Bbt(pt, 0);
+           VN = NN.juN(nN, 0);
```

#### 2651. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19727` → after: `L20284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20284) · [Before (L19727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19727)

```diff
-   42355: (tt, pt, ht) => {
+   42356: (NN, nN, eN) => {
```

#### 2652. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19729` → after: `L20286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20286) · [Before (L19729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19729)

```diff
-       b: () => Ap
+       e: () => Vn
```

#### 2653. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19731-L19738` → after: `L20288-L20295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20288-L20295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20288-L20295) · [Before (L19731-L19738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19731-L19738)

```diff
-     var Lt = ht(42672),
-       Rt = ht(42676),
-       At = ht(40324),
-       bt = ht(42302),
-       Ut = ht(42363),
-       Gt = ht(26),
-       et = ht(41307),
-       kt = ht(41781);
+     var tN = eN(42682),
+       ON = eN(42688),
+       VN = eN(40340),
+       uN = eN(42301),
+       KN = eN(42365),
+       HN = eN(27),
+       FN = eN(41334),
+       fN = eN(41782);
```

#### 2654. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19741` → after: `L20298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20298) · [Before (L19741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19741)

```diff
-         this.bloxd = tt, this.eId = pt, this.lifeformType = void 0, this.FT = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = ht, this.FT = tt.FT
+         this.bloxd = NN, this.eId = nN, this.lifeformType = void 0, this.Qd = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = eN, this.Qd = NN.Qd
```
