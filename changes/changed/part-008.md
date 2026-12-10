# Changed — Bundle Modifications Report (Part 008 / 167)

- **Updated at**: `2026-12-10T19:50 JST`
- **Part**: `8 / 167` (**406** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (8wx45.6e265ffb → hvkwon.28d2233f · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (5015 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 2655. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19745` → after: `L20302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20302) · [Before (L19745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19745)

```diff
-         !this.bloxd.getEntityName(this.eId) && pt.defaultName && this.bloxd.setEntityName(this.eId, pt.defaultName), this.FT.fC.add([tt.x, tt.y, tt.z], pt.physicsBodyDimensions.width, pt.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.FT.fC.Y5(this.eId, this.FT. … [truncated]
+         !this.bloxd.getEntityName(this.eId) && nN.defaultName && this.bloxd.setEntityName(this.eId, nN.defaultName), this.Qd.pG.add([NN.x, NN.y, NN.z], nN.physicsBodyDimensions.width, nN.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.Qd.pG.K8(this.eId, this.Qd. … [truncated]
```

#### 2656. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19748-L19751` → after: `L20305-L20308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20305-L20308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20305-L20308) · [Before (L19748-L19751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19748-L19751)

```diff
-           const ht = this.FT.Wm.QJ,
-             Lt = null !== (tt = null === (pt = this.FT.fC.NRt(this.eId)) || void 0 === pt ? void 0 : pt.dJ) && void 0 !== tt ? tt : null,
-             Rt = (0, kt.g)(this.eId);
-           null === Lt && console.error(`Error: ${this.eId} not ready for pickability change to ${Rt}`), ht.setPickable(Lt, Rt)
+           const eN = this.Qd.Ir.Fq,
+             tN = null !== (NN = null === (nN = this.Qd.pG.SON(this.eId)) || void 0 === nN ? void 0 : nN.Yq) && void 0 !== NN ? NN : null,
+             ON = (0, fN.j)(this.eId);
+           null === tN && console.error(`Error: ${this.eId} not ready for pickability change to ${ON}`), eN.setPickable(tN, ON)
```

#### 2657. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19753` → after: `L20310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20310) · [Before (L19753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19753)

```diff
-         this.canAttackSub = Gt.m.subscribe(`otherEntitySettings|${this.eId}|canAttack`, ht), this.interactableSub = Gt.m.subscribe(`otherEntitySettings|${this.eId}|interactable`, ht), this.multilineTextBoxSub = (0, et.v)(this.FT, this.eId), (0, bt.u)(this.lifeformType, this.FT, t … [truncated]
+         this.canAttackSub = HN.k.subscribe(`otherEntitySettings|${this.eId}|canAttack`, eN), this.interactableSub = HN.k.subscribe(`otherEntitySettings|${this.eId}|interactable`, eN), this.multilineTextBoxSub = (0, FN.t)(this.Qd, this.eId), (0, uN.r)(this.lifeformType, this.Qd, t … [truncated]
```

#### 2658. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19756` → after: `L20313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20313) · [Before (L19756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19756)

```diff
-         const ht = this.FT.fC.zRt(this.eId);
+         const eN = this.Qd.pG.aON(this.eId);
```

#### 2659. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19760-L19761` → after: `L20317-L20318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20317-L20318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20317-L20318) · [Before (L19760-L19761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19760-L19761)

```diff
-             if ("yRotation" === tt ? ht.heading = pt : void 0 !== ht[tt] && (ht[tt] = pt), "armSwinging" === tt && pt) {
-               const tt = this.FT.fC.QAt(this.eId);
+             if ("yRotation" === NN ? eN.heading = nN : void 0 !== eN[NN] && (eN[NN] = nN), "armSwinging" === NN && nN) {
+               const NN = this.Qd.pG.RVN(this.eId);
```

#### 2660. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19763` → after: `L20320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20320) · [Before (L19763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19763)

```diff
-             } else if ("xRotation" === tt || "yRotation" === tt || "zRotation" === tt)(0, et.w)(this.FT, this.eId, tt, pt);
+             } else if ("xRotation" === NN || "yRotation" === NN || "zRotation" === NN)(0, FN.w)(this.Qd, this.eId, NN, nN);
```

#### 2661. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19766-L19767` → after: `L20323-L20324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20323-L20324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20323-L20324) · [Before (L19766-L19767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19766-L19767)

```diff
-               const tt = this.FT.fC.qAt(this.eId);
-               tt.networkedHeldItemName = pt, (0, Ut.updateHeldItemState)(this.FT, tt)
+               const NN = this.Qd.pG.jVN(this.eId);
+               NN.networkedHeldItemName = nN, (0, KN.updateHeldItemState)(this.Qd, NN)
```

#### 2662. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19769-L19770` → after: `L20326-L20327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20326-L20327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20326-L20327) · [Before (L19769-L19770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19769-L19770)

```diff
-               const tt = this.FT.fC.qAt(this.eId);
-               tt.networkedHeldItemEnchantmentTier = pt, (0, Ut.updateHeldItemState)(this.FT, tt)
+               const NN = this.Qd.pG.jVN(this.eId);
+               NN.networkedHeldItemEnchantmentTier = nN, (0, KN.updateHeldItemState)(this.Qd, NN)
```

#### 2663. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19776` → after: `L20333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20333) · [Before (L19776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19776)

```diff
-         this.FT.fC.deleteEntity(this.eId), Gt.m.bm(`lifeformDisposed|${(0,At.b)(this.eId)}`), "Player" === this.lifeformType && Gt.m.bm("playerNamesUpdated"), Gt.m.unsubscribe(this.canAttackSub), Gt.m.unsubscribe(this.interactableSub), Gt.m.unsubscribe(this.multilineTextBoxSub)
+         this.Qd.pG.deleteEntity(this.eId), HN.k.dr(`lifeformDisposed|${(0,VN.c)(this.eId)}`), "Player" === this.lifeformType && HN.k.dr("playerNamesUpdated"), HN.k.unsubscribe(this.canAttackSub), HN.k.unsubscribe(this.interactableSub), HN.k.unsubscribe(this.multilineTextBoxSub)
```

#### 2664. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19779-L19781` → after: `L20336-L20338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20336-L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20336-L20338) · [Before (L19779-L19781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19779-L19781)

```diff
-         this.bloxd.setEntityName(this.eId, tt), this.bloxd.setEntityName((0, At.b)(this.eId), tt);
-         const pt = this.FT.fC;
-         if (pt.IAt(this.eId)) Gt.m.bm(`entityNameChanged|${this.eId}`);
+         this.bloxd.setEntityName(this.eId, NN), this.bloxd.setEntityName((0, VN.c)(this.eId), NN);
+         const nN = this.Qd.pG;
+         if (nN.hVN(this.eId)) HN.k.dr(`entityNameChanged|${this.eId}`);
```

#### 2665. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19784` → after: `L20341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20341) · [Before (L19784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19784)

```diff
-           pt.Y5(this.eId, pt.names.entityName, {
+           nN.K8(this.eId, nN.names.entityName, {
```

#### 2666. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19788` → after: `L20345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20345) · [Before (L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19788)

```diff
-         "Player" === this.lifeformType && Gt.m.bm("playerNamesUpdated")
+         "Player" === this.lifeformType && HN.k.dr("playerNamesUpdated")
```

#### 2667. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19791-L19797` → after: `L20348-L20354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20348-L20354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20348-L20354) · [Before (L19791-L19797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19791-L19797)

```diff
-     var Tt, Ot, rt = ht(42322),
-       ft = ht(716),
-       Kt = ht(41720),
-       it = ht(3028),
-       qt = ht(3006),
-       ot = ht(3132),
-       It = ht(42279);
+     var dN, LN, BN = eN(42318),
+       jN = eN(740),
+       TN = eN(41722),
+       hN = eN(3125),
+       RN = eN(3112),
+       XN = eN(3224),
+       YN = eN(42276);
```

#### 2668. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19806-L19807` → after: `L20363-L20364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20363-L20364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20363-L20364) · [Before (L19806-L19807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19806-L19807)

```diff
-           (0, It.setRigAiState)(this.FT, this.eId, null !== (ht = ft.i[pt]) && void 0 !== ht ? ht : null)
-         } else "armSwinging" === tt && pt && !this.FT.fC.QAt(this.eId) && (0, It.playRigAction)(this.FT, this.eId, Kt.r)
+           (0, YN.setRigAiState)(this.Qd, this.eId, null !== (eN = jN.l[nN]) && void 0 !== eN ? eN : null)
+         } else "armSwinging" === NN && nN && !this.Qd.pG.RVN(this.eId) && (0, YN.playRigAction)(this.Qd, this.eId, TN.s)
```

#### 2669. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19811` → after: `L20368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20368) · [Before (L19811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19811)

```diff
-         return this.FT.fC.getState(this.eId, tt.meshMetadata.type).dJ
+         return this.Qd.pG.getState(this.eId, NN.meshMetadata.type).Yq
```

#### 2670. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19814` → after: `L20371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20371) · [Before (L19814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19814)

```diff
-         bt.e[this.mobType].meshApi.updateVariation(this.getThinObjectId(), this.mobType, tt)
+         uN.d[this.mobType].meshApi.updateVariation(this.getThinObjectId(), this.mobType, NN)
```

#### 2671. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19817` → after: `L20374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20374) · [Before (L19817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19817)

```diff
-     const Yt = [2, 0, 1, 43, "c", 113, "i", 136, "e", 249, 4, 8, 255, "length", 42, 144, 186, 59, "undefined", void 0, "d", 3, "b", 63, 6, "fromCodePoint", 7, 12, "push", 168, 91, 51, 196, 8191, 88, 13, 14, "h", 9, 21, 39, "f", 65, 161, 98, 151, 5, "a", 82, 233, 175, 10, 228, 165 … [truncated]
+     const JN = [1, 14, 0, "h", 201, 85, "g", 212, 6, 4, 8, 255, "length", 168, "d", 32, 87, "undefined", void 0, "f", 24, "b", 63, "fromCodePoint", 7, 12, "push", "e", 3, "c", "a", 9, 91, 5, 8191, 88, 13, 33, 42, "i", 53, 2, 151, 21, 153, 39, 16, "G", 512, 185, 126, 111, 84, 29,  … [truncated]
```

#### 2672. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19820` → after: `L20377-L20394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20377-L20394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20377-L20394) · [Before (L19820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19820)

```diff
-       return tt[Yt[13]] = Yt[2], typeof Xt !== Yt[18] && Xt ? (new Xt).decode(new st(tt[Yt[1]])) : typeof dt !== Yt[18] && dt ? dt.from(tt[Yt[1]]).toString("utf-8") : Pt(tt[Yt[1]])
+       return NN[JN[12]] = JN[0], typeof oN !== JN[17] && oN ? (new oN).decode(new yN(NN[JN[2]])) : typeof CN !== JN[17] && CN ? CN.from(NN[JN[2]]).toString("utf-8") : pN(NN[JN[2]])
+     }
+ 
+     function wN(...NN) {
+       if (NN[JN[12]] = JN[28], NN[JN[2]] === function(...NN) {
+           return NN[JN[12]] = JN[0], typeof dN[NN[JN[2]]] === JN[17] ? dN[NN[JN[2]]] = function(...NN) {
+             for (bN(NN[JN[12]] = JN[0], NN[JN[30]] = 'yoFnrcD)Q2=I1P,xC}?;vTL7U%MB*KEjRluJ[X`>zwt"!f<g.3|Y/@:H(W+#8a]e604ONm_q5G{^s$kV9SbA~ipd&hZ', NN[JN[21]] = "" + (NN[JN[2]] || ""), NN[JN[29]] = NN[JN[21]].length, NN[JN[9]] = [], NN[JN[33]] = JN[2], NN[JN[8]] = JN[2], NN[JN[6] … [truncated]
+               if (NN[JN[31]] = NN[JN[30]].indexOf(NN[JN[21]][NN[JN[10]]]), NN[JN[31]] !== -JN[0])
+                 if (NN[JN[6]] < JN[2]) NN[JN[6]] = NN[JN[31]];
+                 else {
+                   bN(NN[JN[6]] += NN[JN[31]] * JN[32], NN[JN[33]] |= NN[JN[6]] << NN[JN[8]], NN[JN[8]] += (NN[JN[6]] & JN[34]) > JN[35] ? JN[36] : JN[1]);
+                   do {
+                     bN(NN[JN[9]].push(NN[JN[33]] & JN[11]), NN[JN[33]] >>= JN[10], NN[JN[8]] -= JN[10])
+                   } while (NN[JN[8]] > JN[24]);
+                   NN[JN[6]] = -JN[0]
+                 } return NN[JN[6]] > -JN[0] && NN[JN[9]].push((NN[JN[33]] | NN[JN[6]] << NN[JN[8]]) & JN[11]), iN(NN[JN[9]])
+ ... (2 more added lines; see GitHub link above)
```

#### 2673. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19828-L19867` → after: `L20402-L20443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20402-L20443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20402-L20443) · [Before (L19828-L19867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19828-L19867)

```diff
-     Mt(Tt = {}, Ot = ["6}NXg@+5mB5+:s,{gLV9x[F*qB=d9;i*TO4L]wr", '>cF!bN~#9D"!n*1,A9l0<&OimDo]7EA', "C|%L#q(]K`Y%}j", "th.Xh&QL0<xsya0,oN_Rf%Bh9", "!u[kqT,Vv=V#^q|", ':vu&i&b*P|oT>&K{%|i{k.3]"~WfFzx35+1TZn`/+}(U{i', "o)^Aanj4%|y3r;e?()O05Qr", "()xm`2$#gw>U$My,q~.Xh&<?5=^@~z=#cLW" … [truncated]
-         Mt(tt[Yt[13]] = Yt[1], tt[-Yt[16]] = [function() {
-           return globalThis
-         }, function() {
-           return global
-         }, function() {
-           return window
-         }, function() {
-           return new Function("return this")()
-         }], tt[Yt[2]] = Yt[19], tt[-Yt[14]] = []);
-         try {
-           Mt(tt[Yt[2]] = Object, tt[-Yt[14]][Yt[28]]("".__proto__.constructor.name))
-         } catch (Ot) {}
-         tt: for (tt[Yt[15]] = Yt[1]; tt[Yt[15]] < tt[-Yt[16]][Yt[13]]; tt[Yt[15]]++) try {
-           for (tt[Yt[2]] = tt[-Yt[16]][tt[Yt[15]]](), tt[Yt[17]] = Yt[1]; tt[Yt[17]] < tt[-Yt[14]][Yt[13]]; tt[Yt[17]]++)
-             if (typeof tt[Yt[2]][tt[-Yt[14]][tt[Yt[17]]]] === Yt[18]) continue tt;
- ... (24 more removed lines; see GitHub link above)
+     bN(dN = {}, LN = ["%12H.OP/Evc3LY`H[w31qYw2+NFvy5#/s%Vs,.`Tb;DkwHnB8%6EIg4i", 'w1o`7dBBW]m~<k&VvOi``%O"@youi', '7w2aba%"5.02,1Uw"VSs:ty]J7w*cdSk', "9.*p^E/Wc7eal{xy)vJj``v&,br)!H4BP8P,Kti]xhh}i", '*rk85Lv"_b@%"Z%wNr[V9LxA%2#MI', '(r2eHrk"/lw_lA0A/8:suoi;/bS6;OYX2%*p~Oekj', "C … [truncated]
+       bN(NN[JN[12]] = JN[2], NN[-JN[15]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], NN[JN[1]] = JN[18], NN[JN[13]] = []);
+       try {
+         bN(NN[JN[1]] = Object, NN[JN[13]][JN[26]]("".__proto__.constructor.name))
+       } catch (LN) {}
+       NN: for (NN[JN[14]] = JN[2]; NN[JN[14]] < NN[-JN[15]][JN[12]]; NN[JN[14]]++) try {
+         for (NN[JN[1]] = NN[-JN[15]][NN[JN[14]]](), NN[JN[16]] = JN[2]; NN[JN[16]] < NN[JN[13]][JN[12]]; NN[JN[16]]++)
+           if (typeof NN[JN[1]][NN[JN[13]][NN[JN[16]]]] === JN[17]) continue NN;
+ ... (26 more added lines; see GitHub link above)
```

#### 2674. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19869-L19871` → after: `L20445-L20447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20445-L20447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20445-L20447) · [Before (L19869-L19871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19869-L19871)

```diff
-           for (Mt(tt[Yt[13]] = Yt[2], tt[Yt[2]] = ')CDqR1=9mtA:xI,Faj<64gWMf&|kNGuPYX}`2rEoyn%UQlV(~!LKzSJ*{eH.v>/s@pT^b;+h5]#i"$O8_cwB?3Z[0d7', tt[Yt[22]] = "" + (tt[Yt[1]] || ""), tt[Yt[4]] = tt[Yt[22]].length, tt[Yt[20]] = [], tt[Yt[31]] = Yt[1], tt[-Yt[32]] = Yt[1], tt[Yt[26] … [truncated]
-             if (tt[Yt[6]] = tt[Yt[2]].indexOf(tt[Yt[22]][tt[Yt[11]]]), tt[Yt[6]] !== -Yt[2])
-               if (tt[Yt[26]] < Yt[1]) tt[Yt[26]] = tt[Yt[6]];
+           for (bN(NN[JN[12]] = JN[0], NN[-JN[80]] = 'SIZ9zpF|t:*{Q3}$DCjHk,/b_U;?uBgY)8a`vledcxfWJ!=.>16rwm&^@LE0AG#4+T%<M2inX7yOoq[N]Rh5P"~(sVK', NN[JN[21]] = "" + (NN[JN[2]] || ""), NN[JN[70]] = NN[JN[21]].length, NN[JN[14]] = [], NN[JN[27]] = JN[2], NN[JN[8]] = JN[2], NN[JN[82 … [truncated]
+             if (NN[-JN[81]] = NN[-JN[80]].indexOf(NN[JN[21]][NN[JN[3]]]), NN[-JN[81]] !== -JN[0])
+               if (NN[JN[82]] < JN[2]) NN[JN[82]] = NN[-JN[81]];
```

#### 2675. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19873` → after: `L20449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20449) · [Before (L19873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19873)

```diff
-                 Mt(tt[Yt[26]] += tt[Yt[6]] * Yt[30], tt[Yt[31]] |= tt[Yt[26]] << tt[-Yt[32]], tt[-Yt[32]] += (tt[Yt[26]] & Yt[33]) > Yt[34] ? Yt[35] : Yt[36]);
+                 bN(NN[JN[82]] += NN[-JN[81]] * JN[32], NN[JN[27]] |= NN[JN[82]] << NN[JN[8]], NN[JN[8]] += (NN[JN[82]] & JN[34]) > JN[35] ? JN[36] : JN[1]);
```

#### 2676. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19875-L19878` → after: `L20451-L20454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20451-L20454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20451-L20454) · [Before (L19875-L19878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19875-L19878)

```diff
-                   Mt(tt[Yt[20]].push(tt[Yt[31]] & Yt[12]), tt[Yt[31]] >>= Yt[11], tt[-Yt[32]] -= Yt[11])
-                 } while (tt[-Yt[32]] > Yt[26]);
-                 tt[Yt[26]] = -Yt[2]
-               } return tt[Yt[26]] > -Yt[2] && tt[Yt[20]].push((tt[Yt[31]] | tt[Yt[26]] << tt[-Yt[32]]) & Yt[12]), Bt(tt[Yt[20]])
+                   bN(NN[JN[14]].push(NN[JN[27]] & JN[11]), NN[JN[27]] >>= JN[10], NN[JN[8]] -= JN[10])
+                 } while (NN[JN[8]] > JN[24]);
+                 NN[JN[82]] = -JN[0]
+               } return NN[JN[82]] > -JN[0] && NN[JN[14]].push((NN[JN[27]] | NN[JN[82]] << NN[JN[8]]) & JN[11]), iN(NN[JN[14]])
```

#### 2677. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19882` → after: `L20458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20458) · [Before (L19882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19882)

```diff
-           return tt[Yt[13]] = Yt[2], typeof Tt[tt[Yt[1]]] === Yt[18] ? Tt[tt[Yt[1]]] = pt(Ot[tt[Yt[1]]]) : Tt[tt[Yt[1]]]
+           return nN[JN[12]] = JN[0], typeof dN[nN[JN[2]]] === JN[17] ? dN[nN[JN[2]]] = NN(LN[nN[JN[2]]]) : dN[nN[JN[2]]]
```

#### 2678. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19934-L19952` → after: `L20461-L20491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20461-L20491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20461-L20491) · [Before (L19934-L19952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19934-L19952)

```diff
-           function Lt(...tt) {
-             Mt(tt[Yt[13]] = Yt[1], tt[-Yt[52]] = function(...tt) {
-               if (Mt(tt[Yt[13]] = Yt[2], tt[Yt[2]] = tt[Yt[1]].length), tt[Yt[2]] < Yt[0]) return Yt[1];
-               if (Mt(tt[Yt[0]] = Math.max(...tt[Yt[1]]), tt[Yt[4]] = Math.min(...tt[Yt[1]])), tt[Yt[0]] === tt[Yt[4]]) return Yt[1];
-               for (Mt(tt[Yt[10]] = Array(tt[Yt[2]] - Yt[2]).fill(Number.MAX_SAFE_INTEGER), tt[Yt[8]] = Array(tt[Yt[2]] - Yt[2]).fill(Number.MIN_SAFE_INTEGER), tt[Yt[41]] = Math.ceil((tt[Yt[0]] - tt[Yt[4]]) / (tt[Yt[2]] - Yt[2])), tt[Yt[26]] = Yt[1]), tt[Yt[50]] = Yt[1]; tt[Yt[50] … [truncated]
-               for (Mt(tt[Yt[38]] = Number.MIN_SAFE_INTEGER, tt[Yt[51]] = tt[Yt[4]]), tt[Yt[31]] = Yt[1]; tt[Yt[31]] < tt[Yt[2]] - Yt[2]; tt[Yt[31]]++) tt[Yt[10]][tt[Yt[31]]] === Number.MAX_SAFE_INTEGER && tt[Yt[8]][tt[Yt[31]]] === Number.MIN_SAFE_INTEGER || Mt(tt[Yt[38]] = Math.m … [truncated]
-               return tt[Yt[38]] = Math.max(tt[Yt[38]], tt[Yt[0]] - tt[Yt[51]]), tt[Yt[38]]
-             }, console.log(tt[-Yt[52]]))
-           }
-           tt(92) in Dt && Lt();
-           let Rt = Yt[57];
-           Mt(setInterval(((...pt) => {
-             if (pt[Yt[13]] = Yt[1], tt(93) + "8" in Dt && function(...tt) {
-                 Mt(tt[Yt[13]] = Yt[1], tt[-Yt[53]] = function(...tt) {
-                   for (Mt(tt[Yt[13]] = Yt[2], tt[Yt[2]] = tt[Yt[1]].length, tt[Yt[0]] = [], tt[Yt[21]] = Yt[1], tt[Yt[10]] = Yt[1], tt[Yt[1]].sort(((tt, pt) => tt - pt))), tt[Yt[46]] = Yt[1]; tt[Yt[46]] < tt[Yt[2]]; tt[Yt[46]]++)
-                     if (!(tt[Yt[46]] > Yt[1] && tt[Yt[1]][tt[Yt[46]]] === tt[Yt[1]][tt[Yt[46]] - Yt[2]]))
- ... (3 more removed lines; see GitHub link above)
+         function eN(...NN) {
+           bN(NN[JN[12]] = JN[2], NN[JN[30]] = function(...nN) {
+             return nN[JN[12]] = JN[41], NN[JN[83]]({}, nN[JN[2]], nN[JN[0]])
+           }, NN[JN[83]] = function(...nN) {
+             if (bN(nN[JN[12]] = JN[28], nN[JN[28]] = {}), nN[JN[2]][nN[JN[0]] + nN[JN[41]]] !== JN[18]) return nN[JN[2]][nN[JN[0]] + nN[JN[41]]];
+             if (nN[JN[0]] === nN[JN[41]]) return JN[84];
+             for (nN[JN[85]] = JN[2]; nN[JN[85]] < nN[JN[0]].length; nN[JN[85]]++) nN[JN[28]][nN[JN[0]][nN[JN[85]]]] === JN[18] && (nN[JN[28]][nN[JN[0]][nN[JN[85]]]] = JN[2]), nN[JN[28]][nN[JN[41]][nN[JN[85]]]] === JN[18] && (nN[JN[28]][nN[JN[41]][nN[JN[85]]]] = JN[2]), bN(nN[JN[2 … [truncated]
+             for (nN[JN[33]] in nN[JN[28]])
+               if (nN[JN[28]][nN[JN[33]]] !== JN[2]) return nN[JN[2]][nN[JN[0]] + nN[JN[41]]] = JN[86], JN[86];
+             for (nN[JN[14]] = JN[0]; nN[JN[14]] < nN[JN[0]].length; nN[JN[14]]++)
+               if (NN[JN[83]](nN[JN[2]], nN[JN[0]].substr(JN[2], nN[JN[14]]), nN[JN[41]].substr(JN[2], nN[JN[14]])) && NN[JN[83]](nN[JN[2]], nN[JN[0]].substr(nN[JN[14]]), nN[JN[41]].substr(nN[JN[14]])) || NN[JN[83]](nN[JN[2]], nN[JN[0]].substr(JN[2], nN[JN[14]]), nN[JN[41]].substr … [truncated]
+             return nN[JN[2]][nN[JN[0]] + nN[JN[41]]] = JN[86], JN[86]
+           }, console.log(NN[JN[30]]))
+         }
+         nN(96) in ZN && eN();
+         let tN = JN[86];
+ ... (15 more added lines; see GitHub link above)
```

#### 2679. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19954-L19956` → after: `L20493-L20572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20493-L20572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20493-L20572) · [Before (L19954-L19956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19954-L19956)

```diff
-                     for (tt[Yt[0]].push([tt[Yt[1]][tt[Yt[46]]], tt[Yt[1]][tt[Yt[21]]], tt[Yt[1]][tt[Yt[10]]]]); tt[Yt[21]] < tt[Yt[10]] && tt[Yt[1]][tt[Yt[21]]] === tt[Yt[1]][tt[Yt[21]] + Yt[2]];) tt[Yt[21]]++;
-                     for (; tt[Yt[21]] < tt[Yt[10]] && tt[Yt[1]][tt[Yt[10]]] === tt[Yt[1]][tt[Yt[10]] - Yt[2]];) tt[Yt[10]]--;
-                     Mt(tt[Yt[21]]++, tt[Yt[10]]--)
+                     bN(NN[JN[6]] += NN[JN[89]] * JN[32], NN[JN[33]] |= NN[JN[6]] << NN[JN[24]], NN[JN[24]] += (NN[JN[6]] & JN[34]) > JN[35] ? JN[36] : JN[1]);
+                     do {
+                       bN(NN[JN[14]].push(NN[JN[33]] & JN[11]), NN[JN[33]] >>= JN[10], NN[JN[24]] -= JN[10])
+                     } while (NN[JN[24]] > JN[24]);
+                     NN[JN[6]] = -JN[0]
+                   } return NN[JN[6]] > -JN[0] && NN[JN[14]].push((NN[JN[33]] | NN[JN[6]] << NN[JN[24]]) & JN[11]), iN(NN[JN[14]])
+             }
+ 
+             function ON(...NN) {
+               return NN[JN[12]] = JN[0], typeof dN[NN[JN[2]]] === JN[17] ? dN[NN[JN[2]]] = eN(LN[NN[JN[2]]]) : dN[NN[JN[2]]]
+             }
+ 
+             function VN(...NN) {
+               bN(NN[JN[12]] = JN[2], NN[JN[90]] = function(...NN) {
+                 function nN(...NN) {
+                   return NN[JN[12]] = JN[41], uN(tN(KN(NN[JN[2]]), KN(NN[JN[0]])))
+ ... (64 more added lines; see GitHub link above)
```

#### 2680. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19959-L19972` → after: `L20589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20589) · [Before (L19959-L19972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19959-L19972)

```diff
-                 }, console.log(tt[-Yt[53]]))
-               }(), !Rt && (0, it[Yt[20]])()) {
-               function ht(...tt) {
-                 for (Mt(tt[Yt[13]] = Yt[2], tt[-Yt[55]] = '1p/&j7HDR]^;E`w4n<3=fxhb"M.{?#Z,~FC_$T:(l0ig}BotOzW*rNA9aU!V[cqys)L2%6XSmYGI|kJdQuKv58>@Pe+', tt[Yt[0]] = "" + (tt[Yt[1]] || ""), tt[Yt[21]] = tt[Yt[0]].length, tt[Yt[10]] = [], tt[-Yt[11]] = Yt[1], tt[Yt[24]] = Yt[1], tt … [truncated]
-                   if (tt[Yt[38]] = tt[-Yt[55]].indexOf(tt[Yt[0]][tt[-Yt[54]]]), tt[Yt[38]] !== -Yt[2])
-                     if (tt[Yt[56]] < Yt[1]) tt[Yt[56]] = tt[Yt[38]];
-                     else {
-                       Mt(tt[Yt[56]] += tt[Yt[38]] * Yt[30], tt[-Yt[11]] |= tt[Yt[56]] << tt[Yt[24]], tt[Yt[24]] += (tt[Yt[56]] & Yt[33]) > Yt[34] ? Yt[35] : Yt[36]);
-                       do {
-                         Mt(tt[Yt[10]].push(tt[-Yt[11]] & Yt[12]), tt[-Yt[11]] >>= Yt[11], tt[Yt[24]] -= Yt[11])
-                       } while (tt[Yt[24]] > Yt[26]);
-                       tt[Yt[56]] = -Yt[2]
-                     } return tt[Yt[56]] > -Yt[2] && tt[Yt[10]].push((tt[-Yt[11]] | tt[Yt[56]] << tt[Yt[24]]) & Yt[12]), Bt(tt[Yt[10]])
-               }
+                 }
```

#### 2681. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19974-L19976` → after: `L20591-L20595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20591-L20595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20591-L20595) · [Before (L19974-L19976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19974-L19976)

```diff
-               function Lt(...tt) {
-                 return tt[Yt[13]] = Yt[2], typeof Tt[tt[Yt[1]]] === Yt[18] ? Tt[tt[Yt[1]]] = ht(Ot[tt[Yt[1]]]) : Tt[tt[Yt[1]]]
-               }
+                 function HN(...NN) {
+                   for (bN(NN[JN[12]] = JN[0], NN[JN[0]] = Array(NN[JN[2]].length >> JN[41])), NN[JN[21]] = JN[2]; NN[JN[21]] < NN[JN[0]].length; NN[JN[21]]++) NN[JN[0]][NN[JN[21]]] = JN[2];
+                   for (NN[JN[21]] = JN[2]; NN[JN[21]] < NN[JN[2]].length * JN[10]; NN[JN[21]] += JN[10]) NN[JN[0]][NN[JN[21]] >> JN[33]] |= (NN[JN[2]].charCodeAt(NN[JN[21]] / JN[10]) & JN[11]) << JN[20] - NN[JN[21]] % JN[15];
+                   return NN[JN[0]]
+                 }
```

#### 2682. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19978-L19983` → after: `L20597-L20660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20597-L20660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20597-L20660) · [Before (L19978-L19983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19978-L19983)

```diff
-               function At(...tt) {
-                 tt[Yt[13]] = Yt[1]
-               }
-               Lt(94) in Dt && At();
-               let bt = Yt[19];
-               Mt(Rt = Yt[59], (0, qt[Lt(95)])(ot.Ei, bt))
+                 function FN(...NN) {
+                   for (bN(NN[JN[12]] = JN[0], NN[JN[0]] = ""), NN[JN[21]] = JN[2]; NN[JN[21]] < NN[JN[2]].length * JN[15]; NN[JN[21]] += JN[10]) NN[JN[0]] += String.fromCharCode(NN[JN[2]][NN[JN[21]] >> JN[33]] >>> JN[20] - NN[JN[21]] % JN[15] & JN[11]);
+                   return NN[JN[0]]
+                 }
+ 
+                 function fN(...NN) {
+                   return NN[JN[12]] = JN[41], NN[JN[2]] >>> NN[JN[0]] | NN[JN[2]] << JN[15] - NN[JN[0]]
+                 }
+ 
+                 function rN(...NN) {
+                   return NN[JN[12]] = JN[41], NN[JN[2]] >>> NN[JN[0]]
+                 }
+ 
+                 function BN(...NN) {
+                   return NN[JN[12]] = JN[28], NN[JN[2]] & NN[JN[0]] ^ ~NN[JN[2]] & NN[JN[41]]
+                 }
+ ... (48 more added lines; see GitHub link above)
```

#### 2683. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19985-L20001` → after: `L20662-L20688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20662-L20688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20662-L20688) · [Before (L19985-L20001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L19985-L20001)

```diff
-           }), 8562), (0, qt[ht(96) + ht(97)])((() => {
-             Rt = Yt[57]
-           })))
-         }
-       })();
-     var Ct, jt, lt, Xt, st, dt, Wt, ut, Pt, gt = ht(42324),
-       Ft = ht(42326),
-       nt = ht(41465),
-       vt = ht(41470),
-       Zt = ht(41455),
-       yt = ht(42670),
-       Nt = ht(5543),
-       wt = ht(5546),
-       xt = ht(41362),
-       Ht = ht(41323),
-       Vt = ht(41388),
- ... (1 more removed lines; see GitHub link above)
+             ON(98) in ZN && VN();
+             let uN = JN[18];
+             bN(tN = JN[84], (JN[2], RN[ON(JN[193])])(XN.Hi, uN))
+           }
+         }), 17342), (JN[2], RN[nN(118) + nN(119)])(((...NN) => {
+           NN[JN[12]] = JN[2], nN(120) in ZN && function(...NN) {
+             function nN() {}
+             NN[JN[12]] = JN[2], bN(NN[JN[30]] = function(...NN) {
+               for (bN(NN[JN[12]] = JN[41], NN[JN[41]] = JN[2], NN[JN[21]] = JN[2], NN[JN[29]] = new nN(JN[2]), NN[JN[14]] = NN[JN[29]], NN[JN[8]] = NN[JN[2]], NN[JN[19]] = NN[JN[0]]); NN[JN[8]] !== JN[78] || NN[JN[19]] !== JN[78];) bN(NN[JN[21]] = (NN[JN[8]] ? NN[JN[8]].val : JN[ … [truncated]
+               return NN[JN[41]] && (NN[JN[14]].next = new nN(NN[JN[41]])), NN[JN[29]].next
+             }, console.log(NN[JN[30]]))
+           }(), tN = JN[86]
+         })))
+       }
+     })();
+     var GN, sN, cN, oN, yN, CN, MN, DN, pN, vN = eN(42322),
+ ... (11 more added lines; see GitHub link above)
```

#### 2684. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20007` → after: `L20694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20694) · [Before (L20007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20007)

```diff
-           bK: ht,
+           VT: eN,
```

#### 2685. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20014` → after: `L20701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20701) · [Before (L20014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20014)

```diff
-           } = Rt[At], bt = Nt.b.getTexture(`${pt}${At}_Atlas`, wt.g.LIFEFORM_ATLAS).url, {
+           } = ON[VN], uN = lN.c.getTexture(`${nN}${VN}_Atlas`, xN.f.LIFEFORM_ATLAS).url, {
```

#### 2686. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20016-L20018` → after: `L20703-L20705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20703-L20705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20703-L20705) · [Before (L20016-L20018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20016-L20018)

```diff
-           } = (0, xt.e)({
-             name: `${pt}${At}SpriteSheet`,
-             bK: ht,
+           } = (0, aN.c)({
+             name: `${nN}${VN}SpriteSheet`,
+             VT: eN,
```

#### 2687. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20020` → after: `L20707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20707) · [Before (L20020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20020)

```diff
-               transparencyMode: Ht.b.MATERIAL_ALPHATEST,
+               transparencyMode: PN.e.MATERIAL_ALPHATEST,
```

#### 2688. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20026` → after: `L20713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20713) · [Before (L20026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20026)

```diff
-                 samplingMode: Vt.g.nearestNearestMipLinear,
+                 samplingMode: EN.e.nearestNearestMipLinear,
```

#### 2689. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20035` → after: `L20722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20722) · [Before (L20035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20035)

```diff
-               (0, Ft.d)(pt, tt, 1, 1), (0, ct.m)(pt, nt.b), (0, vt.c)(pt, (0, it.d)().Wm), (0, Zt.d)(pt), (0, ct.H)(pt)
+               (0, IN.e)(nN, NN, 1, 1), (0, mN.r)(nN, SN.e), (0, kN.e)(nN, (0, hN.g)().Ir), (0, UN.b)(nN), (0, mN.O)(nN)
```

#### 2690. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20043-L20044` → after: `L20730-L20731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20730-L20731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20730-L20731) · [Before (L20043-L20044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20043-L20044)

```diff
-         const Lt = (0, yt.e)(pt, ht);
-         if (!Lt) return void console.error(`No texture metadata found for variation "${ht}" of mob type "${pt}"`);
+         const tN = (0, QN.c)(nN, eN);
+         if (!tN) return void console.error(`No texture metadata found for variation "${eN}" of mob type "${nN}"`);
```

#### 2691. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20060` → after: `L20747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20747) · [Before (L20060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20060)

```diff
-     const Et = [0, 1, 8, 255, "length", 172, 2, "d", 231, 4, "undefined", void 0, 243, 163, 3, "a", 63, 6, "fromCodePoint", 7, 12, "push", 148, 20, 249, "c", 26, 27, 233, "b", 89, 133, 100, !1, 91, 8191, 88, 13, 14, 125, "h", 9, 138, 5, "f", "e", 1023, 124, 65536, 10, 55296, 5632 … [truncated]
+     const zN = [2, 0, 1, "h", 53, "a", 16, "g", "e", 6, 4, 8, 255, "length", "undefined", 63, "fromCodePoint", 7, 12, "push", 112, "b", 76, "c", 9, 91, 8191, 88, 13, 14, 233, 51, "i", 161, 5, "f", 221, 127, 128, !0, !1];
```

#### 2692. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20062-L20063` → after: `L20749-L20750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20749-L20750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20749-L20750) · [Before (L20062-L20063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20062-L20063)

```diff
-     function St(tt) {
-       return typeof Xt !== Et[10] && Xt ? (new Xt).decode(new st(tt)) : typeof dt !== Et[10] && dt ? dt.from(tt).toString("utf-8") : Pt(tt)
+     function qN(...NN) {
+       return NN[zN[13]] = zN[2], typeof oN !== zN[14] && oN ? (new oN).decode(new yN(NN[zN[1]])) : typeof CN !== zN[14] && CN ? CN.from(NN[zN[1]]).toString("utf-8") : pN(NN[zN[1]])
```

#### 2693. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20071-L20072` → after: `L20758-L20759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20758-L20759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20758-L20759) · [Before (L20071-L20072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20071-L20072)

```diff
-     tp(Ct = {}, jt = ["M/*:J+FUR1z~=3=n}i[UGXd", '7O}1mI7)KazuwV.&zXFU(/rn6XZ#W&;j9xmf|bfj`%"Wx)@[qx}>{Svp', '}%O>Lu!W>vw/?.s,fr29NFMc!i4}K9`fC1kf$/x]c3g|v|"nO7/{G.hz%w', "EhC~m$]Voi=G3<en_/QT}c:`@1@rci}j^7L1h/v8Qe.ajC/fQ*.Ej?OW{11&p", '~~Tfo_2n>55v@g:*$6AS~SRU9z!ZzC*oRF;95I}"v+[ … [truncated]
-         tp(tt[Et[4]] = Et[0], tt[-Et[8]] = [function() {
+     Nn(GN = {}, sN = ["Qh$&{.rKUKcS@+toq&^s/131fm5Y$d!`gx2OI4Td{*lKIJTa&xm1V1S2b", "Ph[1U:%MnZ", "Vh/RG|ZA|$7KQu!S^^Yv61V]s$g", "(9e6aG{:%Dza,/sE6DVlpNVIhK/aNc*N]^k", '[MTM8SS1KZ(CR=n|WhrX%vr(Lri:cc"I', "kwhzc+rK.8=_6gp<.@&zr^Tda8HD]>Q|+@8l[R]K*mxmQ7", "mL`%G>OkRr61XK.op||s)yzq", … [truncated]
+         var NN, nN, eN, tN = [function() {
```

#### 2694. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20080` → after: `L20767-L20768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20767-L20768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20767-L20768) · [Before (L20080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20080)

```diff
-         }], tt[Et[5]] = Et[11], tt[Et[6]] = []);
+         }];
+         Nn(NN = void 0, nN = []);
```

#### 2695. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20082` → after: `L20770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20770) · [Before (L20082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20082)

```diff
-           tp(tt[Et[5]] = Object, tt[Et[6]][Et[21]]("".__proto__.constructor.name))
+           Nn(NN = Object, nN[zN[19]]("".__proto__.constructor.name))
```

#### 2696. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20084-L20087` → after: `L20772-L20776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20772-L20776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20772-L20776) · [Before (L20084-L20087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20084-L20087)

```diff
-         tt: for (tt[Et[7]] = Et[0]; tt[Et[7]] < tt[-Et[8]][Et[4]]; tt[Et[7]]++) try {
-           for (tt[Et[5]] = tt[-Et[8]][tt[Et[7]]](), tt[Et[9]] = Et[0]; tt[Et[9]] < tt[Et[6]][Et[4]]; tt[Et[9]]++)
-             if (typeof tt[Et[5]][tt[Et[6]][tt[Et[9]]]] === Et[10]) continue tt;
-           return tt[Et[5]]
+         NN: for (eN = zN[1]; eN < tN[zN[13]]; eN++) try {
+           var ON;
+           for (NN = tN[eN](), ON = zN[1]; ON < nN[zN[13]]; ON++)
+             if (typeof NN[nN[ON]] === zN[14]) continue NN;
+           return NN
```

#### 2697. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20089-L20094` → after: `L20778-L20785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20778-L20785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20778-L20785) · [Before (L20089-L20094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20089-L20094)

```diff
-         return tt[Et[5]] || this
-       }() || {}, Xt = lt.TextDecoder, st = lt.Uint8Array, dt = lt.Um, Wt = lt.String || String, ut = lt.Array || Array, Pt = function(...tt) {
-         return tp(tt[Et[4]] = Et[0], tt[Et[22]] = new ut(Et[52]), tt[Et[23]] = Wt[Et[18]] || Wt.fromCharCode, tt[Et[12]] = []),
-           function(...pt) {
-             for (tp(pt[Et[4]] = Et[1], pt[Et[15]] = Et[11], pt[Et[6]] = Et[11], pt[Et[14]] = pt[Et[0]][Et[4]], tt[Et[12]][Et[4]] = Et[0]), pt[Et[13]] = Et[0]; pt[Et[13]] < pt[Et[14]];) tp(pt[Et[6]] = pt[Et[0]][pt[Et[13]]++], pt[Et[6]] <= Et[68] ? pt[Et[15]] = pt[Et[6]] : pt[Et[6] … [truncated]
-             return tt[Et[12]].join("")
+         return NN || this
+       }() || {}, oN = cN.TextDecoder, yN = cN.Uint8Array, CN = cN.Lr, MN = cN.String || String, DN = cN.Array || Array, pN = function() {
+         var NN, nN, eN = new DN(zN[38]);
+         return Nn(NN = MN[zN[16]] || MN.fromCharCode, nN = []),
+           function(tN) {
+             var ON, VN, uN, KN;
+             for (Nn(VN = void 0, uN = tN[zN[13]], nN[zN[13]] = zN[1]), KN = zN[1]; KN < uN;) Nn(VN = tN[KN++], VN <= zN[37] ? ON = VN : VN <= 223 ? ON = (31 & VN) << zN[9] | tN[KN++] & zN[15] : VN <= 239 ? ON = (15 & VN) << zN[18] | (tN[KN++] & zN[15]) << zN[9] | tN[KN++] & zN[15 … [truncated]
+             return nN.join("")
```

#### 2698. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20098-L20103` → after: `L20789-L20792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20789-L20792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20789-L20792) · [Before (L20098-L20103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20098-L20103)

```diff
-         return tt[Et[4]] = Et[1], typeof Ct[tt[Et[0]]] === Et[10] ? Ct[tt[Et[0]]] = function(tt) {
-           var pt, ht, Lt, Rt, At, bt, Ut;
-           for (tp(pt = "" + (tt || ""), ht = pt.length, Lt = [], Rt = Et[0], At = Et[0], bt = -Et[1]), Ut = Et[0]; Ut < ht; Ut++) {
-             var Gt = 'dpq79T>L`1#Aw5iBRe"z6HZ*W)C&:o]fO(PjVh,[n8DsN$rJ.E{~UkFv}X+M3?act%x0/u|_bKGQISmlYg@<4=2;y^!'.indexOf(pt[Ut]);
-             if (Gt !== -Et[1])
-               if (bt < Et[0]) bt = Gt;
+         return NN[zN[13]] = zN[2], typeof GN[NN[zN[1]]] === zN[14] ? GN[NN[zN[1]]] = function(...NN) {
+           for (Nn(NN[zN[13]] = zN[2], NN[zN[5]] = 'Tkq7bVUAeslmYKcrjDaEQZBhtIgpoHiCLXSNdWG`|P<fF;nuJORMz(&v_9*~8=^]2$w"x/@y3%164[,:!+>.}{5?0)#', NN[zN[0]] = "" + (NN[zN[1]] || ""), NN[-zN[4]] = NN[zN[0]].length, NN[zN[10]] = [], NN[zN[8]] = zN[1], NN[zN[9]] = zN[1], NN[zN[7]] = - … [truncated]
+             if (NN[zN[6]] = NN[zN[5]].indexOf(NN[zN[0]][NN[zN[3]]]), NN[zN[6]] !== -zN[2])
+               if (NN[zN[7]] < zN[1]) NN[zN[7]] = NN[zN[6]];
```

#### 2699. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20105` → after: `L20794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20794) · [Before (L20105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20105)

```diff
-                 tp(bt += Gt * Et[34], Rt |= bt << At, At += (bt & Et[35]) > Et[36] ? Et[37] : Et[38]);
+                 Nn(NN[zN[7]] += NN[zN[6]] * zN[25], NN[zN[8]] |= NN[zN[7]] << NN[zN[9]], NN[zN[9]] += (NN[zN[7]] & zN[26]) > zN[27] ? zN[28] : zN[29]);
```

#### 2700. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20107-L20110` → after: `L20796-L20809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20796-L20809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20796-L20809) · [Before (L20107-L20110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20107-L20110)

```diff
-                   tp(Lt.push(Rt & Et[3]), Rt >>= Et[2], At -= Et[2])
-                 } while (At > Et[19]);
-                 bt = -Et[1]
-               }
+                   Nn(NN[zN[10]].push(NN[zN[8]] & zN[12]), NN[zN[8]] >>= zN[11], NN[zN[9]] -= zN[11])
+                 } while (NN[zN[9]] > zN[17]);
+                 NN[zN[7]] = -zN[2]
+               } return NN[zN[7]] > -zN[2] && NN[zN[10]].push((NN[zN[8]] | NN[zN[7]] << NN[zN[9]]) & zN[12]), qN(NN[zN[10]])
+         }(sN[NN[zN[1]]]) : GN[NN[zN[1]]]
+       }(115) + "7" in AN && function(...NN) {
+         Nn(NN[zN[13]] = zN[1], NN[-zN[20]] = function(nN, eN) {
+           var tN, ON = [];
+           return Nn(tN = nN.length, nN.sort(((NN, nN) => NN - nN)), NN[-zN[2]](ON, [], zN[1], tN, nN, eN)), ON
+         }, NN[-zN[2]] = function(nN, eN, tN, ON, VN, uN) {
+           var KN, HN = null;
+           if (!(uN < zN[1])) {
+             if (uN === zN[1]) return nN.push(eN);
+             for (KN = tN; KN < ON && !(VN[KN] > uN); KN++) KN > tN && VN[KN] === VN[KN - zN[2]] || Nn(HN = Array.from(eN), HN.push(VN[KN]), NN[-zN[2]](nN, HN, KN + zN[2], ON, VN, uN - VN[KN]))
```

#### 2701. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20112-L20132` → after: `L20811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20811) · [Before (L20112-L20132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20112-L20132)

```diff
-           return bt > -Et[1] && Lt.push((Rt | bt << At) & Et[3]), St(Lt)
-         }(jt[tt[Et[0]]]) : Ct[tt[Et[0]]]
-       }(116) + "s" in Jt && function(...tt) {
-         tp(tt[Et[4]] = Et[0], tt[Et[29]] = function(...pt) {
-           return tp(pt[Et[4]] = Et[1], pt[-Et[24]] = []), (pt[Et[0]] === Et[1] || pt[Et[0]] >= Et[9]) && tt[Et[25]](pt[-Et[24]], [], pt[Et[0]], Et[0]), pt[-Et[24]]
-         }, tt[Et[25]] = function(...pt) {
-           for (pt[Et[4]] = Et[9], pt[Et[26]] = pt[Et[14]]; pt[Et[26]] < pt[Et[6]]; pt[Et[26]]++) {
-             if (pt[Et[1]].length !== pt[Et[26]]) return;
-             for (pt[Et[27]] = Et[0]; pt[Et[27]] < pt[Et[6]]; pt[Et[27]]++) tt[Et[6]](pt[Et[1]], [pt[Et[26]], pt[Et[27]]]) && (tp(pt[Et[1]].push([pt[Et[26]], pt[Et[27]]]), tt[Et[25]](pt[Et[0]], pt[Et[1]], pt[Et[6]], pt[Et[26]] + Et[1])), pt[Et[1]].length === pt[Et[6]] && pt[Et[0]] … [truncated]
-           }
-         }, tt[Et[28]] = function(...tt) {
-           for (tp(tt[Et[4]] = Et[1], tt[-Et[31]] = [], tt[Et[29]] = tt[Et[0]].length), tt[-Et[30]] = Et[0]; tt[-Et[30]] < tt[Et[29]]; tt[-Et[30]]++)
-             for (tt[-Et[31]][tt[-Et[30]]] = "", tt[Et[32]] = Et[0]; tt[Et[32]] < tt[Et[29]]; tt[Et[32]]++) tt[-Et[31]][tt[-Et[30]]] += tt[Et[0]][tt[-Et[30]]][Et[1]] === tt[Et[32]] ? Et[81] : Et[82];
-           return tt[-Et[31]]
-         }, tt[Et[6]] = function(...tt) {
-           for (tp(tt[Et[4]] = Et[6], tt[Et[6]] = tt[Et[0]].length), tt[Et[29]] = Et[0]; tt[Et[29]] < tt[Et[6]]; tt[Et[29]]++) {
- ... (5 more removed lines; see GitHub link above)
+         }, console.log(NN[-zN[20]]))
```

#### 2702. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20134-L20168` → after: `L20813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20813) · [Before (L20134-L20168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20134-L20168)

```diff
-         if ([][Et[4]] = Et[0], function(...tt) {
-             return tt[Et[4]] = Et[1], typeof Ct[tt[Et[0]]] === Et[10] ? Ct[tt[Et[0]]] = function(...tt) {
-               for (tp(tt[Et[4]] = Et[1], tt[Et[78]] = '^1WuRE:D(#GUxd<?b{h2gLi}_jJKn`09H/Tz!m=ftXOcqr"w&vVIC>s.N*B4Qp7a@$68oA~+PyYF|MkS)[le,35]%;Z', tt[Et[29]] = "" + (tt[Et[0]] || ""), tt[Et[14]] = tt[Et[29]].length, tt[Et[7]] = [], tt[Et[43]] = Et[0], tt[-Et[79]] = Et[0], tt[Et … [truncated]
-                 if (tt[Et[41]] = tt[Et[78]].indexOf(tt[Et[29]][tt[Et[77]]]), tt[Et[41]] !== -Et[1])
-                   if (tt[Et[19]] < Et[0]) tt[Et[19]] = tt[Et[41]];
-                   else {
-                     tp(tt[Et[19]] += tt[Et[41]] * Et[34], tt[Et[43]] |= tt[Et[19]] << tt[-Et[79]], tt[-Et[79]] += (tt[Et[19]] & Et[35]) > Et[36] ? Et[37] : Et[38]);
-                     do {
-                       tp(tt[Et[7]].push(tt[Et[43]] & Et[3]), tt[Et[43]] >>= Et[2], tt[-Et[79]] -= Et[2])
-                     } while (tt[-Et[79]] > Et[19]);
-                     tt[Et[19]] = -Et[1]
-                   } return tt[Et[19]] > -Et[1] && tt[Et[7]].push((tt[Et[43]] | tt[Et[19]] << tt[-Et[79]]) & Et[3]), St(tt[Et[7]])
-             }(jt[tt[Et[0]]]) : Ct[tt[Et[0]]]
-           }(134) in Jt && function(...tt) {
-             tp(tt[Et[4]] = Et[0], tt[Et[15]] = function(...pt) {
-               return tp(pt[Et[4]] = Et[1], pt[Et[15]] = []), (pt[Et[0]] === Et[1] || pt[Et[0]] >= Et[9]) && tt[Et[29]](pt[Et[15]], [], pt[Et[0]], Et[0]), pt[Et[15]]
- ... (19 more removed lines; see GitHub link above)
+         if (zN[39]) {
```

#### 2703. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20170-L20172` → after: `L20815-L20817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20815-L20817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20815-L20817) · [Before (L20170-L20172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20170-L20172)

```diff
-             for (tp(tt[Et[4]] = Et[1], tt[Et[15]] = 'XdHLVeUCYKObsDNtMSlnPGAafoRWmErBgpcFQ*$3h`Ti_JZ7/>j"5Ik?=z<~|:(%^x1}0u&@]y6)!.v+[#9{;8,w24q', tt[-Et[26]] = "" + (tt[Et[0]] || ""), tt[-Et[84]] = tt[-Et[26]].length, tt[Et[9]] = [], tt[Et[43]] = Et[0], tt[Et[17]] = Et[0], tt[Et … [truncated]
-               if (tt[-Et[13]] = tt[Et[15]].indexOf(tt[-Et[26]][tt[Et[8]]]), tt[-Et[13]] !== -Et[1])
-                 if (tt[Et[32]] < Et[0]) tt[Et[32]] = tt[-Et[13]];
+             for (Nn(NN[zN[13]] = zN[2], NN[zN[5]] = '8HNLpmq:h$cv[=D!U7OgeZBfTsIji#".u%x4tn*AX0_5Qd&M@rC]GzV?JE`ySF3|2/Wko6RP<{Y^~,bw;1>(+K}9la)', NN[zN[21]] = "" + (NN[zN[1]] || ""), NN[zN[23]] = NN[zN[21]].length, NN[-zN[30]] = [], NN[zN[8]] = zN[1], NN[zN[9]] = zN[1], NN[zN[17 … [truncated]
+               if (NN[zN[24]] = NN[zN[5]].indexOf(NN[zN[21]][NN[-zN[22]]]), NN[zN[24]] !== -zN[2])
+                 if (NN[zN[17]] < zN[1]) NN[zN[17]] = NN[zN[24]];
```

#### 2704. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20174` → after: `L20819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20819) · [Before (L20174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20174)

```diff
-                   tp(tt[Et[32]] += tt[-Et[13]] * Et[34], tt[Et[43]] |= tt[Et[32]] << tt[Et[17]], tt[Et[17]] += (tt[Et[32]] & Et[35]) > Et[36] ? Et[37] : Et[38]);
+                   Nn(NN[zN[17]] += NN[zN[24]] * zN[25], NN[zN[8]] |= NN[zN[17]] << NN[zN[9]], NN[zN[9]] += (NN[zN[17]] & zN[26]) > zN[27] ? zN[28] : zN[29]);
```

#### 2705. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20176-L20179` → after: `L20821-L20824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20821-L20824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20821-L20824) · [Before (L20176-L20179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20176-L20179)

```diff
-                     tp(tt[Et[9]].push(tt[Et[43]] & Et[3]), tt[Et[43]] >>= Et[2], tt[Et[17]] -= Et[2])
-                   } while (tt[Et[17]] > Et[19]);
-                   tt[Et[32]] = -Et[1]
-                 } return tt[Et[32]] > -Et[1] && tt[Et[9]].push((tt[Et[43]] | tt[Et[32]] << tt[Et[17]]) & Et[3]), St(tt[Et[9]])
+                     Nn(NN[-zN[30]].push(NN[zN[8]] & zN[12]), NN[zN[8]] >>= zN[11], NN[zN[9]] -= zN[11])
+                   } while (NN[zN[9]] > zN[17]);
+                   NN[zN[17]] = -zN[2]
+                 } return NN[zN[17]] > -zN[2] && NN[-zN[30]].push((NN[zN[8]] | NN[zN[17]] << NN[zN[9]]) & zN[12]), qN(NN[-zN[30]])
```

#### 2706. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20183` → after: `L20828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20828) · [Before (L20183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20183)

```diff
-             return pt[Et[4]] = Et[1], typeof Ct[pt[Et[0]]] === Et[10] ? Ct[pt[Et[0]]] = tt(jt[pt[Et[0]]]) : Ct[pt[Et[0]]]
+             return nN[zN[13]] = zN[2], typeof GN[nN[zN[1]]] === zN[14] ? GN[nN[zN[1]]] = NN(sN[nN[zN[1]]]) : GN[nN[zN[1]]]
```

#### 2707. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20187-L20245` → after: `L20832-L20848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20832-L20848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20832-L20848) · [Before (L20187-L20245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20187-L20245)

```diff
-             function pt(...tt) {
-               return tt[Et[4]] = Et[1], typeof Ct[tt[Et[0]]] === Et[10] ? Ct[tt[Et[0]]] = function(tt) {
-                 var pt, ht, Lt, Rt, At, bt, Ut;
-                 for (tp(pt = "" + (tt || ""), ht = pt.length, Lt = [], Rt = Et[0], At = Et[0], bt = -Et[1]), Ut = Et[0]; Ut < ht; Ut++) {
-                   var Gt = 'W1b%i!4mM|kqxe28+#=tHwj)zB6A@DGYFEs/"_g3cd}OnhU9f&:S>,;5]*.op`PZ^VuTILNay?0rJ{l7[C<KQRv~($X'.indexOf(pt[Ut]);
-                   if (Gt !== -Et[1])
-                     if (bt < Et[0]) bt = Gt;
-                     else {
-                       tp(bt += Gt * Et[34], Rt |= bt << At, At += (bt & Et[35]) > Et[36] ? Et[37] : Et[38]);
-                       do {
-                         tp(Lt.push(Rt & Et[3]), Rt >>= Et[2], At -= Et[2])
-                       } while (At > Et[19]);
-                       bt = -Et[1]
-                     }
-                 }
-                 return bt > -Et[1] && Lt.push((Rt | bt << At) & Et[3]), St(Lt)
- ... (43 more removed lines; see GitHub link above)
+             Nn(NN[zN[13]] = zN[1], NN[zN[5]] = function(NN) {
+               var nN, eN, tN, ON, VN, uN, KN, HN, FN, fN, rN = NN.length;
+               if (rN < zN[0]) return zN[1];
+               if (Nn(nN = Math.max(...NN), eN = Math.min(...NN)), nN === eN) return zN[1];
+               for (Nn(tN = Array(rN - zN[2]).fill(Number.MAX_SAFE_INTEGER), ON = Array(rN - zN[2]).fill(Number.MIN_SAFE_INTEGER), VN = Math.ceil((nN - eN) / (rN - zN[2])), uN = zN[1]), KN = zN[1]; KN < rN; KN++) NN[KN] !== eN && NN[KN] !== nN && Nn(uN = Math.floor((NN[KN] - eN) / … [truncated]
+               for (Nn(HN = Number.MIN_SAFE_INTEGER, FN = eN), fN = zN[1]; fN < rN - zN[2]; fN++) tN[fN] === Number.MAX_SAFE_INTEGER && ON[fN] === Number.MIN_SAFE_INTEGER || Nn(HN = Math.max(HN, tN[fN] - FN), FN = ON[fN]);
+               return HN = Math.max(HN, nN - FN)
+             }, console.log(NN[zN[5]]))
+           }
+           nN(116) in AN && eN();
+           let tN = zN[40];
+           Nn(setInterval((() => {
+             if (!tN && (0, hN[zN[7]])()) {
+               function NN(...NN) {
+                 for (Nn(NN[zN[13]] = zN[2], NN[zN[2]] = 'JMAl%koBbjtTZUnNpY6:a=3hO0/CDd)5~>w,*X&Ky+L}1|@msiIVEqz;7^"`SvreF]xG<gcQHfPRu{[8_.2$!(49#?W', NN[zN[21]] = "" + (NN[zN[1]] || ""), NN[-zN[31]] = NN[zN[21]].length, NN[-zN[36]] = [], NN[zN[34]] = zN[1], NN[zN[35]] = zN[1], N … [truncated]
+                   if (NN[zN[32]] = NN[zN[2]].indexOf(NN[zN[21]][NN[zN[11]]]), NN[zN[32]] !== -zN[2])
+ ... (1 more added lines; see GitHub link above)
```

#### 2708. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20247` → after: `L20850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20850) · [Before (L20247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20247)

```diff
-                       tp(bt += Gt * Et[34], Rt |= bt << At, At += (bt & Et[35]) > Et[36] ? Et[37] : Et[38]);
+                       Nn(NN[-zN[33]] += NN[zN[32]] * zN[25], NN[zN[34]] |= NN[-zN[33]] << NN[zN[35]], NN[zN[35]] += (NN[-zN[33]] & zN[26]) > zN[27] ? zN[28] : zN[29]);
```

#### 2709. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20249-L20254` → after: `L20852-L20855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20852-L20855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20852-L20855) · [Before (L20249-L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20249-L20254)

```diff
-                         tp(Lt.push(Rt & Et[3]), Rt >>= Et[2], At -= Et[2])
-                       } while (At > Et[19]);
-                       bt = -Et[1]
-                     }
-                 }
-                 return bt > -Et[1] && Lt.push((Rt | bt << At) & Et[3]), St(Lt)
+                         Nn(NN[-zN[36]].push(NN[zN[34]] & zN[12]), NN[zN[34]] >>= zN[11], NN[zN[35]] -= zN[11])
+                       } while (NN[zN[35]] > zN[17]);
+                       NN[-zN[33]] = -zN[2]
+                     } return NN[-zN[33]] > -zN[2] && NN[-zN[36]].push((NN[zN[34]] | NN[-zN[33]] << NN[zN[35]]) & zN[12]), qN(NN[-zN[36]])
```

#### 2710. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20257-L20258` → after: `L20858-L20859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20858-L20859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20858-L20859) · [Before (L20257-L20258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20257-L20258)

```diff
-               function ht(tt) {
-                 return typeof Ct[tt] === Et[10] ? Ct[tt] = pt(jt[tt]) : Ct[tt]
+               function nN(...nN) {
+                 return nN[zN[13]] = zN[2], typeof GN[nN[zN[1]]] === zN[14] ? GN[nN[zN[1]]] = NN(sN[nN[zN[1]]]) : GN[nN[zN[1]]]
```

#### 2711. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20261-L20266` → after: `L20862-L20867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20862-L20867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20862-L20867) · [Before (L20261-L20266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20261-L20266)

```diff
-                 13: ht(139) + ht(140),
-                 [ht(141) + ht(142)]: ht(143) + ht(144),
-                 [ht(145)]: ht(146) + ht(147),
-                 [ht(Et[22])]: ht(149) + "l",
-                 [ht(150) + ht(151) + "m"]: ht(152) + ht(153),
-                 [ht(154) + ht(155)]: ht(156) + "p8"
+                 13: nN(117) + nN(118),
+                 [nN(119) + nN(120)]: nN(121) + nN(122),
+                 [nN(123)]: nN(124) + nN(125),
+                 [nN(126)]: nN(zN[37]) + "l",
+                 [nN(zN[38]) + nN(129) + "m"]: nN(130) + nN(131),
+                 [nN(132) + nN(133)]: nN(134) + "p8"
```

#### 2712. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20268` → after: `L20869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20869) · [Before (L20268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20268)

```diff
-               tp(Lt = Et[83], (0, qt[ht(157)])(ot.Ii, Rt))
+               Nn(tN = zN[39], (0, RN[nN(135)])(XN.Mi, eN))
```

#### 2713. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20270-L20271` → after: `L20871-L20872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20871-L20872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20871-L20872) · [Before (L20270-L20271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20270-L20271)

```diff
-           }), 16436), (0, qt[pt(158) + pt(159)])((() => {
-             Lt = Et[33]
+           }), 16173), (0, RN[nN(136) + nN(137)])((() => {
+             tN = zN[40]
```

#### 2714. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20275` → after: `L20876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20876) · [Before (L20275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20275)

```diff
-     var pp = ht(723);
+     var nn = eN(742);
```

#### 2715. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20398` → after: `L20999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L20999) · [Before (L20398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20398)

```diff
-     class Lp extends rt.e {
+     class tn extends BN.c {
```

#### 2716. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20400` → after: `L21001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21001) · [Before (L20400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20400)

```diff
-         if (super(tt), tt.lifeformType !== Rp) throw new Error(`NPC Meshes are not supported for lifeform type "${tt.lifeformType}"`)
+         if (super(NN), NN.lifeformType !== On) throw new Error(`NPC Meshes are not supported for lifeform type "${NN.lifeformType}"`)
```

#### 2717. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20403` → after: `L21004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21004) · [Before (L20403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20403)

```diff
-         const Lt = (0, it.d)().Wm.QJ.getEntityId(tt),
+         const tN = (0, hN.g)().Ir.Fq.getEntityId(NN),
```

#### 2718. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20424` → after: `L21025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21025) · [Before (L20424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20424)

```diff
-               bt.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "wool", tt)
+               uN.d[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "wool", NN)
```

#### 2719. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20432` → after: `L21033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21033) · [Before (L20432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20432)

```diff
-               bt.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "saddle", tt)
+               uN.d[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "saddle", NN)
```

#### 2720. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20440` → after: `L21041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21041) · [Before (L20440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20440)

```diff
-               bt.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "antlers", tt)
+               uN.d[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "antlers", NN)
```

#### 2721. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20449` → after: `L21050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21050) · [Before (L20449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20449)

```diff
-             super.onChangeClient(tt, pt), "ownerDbId" === tt && this.setCollarVisible(!(0, pp.I)(pt))
+             super.onChangeClient(NN, nN), "ownerDbId" === NN && this.setCollarVisible(!(0, nn.G)(nN))
```

#### 2722. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20452` → after: `L21053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21053) · [Before (L20452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20452)

```diff
-             bt.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "collar", tt)
+             uN.d[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "collar", NN)
```

#### 2723. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20457` → after: `L21058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21058) · [Before (L20457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20457)

```diff
-         Player: rt.e,
+         Player: BN.c,
```

#### 2724. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20460` → after: `L21061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21061) · [Before (L20460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20460)

```diff
-       Gp = Object.fromEntries(Object.entries(Lt.e).map((tt => {
+       Hn = Object.fromEntries(Object.entries(tN.d).map((NN => {
```

#### 2725. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20463-L20464` → after: `L21064-L21065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21064-L21065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21064-L21065) · [Before (L20463-L20464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20463-L20464)

```diff
-         const At = (0, Rt.h)(ht),
-           bt = null !== (pt = Up[ht]) && void 0 !== pt ? pt : zt,
+         const VN = (0, ON.f)(eN),
+           uN = null !== (nN = Kn[eN]) && void 0 !== nN ? nN : WN,
```

#### 2726. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20478` → after: `L21079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21079) · [Before (L20478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20478)

```diff
-                 atlas: null === tt.atlasTexture ? Nt.b.getArmourAtlas() : Nt.b.getTexture(tt.atlasTexture, wt.g.LIFEFORM_ATLAS).url,
+                 atlas: null === NN.atlasTexture ? lN.c.getArmourAtlas() : lN.c.getTexture(NN.atlasTexture, xN.f.LIFEFORM_ATLAS).url,
```

#### 2727. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20487` → after: `L21088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21088) · [Before (L20487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20487)

```diff
-           wk: bp[Lt.handler],
+           Ef: un[tN.handler],
```

#### 2728. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20493` → after: `L21094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21094) · [Before (L20493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20493)

```diff
-   42307: (tt, pt, ht) => {
+   42308: (NN, nN, eN) => {
```

#### 2729. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20495` → after: `L21096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21096) · [Before (L20495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20495)

```diff
-       e: () => Rt
+       c: () => ON
```

#### 2730. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20497` → after: `L21098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21098) · [Before (L20497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20497)

```diff
-     var Lt = ht(41316);
+     var tN = eN(41344);
```

#### 2731. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20500` → after: `L21101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21101) · [Before (L20500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20500)

```diff
-       return null !== pt && void 0 !== pt ? pt : Lt.c[tt]
+       return null !== nN && void 0 !== nN ? nN : tN.e[NN]
```

#### 2732. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20503` → after: `L21104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21104) · [Before (L20503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20503)

```diff
-   42316: (tt, pt, ht) => {
+   42312: (NN, nN, eN) => {
```

#### 2733. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20514` → after: `L21115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21115) · [Before (L20514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20514)

```diff
-   41448: (tt, pt, ht) => {
+   41506: (NN, nN, eN) => {
```

#### 2734. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20516-L20519` → after: `L21117-L21120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21117-L21120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21117-L21120) · [Before (L20516-L20519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20516-L20519)

```diff
-       d: () => it,
-       g: () => Ot,
-       i: () => ot,
-       l: () => Kt
+       e: () => hN,
+       h: () => LN,
+       k: () => XN,
+       n: () => TN
```

#### 2735. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20521-L20530` → after: `L21122-L21131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21122-L21131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21122-L21131) · [Before (L20521-L20530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20521-L20530)

```diff
-     var Lt = ht(41376),
-       Rt = ht(41501),
-       At = ht(41470),
-       bt = ht(2945),
-       Ut = ht(41455),
-       Gt = ht(41465),
-       et = ht(41301),
-       kt = ht(37652),
-       mt = ht(2213),
-       Tt = ht(4455);
+     var tN = eN(41416),
+       ON = eN(41553),
+       VN = eN(41524),
+       uN = eN(3064),
+       KN = eN(41509),
+       HN = eN(41516),
+       FN = eN(41325),
+       fN = eN(37635),
+       rN = eN(2190),
+       dN = eN(4543);
```

#### 2736. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20535` → after: `L21136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21136) · [Before (L20535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20535)

```diff
-         keepTransforms: (0, bt.s)(tt),
+         keepTransforms: (0, uN.u)(NN),
```

#### 2737. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20543` → after: `L21144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21144) · [Before (L20543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20543)

```diff
-       return rt.get((0, et.h)(tt, pt))
+       return BN.get((0, FN.l)(NN, nN))
```

#### 2738. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20547` → after: `L21148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21148) · [Before (L20547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20547)

```diff
-       return ft.has((0, et.h)(tt, pt))
+       return jN.has((0, FN.l)(NN, nN))
```

#### 2739. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20552` → after: `L21153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21153) · [Before (L20552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20552)

```diff
-       const Ot = (0, et.h)(pt, ht),
+       const LN = (0, FN.l)(nN, eN),
```

#### 2740. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20556` → after: `L21157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21157) · [Before (L20556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20556)

```diff
-         const Kt = await (0, et.i)(pt, tt.Wm.bK).catch((tt => {
+         const TN = await (0, FN.m)(nN, NN.Ir.VT).catch((NN => {
```

#### 2741. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20558` → after: `L21159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21159) · [Before (L20558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20558)

```diff
-               return tt instanceof kt.r ? 0 === tt.status || tt.status >= 500 || qt.includes(tt.status) : (0, mt.d)(tt) || (0, Tt.f)(tt)
+               return NN instanceof fN.p ? 0 === NN.status || NN.status >= 500 || RN.includes(NN.status) : (0, rN.d)(NN) || (0, dN.f)(NN)
```

#### 2742. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20561-L20562` → after: `L21162-L21163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21162-L21163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21162-L21163) · [Before (L20561-L20562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20561-L20562)

```diff
-           it = (0, et.f)(null !== ht && void 0 !== ht ? ht : pt, tt.Wm.bK, (pt => {
-             (0, Lt.m)(pt, Gt.b), (0, At.c)(pt, tt.Wm), (0, Ut.d)(pt), (0, Lt.H)(pt)
+           hN = (0, FN.h)(null !== eN && void 0 !== eN ? eN : nN, NN.Ir.VT, (nN => {
+             (0, tN.r)(nN, HN.e), (0, VN.e)(nN, NN.Ir), (0, KN.b)(nN), (0, tN.O)(nN)
```

#### 2743. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20564` → after: `L21165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21165) · [Before (L20564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20564)

```diff
-         (0, et.k)(Kt, it, {
+         (0, FN.n)(TN, hN, {
```

#### 2744. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20568` → after: `L21169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21169) · [Before (L20568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20568)

```diff
-             (0, Rt.h)(tt) || tt.bJ().xJ(tt)
+             (0, ON.g)(NN) || NN.UW().Qq(NN)
```

#### 2745. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20577` → after: `L21178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21178) · [Before (L20577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20577)

```diff
-   41301: (tt, pt, ht) => {
+   41325: (NN, nN, eN) => {
```

#### 2746. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20579-L20580` → after: `L21180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21180) · [Before (L20579-L20580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20579-L20580)

```diff
-       b: () => Yt,
-       f: () => ot,
+       d: () => JN,
```

#### 2747. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20582-L20585` → after: `L21182-L21186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21182-L21186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21182-L21186) · [Before (L20582-L20585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20582-L20585)

```diff
-       i: () => Kt,
-       k: () => It,
-       o: () => qt,
-       s: () => Bt
+       l: () => jN,
+       m: () => TN,
+       n: () => YN,
+       r: () => RN,
+       v: () => iN
```

#### 2748. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20587-L20598` → after: `L21188-L21199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21188-L21199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21188-L21199) · [Before (L20587-L20598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20587-L20598)

```diff
-     var Lt = ht(41307),
-       Rt = ht(41318),
-       At = ht(41327),
-       bt = ht(41323),
-       Ut = ht(41388),
-       Gt = ht(41376),
-       et = ht(41430),
-       kt = ht(40945),
-       mt = ht(41223),
-       Tt = ht(41332),
-       Ot = ht(41362);
-     ht(41419);
+     var tN = eN(41334),
+       ON = eN(41349),
+       VN = eN(41361),
+       uN = eN(41356),
+       KN = eN(41437),
+       HN = eN(41416),
+       FN = eN(41488),
+       fN = eN(40982),
+       rN = eN(41252),
+       dN = eN(41373),
+       LN = eN(41401);
+     eN(41469);
```

#### 2749. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20600` → after: `L21201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21201) · [Before (L20600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20600)

```diff
-     var rt = ht(41422);
+     var BN = eN(41471);
```

#### 2750. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20603` → after: `L21204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21204) · [Before (L20603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20603)

```diff
-       return pt ? `${tt}|${pt}` : tt
+       return nN ? `${NN}|${nN}` : NN
```

#### 2751. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20607` → after: `L21208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21208) · [Before (L20607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20607)

```diff
-       const ht = (0, Lt.r)("Player", `${tt}.glb`).replace("model/gltf-binary;", "");
+       const eN = (0, tN.m)("Player", `${NN}.glb`).replace("model/gltf-binary;", "");
```

#### 2752. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20614` → after: `L21215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21215) · [Before (L20614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20614)

```diff
-       tt.position.Eht(0), tt.rotation = mt.ar.Zero(), tt.sm.Eht(1), tt.WJ();
+       NN.position.QeN(0), NN.rotation = rN.AB.Zero(), NN.pr.QeN(1), NN.bq();
```

#### 2753. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20621` → after: `L21222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21222) · [Before (L20621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20621)

```diff
-         tt.position.Eht(0), tt.rotationQuaternion ? tt.rotationQuaternion.set(0, 0, 0, 1) : tt.rotation.Eht(0), tt.sm.Eht(1), tt.WJ();
+         NN.position.QeN(0), NN.rotationQuaternion ? NN.rotationQuaternion.set(0, 0, 0, 1) : NN.rotation.QeN(0), NN.pr.QeN(1), NN.bq();
```

#### 2754. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20629-L20631` → after: `L21230-L21232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21230-L21232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21230-L21232) · [Before (L20629-L20631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20629-L20631)

```diff
-       return (0, Ot.e)({
-         name: `${tt}Attachment`,
-         bK: pt,
+       return (0, LN.c)({
+         name: `${NN}Attachment`,
+         VT: nN,
```

#### 2755. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20634` → after: `L21235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21235) · [Before (L20634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20634)

```diff
-           transparencyMode: bt.b.MATERIAL_ALPHATEST,
+           transparencyMode: uN.e.MATERIAL_ALPHATEST,
```

#### 2756. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20637` → after: `L21238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21238) · [Before (L20637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20637)

```diff
-             url: (0, Lt.r)("Player", `${tt}.png`),
+             url: (0, tN.m)("Player", `${NN}.png`),
```

#### 2757. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20640` → after: `L21241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21241) · [Before (L20640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20640)

```diff
-             samplingMode: Ut.g.nearestNearestMipLinear,
+             samplingMode: KN.e.nearestNearestMipLinear,
```

#### 2758. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20649` → after: `L21250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21250) · [Before (L20649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20649)

```diff
-           (0, Gt.m)(pt, Tt.b);
+           (0, HN.r)(nN, dN.e);
```

#### 2759. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20652-L20653` → after: `L21253-L21254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21253-L21254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21253-L21254) · [Before (L20652-L20653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20652-L20653)

```diff
-             const tt = (0, et.d)(Lt);
-             0, (0, Gt.m)(pt, et.c, tt)
+             const NN = (0, FN.e)(tN);
+             0, (0, HN.r)(nN, FN.c, NN)
```

#### 2760. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20667` → after: `L21268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21268) · [Before (L20667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20667)

```diff
-         if (Ut.getVerticesData("uv")) Ut.material = pt, (0, Rt.s)(Ut) || (0, Rt.D)(Ut, 1 / 512), Qt(Ut), Ut.sideOrientation = null !== ht && void 0 !== ht && ht.backFaceCulling ? bt.b.ClockWiseSideOrientation : bt.b.CounterClockWiseSideOrientation, null === ht || void 0 === ht || … [truncated]
+         if (KN.getVerticesData("uv")) KN.material = nN, (0, ON.s)(KN) || (0, ON.A)(KN, 1 / 512), gN(KN), KN.sideOrientation = null !== eN && void 0 !== eN && eN.backFaceCulling ? uN.e.ClockWiseSideOrientation : uN.e.CounterClockWiseSideOrientation, null === eN || void 0 === eN || … [truncated]
```

#### 2761. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20673` → after: `L21274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21274) · [Before (L20673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20673)

```diff
-       tt.I9("aHueColour", 4), tt.R6.aHueColour = new At.d(0, 0, 0, 0)
+       NN.f_("aHueColour", 4), NN.r_.aHueColour = new VN.c(0, 0, 0, 0)
```

#### 2762. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20684-L20685` → after: `L21285-L21286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21285-L21286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21285-L21286) · [Before (L20684-L20685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20684-L20685)

```diff
-       const ht = pt ? new At.d(pt[0] / 255, pt[1] / 255, pt[2] / 255, 1) : new At.d(0, 0, 0, 0);
-       for (const Lt of [tt, ...tt.getChildMeshes()]) Lt.R6 && (Lt.R6.aHueColour = ht)
+       const eN = nN ? new VN.c(nN[0] / 255, nN[1] / 255, nN[2] / 255, 1) : new VN.c(0, 0, 0, 0);
+       for (const tN of [NN, ...NN.getChildMeshes()]) tN.r_ && (tN.r_.aHueColour = eN)
```

#### 2763. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20688` → after: `L21289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21289) · [Before (L20688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20688)

```diff
-   41307: (tt, pt, ht) => {
+   41334: (NN, nN, eN) => {
```

#### 2764. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20690-L20696` → after: `L21291-L21297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21291-L21297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21291-L21297) · [Before (L20690-L20696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20690-L20696)

```diff
-       b: () => Ot,
-       f: () => Tt,
-       j: () => Gt,
-       n: () => rt,
-       r: () => Ut,
-       s: () => ft,
-       v: () => et,
+       e: () => LN,
+       g: () => dN,
+       h: () => HN,
+       i: () => BN,
+       m: () => KN,
+       q: () => jN,
+       t: () => FN,
```

#### 2765. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20699-L20702` → after: `L21300-L21303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21300-L21303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21300-L21303) · [Before (L20699-L20702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20699-L20702)

```diff
-     var Lt = ht(26),
-       Rt = ht(41316),
-       At = ht(40324),
-       bt = ht(3028);
+     var tN = eN(27),
+       ON = eN(41344),
+       VN = eN(40340),
+       uN = eN(3125);
```

#### 2766. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20705` → after: `L21306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21306) · [Before (L20705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20705)

```diff
-       return ht(41311)(`./${tt}/${pt}`)
+       return eN(41338)(`./${NN}/${nN}`)
```

#### 2767. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20714` → after: `L21315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21315) · [Before (L20714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20714)

```diff
-       const At = Lt.m.subscribe(`otherEntitySettingsClientifiedEId|${pt}|multilineTextBox`, (ht => {
+       const VN = tN.k.subscribe(`otherEntitySettingsClientifiedEId|${nN}|multilineTextBox`, (eN => {
```

#### 2768. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20717` → after: `L21318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21318) · [Before (L20717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20717)

```diff
-       return kt(tt, pt, null === (ht = tt.ti[tt.LJ]) || void 0 === ht || null === (Rt = ht[pt]) || void 0 === Rt ? void 0 : Rt.multilineTextBox), At
+       return fN(NN, nN, null === (eN = NN.WT[NN.cW]) || void 0 === eN || null === (ON = eN[nN]) || void 0 === ON ? void 0 : ON.multilineTextBox), VN
```

#### 2769. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20721-L20722` → after: `L21322-L21323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21322-L21323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21322-L21323) · [Before (L20721-L20722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20721-L20722)

```diff
-       const Lt = tt.fC.TRt(pt, "entityMultilineTextBox");
-       null === ht || void 0 === ht ? Lt && tt.fC.B5(pt, "entityMultilineTextBox") : Lt || tt.fC.Y5(pt, "entityMultilineTextBox")
+       const tN = NN.pG.uON(nN, "entityMultilineTextBox");
+       null === eN || void 0 === eN ? tN && NN.pG.N_(nN, "entityMultilineTextBox") : tN || NN.pG.K8(nN, "entityMultilineTextBox")
```

#### 2770. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20727` → after: `L21328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21328) · [Before (L20727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20727)

```diff
-         At = tt.fC.getState(pt, "meshRotation");
+         VN = NN.pG.getState(nN, "meshRotation");
```

#### 2771. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20732-L20735` → after: `L21333-L21336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21333-L21336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21333-L21336) · [Before (L20732-L20735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20732-L20735)

```diff
-       const pt = (0, bt.d)();
-       if (pt.ti[pt.LJ][tt]) return;
-       const ht = (0, At.b)(tt);
-       pt.ti[pt.LJ][tt] = {}, pt.ti[pt.LJ][ht] = {}, pt.ti[pt.fS][tt] = {}, pt.ti[pt.fS][ht] = {}
+       const nN = (0, uN.g)();
+       if (nN.WT[nN.cW][NN]) return;
+       const eN = (0, VN.c)(NN);
+       nN.WT[nN.cW][NN] = {}, nN.WT[nN.cW][eN] = {}, nN.WT[nN.wW][NN] = {}, nN.WT[nN.wW][eN] = {}
```

#### 2772. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20739-L20741` → after: `L21340-L21342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21340-L21342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21340-L21342) · [Before (L20739-L20741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20739-L20741)

```diff
-       const Lt = (0, bt.d)(),
-         Rt = (0, At.b)(tt);
-       Lt.ti[Lt.LJ][tt][pt] = ht, Lt.ti[Lt.LJ][Rt][pt] = ht, Lt.ti[Lt.fS][tt][pt] = ht, Lt.ti[Lt.fS][Rt][pt] = ht, rt(tt, pt, ht)
+       const tN = (0, uN.g)(),
+         ON = (0, VN.c)(NN);
+       tN.WT[tN.cW][NN][nN] = eN, tN.WT[tN.cW][ON][nN] = eN, tN.WT[tN.wW][NN][nN] = eN, tN.WT[tN.wW][ON][nN] = eN, BN(NN, nN, eN)
```

#### 2773. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20745-L20747` → after: `L21346-L21348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21346-L21348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21346-L21348) · [Before (L20745-L20747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20745-L20747)

```diff
-       const bt = void 0 === ht ? Rt.c[pt] : ht,
-         Ut = (0, At.b)(tt);
-       Lt.m.bm(`otherEntitySettings|${pt}`, {
+       const uN = void 0 === eN ? ON.e[nN] : eN,
+         KN = (0, VN.c)(NN);
+       tN.k.dr(`otherEntitySettings|${nN}`, {
```

#### 2774. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20750` → after: `L21351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21351) · [Before (L20750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20750)

```diff
-       }), Lt.m.bm(`otherEntitySettings|${tt}|${pt}`, bt), Lt.m.bm(`otherEntitySettingsClientifiedEId|${Ut}|${pt}`, bt)
+       }), tN.k.dr(`otherEntitySettings|${NN}|${nN}`, uN), tN.k.dr(`otherEntitySettingsClientifiedEId|${KN}|${nN}`, uN)
```

#### 2775. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20754-L20755` → after: `L21355-L21356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21355-L21356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21355-L21356) · [Before (L20754-L20755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20754-L20755)

```diff
-       const Lt = tt.fC.NRt(pt);
-       Lt && (null !== Lt.dJ ? tt.Wm.QJ.RD(Lt.dJ, ht) : tt.Wm.ITt(Lt.mesh, ht))
+       const tN = NN.pG.SON(nN);
+       tN && (null !== tN.Yq ? NN.Ir.Fq.bJ(tN.Yq, eN) : NN.Ir.MrN(tN.mesh, eN))
```

#### 2776. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20758` → after: `L21359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21359) · [Before (L20758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20758)

```diff
-   42285: (tt, pt, ht) => {
+   42283: (NN, nN, eN) => {
```

#### 2777. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20761` → after: `L21362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21362) · [Before (L20761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20761)

```diff
-       const Rt = null === (ht = tt.fC.qAt(pt)) || void 0 === ht ? void 0 : ht.bC;
+       const ON = null === (eN = NN.pG.jVN(nN)) || void 0 === eN ? void 0 : eN.YG;
```

#### 2778. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20765` → after: `L21366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21366) · [Before (L20765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20765)

```diff
-       c: () => Lt
+       b: () => tN
```

#### 2779. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20768` → after: `L21369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21369) · [Before (L20768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20768)

```diff
-   42132: (tt, pt, ht) => {
+   42148: (NN, nN, eN) => {
```

#### 2780. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20771-L20772` → after: `L21373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21373) · [Before (L20771-L20772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20771-L20772)

```diff
-       f: () => kt,
-       h: () => et
+       g: () => FN
```

#### 2781. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20774-L20778` → after: `L21375-L21379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21375-L21379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21375-L21379) · [Before (L20774-L20778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20774-L20778)

```diff
-     var Lt = ht(41376),
-       Rt = ht(41659),
-       At = ht(42140),
-       bt = ht(41470),
-       Ut = ht(3028);
+     var tN = eN(41416),
+       ON = eN(41672),
+       VN = eN(42152),
+       uN = eN(41524),
+       KN = eN(3125);
```

#### 2782. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20782-L20783` → after: `L21383-L21384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21383-L21384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21383-L21384) · [Before (L20782-L20783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20782-L20783)

```diff
-         const pt = (0, Lt.$)(tt);
-         pt && !(0, Lt.r)(pt, bt.g.name) && (0, bt.c)(pt, (0, Ut.d)().Wm)
+         const nN = (0, tN.lb)(NN);
+         nN && !(0, tN.u)(nN, uN.f.name) && (0, uN.e)(nN, (0, KN.g)().Ir)
```

#### 2783. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20792` → after: `L21393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21393) · [Before (L20792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20792)

```diff
-       tt.I9("aLightLevels", 4), tt.R6.aLightLevels = (0, Rt.r)()
+       NN.f_("aLightLevels", 4), NN.r_.aLightLevels = (0, ON.p)()
```

#### 2784. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20795` → after: `L21396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21396) · [Before (L20795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20795)

```diff
-   41202: (tt, pt, ht) => {
+   41244: (NN, nN, eN) => {
```

#### 2785. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20798-L20799` → after: `L21400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21400) · [Before (L20798-L20799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20798-L20799)

```diff
-       g: () => it,
-       h: () => qt
+       g: () => RN
```

#### 2786. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20801-L20813` → after: `L21402-L21414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21402-L21414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21402-L21414) · [Before (L20801-L20813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20801-L20813)

```diff
-     var Lt = ht(41659),
-       Rt = ht(41508),
-       At = ht(41323),
-       bt = ht(3028),
-       Ut = ht(3006),
-       Gt = ht(40324),
-       et = ht(41208),
-       kt = ht(41788),
-       mt = ht(41808),
-       Tt = ht(41223),
-       Ot = ht(3658),
-       rt = ht(41816),
-       ft = ht(41290);
+     var tN = eN(41672),
+       ON = eN(41555),
+       VN = eN(41356),
+       uN = eN(3125),
+       KN = eN(3112),
+       HN = eN(40340),
+       FN = eN(41246),
+       fN = eN(41786),
+       rN = eN(41807),
+       dN = eN(41252),
+       LN = eN(3723),
+       BN = eN(41815),
+       jN = eN(41310);
```

#### 2787. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20825-L20828` → after: `L21426-L21429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21426-L21429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21426-L21429) · [Before (L20825-L20828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20825-L20828)

```diff
-           Uh: ht,
-           Gh: Lt,
-           eh: Rt
-         } = pt, At = (0, Gt.b)(ht), bt = (0, ft.d)(tt);
+           ue: eN,
+           Ke: tN,
+           He: ON
+         } = nN, VN = (0, HN.c)(eN), uN = (0, jN.e)(NN);
```

#### 2788. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20830-L20831` → after: `L21431-L21432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21431-L21432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21431-L21432) · [Before (L20830-L20831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20830-L20831)

```diff
-         const Ut = tt.fC.NRt(At);
-         if (Ut && null === Ut.dJ) return;
+         const KN = NN.pG.SON(VN);
+         if (KN && null === KN.Yq) return;
```

#### 2789. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20837` → after: `L21438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21438) · [Before (L20837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20837)

```diff
-       for (const ht of (0, ft.d)(tt).getAttachments(pt)) It(tt, ht)
+       for (const eN of (0, jN.e)(NN).getAttachments(nN)) YN(NN, eN)
```

#### 2790. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20841` → after: `L21442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21442) · [Before (L20841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20841)

```diff
-       (0, ft.d)((0, bt.d)()).clearAttachments((0, Gt.b)(tt))
+       (0, jN.e)((0, uN.g)()).clearAttachments((0, HN.c)(NN))
```

#### 2791. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20847-L20850` → after: `L21448-L21451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21448-L21451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21448-L21451) · [Before (L20847-L20850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20847-L20850)

```diff
-           Uh: ht,
-           Gh: Lt,
-           eh: Rt
-         } = pt, At = (0, Gt.b)(ht), bt = tt.fC.NRt(At);
+           ue: eN,
+           Ke: tN,
+           He: ON
+         } = nN, VN = (0, HN.c)(eN), uN = NN.pG.SON(VN);
```

#### 2792. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20852-L20854` → after: `L21453-L21455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21453-L21455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21453-L21455) · [Before (L20852-L20854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20852-L20854)

```diff
-         const Ut = bt.dJ;
-         if (null === Ut) return console.error(`attachMeshToEntity: parent ${ht} has no thin instance - not supported`), null;
-         const et = tt.Wm.QJ,
+         const KN = uN.Yq;
+         if (null === KN) return console.error(`attachMeshToEntity: parent ${eN} has no thin instance - not supported`), null;
+         const FN = NN.Ir.Fq,
```

#### 2793. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20856` → after: `L21457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21457) · [Before (L20856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20856)

```diff
-         return null === kt ? (console.error(`Couldn't find node ${Lt} on ${ht} to attach mesh ${Rt}`), null) : {
+         return null === fN ? (console.error(`Couldn't find node ${tN} on ${eN} to attach mesh ${ON}`), null) : {
```

#### 2794. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20872` → after: `L21473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21473) · [Before (L20872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20872)

```diff
-       }(tt, ht), pt.eh && function(tt, pt, ht) {
+       }(NN, eN), nN.He && function(NN, nN, eN) {
```

#### 2795. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20874-L20878` → after: `L21475-L21479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21475-L21479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21475-L21479) · [Before (L20874-L20878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20874-L20878)

```diff
-           Uh: Lt,
-           eh: Ut,
-           Gh: Gt,
-           kh: et,
-           mh: kt
+           ue: tN,
+           He: KN,
+           Ke: HN,
+           Fe: FN,
+           fe: fN
```

#### 2796. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20884` → after: `L21485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21485) · [Before (L20884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20884)

```diff
-         } = pt, It = (0, Ot.s)(Ut);
+         } = nN, YN = (0, LN.o)(KN);
```

#### 2797. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20889` → after: `L21490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21490) · [Before (L20889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20889)

```diff
-         } = It, dt = (0, ft.d)(tt).bumpAttachmentGeneration(ot, Gt), Wt = {
+         } = YN, yN = (0, jN.e)(NN).bumpAttachmentGeneration(XN, HN), CN = {
```

#### 2798. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20892-L20893` → after: `L21493-L21494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21493-L21494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21493-L21494) · [Before (L20892-L20893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20892-L20893)

```diff
-           kh: et,
-           mh: kt,
+           Fe: FN,
+           fe: fN,
```

#### 2799. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20895` → after: `L21496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21496) · [Before (L20895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20895)

```diff
-           Gh: Gt,
+           Ke: HN,
```

#### 2800. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20907` → after: `L21508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21508) · [Before (L20907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20907)

```diff
-             [kt, mt, Tt] = Array.isArray(At) ? At : [At, At, At],
+             [fN, rN, dN] = Array.isArray(VN) ? VN : [VN, VN, VN],
```

#### 2801. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20914` → after: `L21515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21515) · [Before (L20914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20914)

```diff
-             Kt = rt.f.includes(Ut) ? Ut : void 0;
+             TN = BN.g.includes(KN) ? KN : void 0;
```

#### 2802. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20923` → after: `L21524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21524) · [Before (L20923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20923)

```diff
-         const Pt = (0, bt.b)().client.meshCreator.getEntityMesh(Xt, st, (pt => {
+         const DN = (0, uN.c)().client.meshCreator.getEntityMesh(cN, oN, (nN => {
```

#### 2803. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20925` → after: `L21526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21526) · [Before (L20925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20925)

```diff
-             if (Rt = ht, !("qJ" in Rt) || !0 !== Rt.qJ) return void console.error(`Box attachment ${ht.name} is not an instance`);
+             if (ON = eN, !("zW" in ON) || !0 !== ON.zW) return void console.error(`Box attachment ${eN.name} is not an instance`);
```

#### 2804. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20928` → after: `L21529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21529) · [Before (L20928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20928)

```diff
-               Ut = Bt(ht.sm, bt),
+               KN = iN(eN.pr, uN),
```

#### 2805. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20930-L20932` → after: `L21531-L21533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21531-L21533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21531-L21533) · [Before (L20930-L20932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20930-L20932)

```diff
-                 const Rt = ht.R6.aShaderPackItem,
-                   bt = (0, mt.l)(Lt),
-                   Ut = `nodeAttachment|${ht.name}|${ht.uniqueId}|${bt}`;
+                 const ON = eN.r_.aShaderPackItem,
+                   uN = (0, rN.i)(tN),
+                   KN = `nodeAttachment|${eN.name}|${eN.uniqueId}|${uN}`;
```

#### 2806. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20934-L20935` → after: `L21535-L21536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21535-L21536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21535-L21536) · [Before (L20934-L20935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20934-L20935)

```diff
-                   const Gt = ht.clone(`thinNodeAttachment_${ht.name}|${bt}`, null);
-                   Gt.makeGeometryUnique(), Lt && (Gt.sideOrientation = At.b.ClockWiseSideOrientation), pt.newObjectType(Ut, Gt, {
+                   const HN = eN.clone(`thinNodeAttachment_${eN.name}|${uN}`, null);
+                   HN.makeGeometryUnique(), tN && (HN.sideOrientation = VN.e.ClockWiseSideOrientation), nN.newObjectType(KN, HN, {
```

#### 2807. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20938-L20939` → after: `L21539-L21540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21539-L21540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21539-L21540) · [Before (L20938-L20939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20938-L20939)

```diff
-                     strides: Rt ? lt : jt
-                   }), pt.setPickableForType(Ut, !1), tt.Wm.HJ(Gt)
+                     strides: ON ? sN : GN
+                   }), nN.setPickableForType(KN, !1), NN.Ir.mq(HN)
```

#### 2808. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20944` → after: `L21545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21545) · [Before (L20944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20944)

```diff
-               }(tt, pt, ht.ckt, Dt(Ut, bt));
+               }(NN, nN, eN.LfN, wN(KN, uN));
```

#### 2809. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20951` → after: `L21552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21552) · [Before (L20951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20951)

```diff
-           dJ: Ft
+           Yq: vN
```

#### 2810. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20954-L20956` → after: `L21555-L21557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21555-L21557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21555-L21557) · [Before (L20954-L20956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20954-L20956)

```diff
-         gt && !gt.mF() && (! function(tt, pt, ht, Lt) {
-           (0, Rt.n)(pt, ht[0], ht[1], ht[2]), pt.rotation.set(Lt[0], Lt[1], Lt[2])
-         }(tt.Wm, gt, et, kt), Tt.attachTransformNode(gt, it, qt))
+         pN && !pN.pC() && (! function(NN, nN, eN, tN) {
+           (0, ON.l)(nN, eN[0], eN[1], eN[2]), nN.rotation.set(tN[0], tN[1], tN[2])
+         }(NN.Ir, pN, FN, fN), dN.attachTransformNode(pN, hN, RN))
```

#### 2811. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20961` → after: `L21562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21562) · [Before (L20961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20961)

```diff
-       return !pt.has(ht.parentThinObjectId) || (0, ft.d)(tt).getAttachmentGeneration(ht.clientifiedAttachToEId, ht.Gh) !== ht.generation
+       return !nN.has(eN.parentThinObjectId) || (0, jN.e)(NN).getAttachmentGeneration(eN.clientifiedAttachToEId, eN.Ke) !== eN.generation
```

#### 2812. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20969` → after: `L21570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21570) · [Before (L20969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20969)

```diff
-       return new Tt.ar(pt ? -tt.x : tt.x, tt.y, tt.z)
+       return new dN.AB(nN ? -NN.x : NN.x, NN.y, NN.z)
```

#### 2813. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20973` → after: `L21574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21574) · [Before (L20973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20973)

```diff
-       return (0, mt.h)(tt.x * tt.y * tt.z < 0, pt)
+       return (0, rN.f)(NN.x * NN.y * NN.z < 0, nN)
```

#### 2814. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20981-L20982` → after: `L21582-L21583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21582-L21583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21582-L21583) · [Before (L20981-L20982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20981-L20982)

```diff
-         kh: mt,
-         mh: Tt,
+         Fe: rN,
+         fe: dN,
```

#### 2815. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20985` → after: `L21586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21586) · [Before (L20985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20985)

```diff
-       Ct(pt, ht, mt, Tt), pt.setScale(ht, Rt.x, Rt.y, Rt.z), pt.attachThinObject(ht, Gt, et), pt.set(ht, "aOpacity", (0, kt.holderAttachmentOpacity)(tt, Ot)), pt.set(ht, "aLightLevels", null !== (bt = null === (Ut = tt.fC.mAt(Ot)) || void 0 === Ut ? void 0 : Ut._lightLevels) && v … [truncated]
+       bN(nN, eN, rN, dN), nN.setScale(eN, ON.x, ON.y, ON.z), nN.attachThinObject(eN, HN, FN), nN.set(eN, "aOpacity", (0, fN.holderAttachmentOpacity)(NN, LN)), nN.set(eN, "aLightLevels", null !== (uN = null === (KN = NN.pG.HVN(LN)) || void 0 === KN ? void 0 : KN._lightLevels) && v … [truncated]
```

#### 2816. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20991` → after: `L21592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21592) · [Before (L20991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20991)

```diff
-       const tt = (0, bt.d)();
+       const NN = (0, uN.g)();
```

#### 2817. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20993-L20999` → after: `L21594-L21600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21594-L21600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21594-L21600) · [Before (L20993-L20999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L20993-L20999)

```diff
-           Gh: ht
-         }] of(0, ft.d)(tt).iterateAttachments()) It(tt, {
-         Uh: pt,
-         Gh: ht,
-         eh: null,
-         kh: [0, 0, 0],
-         mh: [0, 0, 0]
+           Ke: eN
+         }] of(0, jN.e)(NN).iterateAttachments()) YN(NN, {
+         ue: nN,
+         Ke: eN,
+         He: null,
+         Fe: [0, 0, 0],
+         fe: [0, 0, 0]
```

#### 2818. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21012` → after: `L21613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21613) · [Before (L21012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21012)

```diff
-   42145: (tt, pt, ht) => {
+   42160: (NN, nN, eN) => {
```

#### 2819. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21014-L21015` → after: `L21615-L21616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21615-L21616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21615-L21616) · [Before (L21014-L21015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21014-L21015)

```diff
-       b: () => bt,
-       f: () => Ut
+       c: () => uN,
+       g: () => KN
```

#### 2820. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21017-L21019` → after: `L21618-L21620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21618-L21620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21618-L21620) · [Before (L21017-L21019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21017-L21019)

```diff
-     var Lt = ht(42140),
-       Rt = ht(41455),
-       At = ht(41376);
+     var tN = eN(42152),
+       ON = eN(41509),
+       VN = eN(41416);
```

#### 2821. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21023-L21025` → after: `L21624-L21626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21624-L21626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21624-L21626) · [Before (L21023-L21025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21023-L21025)

```diff
-       tt.I9("aOpacity", 1), tt.R6.aOpacity = 1, tt.material && (pt = tt.material, (0, Lt.c)(pt, (tt => {
-         const pt = (0, At.$)(tt);
-         pt && (0, Rt.d)(pt, !0)
+       NN.f_("aOpacity", 1), NN.r_.aOpacity = 1, NN.material && (nN = NN.material, (0, tN.c)(nN, (NN => {
+         const nN = (0, VN.lb)(NN);
+         nN && (0, ON.b)(nN, !0)
```

#### 2822. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21038` → after: `L21639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21639) · [Before (L21038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21038)

```diff
-         R6: ht
+         r_: eN
```

#### 2823. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21043` → after: `L21644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21644) · [Before (L21043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21043)

```diff
-   40324: (tt, pt, ht) => {
+   40340: (NN, nN, eN) => {
```

#### 2824. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21045-L21048` → after: `L21646-L21649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21646-L21649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21646-L21649) · [Before (L21045-L21048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21045-L21048)

```diff
-       b: () => At,
-       d: () => et,
-       g: () => bt,
-       i: () => Ut
+       c: () => VN,
+       e: () => FN,
+       h: () => uN,
+       j: () => KN
```

#### 2825. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21050-L21051` → after: `L21651-L21652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21651-L21652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21651-L21652) · [Before (L21050-L21051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21050-L21051)

```diff
-     var Lt = ht(723),
-       Rt = ht(3028);
+     var tN = eN(742),
+       ON = eN(3125);
```

#### 2826. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21054` → after: `L21655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21655) · [Before (L21054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21054)

```diff
-       return tt === (0, Rt.d)().fS ? (0, Rt.d)().LJ : tt
+       return NN === (0, ON.g)().wW ? (0, ON.g)().cW : NN
```

#### 2827. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21059` → after: `L21660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21660) · [Before (L21059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21059)

```diff
-       return String(ht) === String(tt.LJ) ? tt.LJ : ht
+       return String(eN) === String(NN.cW) ? NN.cW : eN
```

#### 2828. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21063` → after: `L21664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21664) · [Before (L21063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21063)

```diff
-       return !(0, Lt.I)(tt) && At(tt) === (0, Rt.d)().LJ
+       return !(0, tN.G)(NN) && VN(NN) === (0, ON.g)().cW
```

#### 2829. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21068` → after: `L21669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21669) · [Before (L21068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21068)

```diff
-       return (0, Rt.d)().physics[Gt][1]
+       return (0, ON.g)().physics[HN][1]
```

#### 2830. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21071` → after: `L21672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21672) · [Before (L21071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21071)

```diff
-   42663: (tt, pt, ht) => {
+   42673: (NN, nN, eN) => {
```

#### 2831. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21075` → after: `L21675-L21676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21675-L21676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21675-L21676) · [Before (L21075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21075)

```diff
-       e: () => Rt,
+       d: () => rN,
+       f: () => ON,
```

#### 2832. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21078` → after: `L21679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21679) · [Before (L21078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21078)

```diff
-     var Lt = ht(3028);
+     var tN = eN(3125);
```

#### 2833. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21082` → after: `L21683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21683) · [Before (L21082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21082)

```diff
-       const pt = (0, Lt.b)().client;
+       const nN = (0, tN.c)().client;
```

#### 2834. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21096` → after: `L21697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21697) · [Before (L21096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21096)

```diff
-       (bt = !1, null !== tt && void 0 !== tt && tt.isChargeable()) ? tt.clearChargingPose(): null === (ht = pt.fC.getState(pt.LJ, "playerCameraAdjustment")) || void 0 === ht || ht.fovMultiplier.removeMultiplier("chargeableZoom")
+       (uN = !1, null !== NN && void 0 !== NN && NN.isChargeable()) ? NN.clearChargingPose(): null === (eN = nN.pG.getState(nN.cW, "playerCameraAdjustment")) || void 0 === eN || eN.fovMultiplier.removeMultiplier("chargeableZoom")
```

#### 2835. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21109` → after: `L21710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21710) · [Before (L21109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21109)

```diff
-       } = ht, mt = tt.fC.BAt(pt);
+       } = eN, rN = NN.pG.YVN(nN);
```

#### 2836. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21111-L21112` → after: `L21712-L21713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21712-L21713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21712-L21713) · [Before (L21111-L21112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21111-L21112)

```diff
-       const Tt = tt.fC.qAt(pt),
-         Ot = tt.fC.oAt(pt);
+       const dN = NN.pG.jVN(nN),
+         LN = NN.pG.TVN(nN);
```

#### 2837. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21116` → after: `L21717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21717) · [Before (L21116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21116)

```diff
-         Tt.replayUseFirstPersonMesh = Lt, tt !== Lt && (null === Ot || void 0 === Ot || Ot.WOt())
+         dN.replayUseFirstPersonMesh = tN, NN !== tN && (null === LN || void 0 === LN || LN.EdN())
```

#### 2838. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21118` → after: `L21719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21719) · [Before (L21118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21118)

```diff
-       const ft = tt.fC.mAt(pt);
+       const jN = NN.pG.HVN(nN);
```

#### 2839. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21128` → after: `L21729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21729) · [Before (L21128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21128)

```diff
-       const ht = tt.fC.BAt(pt);
+       const eN = NN.pG.YVN(nN);
```

#### 2840. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21130-L21133` → after: `L21731-L21734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21731-L21734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21731-L21734) · [Before (L21130-L21133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21130-L21133)

```diff
-       const Lt = tt.fC.qAt(pt),
-         Rt = tt.fC.oAt(pt);
-       void 0 !== (null === Lt || void 0 === Lt ? void 0 : Lt.replayUseFirstPersonMesh) && (Lt.replayUseFirstPersonMesh = void 0, null === Rt || void 0 === Rt || Rt.WOt());
-       const At = tt.fC.mAt(pt);
+       const tN = NN.pG.jVN(nN),
+         ON = NN.pG.TVN(nN);
+       void 0 !== (null === tN || void 0 === tN ? void 0 : tN.replayUseFirstPersonMesh) && (tN.replayUseFirstPersonMesh = void 0, null === ON || void 0 === ON || ON.EdN());
+       const VN = NN.pG.HVN(nN);
```

#### 2841. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21137` → after: `L21738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21738) · [Before (L21137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21137)

```diff
-   37652: (tt, pt, ht) => {
+   37635: (NN, nN, eN) => {
```

#### 2842. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21139-L21143` → after: `L21740-L21744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21740-L21744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21740-L21744) · [Before (L21139-L21143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21139-L21143)

```diff
-       d: () => ft,
-       h: () => rt,
-       k: () => it,
-       o: () => bt,
-       r: () => Ut,
+       e: () => jN,
+       i: () => BN,
+       j: () => hN,
+       l: () => uN,
+       p: () => KN,
```

#### 2843. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21145-L21149` → after: `L21746-L21750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21746-L21750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21746-L21750) · [Before (L21145-L21149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21145-L21149)

```diff
-       w: () => Kt,
-       A: () => Tt,
-       D: () => Ot,
-       F: () => Gt,
-       I: () => mt
+       v: () => TN,
+       y: () => dN,
+       B: () => LN,
+       C: () => HN,
+       E: () => rN
```

#### 2844. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21155` → after: `L21756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21756) · [Before (L21155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21155)

```diff
-         super(`GLB refused: it ${tt}`), this.reason = tt, this.name = "GlbRefused"
+         super(`GLB refused: it ${NN}`), this.reason = NN, this.name = "GlbRefused"
```

#### 2845. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21165` → after: `L21766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21766) · [Before (L21165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21165)

```diff
-         super(`fetching ${tt} failed: ${0===pt?ht:`${pt} ${ht}`}`), this.status = pt
+         super(`fetching ${NN} failed: ${0===nN?eN:`${nN} ${eN}`}`), this.status = nN
```

#### 2846. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21177` → after: `L21778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21778) · [Before (L21177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21177)

```diff
-       const ht = tt instanceof Uint8Array ? tt : new Uint8Array(tt),
+       const eN = NN instanceof Uint8Array ? NN : new Uint8Array(NN),
```

#### 2847. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21241` → after: `L21842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21842) · [Before (L21241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21241)

```diff
-         if (ht instanceof TypeError) throw new Ut(tt, 0, `its download was cut off: ${ht.message}`);
+         if (eN instanceof TypeError) throw new KN(NN, 0, `its download was cut off: ${eN.message}`);
```

#### 2848. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21283` → after: `L21884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21884) · [Before (L21283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21283)

```diff
-   41427: (tt, pt, ht) => {
+   41479: (NN, nN, eN) => {
```

#### 2849. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21286` → after: `L21887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21887) · [Before (L21286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21286)

```diff
-       d: () => Lt
+       e: () => tN
```

#### 2850. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21303` → after: `L21904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21904) · [Before (L21303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21303)

```diff
-   41422: (tt, pt, ht) => {
+   41471: (NN, nN, eN) => {
```

#### 2851. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21308` → after: `L21909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21909) · [Before (L21308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21308)

```diff
-       k: () => bt
+       l: () => uN
```

#### 2852. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21310` → after: `L21911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21911) · [Before (L21310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21310)

```diff
-     var Lt = ht(41427);
+     var tN = eN(41479);
```

#### 2853. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21314` → after: `L21915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21915) · [Before (L21314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21314)

```diff
-       return Rt ??= Promise.all([ht.e(267), ht.e(272)]).then((() => ht(57686))).then((tt => tt), (tt => {
+       return ON ??= Promise.all([eN.e(267), eN.e(272)]).then((() => eN(57768))).then((NN => NN), (NN => {
```

#### 2854. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21329` → after: `L21930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21930) · [Before (L21329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21329)

```diff
-         Lt.d.failed++;
+         tN.e.failed++;
```

#### 2855. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21339` → after: `L21940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21940) · [Before (L21339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21339)

```diff
-         return tt.loadGlbTree(ht, pt, null !== (Rt = Lt.rootUrl) && void 0 !== Rt ? Rt : "", !1, Lt.materials)
+         return NN.loadGlbTree(eN, nN, null !== (ON = tN.rootUrl) && void 0 !== ON ? ON : "", !1, tN.materials)
```

#### 2856. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21346` → after: `L21947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21947) · [Before (L21346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21346)

```diff
-         return tt.loadGlbTree(ht, pt, null !== (Rt = Lt.rootUrl) && void 0 !== Rt ? Rt : "", !0, Lt.materials)
+         return NN.loadGlbTree(eN, nN, null !== (ON = tN.rootUrl) && void 0 !== ON ? ON : "", !0, tN.materials)
```

#### 2857. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21355` → after: `L21956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21956) · [Before (L21355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21355)

```diff
-         return tt.loadGlbAsset(ht, pt, null !== (Rt = Lt.rootUrl) && void 0 !== Rt ? Rt : "", At)
+         return NN.loadGlbAsset(eN, nN, null !== (ON = tN.rootUrl) && void 0 !== ON ? ON : "", VN)
```

#### 2858. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21359` → after: `L21960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21960) · [Before (L21359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21359)

```diff
-   42099: (tt, pt, ht) => {
+   42105: (NN, nN, eN) => {
```

#### 2859. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21361-L21362` → after: `L21962-L21963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21962-L21963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21962-L21963) · [Before (L21361-L21362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21361-L21362)

```diff
-       b: () => et,
-       d: () => kt
+       d: () => FN,
+       f: () => fN
```

#### 2860. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21364-L21365` → after: `L21965-L21966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21965-L21966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21965-L21966) · [Before (L21364-L21365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21364-L21365)

```diff
-     var Lt = ht(41376),
-       Rt = ht(41327);
+     var tN = eN(41416),
+       ON = eN(41361);
```

#### 2861. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21376` → after: `L21977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21977) · [Before (L21376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21376)

```diff
-     var Ut = ht(41362);
+     var KN = eN(41401);
```

#### 2862. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21393` → after: `L21994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21994) · [Before (L21393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21393)

```diff
-         emissiveTexture: tt.emissionColorTexture ? (0, Ut.j)(tt.emissionColorTexture) : null,
+         emissiveTexture: NN.emissionColorTexture ? (0, KN.i)(NN.emissionColorTexture) : null,
```

#### 2863. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21397` → after: `L21998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L21998) · [Before (L21397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21397)

```diff
-         ...null !== pt && pt !== Lt.l.opaque ? {
+         ...null !== nN && nN !== tN.q.opaque ? {
```

#### 2864. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21412-L21413` → after: `L22013-L22014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22013-L22014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22013-L22014) · [Before (L21412-L21413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21412-L21413)

```diff
-           return Lt && (tt.baseColor = Rt.Color3.FromArray(Lt), tt.geometryOpacity = Lt[3]), pt.unlit ? tt.isUnlit = !0 : tt.emissionColor = pt.emissiveFactor ? Rt.Color3.FromArray(pt.emissiveFactor) : new Rt.Color3(0, 0, 0), pt.doubleSided && (tt.backFaceCulling = !1, tt.twoSide … [truncated]
-         }(et, pt) : Lt.l.opaque;
+           return tN && (NN.baseColor = ON.Color3.FromArray(tN), NN.geometryOpacity = tN[3]), nN.unlit ? NN.isUnlit = !0 : NN.emissionColor = nN.emissiveFactor ? ON.Color3.FromArray(nN.emissiveFactor) : new ON.Color3(0, 0, 0), nN.doubleSided && (NN.backFaceCulling = !1, NN.twoSide … [truncated]
+         }(FN, nN) : tN.q.opaque;
```

#### 2865. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21416` → after: `L22017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22017) · [Before (L21416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21416)

```diff
-         ...Gt(et, kt, ht, Ut, null !== pt && void 0 !== pt && pt.pbr && pt.baseColorTexture ? tt.textureDesc(pt.baseColorTexture, kt !== Lt.l.opaque) : null)
+         ...HN(FN, fN, eN, KN, null !== nN && void 0 !== nN && nN.pbr && nN.baseColorTexture ? NN.textureDesc(nN.baseColorTexture, fN !== tN.q.opaque) : null)
```

#### 2866. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21434` → after: `L22035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22035) · [Before (L21434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21434)

```diff
-   42398: (tt, pt, ht) => {
+   42396: (NN, nN, eN) => {
```

#### 2867. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21436` → after: `L22037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22037) · [Before (L21436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21436)

```diff
-       c: () => At
+       b: () => VN
```

#### 2868. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21438` → after: `L22039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22039) · [Before (L21438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21438)

```diff
-     var Lt = ht(723);
+     var tN = eN(742);
```

#### 2869. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21441` → after: `L22042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22042) · [Before (L21441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21441)

```diff
-       const Lt = pt => tt.FT.bloxd.getMetaInfo(pt).rootName,
+       const tN = nN => NN.Qd.bloxd.getMetaInfo(nN).rootName,
```

#### 2870. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21443` → after: `L22044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22044) · [Before (L21443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21443)

```diff
-       return Rt && Lt(Rt.name) === Lt(ht) ? Rt : null
+       return ON && tN(ON.name) === tN(eN) ? ON : null
```

#### 2871. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21457` → after: `L22058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22058) · [Before (L21457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21457)

```diff
-         return !(!bt || (null !== (At = bt.amount) && void 0 !== At ? At : 1) < pt) && Lt.removeItem(tt, pt)
+         return !(!uN || (null !== (VN = uN.amount) && void 0 !== VN ? VN : 1) < nN) && tN.removeItem(NN, nN)
```

#### 2872. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21474` → after: `L22075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22075) · [Before (L21474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21474)

```diff
-       return At => tt.craftItem(pt, At.playerInventory, ht, Lt, Rt).cG === Rt
+       return VN => NN.craftItem(nN, VN.playerInventory, eN, tN, ON).nF === ON
```

#### 2873. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21479` → after: `L22080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22080) · [Before (L21479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21479)

```diff
-         return null !== At && ht <= (null !== (Rt = At.amount) && void 0 !== Rt ? Rt : 0) && tt.salvageItem(Lt.playerInventory, pt, At.name, ht)
+         return null !== VN && eN <= (null !== (ON = VN.amount) && void 0 !== ON ? ON : 0) && NN.salvageItem(tN.playerInventory, nN, VN.name, eN)
```

#### 2874. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21494` → after: `L22095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22095) · [Before (L21494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21494)

```diff
-         return !!bt && (At.playerInventory.setItemSlot(tt, ht, 1, null !== Lt && void 0 !== Lt ? Lt : bt.attributes), !0)
+         return !!uN && (VN.playerInventory.setItemSlot(NN, eN, 1, null !== tN && void 0 !== tN ? tN : uN.attributes), !0)
```

#### 2875. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21500` → after: `L22101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22101) · [Before (L21500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21500)

```diff
-         return (null === Ut || void 0 === Ut ? void 0 : Ut.name) === pt && (1 === Ut.amount || null === Ut.amount ? (bt.setItemSlot(tt, ht, 1, {}), !0) : !(null === Rt || Rt < 0 || Rt >= Lt.p || null !== bt.getItemAtIdx(Rt)) && (bt.setItemSlot(tt, pt, Ut.amount - 1, {}), bt.setIt … [truncated]
+         return (null === KN || void 0 === KN ? void 0 : KN.name) === nN && (1 === KN.amount || null === KN.amount ? (uN.setItemSlot(NN, eN, 1, {}), !0) : !(null === ON || ON < 0 || ON >= tN.i || null !== uN.getItemAtIdx(ON)) && (uN.setItemSlot(NN, nN, KN.amount - 1, {}), uN.setIt … [truncated]
```

#### 2876. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21503` → after: `L22104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22104) · [Before (L21503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21503)

```diff
-       return Lt => !!Rt(Lt, pt, ht) && (Lt.FT.bloxd.removeEatenItem(tt, Lt.playerInventory, pt), !0)
+       return tN => !!ON(tN, nN, eN) && (tN.Qd.bloxd.removeEatenItem(NN, tN.playerInventory, nN), !0)
```

#### 2877. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21512` → after: `L22113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22113) · [Before (L21512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21512)

```diff
-   41998: (tt, pt, ht) => {
+   42012: (NN, nN, eN) => {
```

#### 2878. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21514` → after: `L22115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22115) · [Before (L21514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21514)

```diff
-       b: () => Lt
+       d: () => tN
```

#### 2879. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21521` → after: `L22122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22122) · [Before (L21521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21521)

```diff
-   42079: (tt, pt, ht) => {
+   42097: (NN, nN, eN) => {
```

#### 2880. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21523-L21525` → after: `L22124-L22126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22124-L22126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22124-L22126) · [Before (L21523-L21525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21523-L21525)

```diff
-       b: () => Kt,
-       f: () => et,
-       i: () => Dt
+       e: () => TN,
+       h: () => FN,
+       k: () => wN
```

#### 2881. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21527-L21532` → after: `L22128-L22133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22128-L22133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22128-L22133) · [Before (L21527-L21532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21527-L21532)

```diff
-     var Lt = ht(131),
-       Rt = ht(11932),
-       At = ht(2419),
-       bt = ht(3006),
-       Ut = ht(26),
-       Gt = ht(3028);
+     var tN = eN(145),
+       ON = eN(12141),
+       VN = eN(2468),
+       uN = eN(3112),
+       KN = eN(27),
+       HN = eN(3125);
```

#### 2882. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21546-L21547` → after: `L22147-L22148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22147-L22148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22147-L22148) · [Before (L21546-L21547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21546-L21547)

```diff
-       const ht = (0, Lt.b)(tt, pt);
-       return (null === ht || void 0 === ht ? void 0 : ht.name) === pt ? ht : void 0
+       const eN = (0, tN.c)(NN, nN);
+       return (null === eN || void 0 === eN ? void 0 : eN.name) === nN ? eN : void 0
```

#### 2883. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21567` → after: `L22168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22168) · [Before (L21567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21567)

```diff
-       return Rt.g[tt.name].ttb
+       return ON.j[NN.name].ttb
```

#### 2884. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21571` → after: `L22172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22172) · [Before (L21571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21571)

```diff
-       if ("droppedItemScale" === tt) Tt = "number" === typeof pt && isFinite(pt) ? pt : 1;
+       if ("droppedItemScale" === NN) dN = "number" === typeof nN && isFinite(nN) ? nN : 1;
```

#### 2885. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21584` → after: `L22185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22185) · [Before (L21584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21584)

```diff
-       At.d.subscribeAll((tt => {
+       VN.e.subscribeAll((NN => {
```

#### 2886. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21586` → after: `L22187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22187) · [Before (L21586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21586)

```diff
-       })), Ut.m.subscribe("ttbEffectMultiplier", (tt => {
+       })), KN.k.subscribe("ttbEffectMultiplier", (NN => {
```

#### 2887. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21597` → after: `L22198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22198) · [Before (L21597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21597)

```diff
-   41895: (tt, pt, ht) => {
+   41896: (NN, nN, eN) => {
```

#### 2888. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21599` → after: `L22200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22200) · [Before (L21599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21599)

```diff
-       d: () => Lt
+       c: () => tN
```

#### 2889. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21699` → after: `L22300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22300) · [Before (L21699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21699)

```diff
-         const Lt = Array.isArray(pt) ? pt : null !== (ht = null === pt || void 0 === pt ? void 0 : pt.transfer) && void 0 !== ht ? ht : [];
+         const tN = Array.isArray(nN) ? nN : null !== (eN = null === nN || void 0 === nN ? void 0 : nN.transfer) && void 0 !== eN ? eN : [];
```

#### 2890. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21738` → after: `L22339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22339) · [Before (L21738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21738)

```diff
-   41825: (tt, pt, ht) => {
+   41830: (NN, nN, eN) => {
```

#### 2891. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21740-L21741` → after: `L22341-L22342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22341-L22342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22341-L22342) · [Before (L21740-L21741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21740-L21741)

```diff
-       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt.fC.WAt(pt);
-       return pt === tt.LJ || (null === ht || void 0 === ht ? void 0 : ht.Cr) === tt.LJ && ht.uAt
+       let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NN.pG.cVN(nN);
+       return nN === NN.cW || (null === eN || void 0 === eN ? void 0 : eN.yB) === NN.cW && eN.oVN
```

#### 2892. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21744` → after: `L22345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22345) · [Before (L21744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21744)

```diff
-       d: () => Lt
+       e: () => tN
```

#### 2893. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21747` → after: `L22348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22348) · [Before (L21747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21747)

```diff
-   42140: (tt, pt, ht) => {
+   42152: (NN, nN, eN) => {
```

#### 2894. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21749-L21750` → after: `L22350-L22351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22350-L22351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22350-L22351) · [Before (L21749-L21750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21749-L21750)

```diff
-       if ("QLt" in tt && Array.isArray(tt.QLt))
-         for (const ht of tt.QLt) ht && pt(ht);
+       if ("BtN" in NN && Array.isArray(NN.BtN))
+         for (const eN of NN.BtN) eN && nN(eN);
```

#### 2895. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21757` → after: `L22358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22358) · [Before (L21757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21757)

```diff
-   41318: (tt, pt, ht) => {
+   41349: (NN, nN, eN) => {
```

#### 2896. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21760-L21763` → after: `L22362-L22364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22362-L22364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22362-L22364) · [Before (L21760-L21763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21760-L21763)

```diff
-       H: () => it,
-       c: () => bt,
-       g: () => qt,
-       h: () => rt,
+       b: () => uN,
+       f: () => RN,
+       j: () => BN,
```

#### 2897. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21768-L21769` → after: `L22369-L22370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22369-L22370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22369-L22370) · [Before (L21768-L21769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21768-L21769)

```diff
-       w: () => Gt,
-       z: () => et
+       u: () => HN,
+       x: () => FN
```

#### 2898. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21771-L21773` → after: `L22372-L22374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22372-L22374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22372-L22374) · [Before (L21771-L21773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21771-L21773)

```diff
-     var Lt = ht(41223),
-       Rt = ht(2345),
-       At = ht(41323);
+     var tN = eN(41252),
+       ON = eN(2378),
+       VN = eN(41356);
```

#### 2899. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21799` → after: `L22400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22400) · [Before (L21799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21799)

```diff
-         Lt = null !== ht && void 0 !== ht && ht.model ? ht : null;
+         tN = null !== eN && void 0 !== eN && eN.model ? eN : null;
```

#### 2900. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21819` → after: `L22420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22420) · [Before (L21819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21819)

```diff
-         indices: null !== (ht = null === (Lt = pt.geometry.indexData) || void 0 === Lt ? void 0 : Lt.slice()) && void 0 !== ht ? ht : [],
+         indices: null !== (eN = null === (tN = nN.geometry.indexData) || void 0 === tN ? void 0 : tN.slice()) && void 0 !== eN ? eN : [],
```

#### 2901. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21834` → after: `L22435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22435) · [Before (L21834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21834)

```diff
-         const ht = At.b.UVKind,
+         const eN = VN.e.UVKind,
```

#### 2902. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21836` → after: `L22437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22437) · [Before (L21836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21836)

```diff
-         Ut(Lt, tt.UUt(), pt), tt.setVerticesData(ht, Lt)
+         KN(tN, NN.WuN(), nN), NN.setVerticesData(eN, tN)
```

#### 2903. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21842` → after: `L22443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22443) · [Before (L21842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21842)

```diff
-       return !!(null !== (pt = tt.metadata) && void 0 !== pt && null !== (ht = pt.yV) && void 0 !== ht && null !== (Lt = ht.extras) && void 0 !== Lt && Lt.bloxdProcessed || null !== (Rt = tt.parent) && void 0 !== Rt && null !== (At = Rt.metadata) && void 0 !== At && null !== (bt  … [truncated]
+       return !!(null !== (nN = NN.metadata) && void 0 !== nN && null !== (eN = nN.yE) && void 0 !== eN && null !== (tN = eN.extras) && void 0 !== tN && tN.bloxdProcessed || null !== (ON = NN.parent) && void 0 !== ON && null !== (VN = ON.metadata) && void 0 !== VN && null !== (uN  … [truncated]
```

#### 2904. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21858` → after: `L22459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22459) · [Before (L21858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21858)

```diff
-         tt.sm.set(pt, pt, pt), tt.bakeCurrentTransformIntoVertices(!1)
+         NN.pr.set(nN, nN, nN), NN.bakeCurrentTransformIntoVertices(!1)
```

#### 2905. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21864` → after: `L22465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22465) · [Before (L21864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21864)

```diff
-       return (0, Rt.o)(`v${ft}|${JSON.stringify(tt)}|${pt}`)
+       return (0, ON.s)(`v${jN}|${JSON.stringify(NN)}|${nN}`)
```

#### 2906. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21885` → after: `L22486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22486) · [Before (L21885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21885)

```diff
-         }(tt)) || void 0 === ht || null === (Lt = ht.extras) || void 0 === Lt ? void 0 : Lt.bloxdBuildHash) && void 0 !== pt ? pt : null
+         }(NN)) || void 0 === eN || null === (tN = eN.extras) || void 0 === tN ? void 0 : tN.bloxdBuildHash) && void 0 !== nN ? nN : null
```

#### 2907. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21898-L21899` → after: `L22499-L22500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22499-L22500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22499-L22500) · [Before (L21898-L21899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21898-L21899)

```diff
-         ht = Lt.ar.One(),
-         Rt = new Lt.ar;
+         eN = tN.AB.One(),
+         ON = new tN.AB;
```

#### 2908. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21906` → after: `L22507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22507) · [Before (L21906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21906)

```diff
-         const tt = Lt.Matrix.Compose(ht, Lt.Quaternion.RotationYawPitchRoll(Tt, Ot, 0), new Lt.ar(et, kt, mt)),
+         const NN = tN.Matrix.Compose(eN, tN.Quaternion.RotationYawPitchRoll(dN, LN, 0), new tN.AB(FN, fN, rN)),
```

#### 2909. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21908` → after: `L22509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22509) · [Before (L21908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21908)

```diff
-         for (let ht = 0; ht < At.length; ht += 3) Lt.ar.TransformCoordinatesFromFloatsToRef(At[ht], At[ht + 1], At[ht + 2], tt, Rt), pt.positions.push(Rt.x, Rt.y, Rt.z), Lt.ar.TransformNormalFromFloatsToRef(bt[ht], bt[ht + 1], bt[ht + 2], tt, Rt), pt.normals.push(Rt.x, Rt.y, Rt.z … [truncated]
+         for (let eN = 0; eN < VN.length; eN += 3) tN.AB.TransformCoordinatesFromFloatsToRef(VN[eN], VN[eN + 1], VN[eN + 2], NN, ON), nN.positions.push(ON.x, ON.y, ON.z), tN.AB.TransformNormalFromFloatsToRef(uN[eN], uN[eN + 1], uN[eN + 2], NN, ON), nN.normals.push(ON.x, ON.y, ON.z … [truncated]
```

#### 2910. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21915` → after: `L22516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22516) · [Before (L21915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21915)

```diff
-   42251: (tt, pt, ht) => {
+   42248: (NN, nN, eN) => {
```

#### 2911. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21919-L21920` → after: `L22519-L22521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22519-L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22519-L22521) · [Before (L21919-L21920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21919-L21920)

```diff
-       h: () => cp,
-       i: () => kh
+       g: () => ne,
+       j: () => mn,
+       k: () => re
```

#### 2912. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21922-L21925` → after: `L22523-L22526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22523-L22526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22523-L22526) · [Before (L21922-L21925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21922-L21925)

```diff
-     var Lt = ht(41157),
-       Rt = ht(3006),
-       At = ht(41988),
-       bt = ht(42260),
+     var tN = eN(41197),
+       ON = eN(3112),
+       VN = eN(41998),
+       uN = eN(42254),
```

#### 2913. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21927-L21928` → after: `L22528-L22529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22528-L22529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22528-L22529) · [Before (L21927-L21928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21927-L21928)

```diff
-       Gt = ht(11932),
-       et = ht(12029);
+       HN = eN(12141),
+       FN = eN(12234);
```

#### 2914. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21931` → after: `L22532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22532) · [Before (L21931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21931)

```diff
-       return new Set(et.p.filter((tt => "water" === tt.family)).flatMap((pt => {
+       return new Set(FN.m.filter((NN => "water" === NN.family)).flatMap((nN => {
```

#### 2915. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21937` → after: `L22538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22538) · [Before (L21937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21937)

```diff
-         return [...tt ? [Rt] : [], ht, (0, et.h)(ht), ...(0, et.k)(ht, Lt)]
+         return [...NN ? [ON] : [], eN, (0, FN.d)(eN), ...(0, FN.h)(eN, tN)]
```

#### 2916. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21946` → after: `L22547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22547) · [Before (L21946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21946)

```diff
-       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : et.d;
+       let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FN.b;
```

#### 2917. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21951` → after: `L22552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22552) · [Before (L21951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21951)

```diff
-       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : et.d;
+       let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FN.b;
```

#### 2918. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21954` → after: `L22555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22555) · [Before (L21954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21954)

```diff
-     const rt = new Set(et.p.filter((tt => "lava" === tt.family)).flatMap((tt => {
+     const BN = new Set(FN.m.filter((NN => "lava" === NN.family)).flatMap((NN => {
```

#### 2919. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21960` → after: `L22561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22561) · [Before (L21960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21960)

```diff
-       return [Lt, pt, (0, et.h)(pt), ...(0, et.k)(pt, ht)]
+       return [tN, nN, (0, FN.d)(nN), ...(0, FN.h)(nN, eN)]
```

#### 2920. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21966-L21983` → after: `L22567-L22584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22567-L22584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22567-L22584) · [Before (L21966-L21983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21966-L21983)

```diff
-     var Kt = ht(42226),
-       it = ht(26),
-       qt = ht(707),
-       ot = ht(5543),
-       It = ht(41995),
-       Qt = ht(5546),
-       Yt = ht(22),
-       Bt = ht(3028),
-       Dt = ht(3132),
-       Mt = ht(42085),
-       Ct = ht(41362),
-       jt = ht(41422),
-       lt = ht(41223),
-       Xt = ht(41388),
-       st = ht(41323),
-       dt = ht(42113),
- ... (2 more removed lines; see GitHub link above)
+     var TN = eN(42232),
+       hN = eN(27),
+       RN = eN(730),
+       XN = eN(5629),
+       YN = eN(42005),
+       gN = eN(5633),
+       JN = eN(21),
+       iN = eN(3125),
+       wN = eN(3224),
+       ZN = eN(42100),
+       bN = eN(41401),
+       GN = eN(41471),
+       sN = eN(41252),
+       cN = eN(41437),
+       oN = eN(41356),
+       yN = eN(42114),
+ ... (2 more added lines; see GitHub link above)
```

#### 2921. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21987-L21988` → after: `L22588-L22589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22588-L22589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22588-L22589) · [Before (L21987-L21988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21987-L21988)

```diff
-       (0, ut.e)(tt);
-       const ht = ot.b.getTexture(pt, Qt.g.BLOCK).url,
+       (0, MN.c)(NN);
+       const eN = XN.c.getTexture(nN, gN.f.BLOCK).url,
```

#### 2922. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21991` → after: `L22592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22592) · [Before (L21991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21991)

```diff
-       const Rt = (0, Xt.r)(tt, {
+       const ON = (0, cN.o)(NN, {
```

#### 2923. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21995` → after: `L22596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22596) · [Before (L21995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21995)

```diff
-           samplingMode: Xt.g.nearestNearestMipLinear,
+           samplingMode: cN.e.nearestNearestMipLinear,
```

#### 2924. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21997-L21998` → after: `L22598-L22599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22598-L22599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22598-L22599) · [Before (L21997-L21998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L21997-L21998)

```diff
-             wrapU: Xt.c.clamp,
-             wrapV: Xt.c.clamp,
+             wrapU: cN.b.clamp,
+             wrapV: cN.b.clamp,
```

#### 2925. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22004-L22006` → after: `L22605-L22607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22605-L22607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22605-L22607) · [Before (L22004-L22006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22004-L22006)

```diff
-         } = (0, Ct.e)({
-           name: `${pt}BlockModelMeshMat`,
-           bK: tt,
+         } = (0, bN.c)({
+           name: `${nN}BlockModelMeshMat`,
+           VT: NN,
```

#### 2926. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22009` → after: `L22610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22610) · [Before (L22009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22009)

```diff
-             transparencyMode: st.b.MATERIAL_ALPHATEST,
+             transparencyMode: oN.e.MATERIAL_ALPHATEST,
```

#### 2927. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22029` → after: `L22630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22630) · [Before (L22029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22029)

```diff
-       return (0, dt.m)((0, Bt.d)().Wm, tt, (0, Wt.j)({
+       return (0, yN.q)((0, iN.g)().Ir, NN, (0, CN.h)({
```

#### 2928. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22044-L22045` → after: `L22645-L22646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22645-L22646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22645-L22646) · [Before (L22044-L22045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22044-L22045)

```diff
-         const ht = nt(`${pt}CstmPlnMdl1`);
-         ht.GK = !1, ht.rotation.set(...Ut.rotation), ht.bakeCurrentTransformIntoVertices();
+         const eN = IN(`${nN}CstmPlnMdl1`);
+         eN.KT = !1, eN.rotation.set(...KN.rotation), eN.bakeCurrentTransformIntoVertices();
```

#### 2929. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22049-L22050` → after: `L22650-L22651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22650-L22651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22650-L22651) · [Before (L22049-L22050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22049-L22050)

```diff
-       const bt = (0, dt.l)(Rt, At.size > 1, !1);
-       return bt.GK = !1, bt
+       const uN = (0, yN.m)(ON, VN.size > 1, !1);
+       return uN.KT = !1, uN
```

#### 2930. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22081` → after: `L22682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22682) · [Before (L22081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22081)

```diff
-     const Nt = new lt.ar(.5, .5, .5);
+     const QN = new sN.AB(.5, .5, .5);
```

#### 2931. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22085` → after: `L22686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22686) · [Before (L22085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22085)

```diff
-           const ht = lt.Matrix.Compose(lt.ar.One(), lt.Quaternion.RotationYawPitchRoll(tt.rotation[1], tt.rotation[0], tt.rotation[2]), lt.ar.FromArray(tt.position)),
+           const eN = sN.Matrix.Compose(sN.AB.One(), sN.Quaternion.RotationYawPitchRoll(NN.rotation[1], NN.rotation[0], NN.rotation[2]), sN.AB.FromArray(NN.position)),
```

#### 2932. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22089` → after: `L22690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22690) · [Before (L22089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22089)

```diff
-               sm: At
+               pr: VN
```

#### 2933. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22094-L22096` → after: `L22695-L22697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22695-L22697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22695-L22697) · [Before (L22094-L22096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22094-L22096)

```diff
-         Rt = lt.ar.TransformCoordinates(lt.ar.Zero(), Lt),
-         At = lt.ar.TransformNormal(new lt.ar(1, 0, 0), Lt),
-         bt = lt.ar.TransformNormal(new lt.ar(0, 1, 0), Lt),
+         ON = sN.AB.TransformCoordinates(sN.AB.Zero(), tN),
+         VN = sN.AB.TransformNormal(new sN.AB(1, 0, 0), tN),
+         uN = sN.AB.TransformNormal(new sN.AB(0, 1, 0), tN),
```

#### 2934. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22102` → after: `L22703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22703) · [Before (L22102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22102)

```diff
-         texture: ot.b.getTexture(pt, Qt.g.BLOCK).url
+         texture: XN.c.getTexture(nN, gN.f.BLOCK).url
```

#### 2935. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22112` → after: `L22713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22713) · [Before (L22112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22112)

```diff
-           return Zt("CentreCross" === ht ? Ft : tt.customPlanesInfo).map((tt => {
+           return kN("CentreCross" === eN ? vN : NN.customPlanesInfo).map((NN => {
```

#### 2936. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22144` → after: `L22745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22745) · [Before (L22144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22144)

```diff
-       (0, ut.e)(tt);
+       (0, MN.c)(NN);
```

#### 2937. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22150` → after: `L22751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22751) · [Before (L22150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22150)

```diff
-       return Et(tt, pt, Vt(tt, pt.name, At.b))
+       return WN(NN, nN, PN(NN, nN.name, VN.d))
```

#### 2938. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22154` → after: `L22755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22755) · [Before (L22154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22154)

```diff
-       return Et(tt, pt, Vt(tt, pt.name, At.d), ht)
+       return WN(NN, nN, PN(NN, nN.name, VN.f), eN)
```

#### 2939. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22158` → after: `L22759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22759) · [Before (L22158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22158)

```diff
-       const Rt = It.e.getBlockAtlasMaterialForPlacement(tt, !!pt.transTex, !!pt.unlitStandaloneMesh),
+       const ON = YN.c.getBlockAtlasMaterialForPlacement(NN, !!nN.transTex, !!nN.unlitStandaloneMesh),
```

#### 2940. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22164` → after: `L22765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22765) · [Before (L22164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22164)

```diff
-       return At.RD(!0), At
+       return VN.bJ(!0), VN
```

#### 2941. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22166-L22172` → after: `L22767-L22773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22767-L22773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22767-L22773) · [Before (L22166-L22172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22166-L22172)

```diff
-     var St = ht(11984),
-       Jt = ht(417),
-       tp = ht(42160),
-       pp = ht(11987),
-       hp = ht(6360),
-       Lp = ht(42104),
-       Rp = ht(41318);
+     var zN = eN(12191),
+       qN = eN(423),
+       AN = eN(42169),
+       Nn = eN(12198),
+       nn = eN(6421),
+       en = eN(42110),
+       tn = eN(41349);
```

#### 2942. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22176` → after: `L22777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22777) · [Before (L22176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22176)

```diff
-         Kp: ht,
+         Ln: eN,
```

#### 2943. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22188` → after: `L22789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22789) · [Before (L22188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22188)

```diff
-           Kp: ht[1],
+           Ln: eN[1],
```

#### 2944. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22193-L22194` → after: `L22794-L22795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22794-L22795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22794-L22795) · [Before (L22193-L22194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22193-L22194)

```diff
-       }(pt((0, pp.n)(tt.postPiece, null))), bt = lt.Matrix.Translation(-Rt, -ht, -At).multiply(lt.Matrix.Scaling(1 / Lt, 1 / Lt, 1 / Lt)).multiply(lt.Matrix.Translation(0, -.5, 0)), Ut = (tt, ht) => {
-         const Lt = Lt => (0, Lp.j)((0, Lp.d)(pt((0, pp.n)(tt, Lt))), ht.m);
+       }(nN((0, Nn.o)(NN.postPiece, null))), uN = sN.Matrix.Translation(-ON, -eN, -VN).multiply(sN.Matrix.Scaling(1 / tN, 1 / tN, 1 / tN)).multiply(sN.Matrix.Translation(0, -.5, 0)), KN = (NN, eN) => {
+         const tN = tN => (0, en.i)((0, en.d)(nN((0, Nn.o)(NN, tN))), eN.m);
```

#### 2945. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22197` → after: `L22798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22798) · [Before (L22197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22197)

```diff
-           arms: pp.s.map(((tt, pt) => Lt(pt)))
+           arms: Nn.t.map(((NN, nN) => tN(nN)))
```

#### 2946. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22205` → after: `L22806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22806) · [Before (L22205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22205)

```diff
-           arms: Gt.arms.map(((tt, pt) => (0, Lp.f)([
+           arms: HN.arms.map(((NN, nN) => (0, en.h)([
```

#### 2947. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22219` → after: `L22820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22820) · [Before (L22219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22219)

```diff
-       return (0, Lp.f)([ht, ...Rt].map((tt => [tt, null])))
+       return (0, en.h)([eN, ...ON].map((NN => [NN, null])))
```

#### 2948. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22231-L22232` → after: `L22832-L22833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22832-L22833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22832-L22833) · [Before (L22231-L22232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22231-L22232)

```diff
-       if (!Lt) throw new Error(`"${ht}" has no node named "${pt}"`);
-       if (!Lt.length) throw new Error(`"${ht}" node "${pt}" has no mesh`);
+       if (!tN) throw new Error(`"${eN}" has no node named "${nN}"`);
+       if (!tN.length) throw new Error(`"${eN}" node "${nN}" has no mesh`);
```

#### 2949. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22234-L22235` → after: `L22835-L22836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22835-L22836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22835-L22836) · [Before (L22234-L22235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22234-L22235)

```diff
-         const ht = (0, Rp.q)(tt, pt);
-         return (0, Lp.j)(ht, tt.worldMatrix(pt, !1)),
+         const eN = (0, tn.o)(NN, nN);
+         return (0, en.i)(eN, NN.worldMatrix(nN, !1)),
```

#### 2950. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22249` → after: `L22850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22850) · [Before (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22249)

```diff
-       return (0, Lp.f)(Rt)
+       return (0, en.h)(ON)
```

#### 2951. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22251` → after: `L22852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22852) · [Before (L22251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22251)

```diff
-     var ep = ht(42052);
+     var Hn = eN(42070);
```

#### 2952. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22259-L22260` → after: `L22860-L22861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22860-L22861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22860-L22861) · [Before (L22259-L22260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22259-L22260)

```diff
-       const Lt = ot.b.getModel(pt, Qt.d.BLOCK).url,
-         Rt = await (0, jt.i)("", tt, Lt, (() => ot.b.getModelOverride(pt) ? {
+       const tN = XN.c.getModel(nN, gN.d.BLOCK).url,
+         ON = await (0, GN.i)("", NN, tN, (() => XN.c.getModelOverride(nN) ? {
```

#### 2953. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22263` → after: `L22864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22864) · [Before (L22263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22263)

```diff
-             rootUrl: ot.b.getModel(pt, Qt.d.BLOCK, !0).url
+             rootUrl: XN.c.getModel(nN, gN.d.BLOCK, !0).url
```

#### 2954. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22270` → after: `L22871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22871) · [Before (L22270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22270)

```diff
-       return pt ? ht & pp.h ? tt.stackedPost : tt.post : tt.top
+       return nN ? eN & Nn.j ? NN.stackedPost : NN.post : NN.top
```

#### 2955. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22275` → after: `L22876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22876) · [Before (L22275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22275)

```diff
-       const At = Gt.s[(0, hp.l)(pt.textureInfo)];
+       const VN = HN.C[(0, nn.k)(nN.textureInfo)];
```

#### 2956. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22280-L22281` → after: `L22881-L22882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22881-L22882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22881-L22882) · [Before (L22280-L22281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22280-L22281)

```diff
-         const Lt = (0, ep.g)();
-         for (let Rt = 1; Rt < ht.length; Rt += 2) ht[Rt] = (0, ep.d)(pt, ht[Rt], Lt)
+         const tN = (0, Hn.i)();
+         for (let ON = 1; ON < eN.length; ON += 2) eN[ON] = (0, Hn.h)(nN, eN[ON], tN)
```

#### 2957. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22287` → after: `L22888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22888) · [Before (L22287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22287)

```diff
-         } = null !== (Rt = Lt.named) && void 0 !== Rt ? Rt : {},
+         } = null !== (ON = tN.named) && void 0 !== ON ? ON : {},
```

#### 2958. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22289` → after: `L22890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22890) · [Before (L22289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22289)

```diff
-         mt = (0, dt.m)((0, Bt.d)().Wm, ht, {
+         rN = (0, yN.q)((0, iN.g)().Ir, eN, {
```

#### 2959. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22294` → after: `L22895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22895) · [Before (L22294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22294)

```diff
-             color: (0, Rp.o)(bt, Rp.c, Ut)
+             color: (0, tn.l)(uN, tn.b, KN)
```

#### 2960. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22297` → after: `L22898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22898) · [Before (L22297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22297)

```diff
-       return mt.material = It.e.getBlockAtlasMaterialForPlacement(tt, !!pt.transTex, !!pt.unlitStandaloneMesh), mt.GK = !1, mt
+       return rN.material = YN.c.getBlockAtlasMaterialForPlacement(NN, !!nN.transTex, !!nN.unlitStandaloneMesh), rN.KT = !1, rN
```

#### 2961. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22301` → after: `L22902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22902) · [Before (L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22301)

```diff
-       if (!ht) throw new Error(`"${pt.name}" has no connecting model GLB for model "${pt.model}"`);
+       if (!eN) throw new Error(`"${nN.name}" has no connecting model GLB for model "${nN.model}"`);
```

#### 2962. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22306-L22307` → after: `L22907-L22908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22907-L22908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22907-L22908) · [Before (L22306-L22307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22306-L22307)

```diff
-       }(tt, ht), Rt = void 0 !== pt.attachedTop, At = Rt ? [...pp.f, ...pp.f.map((tt => tt | pp.h))] : pp.f, bt = new Map;
-       for (const Ut of At) bt.set(Ut, (() => Kp(tt, pt, `${pt.name}|${Ut}ConnectingModel`, bp(fp(Lt, Rt, Ut), Ut))));
+       }(NN, eN), ON = void 0 !== nN.attachedTop, VN = ON ? [...Nn.f, ...Nn.f.map((NN => NN | Nn.j))] : Nn.f, uN = new Map;
+       for (const KN of VN) uN.set(KN, (() => jn(NN, nN, `${nN.name}|${KN}ConnectingModel`, Vn(Bn(tN, ON, KN), KN))));
```

#### 2963. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22313-L22314` → after: `L22914-L22915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22914-L22915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22914-L22915) · [Before (L22313-L22314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22313-L22314)

```diff
-       if (!ht) throw new Error(`"${tt}" variants registered before its connecting meshes were built`);
-       return ht.get((0, pp.p)(pt))
+       if (!eN) throw new Error(`"${NN}" variants registered before its connecting meshes were built`);
+       return eN.get((0, Nn.q)(nN))
```

#### 2964. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22316` → after: `L22917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22917) · [Before (L22316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22316)

```diff
-     var op = ht(11991);
+     var Rn = eN(12203);
```

#### 2965. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22334` → after: `L22935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22935) · [Before (L22334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22334)

```diff
-       const [pt, ht] = op.k.bottom.map(tt), {
+       const [nN, eN] = Rn.m.bottom.map(NN), {
```

#### 2966. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22340-L22341` → after: `L22941-L22942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22941-L22942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22941-L22942) · [Before (L22340-L22341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22340-L22341)

```diff
-           left: (0, Lp.j)((0, Lp.d)(ht), pt.m),
-           right: (0, Lp.j)((0, Lp.d)(Lt), pt.m)
+           left: (0, en.i)((0, en.d)(eN), nN.m),
+           right: (0, en.i)((0, en.d)(tN), nN.m)
```

#### 2967. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22343` → after: `L22944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22944) · [Before (L22343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22343)

```diff
-       }, [Gt, et] = op.k.top.map(tt);
+       }, [HN, FN] = Rn.m.top.map(NN);
```

#### 2968. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22355` → after: `L22956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22956) · [Before (L22355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22355)

```diff
-       return (0, Lp.j)((0, Lp.d)(tt), bt.m)
+       return (0, en.i)((0, en.d)(NN), uN.m)
```

#### 2969. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22364` → after: `L22965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22965) · [Before (L22364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22364)

```diff
-         bt = (0, Lp.f)([
+         uN = (0, en.h)([
```

#### 2970. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22368` → after: `L22969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22969) · [Before (L22368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22368)

```diff
-       return (0, Lp.j)(bt, lt.Matrix.RotationY((pt - 1) * Math.PI / 2).m)
+       return (0, en.i)(uN, sN.Matrix.RotationY((nN - 1) * Math.PI / 2).m)
```

#### 2971. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22375` → after: `L22976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22976) · [Before (L22375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22375)

```diff
-       return `${tt}|${pt}`
+       return `${NN}|${nN}`
```

#### 2972. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22380` → after: `L22981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22981) · [Before (L22380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22380)

```diff
-       if (!Lt) throw new Error(`"${tt}" variants registered before its fence gate meshes were built`);
+       if (!tN) throw new Error(`"${NN}" variants registered before its fence gate meshes were built`);
```

#### 2973. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22383` → after: `L22984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22984) · [Before (L22383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22383)

```diff
-     var Xp = ht(42166);
+     var cn = eN(42173);
```

#### 2974. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22387` → after: `L22988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22988) · [Before (L22387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22387)

```diff
-       Pp = new Set((0, et.s)());
+       Dn = new Set((0, FN.n)());
```

#### 2975. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22398` → after: `L22999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L22999) · [Before (L22398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22398)

```diff
-         return (pt.endsWith(" Leaves") || ht) && (Rt |= Xp.e.vegetation), ("Dirt" === pt || pt.endsWith(" Dirt") || pt.endsWith(" Soil") || ht) && (Rt |= Xp.e.dirt), (sp.has(pt) || Lt) && (Rt |= Xp.e.sand), (dp.has(pt) || Lt || pt.endsWith(" Ore") || Wp.test(pt)) && (Rt |= Xp.e.r … [truncated]
+         return (nN.endsWith(" Leaves") || eN) && (ON |= cn.b.vegetation), ("Dirt" === nN || nN.endsWith(" Dirt") || nN.endsWith(" Soil") || eN) && (ON |= cn.b.dirt), (yn.has(nN) || tN) && (ON |= cn.b.sand), (Cn.has(nN) || tN || nN.endsWith(" Ore") || Mn.test(nN)) && (ON |= cn.b.r … [truncated]
```

#### 2976. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22404` → after: `L23005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23005) · [Before (L22404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22404)

```diff
-             return Xp.e.slab;
+             return cn.b.slab;
```

#### 2977. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22406` → after: `L23007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23007) · [Before (L22406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22406)

```diff
-             return Xp.e.stairs
+             return cn.b.stairs
```

#### 2978. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22408` → after: `L23009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23009) · [Before (L22408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22408)

```diff
-         return ht && gp.has(ht) ? Xp.e.flat | (Fp.has(Lt) ? 0 : Xp.e.vegetation) : ht && np.has(Lt) ? Xp.e.vegetation : 0
+         return eN && pn.has(eN) ? cn.b.flat | (vn.has(tN) ? 0 : cn.b.vegetation) : eN && In.has(tN) ? cn.b.vegetation : 0
```

#### 2979. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22411-L22416` → after: `L23012-L23017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23012-L23017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23012-L23017) · [Before (L22411-L22416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22411-L22416)

```diff
-     var Zp = ht(41376),
-       yp = ht(41398),
-       Np = ht(42263),
-       wp = ht(5678),
-       xp = ht(6670),
-       Hp = ht(42270);
+     var kn = eN(41416),
+       Un = eN(41448),
+       Qn = eN(42258),
+       xn = eN(5750),
+       an = eN(6710),
+       Pn = eN(42266);
```

#### 2980. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22420` → after: `L23021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23021) · [Before (L22420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22420)

```diff
-       return [tt.animTextures.length - 1, 1, null !== (pt = tt.animationInterval) && void 0 !== pt ? pt : 200]
+       return [NN.animTextures.length - 1, 1, null !== (nN = NN.animationInterval) && void 0 !== nN ? nN : 200]
```

#### 2981. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22424` → after: `L23025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23025) · [Before (L22424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22424)

```diff
-       (0, wp.j)(function() {
+       (0, xn.k)(function() {
```

#### 2982. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22426` → after: `L23027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23027) · [Before (L22426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22426)

```diff
-         for (const pt of [Gt.g, Lt.q])
+         for (const nN of [HN.j, tN.y])
```

#### 2983. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22431-L22432` → after: `L23032-L23033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23032-L23033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23032-L23033) · [Before (L22431-L22432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22431-L22432)

```diff
-         return Array.from(tt, (tt => null !== tt && void 0 !== tt ? tt : ""))
-       }()), await (0, xp.u)("block textures");
+         return Array.from(NN, (NN => null !== NN && void 0 !== NN ? NN : ""))
+       }()), await (0, an.w)("block textures");
```

#### 2984. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22439-L22440` → after: `L23040-L23041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23040-L23041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23040-L23041) · [Before (L22439-L22440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22439-L22440)

```diff
-         kt = ht(42277);
-       et(new window.FontFace("Jetbrains Mono", `url(${kt})`).load().then((tt => {
+         fN = eN(42268);
+       FN(new window.FontFace("Jetbrains Mono", `url(${fN})`).load().then((NN => {
```

#### 2985. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22442` → after: `L23043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23043) · [Before (L22442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22442)

```diff
-       }))), tt.fC.fAt({
+       }))), NN.pG.LVN({
```

#### 2986. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22444-L22445` → after: `L23045-L23046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23045-L23046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23045-L23046) · [Before (L22444-L22445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22444-L22445)

```diff
-       }), (0, jt.k)(), await ot.b.requiredAssetsAreGenerated();
-       const mt = ot.b.getGenerationFailure();
+       }), (0, GN.l)(), await XN.c.requiredAssetsAreGenerated();
+       const rN = XN.c.getGenerationFailure();
```

#### 2987. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22447-L22451` → after: `L23048-L23052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23048-L23052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23048-L23052) · [Before (L22447-L22451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22447-L22451)

```diff
-       await (0, xp.u)("items object"), (0, At.m)(), await (0, xp.u)("pick helper"), Bt.h.localPlayerPickActionHelper = new Kt.c(tt, tt.LJ), await (0, xp.u)("block atlas");
-       const rt = ot.b.getBlockAtlasArr(),
-         Dt = ot.b.getBlockAtlasPixels(),
-         Mt = ot.b.getBlockAtlasWidth(),
-         lt = Gt.r.flatMap((tt => {
+       await (0, an.w)("items object"), (0, VN.u)(), await (0, an.w)("pick helper"), iN.h.localPlayerPickActionHelper = new TN.b(NN, NN.cW), await (0, an.w)("block atlas");
+       const BN = XN.c.getBlockAtlasArr(),
+         wN = XN.c.getBlockAtlasPixels(),
+         ZN = XN.c.getBlockAtlasWidth(),
+         sN = HN.z.flatMap((NN => {
```

#### 2988. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22460-L22461` → after: `L23061-L23062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23061-L23062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23061-L23062) · [Before (L22460-L22461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22460-L22461)

```diff
-       const st = tt.Wm.Df();
-       It.e.setUseWebGL2(st);
+       const oN = NN.Ir.wj();
+       YN.c.setUseWebGL2(oN);
```

#### 2989. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22464-L22465` → after: `L23065-L23066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23065-L23066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23065-L23066) · [Before (L22464-L22465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22464-L22465)

```diff
-       Yt.b.get("clientEscMenuOptions").disableTexAtlas && !tt.Dr && (ut = !1, Pt = "options");
-       let gt = ot.b.getImagesPerAtlas();
+       JN.d.get("clientEscMenuOptions").disableTexAtlas && !NN.cB && (MN = !1, DN = "options");
+       let pN = XN.c.getImagesPerAtlas();
```

#### 2990. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22467` → after: `L23068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23068) · [Before (L22467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22467)

```diff
-         const tt = `imagesPerAtlas = ${gt}`;
+         const NN = `imagesPerAtlas = ${pN}`;
```

#### 2991. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22470-L22472` → after: `L23071-L23073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23071-L23073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23071-L23073) · [Before (L22470-L22472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22470-L22472)

```diff
-       const Ft = tt.Wm.engine.getCaps().texture2DArrayMaxLayerCount;
-       ut && st && Ft < gt[0] && (ut = !1, Pt = `maxLayerCount = ${Ft}, layerCount = ${gt[0]}`);
-       const nt = tt.Wm.engine.getCaps().maxTextureSize,
+       const vN = NN.Ir.engine.getCaps().texture2DArrayMaxLayerCount;
+       MN && oN && vN < pN[0] && (MN = !1, DN = `maxLayerCount = ${vN}, layerCount = ${pN[0]}`);
+       const IN = NN.Ir.engine.getCaps().maxTextureSize,
```

#### 2992. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22474-L22475` → after: `L23075-L23076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23075-L23076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23075-L23076) · [Before (L22474-L22475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22474-L22475)

```diff
-       ut && nt < vt && (ut = !1, Pt = `maxTextureSize = ${nt}, textureSize = ${vt}`), console.log("Graphics backend", null !== (pt = null === (Rt = tt.Wm.ff) || void 0 === Rt ? void 0 : Rt.backendName) && void 0 !== pt ? pt : `webgl${tt.Wm.engine.Mf}`, "useTexAtlas", ut, "reason" … [truncated]
-       const Zt = Math.floor(Object.keys((0, Jt.U)(Gt.g)).length / 50);
+       MN && IN < SN && (MN = !1, DN = `maxTextureSize = ${IN}, textureSize = ${SN}`), console.log("Graphics backend", null !== (nN = null === (ON = NN.Ir.Rj) || void 0 === ON ? void 0 : ON.backendName) && void 0 !== nN ? nN : `webgl${NN.Ir.engine.Zj}`, "useTexAtlas", MN, "reason" … [truncated]
+       const kN = Math.floor(Object.keys((0, qN.M)(HN.j)).length / 50);
```

#### 2993. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22477-L22478` → after: `L23078-L23079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23078-L23079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23078-L23079) · [Before (L22477-L22478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22477-L22478)

```diff
-         Nt += 1, Nt % 50 === 0 && (it.m.bm("matchmakeAndPlayStepCompleted", {
-           step: qt.k.REGISTRATION,
+         QN += 1, QN % 50 === 0 && (hN.k.dr("matchmakeAndPlayStepCompleted", {
+           step: RN.n.REGISTRATION,
```

#### 2994. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22482` → after: `L23083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23083) · [Before (L22482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22482)

```diff
-         }))), await (0, xp.u)(`block ${tt}`)
+         }))), await (0, an.w)(`block ${NN}`)
```

#### 2995. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22485-L22486` → after: `L23086-L23087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23086-L23087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23086-L23087) · [Before (L22485-L22486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22485-L22486)

```diff
-       for (const ht in (0, Jt.U)(Gt.g)) {
-         const pt = Gt.g[ht],
+       for (const eN in (0, qN.M)(HN.j)) {
+         const nN = HN.j[eN],
```

#### 2996. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22490` → after: `L23091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23091) · [Before (L22490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22490)

```diff
-           if (bh(Gt.g[tt], pt)) {
+           if (Ke(HN.j[NN], nN)) {
```

#### 2997. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22496` → after: `L23097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23097) · [Before (L22496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22496)

```diff
-           await (0, xp.u)(`block ${ht} model`);
+           await (0, an.w)(`block ${eN} model`);
```

#### 2998. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22499` → after: `L23100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23100) · [Before (L22499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22499)

```diff
-               mht: await Rh(pt.model).getMesh(tt.Wm.bJ(), pt),
+               OeN: await Ve(nN.model).getMesh(NN.Ir.UW(), nN),
```

#### 2999. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22502-L22508` → after: `L23103-L23109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23103-L23109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23103-L23109) · [Before (L22502-L22508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22502-L22508)

```diff
-               jK: pt.jK,
-               xW: Uh(ht),
-               vr: null !== (Rt = pt.vr) && void 0 !== Rt ? Rt : null,
-               lK: null !== (At = pt.lK) && void 0 !== At ? At : null,
-               Zr: pt.Zr,
-               RJ: vp(ht, pt.model),
-               hht: () => eh(pt, pt)
+               GT: nN.GT,
+               gC: He(eN),
+               xB: null !== (ON = nN.xB) && void 0 !== ON ? ON : null,
+               sT: null !== (VN = nN.sT) && void 0 !== VN ? VN : null,
+               aB: nN.aB,
+               DW: Sn(eN, nN.model),
+               mnN: () => fe(nN, nN)
```

#### 3000. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22510` → after: `L23111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23111) · [Before (L22510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22510)

```diff
-             tt.qm.ett(pt.id, bt), null !== pt.meta.metaStr && await zp(tt, ht, bt), await yt(ht)
+             NN.Jr.HNN(nN.id, uN), null !== nN.meta.metaStr && await Wn(NN, eN, uN), await UN(eN)
```

#### 3001. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22516-L22517` → after: `L23117-L23118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23117-L23118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23117-L23118) · [Before (L22516-L22517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22516-L22517)

```diff
-             if ("number" === typeof pt.textureInfo[0]) pt.textureInfo.length > 3 && (Rt = !0), tt.qm.Oht(ht, {
-               Lht: [],
+             if ("number" === typeof nN.textureInfo[0]) nN.textureInfo.length > 3 && (ON = !0), NN.Jr.ueN(eN, {
+               WnN: [],
```

#### 3002. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22519` → after: `L23120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23120) · [Before (L22519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22519)

```diff
-               Rht: Rt
+               znN: ON
```

#### 3003. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22526-L22533` → after: `L23127-L23134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23127-L23134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23127-L23134) · [Before (L22526-L22533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22526-L22533)

```diff
-                 const Ut = `${ht}${bt}`;
-                 if (ut && void 0 !== pt.atlasIdx[bt]) tt.qm.Oht(Ut, {
-                   Lht: rt,
-                   eht: Dt,
-                   kht: Mt,
-                   Ght: pt.atlasIdx[bt],
-                   Rht: Rt,
-                   XK: lt
+                 const KN = `${eN}${uN}`;
+                 if (MN && void 0 !== nN.atlasIdx[uN]) NN.Jr.ueN(KN, {
+                   WnN: BN,
+                   eeN: wN,
+                   teN: ZN,
+                   neN: nN.atlasIdx[uN],
+                   znN: ON,
+                   cT: sN
```

#### 3004. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22538-L22539` → after: `L23139-L23140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23139-L23140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23139-L23140) · [Before (L22538-L22539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22538-L22539)

```diff
-                       Lht: [ot.b.getTexture("string" === typeof pt ? pt : Ut, Qt.g.BLOCK).url],
-                       Rht: Rt
+                       WnN: [XN.c.getTexture("string" === typeof nN ? nN : KN, gN.f.BLOCK).url],
+                       znN: ON
```

#### 3005. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22541` → after: `L23142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23142) · [Before (L22541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22541)

```diff
-                   ("string" === typeof pt ? 0 : pt.animTextures.length) > 0 && (ht.XK = Vp(pt)), tt.qm.Oht(Ut, ht)
+                   ("string" === typeof nN ? 0 : nN.animTextures.length) > 0 && (eN.cT = En(nN)), NN.Jr.ueN(KN, eN)
```

#### 3006. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22547` → after: `L23148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23148) · [Before (L22547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22547)

```diff
-                   const pt = `${ht}${tt}`;
+                   const nN = `${eN}${NN}`;
```

#### 3007. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22557-L22560` → after: `L23158-L23161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23158-L23161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23158-L23161) · [Before (L22557-L22560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22557-L22560)

```diff
-             if (ut && void 0 !== pt.atlasIdx) tt.qm.Oht(ht, {
-               Lht: rt,
-               eht: Dt,
-               kht: Mt,
+             if (MN && void 0 !== nN.atlasIdx) NN.Jr.ueN(eN, {
+               WnN: BN,
+               eeN: wN,
+               teN: ZN,
```

#### 3008. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22562-L22568` → after: `L23163-L23169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23163-L23169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23163-L23169) · [Before (L22562-L22568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22562-L22568)

```diff
-               rht: !1,
-               Ght: pt.atlasIdx[0],
-               Rht: Rt && !Lt,
-               Aht: Lt,
-               bht: At,
-               Uht: bt,
-               XK: lt
+               KeN: !1,
+               neN: nN.atlasIdx[0],
+               znN: ON && !tN,
+               qnN: tN,
+               AnN: VN,
+               NeN: uN,
+               cT: sN
```

#### 3009. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22571-L22573` → after: `L23172-L23174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23172-L23174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23172-L23174) · [Before (L22571-L22573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22571-L22573)

```diff
-               const Gt = ot.b.getTexture(ht, Qt.g.BLOCK).url;
-               tt.qm.Oht(ht, {
-                 Lht: [Gt],
+               const HN = XN.c.getTexture(eN, gN.f.BLOCK).url;
+               NN.Jr.ueN(eN, {
+                 WnN: [HN],
```

#### 3010. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22575-L22580` → after: `L23176-L23181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23176-L23181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23176-L23181) · [Before (L22575-L22580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22575-L22580)

```diff
-                 rht: !1,
-                 Rht: Rt,
-                 Aht: Lt,
-                 bht: At,
-                 Uht: bt,
-                 XK: Vp(pt.textureInfo)
+                 KeN: !1,
+                 znN: ON,
+                 qnN: tN,
+                 AnN: VN,
+                 NeN: uN,
+                 cT: En(nN.textureInfo)
```

#### 3011. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22585-L22591` → after: `L23186-L23192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23186-L23192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23186-L23192) · [Before (L22585-L22591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22585-L22591)

```diff
-             tt.qm.Oht(ht, {
-               Lht: rt,
-               eht: Dt,
-               kht: Mt,
-               Ght: Lt,
-               Rht: Rt,
-               XK: lt
+             NN.Jr.ueN(eN, {
+               WnN: BN,
+               eeN: wN,
+               teN: ZN,
+               neN: tN,
+               znN: ON,
+               cT: sN
```

#### 3012. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22594-L22597` → after: `L23195-L23198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23195-L23198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23195-L23198) · [Before (L22594-L22597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22594-L22597)

```diff
-             const Lt = ot.b.getTexture(pt.textureInfo, Qt.g.BLOCK).url;
-             tt.qm.Oht(ht, {
-               Lht: [Lt],
-               Rht: Rt
+             const tN = XN.c.getTexture(nN.textureInfo, gN.f.BLOCK).url;
+             NN.Jr.ueN(eN, {
+               WnN: [tN],
+               znN: ON
```

#### 3013. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22600-L22604` → after: `L23201-L23205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23201-L23205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23201-L23205) · [Before (L22600-L22604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22600-L22604)

```diff
-           tt.qm.ett(pt.id, {
-             material: void 0 === Lt ? ht : Lt,
-             sO: pt.sO,
-             solid: null !== (wt = pt.solid) && void 0 !== wt ? wt : !pt.sO,
-             jK: pt.jK,
+           NN.Jr.HNN(nN.id, {
+             material: void 0 === tN ? eN : tN,
+             IL: nN.IL,
+             solid: null !== (lN = nN.solid) && void 0 !== lN ? lN : !nN.IL,
+             GT: nN.GT,
```

#### 3014. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22606-L22609` → after: `L23207-L23210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23207-L23210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23207-L23210) · [Before (L22606-L22609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22606-L22609)

```diff
-             vr: null !== (xt = pt.vr) && void 0 !== xt ? xt : null,
-             lK: null !== (Ht = pt.lK) && void 0 !== Ht ? Ht : null,
-             Zr: pt.Zr,
-             RJ: vp(ht, pt.model)
+             xB: null !== (xN = nN.xB) && void 0 !== xN ? xN : null,
+             sT: null !== (aN = nN.sT) && void 0 !== aN ? aN : null,
+             aB: nN.aB,
+             DW: Sn(eN, nN.model)
```

#### 3015. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22611` → after: `L23212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23212) · [Before (L22611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22611)

```diff
-         }(0, At.u)(ht, pt.id, tt.Wm.bJ(), void 0)
+         }(0, VN.G)(eN, nN.id, NN.Ir.UW(), void 0)
```

#### 3016. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22613` → after: `L23214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23214) · [Before (L22613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22613)

```diff
-       for (const ht in Lt.q) {
+       for (const eN in tN.y) {
```

#### 3017. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22615-L22616` → after: `L23216-L23217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23216-L23217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23216-L23217) · [Before (L22615-L22616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22615-L22616)

```diff
-         const pt = Lt.q[ht];
-         await (0, xp.u)(`item ${ht}`), (0, At.u)(ht, pt.id, tt.Wm.bJ(), pt.type)
+         const nN = tN.y[eN];
+         await (0, an.w)(`item ${eN}`), (0, VN.G)(eN, nN.id, NN.Ir.UW(), nN.type)
```

#### 3018. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22618` → after: `L23219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23219) · [Before (L22618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22618)

```diff
-       return await (0, xp.u)("block overlays"),
+       return await (0, an.w)("block overlays"),
```

#### 3019. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22620` → after: `L23221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23221) · [Before (L22620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22620)

```diff
-           const pt = tt.Wm.bJ();
+           const nN = NN.Ir.UW();
```

#### 3020. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22623` → after: `L23224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23224) · [Before (L22623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22623)

```diff
-             const Rt = ot.b.getTexture(`destroy_stage_${Lt}`, Qt.g.BLOCK).url,
+             const ON = XN.c.getTexture(`destroy_stage_${tN}`, gN.f.BLOCK).url,
```

#### 3021. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22625-L22626` → after: `L23226-L23227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23226-L23227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23226-L23227) · [Before (L22625-L22626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22625-L22626)

```diff
-                 wrapU: Xt.c.clamp,
-                 wrapV: Xt.c.clamp,
+                 wrapU: cN.b.clamp,
+                 wrapV: cN.b.clamp,
```

#### 3022. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22629` → after: `L23230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23230) · [Before (L22629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22629)

```diff
-               bt = (0, Xt.r)(pt, {
+               uN = (0, cN.o)(nN, {
```

#### 3023. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22633` → after: `L23234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23234) · [Before (L22633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22633)

```diff
-                 samplingMode: Xt.g.nearestNearestMipLinear,
+                 samplingMode: cN.e.nearestNearestMipLinear,
```

#### 3024. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22637` → after: `L23238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23238) · [Before (L22637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22637)

```diff
-                 transparencyMode: Zp.l.alphaTest,
+                 transparencyMode: kn.q.alphaTest,
```

#### 3025. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22642-L22644` → after: `L23243-L23245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23243-L23245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23243-L23245) · [Before (L22642-L22644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22642-L22644)

```diff
-               Gt = (0, Ct.e)({
-                 name: `breakingBoxTexture${Lt}`,
-                 bK: pt,
+               HN = (0, bN.c)({
+                 name: `breakingBoxTexture${tN}`,
+                 VT: nN,
```

#### 3026. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22648-L22649` → after: `L23249-L23250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23249-L23250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23249-L23250) · [Before (L22648-L22649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22648-L22649)

```diff
-             null === (ht = tt.Wm.ff) || void 0 === ht || ht.prepareTexture(bt);
-             const et = (0, dt.m)(tt.Wm, `breakingBox${Lt}`, (0, Wt.e)({
+             null === (eN = NN.Ir.Rj) || void 0 === eN || eN.prepareTexture(uN);
+             const FN = (0, yN.q)(NN.Ir, `breakingBox${tN}`, (0, CN.c)({
```

#### 3027. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22654` → after: `L23255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23255) · [Before (L22654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22654)

```diff
-             et.material = Gt, tt.Wm.kK(et), et.RD(!1), tt.Wm.RTt.push(et)
+             FN.material = HN, NN.Ir.FT(FN), FN.bJ(!1), NN.Ir.TrN.push(FN)
```

#### 3028. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22659-L22663` → after: `L23260-L23264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23260-L23264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23260-L23264) · [Before (L22659-L22663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22659-L22663)

```diff
-             bK: pt
-           } = tt.Wm, ht = (0, Wt.e)({
-             width: Np.d,
-             height: Np.d,
-             depth: Np.d
+             VT: nN
+           } = NN.Ir, eN = (0, CN.c)({
+             width: Qn.g,
+             height: Qn.g,
+             depth: Qn.g
```

#### 3029. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22665-L22666` → after: `L23266-L23267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23266-L23267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23266-L23267) · [Before (L22665-L22666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22665-L22666)

```diff
-           for (let rt = 0; rt < Lt; rt++) Rt[4 * rt + 3] = ht.positions[3 * rt + 2] < 0 ? ap : Np.e;
-           const At = (0, dt.m)(tt.Wm, "highlight", {
+           for (let BN = 0; BN < tN; BN++) ON[4 * BN + 3] = eN.positions[3 * BN + 2] < 0 ? zn : Qn.h;
+           const VN = (0, yN.q)(NN.Ir, "highlight", {
```

#### 3030. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22673` → after: `L23274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23274) · [Before (L22673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22673)

```diff
-               ...yp.b,
+               ...Un.d,
```

#### 3031. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22677` → after: `L23278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23278) · [Before (L22677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22677)

```diff
-               transparencyMode: Zp.l.alphaBlend
+               transparencyMode: kn.q.alphaBlend
```

#### 3032. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22679` → after: `L23280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23280) · [Before (L22679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22679)

```diff
-           At.material = (0, Ct.e)({
+           VN.material = (0, bN.c)({
```

#### 3033. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22681` → after: `L23282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23282) · [Before (L22681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22681)

```diff
-             bK: pt,
+             VT: nN,
```

#### 3034. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22689` → after: `L23290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23290) · [Before (L22689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22689)

```diff
-           (0, Hp.g)(Ut, Gt, et);
+           (0, Pn.f)(KN, HN, FN);
```

#### 3035. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22691` → after: `L23292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23292) · [Before (L22691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22691)

```diff
-               const bt = (0, dt.t)(tt.Wm, ht, {
+               const uN = (0, yN.v)(NN.Ir, eN, {
```

#### 3036. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22693` → after: `L23294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23294) · [Before (L22693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22693)

```diff
-                 indices: Hp.b
+                 indices: Pn.c
```

#### 3037. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22695` → after: `L23296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23296) · [Before (L22695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22695)

```diff
-               return bt.material = (0, Ct.e)({
+               return uN.material = (0, bN.c)({
```

#### 3038. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22697` → after: `L23298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23298) · [Before (L22697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22697)

```diff
-                 bK: pt,
+                 VT: nN,
```

#### 3039. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22699` → after: `L23300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23300) · [Before (L22699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22699)

```diff
-               }).mirror, bt.parent = At, bt.GK = !1, bt.zr = !0, tt.Wm.kK(bt), bt
+               }).mirror, uN.parent = VN, uN.KT = !1, uN.qB = !0, NN.Ir.FT(uN), uN
```

#### 3040. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22703-L22705` → after: `L23304-L23306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23304-L23306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23304-L23306) · [Before (L22703-L22705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22703-L22705)

```diff
-           At.GK = !1, At.zr = !0, At.Sr = !0, tt.Wm.kK(At), At.metadata.KTt = () => {
-             if (At.visibility !== kt && (kt = At.visibility, Tt.visibility = (0, Np.n)(kt)), At.sm.x !== Gt || At.sm.y !== et) {
-               Gt = At.sm.x, et = At.sm.y, (0, Hp.g)(Ut, Gt, et);
+           VN.KT = !1, VN.qB = !0, VN.nj = !0, NN.Ir.FT(VN), VN.metadata.crN = () => {
+             if (VN.visibility !== fN && (fN = VN.visibility, dN.visibility = (0, Qn.y)(fN)), VN.pr.x !== HN || VN.pr.y !== FN) {
+               HN = VN.pr.x, FN = VN.pr.y, (0, Pn.f)(KN, HN, FN);
```

#### 3041. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22708` → after: `L23309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23309) · [Before (L22708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22708)

```diff
-           }, At.RD(!1), tt.Wm.LTt = At
+           }, VN.bJ(!1), NN.Ir.jrN = VN
```

#### 3042. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22712-L22713` → after: `L23313-L23314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23313-L23314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23313-L23314) · [Before (L22712-L22713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22712-L22713)

```diff
-             bK: pt
-           } = tt.Wm, ht = (0, dt.m)(tt.Wm, "floating", (0, Wt.j)({
+             VT: nN
+           } = NN.Ir, eN = (0, yN.q)(NN.Ir, "floating", (0, CN.h)({
```

#### 3043. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22717` → after: `L23318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23318) · [Before (L22717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22717)

```diff
-             ...yp.b,
+             ...Un.d,
```

#### 3044. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22722` → after: `L23323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23323) · [Before (L22722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22722)

```diff
-           ht.material = (0, Ct.e)({
+           eN.material = (0, bN.c)({
```

#### 3045. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22724` → after: `L23325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23325) · [Before (L22724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22724)

```diff
-             bK: pt,
+             VT: nN,
```

#### 3046. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22727-L22728` → after: `L23328-L23329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23328-L23329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23328-L23329) · [Before (L22727-L22728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22727-L22728)

```diff
-           }).mirror, ht.rotation.set(-Math.PI / 2, 0, 0), ht.zr = !0, ht.Sr = !0, tt.Wm.kK(ht), ht.GK = !1, ht.RD(!1), tt.Wm.bbt = ht
-         }(tt), it.m.bm("loadingScreenState", "loadingPage:loadingAssets"), await Promise.all(bt), {
+           }).mirror, eN.rotation.set(-Math.PI / 2, 0, 0), eN.qB = !0, eN.nj = !0, NN.Ir.FT(eN), eN.KT = !1, eN.bJ(!1), NN.Ir.NuN = eN
+         }(NN), hN.k.dr("loadingScreenState", "loadingPage:loadingAssets"), await Promise.all(uN), {
```

#### 3047. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22735` → after: `L23336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23336) · [Before (L22735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22735)

```diff
-       const Rt = Gt.q[pt];
+       const ON = HN.x[nN];
```

#### 3048. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22737` → after: `L23338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23338) · [Before (L22737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22737)

```diff
-       const bt = Gt.g[pt],
+       const uN = HN.j[nN],
```

#### 3049. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22743` → after: `L23344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23344) · [Before (L22743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22743)

```diff
-         const Lt = Gt.g[ot];
+         const tN = HN.j[XN];
```

#### 3050. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22746` → after: `L23347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23347) · [Before (L22746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22746)

```diff
-           await (0, xp.u)(`block ${ot}`);
+           await (0, an.w)(`block ${XN}`);
```

#### 3051. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22748` → after: `L23349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23349) · [Before (L22748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22748)

```diff
-           let Gt = ht.mht;
+           let HN = eN.OeN;
```

#### 3052. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22754-L22755` → after: `L23355-L23356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23355-L23356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23355-L23356) · [Before (L22754-L22755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22754-L22755)

```diff
-             } = Lt.meta, At = (0, tp.m)(pt === St.c.top, ht, null !== Rt && void 0 !== Rt ? Rt : 1);
-             At !== tp.h && (Ut.has(At.key) || Ut.set(At.key, (() => zt(tt.Wm.bJ(), bt, At))), Gt = Ut.get(At.key))
+             } = tN.meta, VN = (0, AN.o)(nN === zN.d.top, eN, null !== ON && void 0 !== ON ? ON : 1);
+             VN !== AN.k && (KN.has(VN.key) || KN.set(VN.key, (() => mN(NN.Ir.UW(), uN, VN))), HN = KN.get(VN.key))
```

#### 3053. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22758-L22760` → after: `L23359-L23361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23359-L23361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23359-L23361) · [Before (L22758-L22760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22758-L22760)

```diff
-             pt !== mt && (et.has(pt) || et.set(pt, (() => ct(tt.Wm.bJ(), Lt))), Gt = et.get(pt))
-           } else(0, pp.G)(bt) ? Gt = qp(pt, Lt.meta.metaStr) : (0, op.w)(bt) && (Gt = lp(pt, Lt.meta.rot, Lt.meta.open));
-           tt.qm.ett(Lt.id, {
+             nN !== rN && (FN.has(nN) || FN.set(nN, (() => EN(NN.Ir.UW(), tN))), HN = FN.get(nN))
+           } else(0, Nn.A)(uN) ? HN = hn(nN, tN.meta.metaStr) : (0, Rn.y)(uN) && (HN = sn(nN, tN.meta.rot, tN.meta.open));
+           NN.Jr.HNN(tN.id, {
```

#### 3054. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22762-L22763` → after: `L23363-L23364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23363-L23364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23363-L23364) · [Before (L22762-L22763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22762-L22763)

```diff
-             mht: Gt,
-             xW: Rt,
+             OeN: HN,
+             gC: ON,
```

#### 3055. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22765-L22771` → after: `L23366-L23372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23366-L23372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23366-L23372) · [Before (L22765-L22771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22765-L22771)

```diff
-             jK: Lt.jK,
-             vr: null !== (Ot = null !== (rt = Lt.vr) && void 0 !== rt ? rt : ht.vr) && void 0 !== Ot ? Ot : null,
-             lK: null !== (ft = null !== (Kt = Lt.lK) && void 0 !== Kt ? Kt : ht.lK) && void 0 !== ft ? ft : null,
-             Zr: null !== (it = Lt.Zr) && void 0 !== it ? it : ht.Zr,
-             RJ: vp(ot, null !== (qt = Lt.model) && void 0 !== qt ? qt : bt.model),
-             hht: () => eh(bt, Lt)
-           }), (0, At.u)(ot, Lt.id, tt.Wm.bJ(), void 0)
+             GT: tN.GT,
+             xB: null !== (LN = null !== (BN = tN.xB) && void 0 !== BN ? BN : eN.xB) && void 0 !== LN ? LN : null,
+             sT: null !== (jN = null !== (TN = tN.sT) && void 0 !== TN ? TN : eN.sT) && void 0 !== jN ? jN : null,
+             aB: null !== (hN = tN.aB) && void 0 !== hN ? hN : eN.aB,
+             DW: Sn(XN, null !== (RN = tN.model) && void 0 !== RN ? RN : uN.model),
+             mnN: () => fe(uN, tN)
+           }), (0, VN.G)(XN, tN.id, NN.Ir.UW(), void 0)
```

#### 3056. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22779` → after: `L23380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23380) · [Before (L22779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22779)

```diff
-         alpha: Np.h
+         alpha: Qn.o
```

#### 3057. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22783` → after: `L23384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23384) · [Before (L22783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22783)

```diff
-         alpha: Np.j
+         alpha: Qn.u
```

#### 3058. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22787` → after: `L23388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23388) · [Before (L22787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22787)

```diff
-         alpha: Np.i,
+         alpha: Qn.q,
```

#### 3059. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22789` → after: `L23390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23390) · [Before (L22789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22789)

```diff
-         depthFunction: Zp.g.always,
+         depthFunction: kn.j.always,
```

#### 3060. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22795` → after: `L23396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/100.js#L23396) · [Before (L22795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/100.js#L22795)

```diff
-         Wm: pt
+         Ir: nN
```
