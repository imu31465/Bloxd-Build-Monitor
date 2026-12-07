# Changed — Bundle Modifications Report (Part 026 / 165)

- **Updated at**: `2026-12-08T03:49 JST`
- **Part**: `26 / 165` (**418** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (c6caxy.bad429cd → 0b7cto.2022fe5f · continued)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (3919 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1671. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12622-L12625` → after: `L12520-L12523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12520-L12523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12520-L12523) · [Before (L12622-L12625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12622-L12625)

```diff
-       for (const Sb of (0, Ub.e)().getFollowingEntities(Lb)) {
-         const Lb = bb.OE.getState(Sb, "meshRotation"),
-           Qb = bb.OE.fSb(Sb);
-         Lb && Qb.mSb && (Lb.serverSetRotation[Vb] = Yb)
+       for (const bx of (0, rx.c)().getFollowingEntities(px)) {
+         const px = xx.ZH.getState(bx, "meshRotation"),
+           gx = xx.ZH.ZUx(bx);
+         px && gx.PUx && (px.serverSetRotation[Px] = Zx)
```

#### 1672. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12632-L12635` → after: `L12530-L12533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12530-L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12530-L12533) · [Before (L12632-L12635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12632-L12635)

```diff
-         if (bb.OE.CVb(Lb, "smoothToServerPos") || bb.OE.R_(Lb, "smoothToServerPos"), bb.OE.CVb(Lb, bb.OE.names.lE)) {
-           const Qb = bb.OE.pLb(Lb).position,
-             Yb = bb.OE.getState(Lb, "smoothToServerPos");
-           (0, rf.setServerPosition)(Yb, Qb[0], Qb[1], Qb[2]), bb.OE.Y5(Lb, bb.OE.names.lE)
+         if (xx.ZH.KZx(px, "smoothToServerPos") || xx.ZH.iG(px, "smoothToServerPos"), xx.ZH.KZx(px, xx.ZH.names.uC)) {
+           const gx = xx.ZH.hxx(px).position,
+             Zx = xx.ZH.getState(px, "smoothToServerPos");
+           (0, ff.setServerPosition)(Zx, gx[0], gx[1], gx[2]), xx.ZH.mG(px, xx.ZH.names.uC)
```

#### 1673. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12641-L12642` → after: `L12539-L12540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12539-L12540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12539-L12540) · [Before (L12641-L12642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12641-L12642)

```diff
-       bb.OE.Y5(Lb, "smoothToServerPos"), bb.OE.Y5(Lb, bb.OE.names.lE), bb.OE.R_(Lb, bb.OE.names.lE, {
-         XG: (0, hb.e)(Qb.followingEId),
+       xx.ZH.mG(px, "smoothToServerPos"), xx.ZH.mG(px, xx.ZH.names.uC), xx.ZH.iG(px, xx.ZH.names.uC, {
+         CN: (0, Wx.e)(gx.followingEId),
```

#### 1674. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12644-L12647` → after: `L12542-L12545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12542-L12545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12542-L12545) · [Before (L12644-L12647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12644-L12647)

```diff
-         mSb: Hb,
-         GSb: !0,
-         TSb: (bb, Lb) => {
-           ab().copy(bb, Vb), Qb.ridingVehicleEId === Qb.followingEId && ab().Lk(bb, bb, ab().ZERO, (0, Ub.e)().getEntityHeading(Qb.followingEId, Lb))
+         PUx: Ux,
+         fUx: !0,
+         zUx: (xx, px) => {
+           vx().copy(xx, Px), gx.ridingVehicleEId === gx.followingEId && vx().aI(xx, xx, vx().ZERO, (0, rx.c)().getEntityHeading(gx.followingEId, px))
```

#### 1675. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12651-L12652` → after: `L12549-L12550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12549-L12550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12549-L12550) · [Before (L12651-L12652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12651-L12652)

```diff
-     var yG = Qb(40680),
-       WG = Qb(42680);
+     var rN = gx(40724),
+       mN = gx(42727);
```

#### 1676. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12664` → after: `L12562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12562) · [Before (L12664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12664)

```diff
-         case "Dk": {
+         case "Zc": {
```

#### 1677. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12666` → after: `L12564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12564) · [Before (L12666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12666)

```diff
-           (0, Ub.e)().setBlockNoMulti(bb, Qb, Yb, Lb.toBlockId, !0), vG(Lb.pos, Lb.toBlockData);
+           (0, rx.c)().setBlockNoMulti(xx, gx, Zx, px.toBlockId, !0), xl(px.pos, px.toBlockData);
```

#### 1678. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12676` → after: `L12574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12574) · [Before (L12676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12676)

```diff
-           bb.IF.kSb(Lb.chunkX * Ob.y, Lb.chunkY * Ob.y, Lb.chunkZ * Ob.y), bb.bloxd.removingChunk(Lb.chunkX, Lb.chunkY, Lb.chunkZ, !1)
+           xx.ys.kUx(px.chunkX * Qx.H, px.chunkY * Qx.H, px.chunkZ * Qx.H), xx.bloxd.removingChunk(px.chunkX, px.chunkY, px.chunkZ, !1)
```

#### 1679. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12682` → after: `L12580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12580) · [Before (L12682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12682)

```diff
-         case "Dk": {
+         case "Zc": {
```

#### 1680. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12684` → after: `L12582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12582) · [Before (L12684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12684)

```diff
-           (0, Ub.e)().setBlockNoMulti(bb, Qb, Yb, Lb.fromBlockId, !0), vG(Lb.pos, Lb.fromBlockData);
+           (0, rx.c)().setBlockNoMulti(xx, gx, Zx, px.fromBlockId, !0), xl(px.pos, px.fromBlockData);
```

#### 1681. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12691` → after: `L12589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12589) · [Before (L12691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12691)

```diff
-           bb.IF.kSb(Lb.chunkX * Ob.y, Lb.chunkY * Ob.y, Lb.chunkZ * Ob.y), bb.bloxd.removingChunk(Lb.chunkX, Lb.chunkY, Lb.chunkZ, !1);
+           xx.ys.kUx(px.chunkX * Qx.H, px.chunkY * Qx.H, px.chunkZ * Qx.H), xx.bloxd.removingChunk(px.chunkX, px.chunkY, px.chunkZ, !1);
```

#### 1682. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12699-L12700` → after: `L12597-L12598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12597-L12598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12597-L12598) · [Before (L12699-L12700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12699-L12700)

```diff
-       const [Qb, Yb, Vb] = bb, Hb = (0, Ub.e)();
-       Hb.blockDataOwner.setBlockData(Qb, Yb, Vb, null === Lb ? void 0 : wG(Lb)), Hb.blockAdded(Qb, Yb, Vb, Hb.bJ(Qb, Yb, Vb))
+       const [gx, Zx, Px] = xx, Ux = (0, rx.c)();
+       Ux.blockDataOwner.setBlockData(gx, Zx, Px, null === px ? void 0 : lN(px)), Ux.blockAdded(gx, Zx, Px, Ux.rY(gx, Zx, Px))
```

#### 1683. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12708-L12712` → after: `L12606-L12610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12606-L12610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12606-L12610) · [Before (L12708-L12712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12708-L12712)

```diff
-             eb: bb,
-             Kb: Yb,
-             Jb: Vb
-           } = null !== (Qb = Lb.gb) && void 0 !== Qb ? Qb : {};
-           jf.b.play((0, Zw.e)(Lb.xb), Lb.volume, Vb, bb, Yb).rate(Lb.rate);
+             Qx: xx,
+             Kx: Zx,
+             Jx: Px
+           } = null !== (gx = px.Dx) && void 0 !== gx ? gx : {};
+           Df.c.play((0, ja.g)(px.Bx), px.volume, Px, xx, Zx).rate(px.rate);
```

#### 1684. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12716-L12720` → after: `L12614-L12618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12614-L12618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12614-L12618) · [Before (L12716-L12720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12716-L12720)

```diff
-           const Qb = (0, hb.e)(Lb.RY),
-             Yb = bb.OE.getState(Qb, "animator");
-           if (Lb.dY === yG.h.Custom) return void(0, WG.e)((0, tb.d)(bb).animations, Qb, Lb.animationScript, Lb.bV, Lb.LV);
-           if (null === Lb.animationScript) return null === Yb || void 0 === Yb || Yb.stopAnimation(Lb.dY), void(Qb === bb.i_ && Lb.dY === yG.h.Emote && (0, Ub.e)().client.cameraController.endTemporaryThirdPerson());
-           null === Yb || void 0 === Yb || Yb.startAnimation(Lb.animationScript, Lb.dY, Lb.bV, Lb.LV);
+           const gx = (0, Wx.e)(px.FP),
+             Zx = xx.ZH.getState(gx, "animator");
+           if (px.fP === rN.g.Custom) return void(0, mN.b)((0, tx.e)(xx).animations, gx, px.animationScript, px.zP, px.kP);
+           if (null === px.animationScript) return null === Zx || void 0 === Zx || Zx.stopAnimation(px.fP), void(gx === xx.rM && px.fP === rN.g.Emote && (0, rx.c)().client.cameraController.endTemporaryThirdPerson());
+           null === Zx || void 0 === Zx || Zx.startAnimation(px.animationScript, px.fP, px.zP, px.kP);
```

#### 1685. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12724` → after: `L12622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12622) · [Before (L12724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12724)

```diff
-           kb.i.YF(`bulletShot|${Lb.MQ}`, {
+           Ix.m.Ak(`bulletShot|${px.Og}`, {
```

#### 1686. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12729-L12732` → after: `L12627-L12630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12627-L12630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12627-L12630) · [Before (L12729-L12732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12729-L12732)

```diff
-           kb.i.YF("lifeformHealthChanged", {
-             eId: Lb.OL,
-             nH: Lb.nH,
-             vH: Lb.vH
+           Ix.m.Ak("lifeformHealthChanged", {
+             eId: px.Sp,
+             Zb: px.Zb,
+             Pb: px.Pb
```

#### 1687. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12739` → after: `L12637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12637) · [Before (L12739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12739)

```diff
-           kb.i.YF("forceFlyingMiddleMessage", {
+           Ix.m.Ak("forceFlyingMiddleMessage", {
```

#### 1688. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12741` → after: `L12639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12639) · [Before (L12741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12741)

```diff
-             uY: Lb.uY,
+             RZ: px.RZ,
```

#### 1689. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12743` → after: `L12641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12641) · [Before (L12743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12743)

```diff
-             cY: Lb.cY
+             AZ: px.AZ
```

#### 1690. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12747` → after: `L12645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12645) · [Before (L12747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12747)

```diff
-           kb.i.YF("playerKilled", {
+           Ix.m.Ak("playerKilled", {
```

#### 1691. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12755` → after: `L12653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12653) · [Before (L12755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12755)

```diff
-           kb.i.YF("customKillfeed", {
+           Ix.m.Ak("customKillfeed", {
```

#### 1692. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12772-L12773` → after: `L12670-L12671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12670-L12671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12670-L12671) · [Before (L12772-L12773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12772-L12773)

```diff
-       const Yb = (0, DV.i)(bb),
-         Vb = (0, DV.i)(Lb);
+       const Zx = (0, rP.d)(xx),
+         Px = (0, rP.d)(px);
```

#### 1693. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12775` → after: `L12673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12673) · [Before (L12775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12775)

```diff
-         const Qb = (0, DV.e)(bb, Lb);
+         const gx = (0, rP.b)(xx, px);
```

#### 1694. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12777` → after: `L12675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12675) · [Before (L12777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12777)

```diff
-       }((0, tm.q)(Yb.fF, Vb.fF, Qb), (0, tm.q)(Yb.VSb, Vb.VSb, Qb))
+       }((0, Oz.y)(Zx.Ps, Px.Ps, gx), (0, Oz.y)(Zx.APx, Px.APx, gx))
```

#### 1695. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12782-L12783` → after: `L12680-L12681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12680-L12681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12680-L12681) · [Before (L12782-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12782-L12783)

```diff
-       const Qb = [...bb].sort(((bb, Lb) => bb.pF - Lb.pF));
-       if (Lb <= Qb[0].pF) return {
+       const gx = [...xx].sort(((xx, px) => xx.Hs - px.Hs));
+       if (px <= gx[0].Hs) return {
```

#### 1696. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12788` → after: `L12686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12686) · [Before (L12788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12788)

```diff
-       if (Lb >= Yb.pF) return {
+       if (px >= Zx.Hs) return {
```

#### 1697. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12795-L12798` → after: `L12693-L12696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12693-L12696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12693-L12696) · [Before (L12795-L12798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12795-L12798)

```diff
-         if (Lb >= bb.pF && Lb <= Yb.pF) {
-           const Qb = Yb.pF - bb.pF,
-             Vb = 0 === Qb ? 0 : (Lb - bb.pF) / Qb,
-             Hb = (0, eG.n)(Vb, bb.easing);
+         if (px >= xx.Hs && px <= Zx.Hs) {
+           const gx = Zx.Hs - xx.Hs,
+             Px = 0 === gx ? 0 : (px - xx.Hs) / gx,
+             Ux = (0, eN.m)(Px, xx.easing);
```

#### 1698. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12819-L12820` → after: `L12717-L12718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12717-L12718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12717-L12718) · [Before (L12819-L12820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12819-L12820)

```diff
-       const Qb = bb.filter((bb => bb.pF !== Lb.pF));
-       return Qb.push(Lb), Qb.sort(((bb, Lb) => bb.pF - Lb.pF)), Qb
+       const gx = xx.filter((xx => xx.Hs !== px.Hs));
+       return gx.push(px), gx.sort(((xx, px) => xx.Hs - px.Hs)), gx
```

#### 1699. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12828` → after: `L12726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12726) · [Before (L12828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12828)

```diff
-         Hb && (0, rb.Fc)(Vb) || (Hb ? AT(bb, Yb, Hb, Vb) : mT(bb, Yb, Vb))
+         Ux && (0, Fx.Pc)(Px) || (Ux ? wl(xx, Zx, Ux, Px) : al(xx, Zx, Px))
```

#### 1700. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12843-L12844` → after: `L12741-L12742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12741-L12742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12741-L12742) · [Before (L12843-L12844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12843-L12844)

```diff
-       const Qb = null === bb || void 0 === bb || null === (Lb = Aw.n[bb]) || void 0 === Lb ? void 0 : Lb.id;
-       return void 0 !== Qb ? Qb : (rT.has(bb) || (rT.add(bb), console.warn(`Replay: no item named ${bb}, so it is left out`)), null)
+       const gx = null === xx || void 0 === xx || null === (px = wa.j[xx]) || void 0 === px ? void 0 : px.id;
+       return void 0 !== gx ? gx : (kl.has(xx) || (kl.add(xx), console.warn(`Replay: no item named ${xx}, so it is left out`)), null)
```

#### 1701. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12858` → after: `L12756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12756) · [Before (L12858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12858)

```diff
-       bb.OE.CVb(Lb, "itemState") ? FT(bb, Lb, Vb, Yb) : mT(bb, Lb, Vb)
+       xx.ZH.KZx(px, "itemState") ? Nl(xx, px, Px, Zx) : al(xx, px, Px)
```

#### 1702. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12862-L12864` → after: `L12760-L12762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12760-L12762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12760-L12762) · [Before (L12862-L12864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12862-L12864)

```diff
-       if (!bb.OE.CVb(Lb, "itemState")) return;
-       if (LG(Yb, "position") && bb.OE.CVb(Lb, "smoothToServerPos")) {
-         const Yb = bb.OE.getState(Lb, "smoothToServerPos");
+       if (!xx.ZH.KZx(px, "itemState")) return;
+       if (PN(Zx, "position") && xx.ZH.KZx(px, "smoothToServerPos")) {
+         const Zx = xx.ZH.getState(px, "smoothToServerPos");
```

#### 1703. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12867` → after: `L12765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12765) · [Before (L12867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12867)

```diff
-       const Vb = bb.OE.getState(Lb, "itemState"),
+       const Px = xx.ZH.getState(px, "itemState"),
```

#### 1704. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12873` → after: `L12771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12771) · [Before (L12873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12873)

```diff
-       bb.OE.CVb(Lb, "itemState") && bb.OE.deleteEntity(Lb)
+       xx.ZH.KZx(px, "itemState") && xx.ZH.deleteEntity(px)
```

#### 1705. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12877-L12878` → after: `L12775-L12776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12775-L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12775-L12776) · [Before (L12877-L12878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12877-L12878)

```diff
-       return bb.filter((bb => bb.pF >= Lb && bb.pF <= Qb)).map((bb => ({
-         pF: bb.pF - Lb,
+       return xx.filter((xx => xx.Hs >= px && xx.Hs <= gx)).map((xx => ({
+         Hs: xx.Hs - px,
```

#### 1706. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12884-L12887` → after: `L12782-L12785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12782-L12785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12782-L12785) · [Before (L12884-L12887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12884-L12887)

```diff
-     var GT = Qb(40468),
-       TT = Qb(40516),
-       kT = Qb(36990),
-       iT = Qb(42935);
+     var cl = gx(40505),
+       vl = gx(40566),
+       dl = gx(37102),
+       Yl = gx(42991);
```

#### 1707. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12891` → after: `L12789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12789) · [Before (L12891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12891)

```diff
-       const Yb = null === (bb = (0, Ub.e)().client) || void 0 === bb ? void 0 : bb.gameReplayer,
+       const Zx = null === (xx = (0, rx.c)().client) || void 0 === xx ? void 0 : xx.gameReplayer,
```

#### 1708. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12894-L12895` → after: `L12792-L12793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12792-L12793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12792-L12793) · [Before (L12894-L12895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12894-L12895)

```diff
-         Uk: Vb.meta.Uk,
-         playbackMarkInTick: null !== (Lb = null === (Qb = Yb.getPlaybackMark()) || void 0 === Qb ? void 0 : Qb.inTick) && void 0 !== Lb ? Lb : null,
+         Pc: Px.meta.Pc,
+         playbackMarkInTick: null !== (px = null === (gx = Zx.getPlaybackMark()) || void 0 === gx ? void 0 : gx.inTick) && void 0 !== px ? px : null,
```

#### 1709. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12912` → after: `L12810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12810) · [Before (L12912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12912)

```diff
-           const Lb = kb.i.subscribe("replayViewer|uiRefresh", bb);
+           const px = Ix.m.subscribe("replayViewer|uiRefresh", xx);
```

#### 1710. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12914` → after: `L12812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12812) · [Before (L12914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12914)

```diff
-             kb.i.unsubscribe(Lb)
+             Ix.m.unsubscribe(px)
```

#### 1711. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12917` → after: `L12815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12815) · [Before (L12917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12917)

```diff
-         canvas: () => (0, Ub.i)().container.canvas,
+         canvas: () => (0, rx.g)().container.canvas,
```

#### 1712. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12919` → after: `L12817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12817) · [Before (L12919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12919)

```diff
-           kb.i.YF("replayViewer|requested", "close")
+           Ix.m.Ak("replayViewer|requested", "close")
```

#### 1713. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12922` → after: `L12820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12820) · [Before (L12922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12922)

```diff
-           kb.i.YF("replayViewer|requested", "open"), kb.i.YF("replayViewer|uiRefresh")
+           Ix.m.Ak("replayViewer|requested", "open"), Ix.m.Ak("replayViewer|uiRefresh")
```

#### 1714. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12926` → after: `L12824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12824) · [Before (L12926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12926)

```diff
-           null === (bb = (0, Ub.e)().client) || void 0 === bb || null === (Lb = bb.freeCameraController) || void 0 === Lb || Lb.clearMovementInputs()
+           null === (xx = (0, rx.c)().client) || void 0 === xx || null === (px = xx.freeCameraController) || void 0 === px || px.clearMovementInputs()
```

#### 1715. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12932` → after: `L12830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12830) · [Before (L12932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12932)

```diff
-         this.client = bb, this.gw = Lb, this.recording = null, this.fileHandle = null, this.fileName = null, this.hasUnsavedChanges = !1, this.suggestSaveAs = !1, this.cameraMode = "recording", this.lastFullData = {
+         this.client = xx, this.Va = px, this.recording = null, this.fileHandle = null, this.fileName = null, this.hasUnsavedChanges = !1, this.suggestSaveAs = !1, this.cameraMode = "recording", this.lastFullData = {
```

#### 1716. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12942` → after: `L12840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12840) · [Before (L12942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12942)

```diff
-             this.PJ()
+             this.Iq()
```

#### 1717. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12947-L12948` → after: `L12845-L12846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12845-L12846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12845-L12846) · [Before (L12947-L12948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12947-L12948)

```diff
-         this.gw.on("pF", Qb), this.gw.on("afterInputs", Yb), (0, Bb.onGameResetOnce)((() => {
-           this.gw.off("pF", Qb), this.gw.off("afterInputs", Yb)
+         this.Va.on("Hs", gx), this.Va.on("afterInputs", Zx), (0, Kx.onGameResetOnce)((() => {
+           this.Va.off("Hs", gx), this.Va.off("afterInputs", Zx)
```

#### 1718. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12959` → after: `L12857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12857) · [Before (L12959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12959)

```diff
-         return null !== (bb = null === (Lb = this.recording) || void 0 === Lb ? void 0 : Lb.ticks.length) && void 0 !== bb ? bb : 0
+         return null !== (xx = null === (px = this.recording) || void 0 === px ? void 0 : px.ticks.length) && void 0 !== xx ? xx : 0
```

#### 1719. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12968` → after: `L12866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12866) · [Before (L12968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12968)

```diff
-         this.playbackSpeed = bb, kb.i.YF("replayViewer|uiRefresh")
+         this.playbackSpeed = xx, Ix.m.Ak("replayViewer|uiRefresh")
```

#### 1720. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12989` → after: `L12887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12887) · [Before (L12989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12989)

```diff
-         this.fileHandle = Qb, this.fileName = null !== (bb = null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.name) && void 0 !== Lb ? Lb : Yb) && void 0 !== bb ? bb : this.fileName, this.hasUnsavedChanges = !1, this.suggestSaveAs = !1, kb.i.YF("replayViewer|uiRefresh")
+         this.fileHandle = gx, this.fileName = null !== (xx = null !== (px = null === gx || void 0 === gx ? void 0 : gx.name) && void 0 !== px ? px : Zx) && void 0 !== xx ? xx : this.fileName, this.hasUnsavedChanges = !1, this.suggestSaveAs = !1, Ix.m.Ak("replayViewer|uiRefresh")
```

#### 1721. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12993` → after: `L12891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12891) · [Before (L12993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L12993)

```diff
-         return null !== (bb = null === (Lb = this.recording) || void 0 === Lb ? void 0 : Lb.editState.playbackMark) && void 0 !== bb ? bb : null
+         return null !== (xx = null === (px = this.recording) || void 0 === px ? void 0 : px.editState.playbackMark) && void 0 !== xx ? xx : null
```

#### 1722. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13018` → after: `L12916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12916) · [Before (L13018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13018)

```diff
-           kb.i.YF("replayViewer|uiRefresh")
+           Ix.m.Ak("replayViewer|uiRefresh")
```

#### 1723. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13025` → after: `L12923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12923) · [Before (L13025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13025)

```diff
-         this.recording && bb !== this.cameraMode && ("freecam" === bb ? this.client.freeCameraController.NK(!0) : this.client.freeCameraController.isEnabled() && this.client.freeCameraController.NK(!1), this.cameraMode = bb, this.resolveAndApplyCamera(this.getLastAppliedTickIndex … [truncated]
+         this.recording && xx !== this.cameraMode && ("freecam" === xx ? this.client.freeCameraController.pT(!0) : this.client.freeCameraController.isEnabled() && this.client.freeCameraController.pT(!1), this.cameraMode = xx, this.resolveAndApplyCamera(this.getLastAppliedTickIndex … [truncated]
```

#### 1724. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13033` → after: `L12931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12931) · [Before (L13033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13033)

```diff
-           } = SG(this.gw);
+           } = zN(this.Va);
```

#### 1725. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13035` → after: `L12933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12933) · [Before (L13035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13035)

```diff
-           pF: bb,
+           Hs: xx,
```

#### 1726. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13047-L13048` → after: `L12945-L12946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12945-L12946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12945-L12946) · [Before (L13047-L13048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13047-L13048)

```diff
-           const Yb = bb.find((bb => bb.pF === Lb));
-           return Yb ? VT(bb.filter((bb => bb.pF !== Lb)), {
+           const Zx = xx.find((xx => xx.Hs === px));
+           return Zx ? Fl(xx.filter((xx => xx.Hs !== px)), {
```

#### 1727. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13050` → after: `L12948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12948) · [Before (L13050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13050)

```diff
-             pF: Qb
+             Hs: gx
```

#### 1728. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13057` → after: `L12955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12955) · [Before (L13057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13057)

```diff
-           Qb = Math.max(0, Math.min(bb.pF, Lb));
+           gx = Math.max(0, Math.min(xx.Hs, px));
```

#### 1729. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13060` → after: `L12958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12958) · [Before (L13060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13060)

```diff
-           pF: Qb
+           Hs: gx
```

#### 1730. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13065` → after: `L12963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12963) · [Before (L13065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13065)

```diff
-           return bb.filter((bb => bb.pF < Lb || bb.pF > Qb))
+           return xx.filter((xx => xx.Hs < px || xx.Hs > gx))
```

#### 1731. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13071-L13072` → after: `L12969-L12970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12969-L12970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12969-L12970) · [Before (L13071-L13072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13071-L13072)

```diff
-         if (bb && "recording" === this.cameraMode) return this.cameraMode = "freecam", void kb.i.YF("replayViewer|uiRefresh");
-         bb || "freecam" !== this.cameraMode || (this.cameraMode = "recording", this.resolveAndApplyCamera(this.getLastAppliedTickIndex()), kb.i.YF("replayViewer|uiRefresh"))
+         if (xx && "recording" === this.cameraMode) return this.cameraMode = "freecam", void Ix.m.Ak("replayViewer|uiRefresh");
+         xx || "freecam" !== this.cameraMode || (this.cameraMode = "recording", this.resolveAndApplyCamera(this.getLastAppliedTickIndex()), Ix.m.Ak("replayViewer|uiRefresh"))
```

#### 1732. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13086` → after: `L12984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L12984) · [Before (L13086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13086)

```diff
-         }, this.seekToTick(bb - 1), Yb = TG(xG(this.gw)));
+         }, this.seekToTick(xx - 1), Zx = vN(LN(this.Va)));
```

#### 1733. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13106-L13107` → after: `L13004-L13005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13004-L13005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13004-L13005) · [Before (L13106-L13107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13106-L13107)

```diff
-                 entities: Ab ? fb.entities : UX(fb.entities, Sb.entities, mX.j),
-                 items: Ab ? fb.items : UX(fb.items, Sb.items, mX.m),
+                 entities: kx ? fx.entities : jw(fx.entities, bx.entities, sw.l),
+                 items: kx ? fx.items : jw(fx.items, bx.items, sw.p),
```

#### 1734. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13109-L13110` → after: `L13007-L13008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13007-L13008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13007-L13008) · [Before (L13109-L13110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13109-L13110)

```diff
-                 uiElements: Ab ? fb.uiElements : DX(fb.uiElements, Sb.uiElements, mX.v),
-                 environment: Ab ? fb.environment : DX(fb.environment, Sb.environment, mX.r),
+                 uiElements: kx ? fx.uiElements : Ew(fx.uiElements, bx.uiElements, sw.B),
+                 environment: kx ? fx.environment : Ew(fx.environment, bx.environment, sw.u),
```

#### 1735. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13121-L13122` → after: `L13019-L13020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13019-L13020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13019-L13020) · [Before (L13121-L13122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13121-L13122)

```diff
-                 const bb = DX(fb.playerHud, Sb.playerHud, mX.o);
-                 (0, rb.Fc)(bb) || (Fb.playerHud = bb)
+                 const xx = Ew(fx.playerHud, bx.playerHud, sw.r);
+                 (0, Fx.Pc)(xx) || (sx.playerHud = xx)
```

#### 1736. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13126` → after: `L13024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13024) · [Before (L13126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13126)

```diff
-               (0, cX.k)(bb, Qb) || (Fb.effects = bb)
+               (0, iw.l)(xx, gx) || (sx.effects = xx)
```

#### 1737. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13152` → after: `L13050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13050) · [Before (L13152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13152)

```diff
-         this.client.gameRecorder.stopCapture(), this.recording && this.cleanupScene(), this.stopPlayback(), this.fileHandle = null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.fileHandle) && void 0 !== Qb ? Qb : null, this.fileName = null !== (Yb = null !== (Vb = null === … [truncated]
+         this.client.gameRecorder.stopCapture(), this.recording && this.cleanupScene(), this.stopPlayback(), this.fileHandle = null !== (gx = null === px || void 0 === px ? void 0 : px.fileHandle) && void 0 !== gx ? gx : null, this.fileName = null !== (Zx = null !== (Px = null === … [truncated]
```

#### 1738. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13155` → after: `L13053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13053) · [Before (L13155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13155)

```diff
-         fb && (fb.style.display = "block"), this.recording = bb, (0, RS.s)({
+         fx && (fx.style.display = "block"), this.recording = xx, (0, Ab.p)({
```

#### 1739. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13167-L13168` → after: `L13065-L13066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13065-L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13065-L13066) · [Before (L13167-L13168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13167-L13168)

```diff
-         }, lG(this.client, this.gw), NG(this.gw, this.recording), kb.i.YF("replayViewer|replayLoaded"), this.recording.ticks.length > 0 && (this.applyTickAtIndex(0, "seek"), this.currentTickIndex = 1), this.isPlaying = !1, mb = this.gw, Ab = bb.meta.gameNameWithVariation, Fb = () … [truncated]
-           Fb() || "Hb" === bb.status || ("failed" !== bb.status ? mb.rU(!1) : kb.i.YF(zF.f, bb.messageKey))
+         }, hN(this.client, this.Va), nN(this.Va, this.recording), Ix.m.Ak("replayViewer|replayLoaded"), this.recording.ticks.length > 0 && (this.applyTickAtIndex(0, "seek"), this.currentTickIndex = 1), this.isPlaying = !1, zx = this.Va, kx = xx.meta.gameNameWithVariation, sx = () … [truncated]
+           sx() || "Fx" === xx.status || ("failed" !== xx.status ? zx.bK(!1) : Ix.m.Ak(os.f, xx.messageKey))
```

#### 1740. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13170-L13171` → after: `L13068-L13069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13068-L13069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13068-L13069) · [Before (L13170-L13171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13170-L13171)

```diff
-           console.error("Shader pack check failed for a replay", bb), Fb() || kb.i.YF(zF.f, "shaderPack:failedToCompile")
-         }))), kb.i.YF("replayViewer|uiRefresh")
+           console.error("Shader pack check failed for a replay", xx), sx() || Ix.m.Ak(os.f, "shaderPack:failedToCompile")
+         }))), Ix.m.Ak("replayViewer|uiRefresh")
```

#### 1741. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13180` → after: `L13078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13078) · [Before (L13180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13180)

```diff
-         this.isPlaying = !0, kb.i.YF("replayViewer|uiRefresh")
+         this.isPlaying = !0, Ix.m.Ak("replayViewer|uiRefresh")
```

#### 1742. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13183` → after: `L13081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13081) · [Before (L13183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13183)

```diff
-         this.isPlaying = !1, this.tickAccumulator = 0, kb.i.YF("replayViewer|uiRefresh")
+         this.isPlaying = !1, this.tickAccumulator = 0, Ix.m.Ak("replayViewer|uiRefresh")
```

#### 1743. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13186` → after: `L13084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13084) · [Before (L13186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13186)

```diff
-         this.playbackSpeed = (0, GT.i)(this.playbackSpeed, bb), kb.i.YF("replayViewer|uiRefresh")
+         this.playbackSpeed = (0, cl.f)(this.playbackSpeed, xx), Ix.m.Ak("replayViewer|uiRefresh")
```

#### 1744. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13190` → after: `L13088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13088) · [Before (L13190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13190)

```diff
-         const Lb = Math.round(bb * this.recording.meta.Uk);
+         const px = Math.round(xx * this.recording.meta.Pc);
```

#### 1745. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13201` → after: `L13099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13099) · [Before (L13201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13201)

```diff
-         if (this.tickAccumulator = 0, Sb === rb) return this.currentTickIndex = Sb + 1, void kb.i.YF("replayViewer|uiRefresh");
+         if (this.tickAccumulator = 0, bx === Fx) return this.currentTickIndex = bx + 1, void Ix.m.Ak("replayViewer|uiRefresh");
```

#### 1746. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13208` → after: `L13106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13106) · [Before (L13208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13208)

```diff
-         kb.i.YF("replayViewer|uiRefresh")
+         Ix.m.Ak("replayViewer|uiRefresh")
```

#### 1747. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13211-L13212` → after: `L13109-L13110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13109-L13110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13109-L13110) · [Before (L13211-L13212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13211-L13212)

```diff
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kT.g)();
-         (0, gA.e)() || (0, kT.e)(this.hasUnsavedChanges, bb)
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dl.e)();
+         (0, Tk.c)() || (0, dl.b)(this.hasUnsavedChanges, xx)
```

#### 1748. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13216-L13217` → after: `L13114-L13115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13114-L13115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13114-L13115) · [Before (L13216-L13217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13216-L13217)

```diff
-           bb.rU(!0), EF.failForPage(Lb)
-         }(this.gw, bb)
+           xx.bK(!0), Ks.failForPage(px)
+         }(this.Va, xx)
```

#### 1749. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13220` → after: `L13118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13118) · [Before (L13220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13220)

```diff
-         if (!(0, gA.e)()) switch (bb) {
+         if (!(0, Tk.c)()) switch (xx) {
```

#### 1750. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13226` → after: `L13124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13124) · [Before (L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13226)

```diff
-             kb.i.YF("replayViewer|uiActionRequested", bb);
+             Ix.m.Ak("replayViewer|uiActionRequested", xx);
```

#### 1751. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13260` → after: `L13158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13158) · [Before (L13260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13260)

```diff
-         lf.b.apply({
+         Yf.d.apply({
```

#### 1752. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13262` → after: `L13160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13160) · [Before (L13262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13262)

```diff
-         }), this.gw.IF.iSb.clear(), this.gw.IF.aSb.clear(), this.gw.IF.lSb.length = 0, this.gw.IF.NSb.clear(), this.gw.IF.sSb.clear(), this.gw.IF.xSb.length = 0
+         }), this.Va.ys.sUx.clear(), this.Va.ys.aUx.clear(), this.Va.ys.wUx.length = 0, this.Va.ys.NUx.clear(), this.Va.ys.lUx.clear(), this.Va.ys.IUx.length = 0
```

#### 1753. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13277` → after: `L13175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13175) · [Before (L13277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13277)

```diff
-         (0, KG.i)(this.gw, null !== (bb = null === (Lb = this.recording) || void 0 === Lb ? void 0 : Lb.meta.localPlayerEntityId) && void 0 !== bb ? bb : null),
+         (0, XN.c)(this.Va, null !== (xx = null === (px = this.recording) || void 0 === px ? void 0 : px.meta.localPlayerEntityId) && void 0 !== xx ? xx : null),
```

#### 1754. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13283` → after: `L13181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13181) · [Before (L13283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13283)

```diff
-         }(this.gw, Object.keys(this.lastFullData.items)), this.recording = null, this.fileHandle = null, this.fileName = null, this.hasUnsavedChanges = !1, this.suggestSaveAs = !1, this.cameraMode = "recording", this.lastFullData = {
+         }(this.Va, Object.keys(this.lastFullData.items)), this.recording = null, this.fileHandle = null, this.fileName = null, this.hasUnsavedChanges = !1, this.suggestSaveAs = !1, this.cameraMode = "recording", this.lastFullData = {
```

#### 1755. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13298-L13299` → after: `L13196-L13197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13196-L13197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13196-L13197) · [Before (L13298-L13299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13298-L13299)

```diff
-         for (this.tickAccumulator += this.playbackSpeed; this.tickAccumulator >= 1 && this.currentTickIndex < Lb;) this.tickAccumulator -= 1, this.applyTickAtIndex(this.currentTickIndex, "playback"), this.currentTickIndex++, kb.i.YF("replayViewer|uiRefresh");
-         this.currentTickIndex >= Lb && (this.isPlaying = !1, kb.i.YF("replayViewer|uiRefresh"))
+         for (this.tickAccumulator += this.playbackSpeed; this.tickAccumulator >= 1 && this.currentTickIndex < px;) this.tickAccumulator -= 1, this.applyTickAtIndex(this.currentTickIndex, "playback"), this.currentTickIndex++, Ix.m.Ak("replayViewer|uiRefresh");
+         this.currentTickIndex >= px && (this.isPlaying = !1, Ix.m.Ak("replayViewer|uiRefresh"))
```

#### 1756. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13303-L13304` → after: `L13201-L13202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13201-L13202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13201-L13202) · [Before (L13303-L13304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13303-L13304)

```diff
-         lG(this.client, this.gw), NG(this.gw, this.recording);
-         for (let Qb = 0; Qb <= bb; Qb++) DG(this.gw, this.recording.ticks[Qb].structuralEvents);
+         hN(this.client, this.Va), nN(this.Va, this.recording);
+         for (let gx = 0; gx <= xx; gx++) EN(this.Va, this.recording.ticks[gx].structuralEvents);
```

#### 1757. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13310-L13311` → after: `L13208-L13209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13208-L13209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13208-L13209) · [Before (L13310-L13311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13310-L13311)

```diff
-         for (let Yb = Lb; Yb > bb; Yb--) UG(this.gw, this.recording.ticks[Yb].structuralEvents);
-         lG(this.client, this.gw),
+         for (let Zx = px; Zx > xx; Zx--) jN(this.Va, this.recording.ticks[Zx].structuralEvents);
+         hN(this.client, this.Va),
```

#### 1758. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13313-L13314` → after: `L13211-L13212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13211-L13212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13211-L13212) · [Before (L13313-L13314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13313-L13314)

```diff
-             for (const Lb of Object.keys(bb.IF.kT.hash)) {
-               const Qb = bb.IF.kT.hash[Number(Lb)];
+             for (const px of Object.keys(xx.ys.Bl.hash)) {
+               const gx = xx.ys.Bl.hash[Number(px)];
```

#### 1759. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13319-L13322` → after: `L13217-L13220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13217-L13220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13217-L13220) · [Before (L13319-L13322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13319-L13322)

```diff
-                 const Yb = Qb.i * Ob.y + Lb[0],
-                   Vb = Qb.j * Ob.y + Lb[1],
-                   Hb = Qb.k * Ob.y + Lb[2];
-                 bb.bloxd.blockAdded(Yb, Vb, Hb, bb.bloxd.bJ(Yb, Vb, Hb))
+                 const Zx = gx.i * Qx.H + px[0],
+                   Px = gx.j * Qx.H + px[1],
+                   Ux = gx.k * Qx.H + px[2];
+                 xx.bloxd.blockAdded(Zx, Px, Ux, xx.bloxd.rY(Zx, Px, Ux))
```

#### 1760. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13325` → after: `L13223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13223) · [Before (L13325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13325)

```diff
-           }(this.gw);
+           }(this.Va);
```

#### 1761. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13331` → after: `L13229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13229) · [Before (L13331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13331)

```diff
-         MG(bb.uiElements), pG(bb.environment), OG(this.client, this.gw, {}, bb.entities), HT(this.gw, {}, bb.items), bb.hotbar && tX(this.gw, bb.hotbar), bb.playerHud && uX(bb.playerHud), (0, cX.f)(this.client, bb.effects, this.lastFullData.effects, null !== (Qb = null === (Yb =  … [truncated]
+         DN(xx.uiElements), yN(xx.environment), tN(this.client, this.Va, {}, xx.entities), fl(this.Va, {}, xx.items), xx.hotbar && Mw(this.Va, xx.hotbar), xx.playerHud && uw(xx.playerHud), (0, iw.f)(this.client, xx.effects, this.lastFullData.effects, null !== (gx = null === (Zx =  … [truncated]
```

#### 1762. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13335` → after: `L13233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13233) · [Before (L13335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13335)

```diff
-         const Yb = null !== (Lb = null === (Qb = this.recording) || void 0 === Qb ? void 0 : Qb.meta.localPlayerEntityId) && void 0 !== Lb ? Lb : null;
+         const Zx = null !== (px = null === (gx = this.recording) || void 0 === gx ? void 0 : gx.meta.localPlayerEntityId) && void 0 !== px ? px : null;
```

#### 1763. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13338` → after: `L13236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13236) · [Before (L13338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13338)

```diff
-         Vb && this.gw.OE.setPosition(this.gw.i_, Vb.position)
+         Px && this.Va.ZH.setPosition(this.Va.rM, Px.position)
```

#### 1764. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13368` → after: `L13266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13266) · [Before (L13368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13368)

```diff
-               pF: 0,
+               Hs: 0,
```

#### 1765. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13373` → after: `L13271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13271) · [Before (L13373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13373)

```diff
-               pF: 1,
+               Hs: 1,
```

#### 1766. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13387` → after: `L13285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13285) · [Before (L13387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13387)

```diff
-         const Yb = null !== (Lb = null === (Qb = this.recording) || void 0 === Qb ? void 0 : Qb.meta.localPlayerEntityId) && void 0 !== Lb ? Lb : null;
+         const Zx = null !== (px = null === (gx = this.recording) || void 0 === gx ? void 0 : gx.meta.localPlayerEntityId) && void 0 !== px ? px : null;
```

#### 1767. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13390-L13391` → after: `L13288-L13289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13288-L13289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13288-L13289) · [Before (L13390-L13391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13390-L13391)

```diff
-           const Vb = null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.recordedLocalPlayerEId) && void 0 !== Yb ? Yb : null;
-           null !== Qb && void 0 !== Qb && Qb.applyRecordedViewState && Vb ? (0, KG.e)(bb, Vb, Lb) : (0, KG.i)(bb, Vb);
+           const Px = null !== (Zx = null === gx || void 0 === gx ? void 0 : gx.recordedLocalPlayerEId) && void 0 !== Zx ? Zx : null;
+           null !== gx && void 0 !== gx && gx.applyRecordedViewState && Px ? (0, XN.b)(xx, Px, px) : (0, XN.c)(xx, Px);
```

#### 1768. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13396-L13400` → after: `L13294-L13298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13294-L13298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13294-L13298) · [Before (L13396-L13400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13396-L13400)

```diff
-             fF: rb,
-             VSb: fb
-           } = (0, DV.i)([Sb[0], Sb[1], Sb[2]]);
-           um.c.applyReplayView(bb, [Hb[0], Hb[1], Hb[2]], rb, fb)
-         }(this.gw, bb, {
+             Ps: Fx,
+             APx: fx
+           } = (0, rP.d)([bx[0], bx[1], bx[2]]);
+           Gz.d.applyReplayView(xx, [Ux[0], Ux[1], Ux[2]], Fx, fx)
+         }(this.Va, xx, {
```

#### 1769. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13403` → after: `L13301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13301) · [Before (L13403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13403)

```diff
-         }) : "freecam" !== this.cameraMode && "keyframe" !== this.cameraMode || (0, KG.i)(this.gw, Yb)
+         }) : "freecam" !== this.cameraMode && "keyframe" !== this.cameraMode || (0, XN.c)(this.Va, Zx)
```

#### 1770. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13409` → after: `L13307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13307) · [Before (L13409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13409)

```diff
-         }, this.hasUnsavedChanges = !0, "keyframe" === this.cameraMode && this.resolveAndApplyCamera(this.getLastAppliedTickIndex()), kb.i.YF("replayViewer|uiRefresh"))
+         }, this.hasUnsavedChanges = !0, "keyframe" === this.cameraMode && this.resolveAndApplyCamera(this.getLastAppliedTickIndex()), Ix.m.Ak("replayViewer|uiRefresh"))
```

#### 1771. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13418` → after: `L13316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13316) · [Before (L13418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13418)

```diff
-         return Math.min(bb, Lb + this.tickAccumulator + this.gw.TVb * this.playbackSpeed)
+         return Math.min(xx, px + this.tickAccumulator + this.Va.NZx * this.playbackSpeed)
```

#### 1772. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13443-L13446` → after: `L13341-L13344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13341-L13344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13341-L13344) · [Before (L13443-L13446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13443-L13446)

```diff
-               uiElements: DX(Yb.uiElements, bb.uiElements, mX.v),
-               environment: DX(Yb.environment, bb.environment, mX.r),
-               entities: UX(Yb.entities, bb.entities, mX.j),
-               items: UX(Yb.items, bb.items, mX.m),
+               uiElements: Ew(Zx.uiElements, xx.uiElements, sw.B),
+               environment: Ew(Zx.environment, xx.environment, sw.u),
+               entities: jw(Zx.entities, xx.entities, sw.l),
+               items: jw(Zx.items, xx.items, sw.p),
```

#### 1773. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13449` → after: `L13347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13347) · [Before (L13449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13449)

```diff
-               playerHud: Yb.playerHud ? DX(Yb.playerHud, bb.playerHud, mX.o) : void 0,
+               playerHud: Zx.playerHud ? Ew(Zx.playerHud, xx.playerHud, sw.r) : void 0,
```

#### 1774. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13458` → after: `L13356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13356) · [Before (L13458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13458)

```diff
-         this.lastFullData = Vb ? dX(Yb) : bG(this.lastFullData, Yb), (0, rb.Fc)(Hb.uiElements) || MG(Hb.uiElements), (0, rb.Fc)(Hb.environment) || pG(Hb.environment), OG(this.client, this.gw, Sb, Hb.entities), HT(this.gw, fb, Hb.items), BX(Hb.hotbar) && this.lastFullData.hotbar & … [truncated]
+         this.lastFullData = Px ? gN(Zx) : ZN(this.lastFullData, Zx), (0, Fx.Pc)(Ux.uiElements) || DN(Ux.uiElements), (0, Fx.Pc)(Ux.environment) || yN(Ux.environment), tN(this.client, this.Va, bx, Ux.entities), fl(this.Va, fx, Ux.items), Ow(Ux.hotbar) && this.lastFullData.hotbar & … [truncated]
```

#### 1775. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13460` → after: `L13358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13358) · [Before (L13460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13460)

```diff
-         }(this.gw, Hb.ephemeralEvents), "seek" === Lb && this.resolveAndApplyCamera(bb), this.moveLocalPlayer(this.lastFullData)
+         }(this.Va, Ux.ephemeralEvents), "seek" === px && this.resolveAndApplyCamera(xx), this.moveLocalPlayer(this.lastFullData)
```

#### 1776. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13465` → after: `L13363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13363) · [Before (L13465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13465)

```diff
-         this.JHb = bb, this.onAcknowledged = Lb, this.requestSnapshot = Qb, this.onForgotten = Yb, this.lastSeq = 0, this.pending = [], this.lastSnapshotRequestAt = Number.NEGATIVE_INFINITY, this.snapshotDue = !1
+         this.nPx = xx, this.onAcknowledged = px, this.requestSnapshot = gx, this.onForgotten = Zx, this.lastSeq = 0, this.pending = [], this.lastSnapshotRequestAt = Number.NEGATIVE_INFINITY, this.snapshotDue = !1
```

#### 1777. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13474` → after: `L13372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13372) · [Before (L13474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13474)

```diff
-         return bb && !bb(this.JHb()) && console.warn("A predicted inventory action did not apply to the inventory it was predicted on"), this.record(bb)
+         return xx && !xx(this.nPx()) && console.warn("A predicted inventory action did not apply to the inventory it was predicted on"), this.record(xx)
```

#### 1778. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13501` → after: `L13399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13399) · [Before (L13501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13501)

```diff
-       nYb(bb, Lb) {
+       mgx(xx, px) {
```

#### 1779. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13503-L13504` → after: `L13401-L13402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13401-L13402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13401-L13402) · [Before (L13503-L13504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13503-L13504)

```diff
-         const Qb = this.JHb(),
-           Yb = null !== Qb.Ab;
+         const gx = this.nPx(),
+           Zx = null !== gx.lx;
```

#### 1780. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13511-L13512` → after: `L13409-L13410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13409-L13410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13409-L13410) · [Before (L13511-L13512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13511-L13512)

```diff
-             of this.pending) Lb(Qb) || console.warn(`Predicted inventory action ${bb} no longer applies after a server snapshot`)
-         })), Yb && null === Qb.Ab
+             of this.pending) px(gx) || console.warn(`Predicted inventory action ${xx} no longer applies after a server snapshot`)
+         })), Zx && null === gx.lx
```

#### 1781. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13515` → after: `L13413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13413) · [Before (L13515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13515)

```diff
-     var sT = Qb(41599);
+     var ol = gx(41632);
```

#### 1782. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13518` → after: `L13416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13416) · [Before (L13518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13518)

```diff
-         this.IF = bb, this.pickups = []
+         this.ys = xx, this.pickups = []
```

#### 1783. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13524` → after: `L13422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13422) · [Before (L13524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13524)

```diff
-           drop: null === Lb ? Qb : null,
+           drop: null === px ? gx : null,
```

#### 1784. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13532-L13533` → after: `L13430-L13431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13430-L13431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13430-L13431) · [Before (L13532-L13533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13532-L13533)

```diff
-           if ((null === (Hb = Sb.drop) || void 0 === Hb ? void 0 : Hb.YS) !== bb) continue;
-           const rb = (0, Ff.E)(Qb, Sb.drop.VS, Sb.drop.HS),
+           if ((null === (Ux = bx.drop) || void 0 === Ux ? void 0 : Ux.kb) !== xx) continue;
+           const Fx = (0, af.A)(gx, bx.drop.sb, bx.drop.ab),
```

#### 1785. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13535` → after: `L13433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13433) · [Before (L13535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13535)

```diff
-           Sb.serverEId = fb, Sb.drop = null, null !== fb && this.IF.hasItem(fb) && (this.hidden(fb) ? Sb.hidden = !0 : Yb && !Vb(fb) && (this.IF.hide(fb), Sb.hidden = !0))
+           bx.serverEId = fx, bx.drop = null, null !== fx && this.ys.hasItem(fx) && (this.hidden(fx) ? bx.hidden = !0 : Zx && !Px(fx) && (this.ys.hide(fx), bx.hidden = !0))
```

#### 1786. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13567` → after: `L13465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13465) · [Before (L13567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13567)

```diff
-         this.IF.hasItem(bb) && this.IF.show(bb)
+         this.ys.hasItem(xx) && this.ys.show(xx)
```

#### 1787. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13582` → after: `L13480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13480) · [Before (L13582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13582)

```diff
-         this.IF = bb, this.unmatched = new Map, this.byServerEId = new Map, this.checks = null, this.suspended = !1, this.inResumeListing = !1, this.offlinePickups = void 0, this.offlinePickups = new xT(bb)
+         this.ys = xx, this.unmatched = new Map, this.byServerEId = new Map, this.checks = null, this.suspended = !1, this.inResumeListing = !1, this.offlinePickups = void 0, this.offlinePickups = new Ll(xx)
```

#### 1788. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13597` → after: `L13495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13495) · [Before (L13597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13597)

```diff
-           const bb = this.IF.KJ(Yb.serverEId);
+           const xx = this.ys.Qq(Zx.serverEId);
```

#### 1789. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13599-L13600` → after: `L13497-L13498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13497-L13498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13497-L13498) · [Before (L13599-L13600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13599-L13600)

```diff
-             RH: Yb.serverEId,
-             QS: null
+             Ub: Zx.serverEId,
+             zb: null
```

#### 1790. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13604-L13608` → after: `L13502-L13506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13502-L13506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13502-L13506) · [Before (L13604-L13608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13604-L13608)

```diff
-           RH: bb,
-           QS: {
-             YS: Yb.seq,
-             VS: Yb.itemId,
-             HS: Yb.index
+           Ub: xx,
+           zb: {
+             kb: Zx.seq,
+             sb: Zx.itemId,
+             ab: Zx.index
```

#### 1791. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13616` → after: `L13514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13514) · [Before (L13616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13616)

```diff
-         Vb && this.remove(Vb), this.offlinePickups.note(Lb, null !== (Yb = null === Vb || void 0 === Vb ? void 0 : Vb.serverEId) && void 0 !== Yb ? Yb : null, Qb)
+         Px && this.remove(Px), this.offlinePickups.note(px, null !== (Zx = null === Px || void 0 === Px ? void 0 : Px.serverEId) && void 0 !== Zx ? Zx : null, gx)
```

#### 1792. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13619` → after: `L13517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13517) · [Before (L13619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13619)

```diff
-         this.predict(bb, Lb, Qb, Yb, (0, sT.l)(Vb, Hb), (0, sT.h)(Hb))
+         this.predict(xx, px, gx, Zx, (0, ol.m)(Px, Ux), (0, ol.k)(Ux))
```

#### 1793. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13623` → after: `L13521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13521) · [Before (L13623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13623)

```diff
-         this.predict(bb, Qb, Yb, {}, (0, sT.d)(Lb, Vb), (0, sT.c)(Vb))
+         this.predict(xx, gx, Zx, {}, (0, ol.h)(px, Px), (0, ol.e)(Px))
```

#### 1794. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13627` → after: `L13525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13525) · [Before (L13627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13627)

```diff
-         const rb = null !== (Sb = this.unmatched.get(bb)) && void 0 !== Sb ? Sb : [],
+         const Fx = null !== (bx = this.unmatched.get(xx)) && void 0 !== bx ? bx : [],
```

#### 1795. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13629` → after: `L13527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13527) · [Before (L13629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13629)

```diff
-             eId: this.IF.spawn(Lb, Qb, Yb, Vb, Hb),
+             eId: this.ys.spawn(px, gx, Zx, Px, Ux),
```

#### 1796. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13632` → after: `L13530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13530) · [Before (L13632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13632)

```diff
-             index: (0, Ff.x)(rb.map((bb => bb.itemId)), Lb),
+             index: (0, af.t)(Fx.map((xx => xx.itemId)), px),
```

#### 1797. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13652` → after: `L13550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13550) · [Before (L13652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13652)

```diff
-         return null !== (Lb = this.all().find((Lb => Lb.eId === bb))) && void 0 !== Lb ? Lb : null
+         return null !== (px = this.all().find((px => px.eId === xx))) && void 0 !== px ? px : null
```

#### 1798. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13655` → after: `L13553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13553) · [Before (L13655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13655)

```diff
-         if (bb === Ff.H) return void(this.inResumeListing = !1);
+         if (xx === af.C) return void(this.inResumeListing = !1);
```

#### 1799. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13688` → after: `L13586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13586) · [Before (L13688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13688)

```diff
-         else if (this.IF.hasItem(Lb)) return void this.discard(bb);
+         else if (this.ys.hasItem(px)) return void this.discard(xx);
```

#### 1800. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13693` → after: `L13591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13591) · [Before (L13693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13693)

```diff
-         return Lb ? null === this.IF.KJ(Lb.eId) ? (this.byServerEId.delete(bb), this.discard(Lb), null) : (Lb.serverItemArrived = !0, Lb.serverMovedAt = Date.now(), this.checks ??= setInterval((() => {
+         return px ? null === this.ys.Qq(px.eId) ? (this.byServerEId.delete(xx), this.discard(px), null) : (px.serverItemArrived = !0, px.serverMovedAt = Date.now(), this.checks ??= setInterval((() => {
```

#### 1801. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13723-L13724` → after: `L13621-L13622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13621-L13622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13621-L13622) · [Before (L13723-L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13723-L13724)

```diff
-           const Yb = this.IF.KJ(Qb.eId),
-             Vb = this.IF.KJ(Qb.serverEId),
+           const Zx = this.ys.Qq(gx.eId),
+             Px = this.ys.Qq(gx.serverEId),
```

#### 1802. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13731` → after: `L13629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13629) · [Before (L13731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13731)

```diff
-         this.byServerEId.delete(bb.serverEId), clearTimeout(bb.timeout), null !== this.IF.KJ(bb.serverEId) && this.IF.reveal(bb.serverEId, bb.eId), this.IF.remove(bb.eId)
+         this.byServerEId.delete(xx.serverEId), clearTimeout(xx.timeout), null !== this.ys.Qq(xx.serverEId) && this.ys.reveal(xx.serverEId, xx.eId), this.ys.remove(xx.eId)
```

#### 1803. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13748` → after: `L13646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13646) · [Before (L13748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13748)

```diff
-         clearTimeout(bb.timeout), this.IF.remove(bb.eId)
+         clearTimeout(xx.timeout), this.ys.remove(xx.eId)
```

#### 1804. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13753` → after: `L13651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13651) · [Before (L13753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13753)

```diff
-         this.gw = bb
+         this.Va = xx
```

#### 1805. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13756` → after: `L13654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13654) · [Before (L13756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13756)

```diff
-         return (0, Tf.i)(this.gw, null, Yb, bb, {
+         return (0, If.i)(this.Va, null, Zx, xx, {
```

#### 1806. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13759` → after: `L13657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13657) · [Before (L13759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13759)

```diff
-           vL: !0,
+           Fg: !0,
```

#### 1807. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13764` → after: `L13662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13662) · [Before (L13764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13764)

```diff
-         this.gw.OE.deleteEntity(bb)
+         this.Va.ZH.deleteEntity(xx)
```

#### 1808. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13767` → after: `L13665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13665) · [Before (L13767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13767)

```diff
-         return this.gw.OE.CVb(bb, "position") ? this.gw.OE.KJ(bb) : null
+         return this.Va.ZH.KZx(xx, "position") ? this.Va.ZH.Qq(xx) : null
```

#### 1809. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13770` → after: `L13668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13668) · [Before (L13770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13770)

```diff
-         return this.gw.OE.CVb(bb, "itemState")
+         return this.Va.ZH.KZx(xx, "itemState")
```

#### 1810. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13773` → after: `L13671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13671) · [Before (L13773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13773)

```diff
-         const Qb = this.KJ(Lb);
+         const gx = this.Qq(px);
```

#### 1811. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13775-L13776` → after: `L13673-L13674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13673-L13674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13673-L13674) · [Before (L13775-L13776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13775-L13776)

```diff
-           this.gw.OE.setPosition(bb, Qb);
-           const Lb = this.gw.OE.getState(bb, "smoothToServerPos"),
+           this.Va.ZH.setPosition(xx, gx);
+           const px = this.Va.ZH.getState(xx, "smoothToServerPos"),
```

#### 1812. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13779` → after: `L13677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13677) · [Before (L13779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13779)

```diff
-         }(0, Tf.E)(this.gw, bb, (0, Tf.m)(this.gw, Lb), !0)
+         }(0, If.B)(this.Va, xx, (0, If.o)(this.Va, px), !0)
```

#### 1813. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13782` → after: `L13680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13680) · [Before (L13782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13782)

```diff
-         this.gw.OE.CVb(bb, "hidingMeshManager") || (0, Tf.E)(this.gw, bb, null, !0)
+         this.Va.ZH.KZx(xx, "hidingMeshManager") || (0, If.B)(this.Va, xx, null, !0)
```

#### 1814. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13785` → after: `L13683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13683) · [Before (L13785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13785)

```diff
-         this.gw.OE.Y5(bb, "hidingMeshManager")
+         this.Va.ZH.mG(xx, "hidingMeshManager")
```

#### 1815. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13788-L13793` → after: `L13686-L13691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13686-L13691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13686-L13691) · [Before (L13788-L13793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13788-L13793)

```diff
-     var JT = Qb(4892),
-       eT = Qb(4895),
-       KT = Qb(36706),
-       pT = Qb(1159),
-       MT = Qb(5993),
-       oT = Qb(2273);
+     var Bl = gx(4909),
+       el = gx(4916),
+       Xl = gx(36844),
+       yl = gx(1163),
+       Dl = gx(5997),
+       Jl = gx(2261);
```

#### 1816. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13795-L13796` → after: `L13693-L13694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13693-L13694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13693-L13694) · [Before (L13795-L13796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13795-L13796)

```diff
-     (0, hS.A)(CS);
-     const IT = new zf.c((() => Qb.e(268).then((() => Qb(57177))).then((bb => () => new bb.default))));
+     (0, tb.z)(Vb);
+     const Kl = new of.c((() => gx.e(268).then((() => gx(56971))).then((xx => () => new xx.default))));
```

#### 1817. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13798-L13800` → after: `L13696-L13698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13696-L13698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13696-L13698) · [Before (L13798-L13800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13798-L13800)

```diff
-     const ET = new SA.h((bb => Qb(42939)(`./${bb}/${bb}Client`)));
-     for (const CT of SA.d) ET.load(CT).catch((bb => {
-       (0, tS.d)(`${CT}'s client code failed to evaluate`, bb)
+     const Wl = new bk.e((xx => gx(42994)(`./${xx}/${xx}Client`)));
+     for (const Gl of bk.c) Wl.load(Gl).catch((xx => {
+       (0, Ob.b)(`${Gl}'s client code failed to evaluate`, xx)
```

#### 1818. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13804` → after: `L13702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13702) · [Before (L13804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13804)

```diff
-         this.gw = bb, this.meshCreator = Lb, this.entities = {}, this.ironChestPasskeyCache = new YA, this.cameraController = void 0, this.freeCameraController = void 0, this.scriptedCameraController = void 0, this.environmentController = void 0, this.groundArrowPathController =  … [truncated]
+         this.Va = xx, this.meshCreator = px, this.entities = {}, this.ironChestPasskeyCache = new Zk, this.cameraController = void 0, this.freeCameraController = void 0, this.scriptedCameraController = void 0, this.environmentController = void 0, this.groundArrowPathController =  … [truncated]
```

#### 1819. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13806-L13808` → after: `L13704-L13706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13704-L13706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13704-L13706) · [Before (L13806-L13808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13806-L13808)

```diff
-             if (DS.c.get("clientEscMenuOptions").showChunkBorders) {
-               const bb = this.gw.camera.KJ();
-               return (0, Ob._)(bb)
+             if (rb.e.get("clientEscMenuOptions").showChunkBorders) {
+               const xx = this.Va.camera.Qq();
+               return (0, Qx.gb)(xx)
```

#### 1820. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13814` → after: `L13712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13712) · [Before (L13814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13814)

```diff
-         }), this.gameRecorder = new JG(this, this.gw), this.gameReplayer = new lT(this, this.gw), this.itemDropPrediction = new PT(new gT(bb)), (0, Bb.onGameResetOnce)((() => {
+         }), this.gameRecorder = new BN(this, this.Va), this.gameReplayer = new hl(this, this.Va), this.itemDropPrediction = new Cl(new Hl(xx)), (0, Kx.onGameResetOnce)((() => {
```

#### 1821. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13816` → after: `L13714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13714) · [Before (L13816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13816)

```diff
-         })), this.inventoryPrediction = new NT((() => bb.OE.JHb(bb.i_)), (bb => {
+         })), this.inventoryPrediction = new nl((() => xx.ZH.nPx(xx.rM)), (xx => {
```

#### 1822. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13819` → after: `L13717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13717) · [Before (L13819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13819)

```diff
-           (0, Bb.sendColyMessage)(Ff.Bj, null)
+           (0, Kx.sendColyMessage)(af.oj, null)
```

#### 1823. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13829` → after: `L13727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13727) · [Before (L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13829)

```diff
-         (0, LL.m)(), (0, xf.j)();
+         (0, pp.m)(), (0, nf.f)();
```

#### 1824. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13832-L13833` → after: `L13730-L13731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13730-L13731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13730-L13731) · [Before (L13832-L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13832-L13833)

```diff
-         const Yb = (0, MS.i)(),
-           [Vb, Hb] = (0, rA.g)(),
+         const Zx = (0, Xb.j)(),
+           [Px, Ux] = (0, Fk.c)(),
```

#### 1825. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13838` → after: `L13736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13736) · [Before (L13838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13838)

```diff
-         (0, fA.g)(null);
+         (0, fk.m)(null);
```

#### 1826. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13840-L13841` → after: `L13738-L13739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13738-L13739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13738-L13739) · [Before (L13840-L13841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13840-L13841)

```diff
-           fb = DS.c.get("clientEscMenuOptions");
-         DS.c.reprobeOldIntelDriver(), (0, JT.noteShaderPackPresetRenderer)((async () => (0, pT.v)(fb.useWebGpu) && await (0, Ib.hasUsableWebGpuAdapter)())), await (0, xf.v)("shader pack");
+           fx = rb.e.get("clientEscMenuOptions");
+         rb.e.reprobeOldIntelDriver(), (0, Bl.noteShaderPackPresetRenderer)((async () => (0, yl.p)(fx.useWebGpu) && await (0, Dx.hasUsableWebGpuAdapter)())), await (0, nf.s)("shader pack");
```

#### 1827. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13843` → after: `L13741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13741) · [Before (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13843)

```diff
-           Ab = DS.c.isWebGpuDefaultOff(),
+           kx = rb.e.isWebGpuDefaultOff(),
```

#### 1828. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13845-L13846` → after: `L13743-L13744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13743-L13744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13743-L13744) · [Before (L13845-L13846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13845-L13846)

```diff
-           wb = (0, KT.b)(Fb, Ab),
-           Xb = (0, pT.v)(fb.useWebGpu) || wb;
+           ax = (0, Xl.c)(sx, kx),
+           wx = (0, yl.p)(fx.useWebGpu) || ax;
```

#### 1829. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13852` → after: `L13750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13750) · [Before (L13852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13852)

```diff
-           await (0, xf.v)("renderer");
+           await (0, nf.s)("renderer");
```

#### 1830. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13858` → after: `L13756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13756) · [Before (L13858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13858)

```diff
-           } = await (0, BS.d)(Qb, {
+           } = await (0, Wb.e)(gx, {
```

#### 1831. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13860` → after: `L13758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13758) · [Before (L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13860)

```diff
-             webGpuDefaultOffReason: DS.c.webGpuDefaultOffReason(),
+             webGpuDefaultOffReason: rb.e.webGpuDefaultOffReason(),
```

#### 1832. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13865` → after: `L13763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13763) · [Before (L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13865)

```diff
-           if ((0, kr.p)("webgpuloss")) {
+           if ((0, cF.k)("webgpuloss")) {
```

#### 1833. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13868` → after: `L13766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13766) · [Before (L13868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13868)

```diff
-               setting: (0, pT.v)(fb.useWebGpu),
+               setting: (0, yl.p)(fx.useWebGpu),
```

#### 1834. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13872` → after: `L13770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13770) · [Before (L13872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13872)

```diff
-             (0, ir.e)((Lb => {
+             (0, vF.b)((px => {
```

#### 1835. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13877-L13881` → after: `L13775-L13779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13775-L13779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13775-L13779) · [Before (L13877-L13881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13877-L13881)

```diff
-           const Hb = await Yb() ? aS.z() : null;
-           if (null === Hb || !Jf.h.provideWasmModule(Hb)) {
-             (0, hS.h)();
-             const bb = (0, jS.h)();
-             return aL.d.errorWithCode("timeout" === bb || "fetch_failed" === bb ? "Bloxd couldn't finish loading. Check your connection and refresh the page." : "Bloxd couldn't start in this browser. Try another browser, or turn off blockers for this site.", lL.m.INITIALISE_NOA,  … [truncated]
+           const Ux = await Zx() ? db.s() : null;
+           if (null === Ux || !Cf.e.provideWasmModule(Ux)) {
+             (0, tb.f)();
+             const xx = (0, Db.i)();
+             return vp.b.errorWithCode("timeout" === xx || "fetch_failed" === xx ? "Bloxd couldn't finish loading. Check your connection and refresh the page." : "Bloxd couldn't start in this browser. Try another browser, or turn off blockers for this site.", dp.i.INITIALISE_NOA,  … [truncated]
```

#### 1836. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13885-L13893` → after: `L13783-L13791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13783-L13791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13783-L13791) · [Before (L13885-L13893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13885-L13893)

```diff
-           const Sb = null !== (lb = null === Vb || void 0 === Vb ? void 0 : Vb.LJ) && void 0 !== lb ? lb : await (0, BS.f)();
-           await (0, xf.v)("engine");
-           const Tb = DS.c.get("clientEscMenuOptions").antiAliasing;
-           if (Vr.b.setRendererMsaa(Tb), (0, Pr.d)(), ib = new AS({
-               Gbb: bb,
-               LJ: Sb,
-               dG: null !== (Nb = null === Vb || void 0 === Vb ? void 0 : Vb.dG) && void 0 !== Nb ? Nb : null,
-               Uk: Gb.f.clientTicksPerSecond,
-               Lbb: (0, of.f)(navigator.userAgent),
+           const bx = null !== (dx = null === Px || void 0 === Px ? void 0 : Px.EY) && void 0 !== dx ? dx : await (0, Wb.f)();
+           await (0, nf.s)("engine");
+           const lx = rb.e.get("clientEscMenuOptions").antiAliasing;
+           if (UF.c.setRendererMsaa(lx), (0, LF.e)(), cx = new sb({
+               o9: xx,
+               EY: bx,
+               al: null !== (Yx = null === Px || void 0 === Px ? void 0 : Px.al) && void 0 !== Yx ? Yx : null,
+               Pc: Nx.f.clientTicksPerSecond,
+               OE: (0, yf.e)(navigator.userAgent),
```

#### 1837. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13896-L13903` → after: `L13794-L13801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13794-L13801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13794-L13801) · [Before (L13896-L13903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13896-L13903)

```diff
-               NLb: !1,
-               lLb: !1,
-               aF: Gb.f.aF,
-               Ti: Gb.f.Ti,
-               mVb: [0, 5, 0],
-               Xi: Gb.f.Xi,
-               wi: Gb.f.wi,
-               Gi: Gb.f.Gi,
+               wxx: !1,
+               axx: !1,
+               Is: Nx.f.Is,
+               oc: Nx.f.oc,
+               FZx: [0, 5, 0],
+               hc: Nx.f.hc,
+               qc: Nx.f.qc,
+               nc: Nx.f.nc,
```

#### 1838. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13905-L13911` → after: `L13803-L13809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13803-L13809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13803-L13809) · [Before (L13905-L13911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13905-L13911)

```diff
-               bT: !fb.disableAmbientOcclusion,
-               zSb: [.92, .8, .5],
-               PSb: 1,
-               RJ: [rb.horizontal, rb.vertical],
-               jU: (0, fA.e)(rb),
-               WU: [NL.d.xz, NL.d.y],
-               rLb: !1,
+               wl: !fx.disableAmbientOcclusion,
+               cUx: [.92, .8, .5],
+               vUx: 1,
+               sL: [Fx.horizontal, Fx.vertical],
+               hK: (0, fk.f)(Fx),
+               iK: [Yp.e.xz, Yp.e.y],
+               A_: !1,
```

#### 1839. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13913-L13915` → after: `L13811-L13813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13811-L13813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13811-L13813) · [Before (L13913-L13915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13913-L13915)

```diff
-               Cw: Gb.f.Cw,
-               K4: Tb,
-               Iw: (0, sL.e)((() => ib), (() => Ub.j.bloxd)),
+               gw: Nx.f.gw,
+               yV: lx,
+               Ea: (0, qp.e)((() => cx), (() => rx.h.bloxd)),
```

#### 1840. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13928` → after: `L13826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13826) · [Before (L13928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13928)

```diff
-               meshingWorkerCount: (0, wA.e)() ? 1 : (0, FA.d)(navigator.hardwareConcurrency, (0, Ib.isMobile)()),
+               meshingWorkerCount: (0, ak.d)() ? 1 : (0, sk.b)(navigator.hardwareConcurrency, (0, Dx.isMobile)()),
```

#### 1841. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13930` → after: `L13828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13828) · [Before (L13930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13930)

```diff
-                 (0, US.e)("Bloxd stopped drawing the world. Refresh the page to keep playing.")
+                 (0, mb.d)("Bloxd stopped drawing the world. Refresh the page to keep playing.")
```

#### 1842. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13935` → after: `L13833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13833) · [Before (L13935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13935)

```diff
-               JSb: (bb, Lb) => {
+               dUx: (xx, px) => {
```

#### 1843. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13939-L13940` → after: `L13837-L13838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13837-L13838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13837-L13838) · [Before (L13939-L13940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13939-L13940)

```diff
-               fluidMeshColumn: (0, xL.k)().map((bb => bb & xL.d)),
-               xG: {
+               fluidMeshColumn: (0, hp.x)().map((xx => xx & hp.i)),
+               KN: {
```

#### 1844. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13945-L13946` → after: `L13843-L13844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13843-L13844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13843-L13844) · [Before (L13945-L13946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13945-L13946)

```diff
-                   const bb = (0, Ub.e)();
-                   return !0 === (null === bb || void 0 === bb ? void 0 : bb.getClientPredictedOption(ib.i_, "fluidFlow")) ? (0, xL.e)() : null
+                   const xx = (0, rx.c)();
+                   return !0 === (null === xx || void 0 === xx ? void 0 : xx.getClientPredictedOption(cx.rM, "fluidFlow")) ? (0, hp.l)() : null
```

#### 1845. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13949` → after: `L13847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13847) · [Before (L13949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13949)

```diff
-               aVb: {
+               cZx: {
```

#### 1846. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13952` → after: `L13850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13850) · [Before (L13952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13952)

```diff
-               FG: mb && null !== Vb ? {
+               LN: zx && null !== Px ? {
```

#### 1847. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13958-L13959` → after: `L13856-L13857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13856-L13857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13856-L13857) · [Before (L13958-L13959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13958-L13959)

```diff
-               kb.i.subscribe("appManagerUpdated|gameState", (Lb => {
-                 "landingPage" === Lb ? bb.LO.stopWorkers() : (0, DS.e)(Lb) && bb.LO.restartWorkers()
+               Ix.m.subscribe("appManagerUpdated|gameState", (px => {
+                 "landingPage" === px ? xx.YH.stopWorkers() : (0, rb.g)(px) && xx.YH.restartWorkers()
```

#### 1848. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13961-L13963` → after: `L13859-L13861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13859-L13861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13859-L13861) · [Before (L13961-L13963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13961-L13963)

```diff
-             }(ib), (0, If.f)("js", (0, Mf.e)(ib, lS.c()), (() => {
-               jf.b.freeSounds()
-             })), (0, xf.i)() && (ib.rU(!0), ab = !0), function(bb) {
+             }(cx), (0, Jf.j)("js", (0, Xf.c)(cx, Yb.d()), (() => {
+               Df.c.freeSounds()
+             })), (0, nf.e)() && (cx.bK(!0), vx = !0), function(xx) {
```

#### 1849. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13965` → after: `L13863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13863) · [Before (L13965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13965)

```diff
-               Lb && ((0, nS.j)(), (0, kr.p)("webgpuloss") && (0, kr.b)("loseWebGpuDevice", (() => {
+               px && ((0, jb.m)(), (0, cF.k)("webgpuloss") && (0, cF.d)("loseWebGpuDevice", (() => {
```

#### 1850. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13972-L13973` → after: `L13870-L13871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13870-L13871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13870-L13871) · [Before (L13972-L13973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13972-L13973)

```diff
-               (0, nS.j)();
-               const Lb = new Gr(bb._gl.getExtension("WEBGL_lose_context"), bb.ST, new wr),
+               (0, jb.m)();
+               const px = new lF(xx._gl.getExtension("WEBGL_lose_context"), xx.dl, new wF),
```

#### 1851. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13976` → after: `L13874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13874) · [Before (L13976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13976)

```diff
-                 (0, vS.d)(), Lb.lost(bb.statusMessage || "no status message")
+                 (0, Rb.g)(), px.lost(xx.statusMessage || "no status message")
```

#### 1852. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13984` → after: `L13882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13882) · [Before (L13984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13984)

```diff
-             }(ib.eF.engine), null !== Vb && void 0 !== Vb && Vb.gpuDevice && ib.FG) {
+             }(cx.Ts.engine), null !== Px && void 0 !== Px && Px.gpuDevice && cx.LN) {
```

#### 1853. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13986` → after: `L13884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13884) · [Before (L13986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13986)

```diff
-             const bb = ib.FG;
+             const xx = cx.LN;
```

#### 1854. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13992` → after: `L13890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13890) · [Before (L13992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13992)

```diff
-           ib.IF.on("JT", (() => {
+           cx.ys.on("Ol", (() => {
```

#### 1855. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13994` → after: `L13892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13892) · [Before (L13994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13994)

```diff
-               ib.IF.JT && (0, Um.l)()
+               cx.ys.Ol && (0, mz.h)()
```

#### 1856. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13996` → after: `L13894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13894) · [Before (L13996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13996)

```diff
-           })), Dm.d.markGameEngineConstructed()
+           })), rz.c.markGameEngineConstructed()
```

#### 1857. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13998` → after: `L13896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13896) · [Before (L13998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L13998)

```diff
-           return (0, hS.h)(), Pb instanceof Error && Pb.message.startsWith("WebGL not supported") ? aL.d.errorWithCode("An issue with your browser is preventing the game from loading. It will work after you have fully closed and re-opened your browser.", lL.m.INITIALISE_WEBGL, {
+           return (0, tb.f)(), ox instanceof Error && ox.message.startsWith("WebGL not supported") ? vp.b.errorWithCode("An issue with your browser is preventing the game from loading. It will work after you have fully closed and re-opened your browser.", dp.i.INITIALISE_WEBGL, {
```

#### 1858. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14001` → after: `L13899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13899) · [Before (L14001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14001)

```diff
-           }) : aL.d.errorWithCode(Pb.toString(), lL.m.INITIALISE_NOA, {
+           }) : vp.b.errorWithCode(ox.toString(), dp.i.INITIALISE_NOA, {
```

#### 1859. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14006-L14007` → after: `L13904-L13905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13904-L13905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13904-L13905) · [Before (L14006-L14007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14006-L14007)

```diff
-         kb.i.YF("matchmakeAndPlayStepCompleted", {
-           step: lL.m.INITIALISE_NOA,
+         Ix.m.Ak("matchmakeAndPlayStepCompleted", {
+           step: dp.i.INITIALISE_NOA,
```

#### 1860. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14009-L14010` → after: `L13907-L13908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13907-L13908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13907-L13908) · [Before (L14009-L14010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14009-L14010)

```diff
-         }), await (0, xf.v)("world gen"), (0, Jf.e)(ib), (0, ef.d)(ib), await (0, xf.v)("particles"), (0, ob.w)(ib), await (0, xf.v)("gameplay"), OT.setupBloxdForGameplay(ib, bb);
-         Ub.j.bloxd, Ub.j.gw = ib,
+         }), await (0, nf.s)("world gen"), (0, Cf.c)(cx), (0, Hf.c)(cx), await (0, nf.s)("particles"), (0, Xx.y)(cx), await (0, nf.s)("gameplay"), tl.setupBloxdForGameplay(cx, xx);
+         rx.h.bloxd, rx.h.Va = cx,
```

#### 1861. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14012` → after: `L13910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13910) · [Before (L14012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14012)

```diff
-             if (!(0, kr.p)("spawn") || jT) return;
+             if (!(0, cF.k)("spawn") || Ql) return;
```

#### 1862. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14017` → after: `L13915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13915) · [Before (L14017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14017)

```diff
-             kb.i.subscribe("localPlayerTeleported", (bb => {
+             Ix.m.subscribe("localPlayerTeleported", (xx => {
```

#### 1863. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14023-L14024` → after: `L13921-L13922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13921-L13922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13921-L13922) · [Before (L14023-L14024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14023-L14024)

```diff
-             let Vb = DS.c.get("gameState");
-             kb.i.subscribe("appManagerUpdated|gameState", (Qb => {
+             let Px = rb.e.get("gameState");
+             Ix.m.subscribe("appManagerUpdated|gameState", (gx => {
```

#### 1864. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14026-L14027` → after: `L13924-L13925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13924-L13925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13924-L13925) · [Before (L14026-L14027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14026-L14027)

```diff
-               if ((0, DS.f)(Qb) && !(0, DS.f)(Vb)) Lb = !1, bb = performance.now(), null === (Hb = Yb) || void 0 === Hb || Hb.joined();
-               else if (!(0, DS.e)(Qb)) {
+               if ((0, rb.k)(gx) && !(0, rb.k)(Px)) px = !1, xx = performance.now(), null === (Ux = Zx) || void 0 === Ux || Ux.joined();
+               else if (!(0, rb.g)(gx)) {
```

#### 1865. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14032` → after: `L13930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13930) · [Before (L14032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14032)

```diff
-             })), Qb.e(72).then((() => Qb(57368))).then((Qb => {
+             })), gx.e(72).then((() => gx(57169))).then((gx => {
```

#### 1866. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14038-L14039` → after: `L13936-L13937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13936-L13937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13936-L13937) · [Before (L14038-L14039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14038-L14039)

```diff
-                   const Qb = (0, Ub.i)();
-                   return null !== Qb && (bb.splice(0, 3, ...Qb.OE.KJ(Qb.i_)), Lb)
+                   const gx = (0, rx.g)();
+                   return null !== gx && (xx.splice(0, 3, ...gx.ZH.Qq(gx.rM)), px)
```

#### 1867. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14043` → after: `L13941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13941) · [Before (L14043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14043)

```diff
-                   return null !== (Yb = null === (Vb = (0, Ub.i)()) || void 0 === Vb ? void 0 : Vb.IF.GLb(Math.floor(bb), Math.floor(Lb), Math.floor(Qb))) && void 0 !== Yb && Yb
+                   return null !== (Zx = null === (Px = (0, rx.g)()) || void 0 === Px ? void 0 : Px.ys.bxx(Math.floor(xx), Math.floor(px), Math.floor(gx))) && void 0 !== Zx && Zx
```

#### 1868. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14045` → after: `L13943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13943) · [Before (L14045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14045)

```diff
-               }), (0, DS.e)(DS.c.get("gameState")) && Yb.joined(bb)
+               }), (0, rb.g)(rb.e.get("gameState")) && Zx.joined(xx)
```

#### 1869. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14049-L14051` → after: `L13947-L13949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13947-L13949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13947-L13949) · [Before (L14049-L14051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14049-L14051)

```diff
-           }(), ym.e.initNoa(ib), (0, MT.b)(ib), await (0, xf.v)("registration");
-         const xb = (0, Cb.g)(ib).catch((bb => {
-             console.error(bb.stack), (0, SX.sT)(bb);
+           }(), uz.d.initNoa(cx), (0, Dl.b)(cx), await (0, nf.s)("registration");
+         const hx = (0, Ox.l)(cx).catch((xx => {
+             console.error(xx.stack), (0, fw.Jl)(xx);
```

#### 1870. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14053` → after: `L13951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13951) · [Before (L14053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14053)

```diff
-             return Tb.b.getId() !== Zb.e && (Lb += ' - try switching to the "Default 2" texture pack in settings.'), {
+             return lx.c.getId() !== mx.e && (px += ' - try switching to the "Default 2" texture pack in settings.'), {
```

#### 1871. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14062` → after: `L13960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13960) · [Before (L14062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14062)

```diff
-           zb = (0, Mb.n)(ib).catch((bb => (console.error(bb.stack), {
+           nx = (0, ex.r)(cx).catch((xx => (console.error(xx.stack), {
```

#### 1872. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14070-L14072` → after: `L13968-L13970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13968-L13970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13968-L13970) · [Before (L14070-L14072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14070-L14072)

```diff
-         return OT.initialAssetLoadedProm = Promise.all([xb, zb]), ab && (0, xf.y)((() => {
-           ib.rU(!1)
-         })), aL.d.value({
+         return tl.initialAssetLoadedProm = Promise.all([hx, nx]), vx && (0, nf.v)((() => {
+           cx.bK(!1)
+         })), vp.b.value({
```

#### 1873. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14081` → after: `L13979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13979) · [Before (L14081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14081)

```diff
-         return Ub.j.bloxd = Vb, bb.bloxd = Ub.j.bloxd, Qb.init(Vb), kL.c.init(), kb.i.YF("newBloxdSetup", Vb), {
+         return rx.h.bloxd = Px, xx.bloxd = rx.h.bloxd, gx.init(Px), Ip.c.init(), Ix.m.Ak("newBloxdSetup", Px), {
```

#### 1874. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14087` → after: `L13985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13985) · [Before (L14087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14087)

```diff
-         if (Yb.aborted) return aL.d.errorWithCode("Left the game while it loaded", lL.m.CONNECT_TO_GAME_SERVER, {
+         if (Zx.aborted) return vp.b.errorWithCode("Left the game while it loaded", dp.i.CONNECT_TO_GAME_SERVER, {
```

#### 1875. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14089` → after: `L13987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13987) · [Before (L14089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14089)

```diff
-           Hb: !0
+           Fx: !0
```

#### 1876. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14093` → after: `L13991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13991) · [Before (L14093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14093)

```diff
-             (0, HX.j)(Vb, (0, HX.e)(Yb))
+             (0, Fw.g)(Px, (0, Fw.d)(Zx))
```

#### 1877. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14099` → after: `L13997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L13997) · [Before (L14099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14099)

```diff
-           rb = ET.load(Lb.gameNameWithVariation).then((() => null), (bb => null !== bb && void 0 !== bb ? bb : new Error("the game's code did not load")));
+           Fx = Wl.load(px.gameNameWithVariation).then((() => null), (xx => null !== xx && void 0 !== xx ? xx : new Error("the game's code did not load")));
```

#### 1878. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14104` → after: `L14002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14002) · [Before (L14104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14104)

```diff
-         const mb = kb.i.subscribe("leaveGame", (() => {
+         const zx = Ix.m.subscribe("leaveGame", (() => {
```

#### 1879. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14110` → after: `L14008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14008) · [Before (L14110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14110)

```diff
-           kb.i.unsubscribe(mb), Yb.removeEventListener("abort", Hb)
+           Ix.m.unsubscribe(zx), Zx.removeEventListener("abort", Ux)
```

#### 1880. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14115` → after: `L14013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14013) · [Before (L14115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14115)

```diff
-         kb.i.YF("onStartAssetLoading");
+         Ix.m.Ak("onStartAssetLoading");
```

#### 1881. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14117` → after: `L14015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14015) · [Before (L14117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14117)

```diff
-         if (!1 === fb.success) return aL.d.errorWithCode(fb.failDetails.reason, lL.m.CONNECT_TO_GAME_SERVER, {
+         if (!1 === fx.success) return vp.b.errorWithCode(fx.failDetails.reason, dp.i.CONNECT_TO_GAME_SERVER, {
```

#### 1882. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14119` → after: `L14017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14017) · [Before (L14119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14119)

```diff
-           Hb: !0 === fb.failDetails.goesToUpdateWaiting || Sb(),
+           Fx: !0 === fx.failDetails.goesToUpdateWaiting || bx(),
```

#### 1883. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14125-L14126` → after: `L14023-L14024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14023-L14024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14023-L14024) · [Before (L14125-L14126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14125-L14126)

```diff
-         kb.i.YF("matchmakeAndPlayStepCompleted", {
-           step: lL.m.CONNECT_TO_GAME_SERVER,
+         Ix.m.Ak("matchmakeAndPlayStepCompleted", {
+           step: dp.i.CONNECT_TO_GAME_SERVER,
```

#### 1884. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14134-L14135` → after: `L14032-L14033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14032-L14033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14032-L14033) · [Before (L14134-L14135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14134-L14135)

```diff
-           wb = Lb => (Fb.dispose(), Ab.yk(), Ab.leave(), bb.msgHandler === Ab && (bb.msgHandler = null), Lb),
-           Xb = bb => wb(aL.d.errorWithCode("Left the game while it loaded", bb, {
+           ax = px => (sx.dispose(), kx.AI(), kx.leave(), xx.msgHandler === kx && (xx.msgHandler = null), px),
+           wx = xx => ax(vp.b.errorWithCode("Left the game while it loaded", xx, {
```

#### 1885. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14137` → after: `L14035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14035) · [Before (L14137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14137)

```diff
-             Hb: !0
+             Fx: !0
```

#### 1886. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14139-L14141` → after: `L14037-L14039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14037-L14039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14037-L14039) · [Before (L14139-L14141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14139-L14141)

```diff
-         if (Sb()) return Xb(lL.m.CONNECT_TO_GAME_SERVER);
-         const [Gb, ib] = await OT.initialAssetLoadedProm, ab = Tb.b.getGenerationFailure();
-         if (null !== ab) return Sb() ? Xb(lL.m.TEXTURE_PACK_GENERATE_ROTATED_TEXTURES) : wb(aL.d.errorWithCode(ab.message, lL.m.TEXTURE_PACK_GENERATE_ROTATED_TEXTURES, {
+         if (bx()) return wx(dp.i.CONNECT_TO_GAME_SERVER);
+         const [Nx, cx] = await tl.initialAssetLoadedProm, vx = lx.c.getGenerationFailure();
+         if (null !== vx) return bx() ? wx(dp.i.TEXTURE_PACK_GENERATE_ROTATED_TEXTURES) : ax(vp.b.errorWithCode(vx.message, dp.i.TEXTURE_PACK_GENERATE_ROTATED_TEXTURES, {
```

#### 1887. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14145` → after: `L14043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14043) · [Before (L14145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14145)

```diff
-         if (!1 === Gb.success) return aL.d.errorWithCode(Gb.failDetails.reason, lL.m.REGISTRATION, {
+         if (!1 === Nx.success) return vp.b.errorWithCode(Nx.failDetails.reason, dp.i.REGISTRATION, {
```

#### 1888. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14148` → after: `L14046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14046) · [Before (L14148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14148)

```diff
-         if (!1 === ib.success) return aL.d.errorWithCode(ib.failDetails.reason, lL.m.SETUP_LIFEFORMS, {
+         if (!1 === cx.success) return vp.b.errorWithCode(cx.failDetails.reason, dp.i.SETUP_LIFEFORMS, {
```

#### 1889. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14151` → after: `L14049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14049) · [Before (L14151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14151)

```diff
-         if (Sb()) return Xb(lL.m.REGISTRATION);
+         if (bx()) return wx(dp.i.REGISTRATION);
```

#### 1890. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14153` → after: `L14051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14051) · [Before (L14153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14153)

```diff
-         if (null !== lb) return wb(aL.d.errorWithCode(String(lb), lL.m.REGISTRATION, {
+         if (null !== dx) return ax(vp.b.errorWithCode(String(dx), dp.i.REGISTRATION, {
```

#### 1891. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14157-L14159` → after: `L14055-L14057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14055-L14057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14055-L14057) · [Before (L14157-L14159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14157-L14159)

```diff
-         const Nb = bb.gw,
-           sb = await EF.applyForGame(Nb.FG, Lb.gameNameWithVariation, (() => Sb() || Hb()), "live");
-         return af.d.beforeServerListeners && await af.d.beforeServerListeners(), Sb() || "Hb" === sb.status && !Hb() ? Xb(lL.m.SHADER_PACK) : "failed" === sb.status ? wb(aL.d.errorWithCode(sb.messageKey, lL.m.SHADER_PACK, {
+         const Yx = xx.Va,
+           qx = await Ks.applyForGame(Yx.LN, px.gameNameWithVariation, (() => bx() || Ux()), "live");
+         return df.c.beforeServerListeners && await df.c.beforeServerListeners(), bx() || "Fx" === qx.status && !Ux() ? wx(dp.i.SHADER_PACK) : "failed" === qx.status ? ax(vp.b.errorWithCode(qx.messageKey, dp.i.SHADER_PACK, {
```

#### 1892. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14161` → after: `L14059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14059) · [Before (L14161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14161)

```diff
-         })) : Hb() ? wb(aL.d.ok()) : Ab.nC() ? wb(aL.d.errorWithCode("You have disconnected from the server.", lL.m.CONNECT_TO_GAME_SERVER, {
+         })) : Ux() ? ax(vp.b.ok()) : kx.Iy() ? ax(vp.b.errorWithCode("You have disconnected from the server.", dp.i.CONNECT_TO_GAME_SERVER, {
```

#### 1893. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14163` → after: `L14061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14061) · [Before (L14163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14163)

```diff
-         })) : (null !== (rb = Nb.FG) && void 0 !== rb && rb.isRunning() && (0, KF.reportShaderPackSession)(Lb.userContext, Lb.gameNameWithVariation).catch((bb => {
+         })) : (null !== (Fx = Yx.LN) && void 0 !== Fx && Fx.isRunning() && (0, Bs.reportShaderPackSession)(px.userContext, px.gameNameWithVariation).catch((xx => {
```

#### 1894. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14165` → after: `L14063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14063) · [Before (L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14165)

```diff
-         })), "ok" === sb.status && void 0 !== sb.couldntRun && (0, KF.reportShaderPackCouldntRun)(sb.couldntRun), bb.handleServerConnectionInitialised(Qb, Lb.userContext, Ab, Fb), aL.d.ok())
+         })), "ok" === qx.status && void 0 !== qx.couldntRun && (0, Bs.reportShaderPackCouldntRun)(qx.couldntRun), xx.handleServerConnectionInitialised(gx, px.userContext, kx, sx), vp.b.ok())
```

#### 1895. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14169` → after: `L14067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14067) · [Before (L14169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14169)

```diff
-         (0, xf.e)();
+         (0, nf.b)();
```

#### 1896. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14174` → after: `L14072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14072) · [Before (L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14174)

```diff
-           Yb = (0, Ub.e)(), Vb = Yb.client
+           Zx = (0, rx.c)(), Px = Zx.client
```

#### 1897. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14178-L14179` → after: `L14076-L14077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14076-L14077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14076-L14077) · [Before (L14178-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14178-L14179)

```diff
-         } = OT.setupBloxdForGameplay((0, Ub.i)(), bb)));
-         const Hb = (0, Ub.i)(),
+         } = tl.setupBloxdForGameplay((0, rx.g)(), xx)));
+         const Ux = (0, rx.g)(),
```

#### 1898. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14181` → after: `L14079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14079) · [Before (L14181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14181)

```diff
-         return Sb.isError() ? Sb.asError().forward() : (Hb.rU(!1), Vb.gameRecorder.onGameSessionStarted(), (0, Kf.k)(Hb), (0, AA.e)(), OT.hasPlayedFirstGame = !0, aL.d.ok())
+         return bx.isError() ? bx.asError().forward() : (Ux.bK(!1), Px.gameRecorder.onGameSessionStarted(), (0, Bf.j)(Ux), (0, kk.c)(), tl.hasPlayedFirstGame = !0, vp.b.ok())
```

#### 1899. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14184-L14185` → after: `L14082-L14083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14082-L14083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14082-L14083) · [Before (L14184-L14185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14184-L14185)

```diff
-         Ub.j.bloxd.client.closeClientGameSession(), (0, Bb.resetUtil)();
-         const Qb = (0, Ub.i)(),
+         rx.h.bloxd.client.closeClientGameSession(), (0, Kx.resetUtil)();
+         const gx = (0, rx.g)(),
```

#### 1900. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14191` → after: `L14089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14089) · [Before (L14191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14191)

```diff
-         return Hb.isError() ? Hb.asError().forward() : (Qb.rU(!1), Vb.gameRecorder.onGameSessionStarted(), aL.d.ok())
+         return Ux.isError() ? Ux.asError().forward() : (gx.bK(!1), Px.gameRecorder.onGameSessionStarted(), vp.b.ok())
```

#### 1901. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14194-L14195` → after: `L14092-L14093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14092-L14093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14092-L14093) · [Before (L14194-L14195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14194-L14195)

```diff
-         const Vb = new Df(this.gw, bb, Lb, new cm(this.gw), jf.b);
-         this.clientApi = Vb, this.clientConnection = Yb, Yb.setupServerListeners(this.gw, Qb, Vb)
+         const Px = new rf(this.Va, xx, px, new Sz(this.Va), Df.c);
+         this.clientApi = Px, this.clientConnection = Zx, Zx.setupServerListeners(this.Va, gx, Px)
```

#### 1902. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14202` → after: `L14100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14100) · [Before (L14202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14202)

```diff
-           Hb = (0, rb.dc)(Yb),
+           Ux = (0, Fx.ac)(Zx),
```

#### 1903. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14204-L14205` → after: `L14102-L14103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14102-L14103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14102-L14103) · [Before (L14204-L14205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14204-L14205)

```diff
-           fb = (0, zL.p)(Vb),
-           mb = (0, zL.F)(Vb),
+           fx = (0, np.u)(Px),
+           zx = (0, np.L)(Px),
```

#### 1904. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14207` → after: `L14105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14105) · [Before (L14207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14207)

```diff
-             localPlayerId: this.gw.i_
+             localPlayerId: this.Va.rM
```

#### 1905. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14213` → after: `L14111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14111) · [Before (L14213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14213)

```diff
-           (0, tS.d)("No client code for the joined game", Gb)
+           (0, Ob.b)("No client code for the joined game", Nx)
```

#### 1906. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14215` → after: `L14113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14113) · [Before (L14215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14215)

```diff
-         const wb = null !== (bb = null === (Lb = Fb) || void 0 === Lb ? void 0 : Lb(mb, fb, Sb, Ab)) && void 0 !== bb ? bb : {};
+         const ax = null !== (xx = null === (px = sx) || void 0 === px ? void 0 : px(zx, fx, bx, kx)) && void 0 !== xx ? xx : {};
```

#### 1907. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14231` → after: `L14129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14129) · [Before (L14231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14231)

```diff
-               reason: (0, oT.g)(Hb),
+               reason: (0, Jl.f)(Ux),
```

#### 1908. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14237` → after: `L14135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14135) · [Before (L14237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14237)

```diff
-         return await Qb.connectToServer(this.gw, Vb, Lb).then((bb => {
+         return await gx.connectToServer(this.Va, Px, px).then((xx => {
```

#### 1909. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14257` → after: `L14155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14155) · [Before (L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14257)

```diff
-         return !!(0, RS.e)().websocketUrl || !!this.msgHandler
+         return !!(0, Ab.c)().websocketUrl || !!this.msgHandler
```

#### 1910. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14274` → after: `L14172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14172) · [Before (L14274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14274)

```diff
-         kb.i.YF("unwantedLeftGame", {
+         Ix.m.Ak("unwantedLeftGame", {
```

#### 1911. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14289` → after: `L14187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14187) · [Before (L14289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14289)

```diff
-         (0, rX.h)(), this.gameRecorder.suspendCaptureForLeave(), console.log("Leaving game"), (0, OS.c)(), this.closeClientGameSession(), EF.endGame(), kb.i.YF("leaveGame", {
+         (0, zw.f)(), this.gameRecorder.suspendCaptureForLeave(), console.log("Leaving game"), (0, Kb.i)(), this.closeClientGameSession(), Ks.endGame(), Ix.m.Ak("leaveGame", {
```

#### 1912. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14291` → after: `L14189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14189) · [Before (L14291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14291)

```diff
-         }), null === (bb = this.msgHandler) || void 0 === bb || bb.yk(), null === (Lb = this.msgHandler) || void 0 === Lb || Lb.leave(), this.msgHandler = null, delete this.gw.T_, (0, Bb.resetUtil)(), (0, Jf.i)(this.gw), (0, RS.s)({
+         }), null === (xx = this.msgHandler) || void 0 === xx || xx.AI(), null === (px = this.msgHandler) || void 0 === px || px.leave(), this.msgHandler = null, delete this.Va.pM, (0, Kx.resetUtil)(), (0, Cf.h)(this.Va), (0, Ab.p)({
```

#### 1913. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14293` → after: `L14191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14191) · [Before (L14293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14293)

```diff
-         }), this.gw.rU(!0), jf.b.freeSoundsAfterGame(), (0, mA.S)(), this.clientConnection = null, this.clientApi = null, this.leaveGameReloadsPage() && (0, VX.reloadBloxd)(Qb)
+         }), this.Va.bK(!0), Df.c.freeSoundsAfterGame(), (0, zk.J)(), this.clientConnection = null, this.clientApi = null, this.leaveGameReloadsPage() && (0, bw.reloadBloxd)(gx)
```

#### 1914. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14296` → after: `L14194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14194) · [Before (L14296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14296)

```diff
-         return Tb.b.isUsingTemporaryTexturePack() || this.isReplayMode()
+         return lx.c.isUsingTemporaryTexturePack() || this.isReplayMode()
```

#### 1915. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14305` → after: `L14203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14203) · [Before (L14305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14305)

```diff
-         this.clientGame = null, this.clientPlugins = null, (0, VA.closeClientGame)(Lb, Qb), (0, Qw.p)(), null === (bb = this.clientApi) || void 0 === bb || bb.disposeGameOutput()
+         this.clientGame = null, this.clientPlugins = null, (0, Pk.closeClientGame)(px, gx), (0, Ua.l)(), null === (xx = this.clientApi) || void 0 === xx || xx.disposeGameOutput()
```

#### 1916. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14312` → after: `L14210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14210) · [Before (L14312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14312)

```diff
-         null === (bb = this.clientConnection) || void 0 === bb || bb.dispose(), this.clientConnection = null, null === (Lb = this.msgHandler) || void 0 === Lb || Lb.yk(), null === (Qb = this.msgHandler) || void 0 === Qb || Qb.leave(), this.msgHandler = null, this.currentConnectio … [truncated]
+         null === (xx = this.clientConnection) || void 0 === xx || xx.dispose(), this.clientConnection = null, null === (px = this.msgHandler) || void 0 === px || px.AI(), null === (gx = this.msgHandler) || void 0 === gx || gx.leave(), this.msgHandler = null, this.currentConnectio … [truncated]
```

#### 1917. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14314` → after: `L14212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14212) · [Before (L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14314)

```diff
-         }), (0, Wm.k)()
+         }), (0, iz.i)()
```

#### 1918. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14328` → after: `L14226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14226) · [Before (L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14328)

```diff
-             console.error(`Error in client game callback ${bb} with args list ${JSON.stringify(Qb)}`, rb)
+             console.error(`Error in client game callback ${xx} with args list ${JSON.stringify(gx)}`, Fx)
```

#### 1919. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14336` → after: `L14234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14234) · [Before (L14336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14336)

```diff
-               console.error(`Error in client plugin callback ${bb} with args list ${JSON.stringify(Qb)}`, rb)
+               console.error(`Error in client plugin callback ${xx} with args list ${JSON.stringify(gx)}`, Fx)
```

#### 1920. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14341` → after: `L14239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14239) · [Before (L14341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14341)

```diff
-         this.gw.NT = tS.d, this.gw.sT = SX.sT, console.log("Defined noa.logErrorMessage"), Ub.j.gw && console.log("client csv detection");
+         this.Va.Dl = Ob.b, this.Va.Jl = fw.Jl, console.log("Defined noa.logErrorMessage"), rx.h.Va && console.log("client csv detection");
```

#### 1921. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14361` → after: `L14259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14259) · [Before (L14361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14361)

```diff
-             this.gw.NT(`Uncaught error in window event listener ${Lb}, ${Qb}, ${Yb}, ${Vb}, ${Hb}`, Hb)
+             this.Va.Dl(`Uncaught error in window event listener ${px}, ${gx}, ${Zx}, ${Px}, ${Ux}`, Ux)
```

#### 1922. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14364` → after: `L14262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14262) · [Before (L14364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14364)

```diff
-             Vr.b.reset(), window.removeEventListener("error", bb)
+             UF.c.reset(), window.removeEventListener("error", xx)
```

#### 1923. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14370-L14371` → after: `L14268-L14269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14268-L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14268-L14269) · [Before (L14370-L14371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14370-L14371)

```diff
-       KLb(bb, Lb, Qb) {
-         if (this.entities[bb]) throw new Error(`Entity with id ${bb} already exists`);
+       qxx(xx, px, gx) {
+         if (this.entities[xx]) throw new Error(`Entity with id ${xx} already exists`);
```

#### 1924. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14374-L14375` → after: `L14272-L14273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14272-L14273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14272-L14273) · [Before (L14374-L14375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14374-L14375)

```diff
-           XG: Qb
-         }, (0, Wm.m)(bb), null === Qb || void 0 === Qb || Qb.initClient(Lb)
+           CN: gx
+         }, (0, iz.l)(xx), null === gx || void 0 === gx || gx.initClient(px)
```

#### 1925. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14379` → after: `L14277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14277) · [Before (L14379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14379)

```diff
-         null === (Yb = this.entities[bb]) || void 0 === Yb || null === (Vb = Yb.XG) || void 0 === Vb || null === (Hb = Vb.onChangeClient) || void 0 === Hb || Hb.call(Vb, Lb, Qb)
+         null === (Zx = this.entities[xx]) || void 0 === Zx || null === (Px = Zx.CN) || void 0 === Px || null === (Ux = Px.onChangeClient) || void 0 === Ux || Ux.call(Px, px, gx)
```

#### 1926. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14388-L14389` → after: `L14286-L14287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14286-L14287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14286-L14287) · [Before (L14388-L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14388-L14389)

```diff
-         ((0, tb.d)(this.gw).disposeEntity(Yb), Yb !== this.gw.i_) && (null === (Vb = this.gw.Wk[this.gw.i_]) || void 0 === Vb || delete Vb[bb], null === (Hb = this.gw.Wk[this.gw.T_]) || void 0 === Hb || delete Hb[bb], (0, Ub.e)().removeEntityName(bb));
-         null === (Lb = this.entities[bb]) || void 0 === Lb || null === (Qb = Lb.XG) || void 0 === Qb || Qb.disposeClient(), delete this.entities[bb]
+         ((0, tx.e)(this.Va).disposeEntity(Zx), Zx !== this.Va.rM) && (null === (Px = this.Va.gc[this.Va.rM]) || void 0 === Px || delete Px[xx], null === (Ux = this.Va.gc[this.Va.pM]) || void 0 === Ux || delete Ux[xx], (0, rx.c)().removeEntityName(xx));
+         null === (px = this.entities[xx]) || void 0 === px || null === (gx = px.CN) || void 0 === gx || gx.disposeClient(), delete this.entities[xx]
```

#### 1927. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14393` → after: `L14291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14291) · [Before (L14393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14393)

```diff
-         return String(Lb) === String(this.gw.i_) ? this.gw.i_ : Lb
+         return String(px) === String(this.Va.rM) ? this.Va.rM : px
```

#### 1928. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14399` → after: `L14297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14297) · [Before (L14399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14399)

```diff
-         return null !== (Lb = null === (Qb = this.entities[bb]) || void 0 === Qb || null === (Yb = Qb.colyseusEntity) || void 0 === Yb ? void 0 : Yb.type) && void 0 !== Lb ? Lb : null
+         return null !== (px = null === (gx = this.entities[xx]) || void 0 === gx || null === (Zx = gx.colyseusEntity) || void 0 === Zx ? void 0 : Zx.type) && void 0 !== px ? px : null
```

#### 1929. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14403` → after: `L14301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14301) · [Before (L14403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14403)

```diff
-         return null !== (bb = null === (Lb = this.msgHandler) || void 0 === Lb || null === (Qb = Lb.KSb) || void 0 === Qb ? void 0 : Qb.sessionId) && void 0 !== bb ? bb : null
+         return null !== (xx = null === (px = this.msgHandler) || void 0 === px || null === (gx = px.qUx) || void 0 === gx ? void 0 : gx.sessionId) && void 0 !== xx ? xx : null
```

#### 1930. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14407-L14408` → after: `L14305-L14306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14305-L14306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14305-L14306) · [Before (L14407-L14408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14407-L14408)

```diff
-         const Sb = bb === this.gw.i_ ? this.gw.T_ : bb;
-         return null !== (Lb = null === (Qb = this.msgHandler) || void 0 === Qb || null === (Yb = Qb.KSb) || void 0 === Yb || null === (Vb = Yb.state) || void 0 === Vb || null === (Hb = Vb.entities) || void 0 === Hb ? void 0 : Hb.get(Sb)) && void 0 !== Lb ? Lb : null
+         const bx = xx === this.Va.rM ? this.Va.pM : xx;
+         return null !== (px = null === (gx = this.msgHandler) || void 0 === gx || null === (Zx = gx.qUx) || void 0 === Zx || null === (Px = Zx.state) || void 0 === Px || null === (Ux = Px.entities) || void 0 === Ux ? void 0 : Ux.get(bx)) && void 0 !== px ? px : null
```

#### 1931. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14411` → after: `L14309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14309) · [Before (L14411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14411)

```diff
-         const Yb = null === (bb = this.msgHandler) || void 0 === bb || null === (Lb = bb.KSb) || void 0 === Lb || null === (Qb = Lb.state) || void 0 === Qb ? void 0 : Qb.items;
+         const Zx = null === (xx = this.msgHandler) || void 0 === xx || null === (px = xx.qUx) || void 0 === px || null === (gx = px.state) || void 0 === gx ? void 0 : gx.items;
```

#### 1932. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14417` → after: `L14315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14315) · [Before (L14417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14417)

```diff
-         return null !== (Lb = null === (Qb = this.msgHandler) || void 0 === Qb || null === (Yb = Qb.KSb) || void 0 === Yb || null === (Vb = Yb.state) || void 0 === Vb || null === (Hb = Vb.items) || void 0 === Hb ? void 0 : Hb.get(bb)) && void 0 !== Lb ? Lb : null
+         return null !== (px = null === (gx = this.msgHandler) || void 0 === gx || null === (Zx = gx.qUx) || void 0 === Zx || null === (Px = Zx.state) || void 0 === Px || null === (Ux = Px.items) || void 0 === Ux ? void 0 : Ux.get(xx)) && void 0 !== px ? px : null
```

#### 1933. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14421` → after: `L14319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14319) · [Before (L14421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14421)

```diff
-         return null !== (Lb = null === (Qb = this.getColyseusEntity(bb)) || void 0 === Qb ? void 0 : Qb.scale) && void 0 !== Lb ? Lb : 1
+         return null !== (px = null === (gx = this.getColyseusEntity(xx)) || void 0 === gx ? void 0 : gx.scale) && void 0 !== px ? px : 1
```

#### 1934. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14425` → after: `L14323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14323) · [Before (L14425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14425)

```diff
-         return null !== (bb = this.currentConnectionInfo) && void 0 !== bb ? bb : null
+         return null !== (xx = this.currentConnectionInfo) && void 0 !== xx ? xx : null
```

#### 1935. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14428-L14429` → after: `L14326-L14327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14326-L14327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14326-L14327) · [Before (L14428-L14429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14428-L14429)

```diff
-         (0, tb.d)(this.gw).setEffect(this.toReplicatedStateEId(bb), Lb, Qb), kb.i.YF("EffectUpdate", {
-           OL: bb,
+         (0, tx.e)(this.Va).setEffect(this.toReplicatedStateEId(xx), px, gx), Ix.m.Ak("EffectUpdate", {
+           Sp: xx,
```

#### 1936. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14438` → after: `L14336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14336) · [Before (L14438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14438)

```diff
-         return (0, tb.d)(this.gw).getEffects(this.toReplicatedStateEId(bb))
+         return (0, tx.e)(this.Va).getEffects(this.toReplicatedStateEId(xx))
```

#### 1937. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14442` → after: `L14340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14340) · [Before (L14442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14442)

```diff
-         return null !== (Qb = null === (Yb = this.getEffects(bb)[Lb]) || void 0 === Yb ? void 0 : Yb.level) && void 0 !== Qb ? Qb : 0
+         return null !== (gx = null === (Zx = this.getEffects(xx)[px]) || void 0 === Zx ? void 0 : Zx.level) && void 0 !== gx ? gx : 0
```

#### 1938. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14445-L14447` → after: `L14343-L14345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14343-L14345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14343-L14345) · [Before (L14445-L14447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14445-L14447)

```diff
-         const Qb = (0, tb.d)(this.gw).removeEffect(this.toReplicatedStateEId(bb), Lb);
-         kb.i.YF("RemoveEffect", {
-           OL: bb,
+         const gx = (0, tx.e)(this.Va).removeEffect(this.toReplicatedStateEId(xx), px);
+         Ix.m.Ak("RemoveEffect", {
+           Sp: xx,
```

#### 1939. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14456` → after: `L14354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14354) · [Before (L14456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14456)

```diff
-       const Qb = null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.variants) && void 0 !== Lb ? Lb : [],
+       const gx = null !== (px = null === xx || void 0 === xx ? void 0 : xx.variants) && void 0 !== px ? px : [],
```

#### 1940. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14468` → after: `L14366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14366) · [Before (L14468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14468)

```diff
-           (0, oS.f)(bb, Lb)
+           (0, yb.h)(xx, px)
```

#### 1941. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14476` → after: `L14374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14374) · [Before (L14476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14476)

```diff
-     OT.hasPlayedFirstGame = !1, OT.initialAssetLoadedProm = void 0, OT.initialSetupProm = null, (0, gL.h)(iL.q)
+     tl.hasPlayedFirstGame = !1, tl.initialAssetLoadedProm = void 0, tl.initialSetupProm = null, (0, Lp.i)(cp.l)
```

#### 1942. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14478` → after: `L14376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14376) · [Before (L14478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14478)

```diff
-   42834: (bb, Lb, Qb) => {
+   42873: (xx, px, gx) => {
```

#### 1943. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14483` → after: `L14381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14381) · [Before (L14483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14483)

```diff
-     var Yb = Qb(445);
+     var Zx = gx(488);
```

#### 1944. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14502` → after: `L14400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14400) · [Before (L14502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14502)

```diff
-               color: Yb.G.redUiText
+               color: Zx.I.redUiText
```

#### 1945. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14508-L14509` → after: `L14406-L14407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14406-L14407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14406-L14407) · [Before (L14508-L14509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14508-L14509)

```diff
-     var Hb = Qb(3524),
-       Sb = Qb(773);
+     var Ux = gx(3595),
+       bx = gx(792);
```

#### 1946. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14621` → after: `L14519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14519) · [Before (L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14621)

```diff
-           if (bb !== Sb.z) return;
+           if (xx !== bx.r) return;
```

#### 1947. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14643-L14644` → after: `L14541-L14542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14541-L14542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14541-L14542) · [Before (L14643-L14644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14643-L14644)

```diff
-     var ab = Qb(6885),
-       lb = Qb(6870);
+     var vx = gx(6892),
+       dx = gx(6878);
```

#### 1948. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14665-L14666` → after: `L14563-L14564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14563-L14564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14563-L14564) · [Before (L14665-L14666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14665-L14666)

```diff
-           } = (0, lb.h)(Hb);
-           rb && (Yb = (0, ab.c)(rb, Sb.blips))
+           } = (0, dx.e)(Ux);
+           Fx && (Zx = (0, vx.e)(Fx, bx.blips))
```

#### 1949. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14671` → after: `L14569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14569) · [Before (L14671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14671)

```diff
-     var sb = Qb(42176);
+     var qx = gx(42206);
```

#### 1950. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14685` → after: `L14583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14583) · [Before (L14685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14685)

```diff
-       const rb = ((null !== (Yb = bb.getMetaInfo(Qb).rot) && void 0 !== Yb ? Yb : 1) - 1) * Math.PI / 2,
+       const Fx = ((null !== (Zx = xx.getMetaInfo(gx).rot) && void 0 !== Zx ? Zx : 1) - 1) * Math.PI / 2,
```

#### 1951. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14755` → after: `L14653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14653) · [Before (L14755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14755)

```diff
-         let Vb = this.smokes.find((bb => bb.pos[0] === Lb[0] && bb.pos[1] === Lb[1] && bb.pos[2] === Lb[2] && bb.wA === Qb));
+         let Px = this.smokes.find((xx => xx.pos[0] === px[0] && xx.pos[1] === px[1] && xx.pos[2] === px[2] && xx.Fk === gx));
```

#### 1952. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14758` → after: `L14656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14656) · [Before (L14758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14758)

```diff
-             wA: Qb,
+             Fk: gx,
```

#### 1953. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14764` → after: `L14662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14662) · [Before (L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14764)

```diff
-           const Lb = this.smokes.reduce(((bb, Lb) => Lb.endMs < bb.endMs ? Lb : bb));
+           const px = this.smokes.reduce(((xx, px) => px.endMs < xx.endMs ? px : xx));
```

#### 1954. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14776` → after: `L14674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14674) · [Before (L14776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14776)

```diff
-           const [Yb, Vb, Hb] = Lb.pos, Sb = Qb < Lb.endMs && bb.getBlockId(Yb, Vb, Hb) === Lb.wA;
+           const [Zx, Px, Ux] = px.pos, bx = gx < px.endMs && xx.getBlockId(Zx, Px, Ux) === px.Fk;
```

#### 1955. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14807` → after: `L14705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14705) · [Before (L14807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14807)

```diff
-         for (const Qb of null !== (Lb = this.puffers) && void 0 !== Lb ? Lb : []) {
+         for (const gx of null !== (px = this.puffers) && void 0 !== px ? px : []) {
```

#### 1956. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14837` → after: `L14735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14735) · [Before (L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14837)

```diff
-           Qb === Sb.C && Lb.start(bb, Yb)
+           gx === bx.t && px.start(xx, Zx)
```

#### 1957. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14847-L14850` → after: `L14745-L14748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14745-L14748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14745-L14748) · [Before (L14847-L14850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14847-L14850)

```diff
-     var Ib = Qb(901),
-       Eb = Qb(40830),
-       Ob = Qb(42837),
-       Bb = Qb(42849);
+     var Dx = gx(909),
+       Jx = gx(40861),
+       Qx = gx(42876),
+       Kx = gx(42889);
```

#### 1958. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14853` → after: `L14751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14751) · [Before (L14853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14853)

```diff
-         this.api = bb, this.wearer = Lb, this.name = Qb, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new Ob.c, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new tb(bb)
+         this.api = xx, this.wearer = px, this.name = gx, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new Qx.e, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new tx(xx)
```

#### 1959. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14857` → after: `L14755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14755) · [Before (L14857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14857)

```diff
-         const Qb = (0, Eb.h)(this.name);
+         const gx = (0, Jx.k)(this.name);
```

#### 1960. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14869-L14870` → after: `L14767-L14768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14767-L14768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14767-L14768) · [Before (L14869-L14870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14869-L14870)

```diff
-         this.model.setPose(Yb.pos, Yb.yaw + Math.PI), this.model.setClip(null !== (Lb = Yb.clip) && void 0 !== Lb ? Lb : null);
-         const Vb = Yb.seated ? Qb : null;
+         this.model.setPose(Zx.pos, Zx.yaw + Math.PI), this.model.setClip(null !== (px = Zx.clip) && void 0 !== px ? px : null);
+         const Px = Zx.seated ? gx : null;
```

#### 1961. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14887` → after: `L14785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14785) · [Before (L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14887)

```diff
-         return this.trailAllowed && null !== (Lb = bb.trail) && void 0 !== Lb ? Lb : null
+         return this.trailAllowed && null !== (px = xx.trail) && void 0 !== px ? px : null
```

#### 1962. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14903` → after: `L14801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14801) · [Before (L14903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14903)

```diff
-           RY: this.wearer,
+           FP: this.wearer,
```

#### 1963. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14922` → after: `L14820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14820) · [Before (L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14922)

```diff
-           if ((0, Ob.l)(Yb, Lb, bb.offset, Math.sin(Qb), Math.cos(Qb)), this.particles) this.particles.moveTo(Yb, this.half);
+           if ((0, Qx.o)(Zx, px, xx.offset, Math.sin(gx), Math.cos(gx)), this.particles) this.particles.moveTo(Zx, this.half);
```

#### 1964. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14944` → after: `L14842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14842) · [Before (L14944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L14944)

```diff
-         const Lb = (0, Eb.e)(this.name),
+         const px = (0, Jx.h)(this.name),
```

#### 1965. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15010-L15011` → after: `L14908-L14909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14908-L14909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14908-L14909) · [Before (L15010-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15010-L15011)

```diff
-               const rb = void 0 !== Hb.pet && (0, Eb.h)(Hb.pet) ? Hb.pet : null,
-                 fb = void 0 !== Hb.aura && (0, Eb.e)(Hb.aura) ? Hb.aura : null;
+               const Fx = void 0 !== Ux.pet && (0, Jx.k)(Ux.pet) ? Ux.pet : null,
+                 fx = void 0 !== Ux.aura && (0, Jx.h)(Ux.aura) ? Ux.aura : null;
```

#### 1966. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15019-L15021` → after: `L14917-L14919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14917-L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14917-L14919) · [Before (L15019-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15019-L15021)

```diff
-                 rise: null === rb ? 0 : (0, Ob.e)(Hb, (Lb => bb.isArmourPartWorn(Sb, Lb))),
-                 petDist: null === rb ? 1 / 0 : mb - (null !== Ab && void 0 !== Ab && Ab.pet ? cb : 0),
-                 auraDist: null === fb ? 1 / 0 : mb - (null !== Ab && void 0 !== Ab && Ab.aura ? cb : 0)
+                 rise: null === Fx ? 0 : (0, Qx.g)(Ux, (px => xx.isArmourPartWorn(bx, px))),
+                 petDist: null === Fx ? 1 / 0 : zx - (null !== kx && void 0 !== kx && kx.pet ? Gx : 0),
+                 auraDist: null === fx ? 1 / 0 : zx - (null !== kx && void 0 !== kx && kx.aura ? Gx : 0)
```

#### 1967. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15029` → after: `L14927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14927) · [Before (L15029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15029)

```diff
-                 return null !== bb.pet && Hb.has(bb.id) && void 0 !== (null === (Lb = (0, Eb.h)(bb.pet)) || void 0 === Lb ? void 0 : Lb.trail)
+                 return null !== xx.pet && Ux.has(xx.id) && void 0 !== (null === (px = (0, Jx.k)(xx.pet)) || void 0 === px ? void 0 : px.trail)
```

#### 1968. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15040` → after: `L14938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14938) · [Before (L15040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15040)

```diff
-               const Qb = null !== (Fb = Lb.get(Vb)) && void 0 !== Fb ? Fb : {
+               const gx = null !== (sx = px.get(Px)) && void 0 !== sx ? sx : {
```

#### 1969. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15045-L15046` → after: `L14943-L14944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14943-L14944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14943-L14944) · [Before (L15045-L15046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15045-L15046)

```diff
-                 Yb = Hb.has(Vb) ? Sb : null,
-                 rb = fb.has(Vb) ? lb : null;
+                 Zx = Ux.has(Px) ? bx : null,
+                 Fx = fx.has(Px) ? dx : null;
```

#### 1970. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15060` → after: `L14958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14958) · [Before (L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15060)

```diff
-     var Rb = Qb(10924);
+     var Rx = gx(11081);
```

#### 1971. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15063` → after: `L14961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L14961) · [Before (L15063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15063)

```diff
-     var LL = Qb(2081);
+     var pp = gx(2055);
```

#### 1972. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15154` → after: `L15052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15052) · [Before (L15154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15154)

```diff
-           Sb.seen = !0, fb[0] = rb[0], fb[1] = rb[1], fb[2] = rb[2], mb && (Sb.lastMovingAt = Lb), null !== Sb.particles && (!Ab || Lb - Sb.lastMovingAt > 500) && (Sb.particles.stop(), Sb.particles = null, Yb--), mb && Ab && null === Sb.particles && Yb < 32 && (Sb.particles = bb. … [truncated]
+           bx.seen = !0, fx[0] = Fx[0], fx[1] = Fx[1], fx[2] = Fx[2], zx && (bx.lastMovingAt = px), null !== bx.particles && (!kx || px - bx.lastMovingAt > 500) && (bx.particles.stop(), bx.particles = null, Zx--), zx && kx && null === bx.particles && Zx < 32 && (bx.particles = xx. … [truncated]
```

#### 1973. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15177` → after: `L15075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15075) · [Before (L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15177)

```diff
-           if (Qb === db) Lb.JF(bb, Yb);
+           if (gx === Ax) px.Ls(xx, Zx);
```

#### 1974. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15180-L15181` → after: `L15078-L15079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15078-L15079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15078-L15079) · [Before (L15180-L15181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15180-L15181)

```diff
-               Lb = `${bb.id}|${bb.value}`;
-             AL.has(Lb) || (AL.add(Lb), (0, LL.e)({
+               px = `${xx.id}|${xx.value}`;
+             kp.has(px) || (kp.add(px), (0, pp.g)({
```

#### 1975. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15187-L15188` → after: `L15085-L15086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15085-L15086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15085-L15086) · [Before (L15187-L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15187-L15188)

```diff
-         pF() {
-           Lb.pF(bb)
+         Hs() {
+           px.Hs(xx)
```

#### 1976. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15195-L15196` → after: `L15093-L15094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15093-L15094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15093-L15094) · [Before (L15195-L15196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15195-L15196)

```diff
-     var wL = Qb(42169),
-       XL = Qb(40424);
+     var ap = gx(42203),
+       wp = gx(40463);
```

#### 1977. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15198-L15199` → after: `L15096-L15097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15096-L15097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15096-L15097) · [Before (L15198-L15199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15198-L15199)

```diff
-     var TL = Qb(41641),
-       kL = Qb(42140);
+     var lp = gx(41687),
+       Ip = gx(42174);
```

#### 1978. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15211` → after: `L15109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15109) · [Before (L15211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15211)

```diff
-       sL = (TL.m + aL) / TL.m,
+       qp = (lp.k + vp) / lp.k,
```

#### 1979. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15235` → after: `L15133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15133) · [Before (L15235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15235)

```diff
-         }) : Yb && (Qb[Lb] = (0, kL.p)(bb, xL, zL[Lb], Yb))
+         }) : Zx && (gx[px] = (0, Ip.r)(xx, hp, np[px], Zx))
```

#### 1980. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15249-L15250` → after: `L15147-L15148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15147-L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15147-L15148) · [Before (L15249-L15250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15249-L15250)

```diff
-               } = (0, Yb.hc)(Hb, Sb), rb = [Vb[0] + 1, Vb[1] + 1, Vb[2] + 1], fb = [(Qb[0] + rb[0]) / 2, (Qb[1] + rb[1]) / 2, (Qb[2] + rb[2]) / 2], mb = [rb[0] - Qb[0] + 2 * aL, rb[1] - Qb[1] + 2 * aL, rb[2] - Qb[2] + 2 * aL];
-               Lb = [(0, kL.n)(bb, [
+               } = (0, Zx.gc)(Ux, bx), Fx = [Px[0] + 1, Px[1] + 1, Px[2] + 1], fx = [(gx[0] + Fx[0]) / 2, (gx[1] + Fx[1]) / 2, (gx[2] + Fx[2]) / 2], zx = [Fx[0] - gx[0] + 2 * vp, Fx[1] - gx[1] + 2 * vp, Fx[2] - gx[2] + 2 * vp];
+               px = [(0, Ip.o)(xx, [
```

#### 1981. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15252` → after: `L15150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15150) · [Before (L15252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15252)

```diff
-               ], NL), (0, kL.n)(bb, (0, kL.r)(Qb, rb, iL), lL)]
+               ], Yp), (0, Ip.o)(xx, (0, Ip.v)(gx, Fx, cp), dp)]
```

#### 1982. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15254` → after: `L15152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15152) · [Before (L15254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15254)

```diff
-             Vb(0, Hb), Vb(1, (0, XL.g)(Hb, Sb) ? null : Sb)
+             Px(0, Ux), Px(1, (0, wp.d)(Ux, bx) ? null : bx)
```

#### 1983. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15267-L15268` → after: `L15165-L15166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15165-L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15165-L15166) · [Before (L15267-L15268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15267-L15268)

```diff
-         lavaParticles: (0, wL.d)(Yb.localPlayerId),
-         localBlockBroken: (0, Rb.c)(),
+         lavaParticles: (0, ap.c)(Zx.localPlayerId),
+         localBlockBroken: (0, Rx.d)(),
```

#### 1984. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15275` → after: `L15173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15173) · [Before (L15275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15275)

```diff
-       for (const Vb of [bb, ...null !== Lb && void 0 !== Lb ? Lb : []]) try {
+       for (const Px of [xx, ...null !== px && void 0 !== px ? px : []]) try {
```

#### 1985. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15283` → after: `L15181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15181) · [Before (L15283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15283)

```diff
-   43055: (bb, Lb, Qb) => {
+   43103: (xx, px, gx) => {
```

#### 1986. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15299` → after: `L15197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15197) · [Before (L15299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15299)

```diff
-   43068: (bb, Lb, Qb) => {
+   43115: (xx, px, gx) => {
```

#### 1987. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15306` → after: `L15204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15204) · [Before (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15306)

```diff
-     var Sb = Qb(42114);
+     var bx = gx(42160);
```

#### 1988. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15309` → after: `L15207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15207) · [Before (L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15309)

```diff
-         this.api = bb, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Sb.b(bb, {
+         this.api = xx, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new bx.c(xx, {
```

#### 1989. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15315` → after: `L15213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15213) · [Before (L15315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15315)

```diff
-         if (bb.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${bb.id} with < 2 waypoints`);
+         if (xx.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${xx.id} with < 2 waypoints`);
```

#### 1990. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15317` → after: `L15215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15215) · [Before (L15317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15317)

```diff
-         if (!Lb) return void(this.unshown.has(bb.itemName) || (this.unshown.add(bb.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${bb.itemName}"`)));
+         if (!px) return void(this.unshown.has(xx.itemName) || (this.unshown.add(xx.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${xx.itemName}"`)));
```

#### 1991. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15387` → after: `L15285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15285) · [Before (L15387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15387)

```diff
-         null === (bb = this.pipeVisualizer) || void 0 === bb || bb.PJ()
+         null === (xx = this.pipeVisualizer) || void 0 === xx || xx.Iq()
```

#### 1992. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15392` → after: `L15290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15290) · [Before (L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15392)

```diff
-         const fb = null === (rb = this.api.UHb(bb)) || void 0 === rb ? void 0 : rb.name;
+         const fx = null === (Fx = this.api.GPx(xx)) || void 0 === Fx ? void 0 : Fx.name;
```

#### 1993. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15396` → after: `L15294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15294) · [Before (L15396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15396)

```diff
-     var Fb = Qb(43070);
+     var sx = gx(43123);
```

#### 1994. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15413-L15414` → after: `L15311-L15312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15311-L15312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15311-L15312) · [Before (L15413-L15414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15413-L15414)

```diff
-         pF: () => {
-           Yb.PJ()
+         Hs: () => {
+           Zx.Iq()
```

#### 1995. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15421` → after: `L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15319) · [Before (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15421)

```diff
-   43073: (bb, Lb, Qb) => {
+   43130: (xx, px, gx) => {
```

#### 1996. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15423-L15425` → after: `L15321-L15323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15321-L15323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15321-L15323) · [Before (L15423-L15425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15423-L15425)

```diff
-       c: () => Hb,
-       f: () => Sb,
-       h: () => rb
+       e: () => Ux,
+       h: () => bx,
+       k: () => Fx
```

#### 1997. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15427-L15428` → after: `L15325-L15326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15325-L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15325-L15326) · [Before (L15427-L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15427-L15428)

```diff
-     var Yb = Qb(43082),
-       Vb = Qb(30);
+     var Zx = gx(43138),
+       Px = gx(32);
```

#### 1998. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15448-L15449` → after: `L15346-L15347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15346-L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15346-L15347) · [Before (L15448-L15449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15448-L15449)

```diff
-         } = Yb.d[Hb];
-         this.YF({
+         } = Zx.c[Ux];
+         this.Ak({
```

#### 1999. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15461` → after: `L15359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15359) · [Before (L15461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15461)

```diff
-         const Vb = Yb.f[Lb];
+         const Px = Zx.g[px];
```

#### 2000. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15467` → after: `L15365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15365) · [Before (L15467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15467)

```diff
-             }), null === this.view.reward) this.YF({
+             }), null === this.view.reward) this.Ak({
```

#### 2001. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15469` → after: `L15367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15367) · [Before (L15469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15469)

```diff
-             reward: null !== (Hb = this.queued.shift()) && void 0 !== Hb ? Hb : null
+             reward: null !== (Ux = this.queued.shift()) && void 0 !== Ux ? Ux : null
```

#### 2002. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15483` → after: `L15381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15381) · [Before (L15483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15483)

```diff
-           this.rewardTimer = null, this.YF({
+           this.rewardTimer = null, this.Ak({
```

#### 2003. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15485` → after: `L15383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15383) · [Before (L15485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15485)

```diff
-             reward: null !== (bb = this.queued.shift()) && void 0 !== bb ? bb : null
+             reward: null !== (xx = this.queued.shift()) && void 0 !== xx ? xx : null
```

#### 2004. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15493` → after: `L15391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15391) · [Before (L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15493)

```diff
-         this.view = bb, Vb.i.YF(Hb, bb)
+         this.view = xx, Px.m.Ak(Ux, xx)
```

#### 2005. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15497` → after: `L15395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15395) · [Before (L15497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15497)

```diff
-   43070: (bb, Lb, Qb) => {
+   43123: (xx, px, gx) => {
```

#### 2006. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15501` → after: `L15399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15399) · [Before (L15501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15501)

```diff
-     var Yb = Qb(73);
+     var Zx = gx(74);
```

#### 2007. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15505-L15508` → after: `L15403-L15406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15403-L15406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15403-L15406) · [Before (L15505-L15508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15505-L15508)

```diff
-     var rb = Qb(2081),
-       fb = Qb(4332),
-       mb = Qb(3852),
-       Ab = Qb(43073);
+     var Fx = gx(2055),
+       fx = gx(4371),
+       zx = gx(3903),
+       kx = gx(43130);
```

#### 2008. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15516` → after: `L15414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15414) · [Before (L15516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15516)

```diff
-           !bb || Lb || wb || "loading" === Fb || (Lb = !0, (0, rb.e)({
+           !xx || px || ax || "loading" === sx || (px = !0, (0, Fx.g)({
```

#### 2009. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15521` → after: `L15419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15419) · [Before (L15521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15521)

```diff
-         Gb = new Ab.h;
+         Nx = new kx.k;
```

#### 2010. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15525` → after: `L15423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15423) · [Before (L15525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15525)

```diff
-           Qb.e(186).then((() => Qb(57377))).then((bb => {
+           gx.e(186).then((() => gx(57171))).then((xx => {
```

#### 2011. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15529` → after: `L15427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15427) · [Before (L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15529)

```diff
-             wb || (Tb = (0, mb.J)((0, Yb.createElement)(Lb, {
+             ax || (lx = (0, zx.W)((0, Zx.createElement)(px, {
```

#### 2012. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15533` → after: `L15431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15431) · [Before (L15533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15533)

```diff
-             wb || (Fb = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, fb.e)(bb) ? " (chunk load failed)" : ""), bb))
+             ax || (sx = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, fx.f)(xx) ? " (chunk load failed)" : ""), xx))
```

#### 2013. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15546` → after: `L15444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15444) · [Before (L15546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15546)

```diff
-   43091: (bb, Lb, Qb) => {
+   43144: (xx, px, gx) => {
```

#### 2014. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15562` → after: `L15460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15460) · [Before (L15562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15562)

```diff
-   43228: (bb, Lb, Qb) => {
+   43264: (xx, px, gx) => {
```

#### 2015. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15582` → after: `L15480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15480) · [Before (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15582)

```diff
-   43233: (bb, Lb, Qb) => {
+   43268: (xx, px, gx) => {
```

#### 2016. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15598` → after: `L15496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15496) · [Before (L15598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15598)

```diff
-   43236: (bb, Lb, Qb) => {
+   43277: (xx, px, gx) => {
```

#### 2017. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15603-L15609` → after: `L15501-L15507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15501-L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15501-L15507) · [Before (L15603-L15609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15603-L15609)

```diff
-     var Vb = Qb(73),
-       Hb = Qb(3852),
-       Sb = Qb(43241),
-       rb = Qb(40555),
-       fb = Qb(40210),
-       mb = Qb(2169),
-       Ab = Qb(30);
+     var Px = gx(74),
+       Ux = gx(3903),
+       bx = gx(43283),
+       Fx = gx(40602),
+       fx = gx(40229),
+       zx = gx(2157),
+       kx = gx(32);
```

#### 2018. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15703` → after: `L15601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15601) · [Before (L15703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15703)

```diff
-         for (let Sb = 0; Sb < 4; Sb++) Qb.push((Vb = Sb * Lb + .35, Hb = (Sb + 1) * Lb - .35, Tb(`M${wb+(Yb=6+bb)*Math.cos(Vb)} ${wb+Yb*Math.sin(Vb)} A${Yb} ${Yb} 0 0 1 ${wb+Yb*Math.cos(Hb)} ${wb+Yb*Math.sin(Hb)}`, 2)));
+         for (let bx = 0; bx < 4; bx++) gx.push((Px = bx * px + .35, Ux = (bx + 1) * px - .35, lx(`M${ax+(Zx=6+xx)*Math.cos(Px)} ${ax+Zx*Math.sin(Px)} A${Zx} ${Zx} 0 0 1 ${ax+Zx*Math.cos(Ux)} ${ax+Zx*Math.sin(Ux)}`, 2)));
```

#### 2019. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15708` → after: `L15606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15606) · [Before (L15708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15708)

```diff
-       marksman: bb => [Tb(`M${26-bb/2} ${39+bb/2} L32 33 L${38+bb/2} ${39+bb/2}`, 2), Xb(14 - bb, wb, 24 - bb, wb, 1.5), Xb(40 + bb, wb, 50 + bb, wb, 1.5), Xb(14 - bb, 30, 14 - bb, 34, 1.5), Xb(50 + bb, 30, 50 + bb, 34, 1.5)],
+       marksman: xx => [lx(`M${26-xx/2} ${39+xx/2} L32 33 L${38+xx/2} ${39+xx/2}`, 2), wx(14 - xx, ax, 24 - xx, ax, 1.5), wx(40 + xx, ax, 50 + xx, ax, 1.5), wx(14 - xx, 30, 14 - xx, 34, 1.5), wx(50 + xx, 30, 50 + xx, 34, 1.5)],
```

#### 2020. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15717` → after: `L15615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15615) · [Before (L15717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15717)

```diff
-           ]) Qb.push(Tb(`M${wb+Yb*Lb} ${wb+Vb*(Lb-5)} L${wb+Yb*Lb} ${wb+Vb*Lb} L${wb+Yb*(Lb-5)} ${wb+Vb*Lb}`, 2));
+           ]) gx.push(lx(`M${ax+Zx*px} ${ax+Px*(px-5)} L${ax+Zx*px} ${ax+Px*px} L${ax+Zx*(px-5)} ${ax+Px*px}`, 2));
```

#### 2021. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15730-L15732` → after: `L15628-L15630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15628-L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15628-L15630) · [Before (L15730-L15732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15730-L15732)

```diff
-       } = bb, Vb = `<${Lb}`;
-       for (const [Hb, Sb] of Object.entries(Qb)) Vb += ` ${Hb}="${Sb}"`;
-       return void 0 === Yb ? `${Vb}/>` : `${Vb}>${Yb}</${Lb}>`
+       } = xx, Px = `<${px}`;
+       for (const [Ux, bx] of Object.entries(gx)) Px += ` ${Ux}="${bx}"`;
+       return void 0 === Zx ? `${Px}/>` : `${Px}>${Zx}</${px}>`
```

#### 2022. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15740` → after: `L15638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15638) · [Before (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15740)

```diff
-         }, this.tokens = [Ab.i.subscribe("aimingOverlay", (bb => {
+         }, this.tokens = [kx.m.subscribe("aimingOverlay", (xx => {
```

#### 2023. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15742` → after: `L15640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15640) · [Before (L15742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15742)

```diff
-         })), Ab.i.subscribe("mouseState", (bb => {
+         })), kx.m.subscribe("mouseState", (xx => {
```

#### 2024. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15757` → after: `L15655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15655) · [Before (L15757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15757)

```diff
-         } = this, Hb = Vb.isAlive(this.localPlayerId) && null !== (Qb = null === (Yb = Vb.UHb(this.localPlayerId)) || void 0 === Yb ? void 0 : Yb.name) && void 0 !== Qb ? Qb : null, Sb = (rb = Hb) && Fb[rb] || null;
+         } = this, Ux = Px.isAlive(this.localPlayerId) && null !== (gx = null === (Zx = Px.GPx(this.localPlayerId)) || void 0 === Zx ? void 0 : Zx.name) && void 0 !== gx ? gx : null, bx = (Fx = Ux) && sx[Fx] || null;
```

#### 2025. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15767` → after: `L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15665) · [Before (L15767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15767)

```diff
-           Xb = null !== fb && void 0 !== fb ? fb : 0;
+           wx = null !== fx && void 0 !== fx ? fx : 0;
```

#### 2026. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15773` → after: `L15671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15671) · [Before (L15773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15773)

```diff
-         for (const bb of this.tokens) Ab.i.unsubscribe(bb);
+         for (const xx of this.tokens) kx.m.unsubscribe(xx);
```

#### 2027. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15779-L15780` → after: `L15677-L15678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15677-L15678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15677-L15678) · [Before (L15779-L15780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15779-L15780)

```diff
-           return `<svg viewBox="0 0 64 64">${ab[bb](Lb).map(lb).join("")}</svg>`
-         }(bb, Lb), this.shapes = Array.from(null !== (Qb = null === (Yb = this.element.firstElementChild) || void 0 === Yb ? void 0 : Yb.children) && void 0 !== Qb ? Qb : [])) : Lb !== this.drawnGap && (this.drawnGap = Lb, function(bb, Lb, Qb) {
+           return `<svg viewBox="0 0 64 64">${vx[xx](px).map(dx).join("")}</svg>`
+         }(xx, px), this.shapes = Array.from(null !== (gx = null === (Zx = this.element.firstElementChild) || void 0 === Zx ? void 0 : Zx.children) && void 0 !== gx ? gx : [])) : px !== this.drawnGap && (this.drawnGap = px, function(xx, px, gx) {
```

#### 2028. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15798` → after: `L15696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15696) · [Before (L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15798)

```diff
-         const Lb = 2 + ((0, fb.d)(bb) - 1) * this.gapPerVh;
+         const px = 2 + ((0, fx.e)(xx) - 1) * this.gapPerVh;
```

#### 2029. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15805` → after: `L15703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15703) · [Before (L15805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15805)

```diff
-     var sb = Qb(1385),
+     var qx = gx(1352),
```

#### 2030. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15807-L15813` → after: `L15705-L15711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15705-L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15705-L15711) · [Before (L15807-L15813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15807-L15813)

```diff
-       zb = Qb(40172),
-       Pb = Qb(37009),
-       gb = Qb(1477),
-       Jb = Qb(1804),
-       eb = Qb(40198),
-       Kb = Qb(43247),
-       pb = Qb(42986);
+       nx = gx(40193),
+       ox = gx(37116),
+       Lx = gx(1429),
+       Tx = gx(1764),
+       Cx = gx(40219),
+       Hx = gx(43285),
+       Bx = gx(43037);
```

#### 2031. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15830` → after: `L15728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15728) · [Before (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15830)

```diff
-         this.wire = bb, Ab.i.YF(Mb, bb, !0)
+         this.wire = xx, kx.m.Ak(ex, xx, !0)
```

#### 2032. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15833` → after: `L15731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15731) · [Before (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15833)

```diff
-         const Lb = "scoreboard" === bb[0] ? (0, pb.c)(bb[5], this.scoreboard.endsAt) : 0;
+         const px = "scoreboard" === xx[0] ? (0, Bx.b)(xx[5], this.scoreboard.endsAt) : 0;
```

#### 2033. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15837` → after: `L15735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15735) · [Before (L15837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15837)

```diff
-         }, Ab.i.YF(ob, this.scoreboard, !0)
+         }, kx.m.Ak(Xx, this.scoreboard, !0)
```

#### 2034. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15840` → after: `L15738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15738) · [Before (L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15840)

```diff
-     var Ib = Qb(1569);
+     var Dx = gx(1526);
```

#### 2035. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15853` → after: `L15751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15751) · [Before (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15853)

```diff
-         className: xb()(Lb, `Owner-${Vb||"None"}`, `Leader-${Sb||"None"}`, {
+         className: hx()(px, `Owner-${Px||"None"}`, `Leader-${bx||"None"}`, {
```

#### 2036. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15863` → after: `L15761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15761) · [Before (L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15863)

```diff
-             width: `${Hb}%`
+             width: `${Ux}%`
```

#### 2037. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15875` → after: `L15773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15773) · [Before (L15875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15875)

```diff
-         } = (0, gb.F)();
+         } = (0, Lx.D)();
```

#### 2038. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15889` → after: `L15787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15787) · [Before (L15889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15889)

```diff
-                   className: xb()("FrontlinePointMarkerHomeTurf", `Team-${Vb}`),
+                   className: hx()("FrontlinePointMarkerHomeTurf", `Team-${Px}`),
```

#### 2039. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15935` → after: `L15833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15833) · [Before (L15935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15935)

```diff
-         }), (0, Ib.jsx)(zb.e, {
+         }), (0, Dx.jsx)(nx.g, {
```

#### 2040. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15948` → after: `L15846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15846) · [Before (L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15948)

```diff
-         } = (0, gb.F)();
+         } = (0, Lx.D)();
```

#### 2041. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15952` → after: `L15850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15850) · [Before (L15952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15952)

```diff
-             className: xb()("FrontlinePlate", `Status-${Yb}`, `Leader-${Hb||"None"}`),
+             className: hx()("FrontlinePlate", `Status-${Zx}`, `Leader-${Ux||"None"}`),
```

#### 2042. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15986` → after: `L15884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15884) · [Before (L15986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L15986)

```diff
-             className: xb()("FrontlinePlate", "FrontlineAlert", `Tone-${Vb}`),
+             className: hx()("FrontlinePlate", "FrontlineAlert", `Tone-${Px}`),
```

#### 2043. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16004` → after: `L15902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15902) · [Before (L16004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16004)

```diff
-         } = (0, gb.F)(), Yb = (0, Vb.useRef)(null), Hb = function(bb, Lb) {
+         } = (0, Lx.D)(), Zx = (0, Px.useRef)(null), Ux = function(xx, px) {
```

#### 2044. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16009-L16010` → after: `L15907-L15908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15907-L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15907-L15908) · [Before (L16009-L16010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16009-L16010)

```diff
-             const Qb = document.querySelector(`.${Pb.h}`),
-               Vb = document.querySelector(`.${Pb.i}`),
+             const gx = document.querySelector(`.${ox.f}`),
+               Px = document.querySelector(`.${ox.i}`),
```

#### 2045. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16015` → after: `L15913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15913) · [Before (L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16015)

```diff
-                   rb = Lb.getBoundingClientRect().width - 2 * (null !== (bb = null === Hb || void 0 === Hb ? void 0 : Hb.getBoundingClientRect().width) && void 0 !== bb ? bb : 0),
+                   Fx = px.getBoundingClientRect().width - 2 * (null !== (xx = null === Ux || void 0 === Ux ? void 0 : Ux.getBoundingClientRect().width) && void 0 !== xx ? xx : 0),
```

#### 2046. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16019` → after: `L15917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15917) · [Before (L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16019)

```diff
-                   wb = Math.min(fb - Ab, Fb - fb) - Pb.d - rb / 2,
+                   ax = Math.min(fx - kx, sx - fx) - ox.c - Fx / 2,
```

#### 2047. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16021-L16022` → after: `L15919-L15920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15919-L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15919-L15920) · [Before (L16021-L16022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16021-L16022)

```diff
-                   Gb = Xb ? (window.innerWidth - rb) / 2 - Pb.d : wb;
-                 Lb.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Gb,14*Sb)))}px`), Yb(Xb)
+                   Nx = wx ? (window.innerWidth - Fx) / 2 - ox.c : ax;
+                 px.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Nx,14*bx)))}px`), Zx(wx)
```

#### 2048. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16081` → after: `L15979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15979) · [Before (L16081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16081)

```diff
-       } = (0, gb.F)(), Sb = String(Qb).padStart(3, "0"), rb = Sb.search(/[1-9]/), fb = -1 === rb ? Sb : Sb.slice(0, rb), mb = Math.min(20, Math.floor(Qb / Yb * 20));
+       } = (0, Lx.D)(), bx = String(gx).padStart(3, "0"), Fx = bx.search(/[1-9]/), fx = -1 === Fx ? bx : bx.slice(0, Fx), zx = Math.min(20, Math.floor(gx / Zx * 20));
```

#### 2049. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16083` → after: `L15981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L15981) · [Before (L16083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16083)

```diff
-         className: xb()("FrontlineTeamScore", Vb, `Team-${Lb}`),
+         className: hx()("FrontlineTeamScore", Px, `Team-${px}`),
```

#### 2050. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16124` → after: `L16022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16022) · [Before (L16124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16124)

```diff
-       const Qb = (0, eb.h)(Lb);
+       const gx = (0, Cx.e)(px);
```

#### 2051. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16142` → after: `L16040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16040) · [Before (L16142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16142)

```diff
-     var Ub = Qb(43249);
+     var rx = gx(43290);
```

#### 2052. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16145` → after: `L16043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16043) · [Before (L16145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16145)

```diff
-         this.hud = bb, this.points = new Ub.b({
+         this.hud = xx, this.points = new rx.c({
```

#### 2053. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16157-L16158` → after: `L16055-L16056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16055-L16056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16055-L16056) · [Before (L16157-L16158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16157-L16158)

```diff
-     var nb = Qb(8440),
-       vb = Qb(4332);
+     var Ex = gx(8513),
+       jx = gx(4371);
```

#### 2054. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16177` → after: `L16075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16075) · [Before (L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16177)

```diff
-         }, Ab.i.YF(Rb, this.view, !0)
+         }, kx.m.Ak(Rx, this.view, !0)
```

#### 2055. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16180-L16181` → after: `L16078-L16079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16078-L16079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16078-L16079) · [Before (L16180-L16181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16180-L16181)

```diff
-     var bL = Qb(3588);
-     const LL = (0, Vb.lazy)((() => (0, vb.d)(Promise.all([Qb.e(300), Qb.e(249)]).then((() => Qb(57384))), (bb => bb.FrontlineMvpLineup)))),
+     var xp = gx(3657);
+     const pp = (0, Px.lazy)((() => (0, jx.d)(Promise.all([gx.e(300), gx.e(249)]).then((() => gx(57179))), (xx => xx.FrontlineMvpLineup)))),
```

#### 2056. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16196` → after: `L16094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16094) · [Before (L16196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16196)

```diff
-         Yb = (0, eb.g)(Qb.endsAt);
+         Zx = (0, Cx.d)(gx.endsAt);
```

#### 2057. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16209-L16210` → after: `L16107-L16108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16107-L16108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16107-L16108) · [Before (L16209-L16210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16209-L16210)

```diff
-       } = (0, gb.F)();
-       (0, Vb.useEffect)((() => (0, bL.g)()), []);
+       } = (0, Lx.D)();
+       (0, Px.useEffect)((() => (0, xp.d)()), []);
```

#### 2058. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16224` → after: `L16122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16122) · [Before (L16224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16224)

```diff
-         className: xb()("FrontlineRoundEnd", `Result-${Sb}`),
+         className: hx()("FrontlineRoundEnd", `Result-${bx}`),
```

#### 2059. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16238` → after: `L16136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16136) · [Before (L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16238)

```diff
-             }), (Gb = Hb(VL[Sb]), /\p{Script=Arabic}/u.test(Gb) ? [Gb] : (0, nb.e)(Gb)).map(((bb, Lb) => (0, Ib.jsx)("span", {
+             }), (Nx = Ux(Pp[bx]), /\p{Script=Arabic}/u.test(Nx) ? [Nx] : (0, Ex.b)(Nx)).map(((xx, px) => (0, Dx.jsx)("span", {
```

#### 2060. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16293-L16294` → after: `L16191-L16192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16191-L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16191-L16192) · [Before (L16293-L16294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16293-L16294)

```diff
-       } = (0, gb.F)(), [Vb, Hb, Sb, rb, fb] = Lb, [mb, Ab] = Yb(function(bb, Lb) {
-         return 1 === Lb && "damage" !== bb ? `frontlineRoundEnd:${bb}One` : `frontlineRoundEnd:${bb}`
+       } = (0, Lx.D)(), [Px, Ux, bx, Fx, fx] = px, [zx, kx] = Zx(function(xx, px) {
+         return 1 === px && "damage" !== xx ? `frontlineRoundEnd:${xx}One` : `frontlineRoundEnd:${xx}`
```

#### 2061. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16300` → after: `L16198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16198) · [Before (L16300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16300)

```diff
-         className: xb()("FrontlineMvpCard", `Place-${Qb+1}`, `Team-${Hb}`),
+         className: hx()("FrontlineMvpCard", `Place-${gx+1}`, `Team-${Ux}`),
```

#### 2062. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16302` → after: `L16200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16200) · [Before (L16302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16302)

```diff
-           "--revealMs": `${QL[Qb]}ms`
+           "--revealMs": `${gp[gx]}ms`
```

#### 2063. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16338` → after: `L16236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16236) · [Before (L16338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16338)

```diff
-         null === (bb = Fb) || void 0 === bb || bb.NK(!Qb), null === (Lb = wb) || void 0 === Lb || Lb.NK(!Yb)
+         null === (xx = sx) || void 0 === xx || xx.pT(!gx), null === (px = ax) || void 0 === px || px.pT(!Zx)
```

#### 2064. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16342` → after: `L16240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16240) · [Before (L16342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16342)

```diff
-           Ab = bb, Fb = new Nb(bb, rb), wb = new Sb.e(bb, rb), Xb = new Zb(fb), kb(), Gb = (0, Hb.J)((0, Vb.createElement)(Vb.Fragment, null, (0, Vb.createElement)(Cb, {
+           kx = xx, sx = new Yx(xx, Fx), ax = new bx.c(xx, Fx), wx = new mx(fx), Ix(), Nx = (0, Ux.W)((0, Px.createElement)(Px.Fragment, null, (0, Px.createElement)(Ox, {
```

#### 2065. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16357` → after: `L16255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16255) · [Before (L16357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16357)

```diff
-           null === (Qb = Fb) || void 0 === Qb || Qb.frame(bb, Lb.tanHalfFovY), null === (Yb = wb) || void 0 === Yb || Yb.frame(Lb.cameraHeading), null === (Vb = Xb) || void 0 === Vb || Vb.frame(Lb, null !== (Hb = null === (Sb = Ab) || void 0 === Sb ? void 0 : Sb.getPositionView(r … [truncated]
+           null === (gx = sx) || void 0 === gx || gx.frame(xx, px.tanHalfFovY), null === (Zx = ax) || void 0 === Zx || Zx.frame(px.cameraHeading), null === (Px = wx) || void 0 === Px || Px.frame(px, null !== (Ux = null === (bx = kx) || void 0 === bx ? void 0 : bx.getPositionView(F … [truncated]
```

#### 2066. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16360` → after: `L16258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16258) · [Before (L16360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16360)

```diff
-           "frontlineHud" === bb ? fb.JF(Lb) : "frontlineScoreboard" === bb ? fb.receiveScoreboard(Lb) : "frontlineRoundEnd" === bb ? mb.JF(Lb) : "frontlinePrefs" === bb && (Tb = Lb, kb())
+           "frontlineHud" === xx ? fx.Ls(px) : "frontlineScoreboard" === xx ? fx.receiveScoreboard(px) : "frontlineRoundEnd" === xx ? zx.Ls(px) : "frontlinePrefs" === xx && (lx = px, Ix())
```

#### 2067. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16365` → after: `L16263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16263) · [Before (L16365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16365)

```diff
-   43251: (bb, Lb, Qb) => {
+   43293: (xx, px, gx) => {
```

#### 2068. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16424` → after: `L16322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16322) · [Before (L16424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16424)

```diff
-             "ballState" === bb ? (fb = null !== (Qb = Lb.eId) && void 0 !== Qb ? Qb : null, fb || Tb()) : "frozen" === bb ? rb = Lb.frozen : "pitchInfo" === bb && (mb = Lb.goalZRed, Ab = Lb.goalZBlue, Fb = Math.abs(Ab - mb) / 2)
+             "ballState" === xx ? (fx = null !== (gx = px.eId) && void 0 !== gx ? gx : null, fx || lx()) : "frozen" === xx ? Fx = px.frozen : "pitchInfo" === xx && (zx = px.goalZRed, kx = px.goalZBlue, sx = Math.abs(kx - zx) / 2)
```

#### 2069. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16426` → after: `L16324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16324) · [Before (L16426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16426)

```diff
-           pF: bb => {
+           Hs: xx => {
```

#### 2070. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16432` → after: `L16330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16330) · [Before (L16432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16432)

```diff
-   43305: (bb, Lb, Qb) => {
+   43351: (xx, px, gx) => {
```

#### 2071. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16442` → after: `L16340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16340) · [Before (L16442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16442)

```diff
-   43311: (bb, Lb, Qb) => {
+   43360: (xx, px, gx) => {
```

#### 2072. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16456-L16458` → after: `L16354-L16356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16354-L16356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16354-L16356) · [Before (L16456-L16458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16456-L16458)

```diff
-     var Vb = Qb(73),
-       Hb = Qb(41622),
-       Sb = Qb(445);
+     var Px = gx(74),
+       Ux = gx(41664),
+       bx = gx(488);
```

#### 2073. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16462` → after: `L16360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16360) · [Before (L16462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16462)

```diff
-       return `${"Basic"===Lb?"":`${Lb} `}${"Simple"===bb?"":`${bb} `}Lucky Block`
+       return `${"Basic"===px?"":`${px} `}${"Simple"===xx?"":`${xx} `}Lucky Block`
```

#### 2074. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16475` → after: `L16373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16373) · [Before (L16475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16475)

```diff
-       Xb = [...["Red", "Blue", "Green", "Yellow"].map((bb => `${(0,Sb.V)(bb)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Fb, ...wb];
+       wx = [...["Red", "Blue", "Green", "Yellow"].map((xx => `${(0,bx.S)(xx)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", sx, ...ax];
```

#### 2075. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16480` → after: `L16378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16378) · [Before (L16480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16480)

```diff
-     var Tb = Qb(745);
+     var lx = gx(757);
```

#### 2076. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16496-L16498` → after: `L16394-L16396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16394-L16396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16394-L16396) · [Before (L16496-L16498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16496-L16498)

```diff
-       length: Tb.r - Tb.o
-     }, ((bb, Lb) => Tb.o + Lb)), ...Array.from({
-       length: Tb.o
+       length: lx.s - lx.r
+     }, ((xx, px) => lx.r + px)), ...Array.from({
+       length: lx.r
```

#### 2077. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16508` → after: `L16406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16406) · [Before (L16508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16508)

```diff
-         (null === Yb || void 0 === Yb ? void 0 : Yb.name) === bb && (null !== (Lb = Yb.amount) && void 0 !== Lb ? Lb : 1) <= 1 && lb(bb) && this.pending.set(Qb, bb)
+         (null === Zx || void 0 === Zx ? void 0 : Zx.name) === xx && (null !== (px = Zx.amount) && void 0 !== px ? px : 1) <= 1 && dx(xx) && this.pending.set(gx, xx)
```

#### 2078. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16511` → after: `L16409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16409) · [Before (L16511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16511)

```diff
-         Lb < Tb.o && null === this.inventory.itemAt(Lb) && lb(bb) && this.refill(Lb, bb)
+         px < lx.r && null === this.inventory.itemAt(px) && dx(xx) && this.refill(px, xx)
```

#### 2079. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16524` → after: `L16422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16422) · [Before (L16524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16524)

```diff
-             if (!rb || Sb < Tb.o && Lb !== Qb) continue;
+             if (!Fx || bx < lx.r && px !== gx) continue;
```

#### 2080. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16537-L16539` → after: `L16435-L16437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16435-L16437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16435-L16437) · [Before (L16537-L16539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16537-L16539)

```diff
-     var Nb = Qb(3852),
-       sb = Qb(90),
-       xb = Qb(1385),
+     var Yx = gx(3903),
+       qx = gx(92),
+       hx = gx(1352),
```

#### 2081. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16555-L16558` → after: `L16453-L16456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16453-L16456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16453-L16456) · [Before (L16555-L16558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16555-L16558)

```diff
-     var Kb = Qb(430),
-       pb = Qb(3813),
-       Mb = Qb(23),
-       ob = Qb(4639),
+     var Hx = gx(475),
+       Bx = gx(3876),
+       ex = gx(24),
+       Xx = gx(4667),
```

#### 2082. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16560-L16563` → after: `L16458-L16461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16458-L16461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16458-L16461) · [Before (L16560-L16563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16560-L16563)

```diff
-       Ib = Qb(40172),
-       Eb = Qb(1729);
-     var Ob = Qb(4423),
-       Bb = Qb(1569);
+       Dx = gx(40193),
+       Jx = gx(1693);
+     var Qx = gx(4473),
+       Kx = gx(1526);
```

#### 2083. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16565-L16567` → after: `L16463-L16465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16463-L16465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16463-L16465) · [Before (L16565-L16567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16565-L16567)

```diff
-       Basic: Sb.G.whiteUiText,
-       Rare: Sb.G.goldUiText,
-       Super: Sb.G.cyanUiText
+       Basic: bx.I.whiteUiText,
+       Rare: bx.I.goldUiText,
+       Super: bx.I.cyanUiText
```

#### 2084. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16572` → after: `L16470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16470) · [Before (L16572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16572)

```diff
-       const bb = (0, pb.j)("currencyAmounts"),
+       const xx = (0, Bx.p)("currencyAmounts"),
```

#### 2085. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16574` → after: `L16472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16472) · [Before (L16574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16574)

```diff
-       return !Lb || Lb.hidden ? null : (0, Bb.jsx)(Ib.e, {
+       return !px || px.hidden ? null : (0, Kx.jsx)(Dx.g, {
```

#### 2086. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16588` → after: `L16486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16486) · [Before (L16588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16588)

```diff
-       } = (0, Mb.m)(["openEverythingMenuName"]), mb = (0, ob.e)(), [Ab, Fb] = (0, Vb.useState)(Hb), [wb, Xb] = (0, Vb.useState)(null), [Gb, Tb] = (0, Vb.useState)(0), [kb, ib] = (0, Vb.useState)([]), ab = (0, Vb.useRef)(Hb), lb = (0, Vb.useRef)(!1), Nb = (0, Vb.useRef)(null), xb  … [truncated]
+       } = (0, ex.p)(["openEverythingMenuName"]), zx = (0, Xx.c)(), [kx, sx] = (0, Px.useState)(Ux), [ax, wx] = (0, Px.useState)(null), [Nx, lx] = (0, Px.useState)(0), [Ix, cx] = (0, Px.useState)([]), vx = (0, Px.useRef)(Ux), dx = (0, Px.useRef)(!1), Yx = (0, Px.useRef)(null), hx  … [truncated]
```

#### 2087. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16592` → after: `L16490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16490) · [Before (L16592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16592)

```diff
-         const Lb = mb || kb.length > 0 || (0, Ob.d)() ? 0 : (Qb = Hb - bb, Yb = !lb.current, Qb <= 0 || !Yb && Qb < 40 ? 0 : Math.min(4, Math.ceil(Qb / 30)));
+         const px = zx || Ix.length > 0 || (0, Qx.e)() ? 0 : (gx = Ux - xx, Zx = !dx.current, gx <= 0 || !Zx && gx < 40 ? 0 : Math.min(4, Math.ceil(gx / 30)));
```

#### 2088. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L16612` → after: `L16510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R16510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L16510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L16510) · [Before (L16612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L16612)

```diff
-           const Qb = Sb.b.clamp((Lb - rb) / 600, 0, 1);
+           const gx = bx.d.clamp((px - Fx) / 600, 0, 1);
```
