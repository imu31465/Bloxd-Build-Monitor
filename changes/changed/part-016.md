# Changed — Bundle Modifications Report (Part 016 / 098)

- **Updated at**: `2026-12-15T01:45 JST`
- **Part**: `16 / 98` (**412** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (bvbs3a.145410a6 → wzxp2c.0107583b · continued)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (2843 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 178. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1932` → after: `L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L1936) · [Before (L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L1932)

```diff
-         !Bx.eulerStale && ox.yKx(Hx, Kx, rx) || (Bx.eulerStale = !1, ox.set(Hx, Kx, rx), Dx.d.RotationYawPitchRollToRef(ox.y, ox.x, ox.z, Bx.rotationQuat), this.setDirtyInternal(xx, vx, Ex))
+         !Op.eulerStale && Dp.GZp(gp, Zp, Tp) || (Op.eulerStale = !1, Dp.set(gp, Zp, Tp), Lp.d.RotationYawPitchRollToRef(Dp.y, Dp.x, Dp.z, Op.rotationQuat), this.setDirtyInternal(pp, zp, op))
```

#### 179. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1971` → after: `L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L1975) · [Before (L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L1971)

```diff
-         return this.HJ(xx, Ex).scale
+         return this.iG(pp, op).scale
```

#### 180. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1980` → after: `L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L1984) · [Before (L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L1980)

```diff
-         Bx.yKx(Hx, Kx, rx) || (Bx.set(Hx, Kx, rx), 0 !== Ex && this.updateNodeScaleGrowth(vx), this.setDirtyInternal(xx, vx, Ex), 0 !== Ex && vx.attachmentReach > 0 && this.isDeferrable(vx) && this.catchUp(xx, vx))
+         Op.GZp(gp, Zp, Tp) || (Op.set(gp, Zp, Tp), 0 !== op && this.updateNodeScaleGrowth(zp), this.setDirtyInternal(pp, zp, op), 0 !== op && zp.attachmentReach > 0 && this.isDeferrable(zp) && this.catchUp(pp, zp))
```

#### 181. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2008` → after: `L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2012) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2008)

```diff
-         this.updateDirtyNodes(), Ex.mC(1 / 0), Hx.mC(-1 / 0);
+         this.updateDirtyNodes(), op.FQ(1 / 0), gp.FQ(-1 / 0);
```

#### 182. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2015-L2016` → after: `L2019-L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2019-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2019-L2020) · [Before (L2015-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2015-L2016)

```diff
-           if (!xx.yrx || null === xx.thinInstanceId) continue;
-           const ox = this.thinMeshes[rx[Bx].thinMeshIndex].getMesh(xx.thinInstanceId).v_().boundingBox,
+           if (!pp.wTp || null === pp.thinInstanceId) continue;
+           const Dp = this.thinMeshes[Tp[Op].thinMeshIndex].getMesh(pp.thinInstanceId).sK().boundingBox,
```

#### 183. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2048` → after: `L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2052) · [Before (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2048)

```diff
-         if (null === cx[Ex].thinMeshIndex) throw new Error(`Node ${Ex} of type ${ox.type} has no mesh, cannot set ${Hx}`);
+         if (null === Bp[op].thinMeshIndex) throw new Error(`Node ${op} of type ${Dp.type} has no mesh, cannot set ${gp}`);
```

#### 184. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2110` → after: `L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2114) · [Before (L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2110)

```diff
-               const xx = Bx.kKx,
+               const pp = Op.PZp,
```

#### 185. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2112` → after: `L2116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2116) · [Before (L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2112)

```diff
-               void 0 !== ox && ("number" === typeof ox ? xx[Ex] = "number" === typeof Hx ? Hx : Hx[0] : "number" !== typeof Hx ? ox.jHx(Hx[0], Hx[1], Hx[2], Hx[3]) : ox.jHx(Hx, null !== Kx && void 0 !== Kx ? Kx : 0, null !== rx && void 0 !== rx ? rx : 0, null !== vx && void 0 !== … [truncated]
+               void 0 !== Dp && ("number" === typeof Dp ? pp[op] = "number" === typeof gp ? gp : gp[0] : "number" !== typeof gp ? Dp.lgp(gp[0], gp[1], gp[2], gp[3]) : Dp.lgp(gp, null !== Zp && void 0 !== Zp ? Zp : 0, null !== Tp && void 0 !== Tp ? Tp : 0, null !== zp && void 0 !== … [truncated]
```

#### 186. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2133` → after: `L2137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2137) · [Before (L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2133)

```diff
-           throw new Error(`Type ${Hx} has no node named ${Ex}`)
+           throw new Error(`Type ${gp} has no node named ${op}`)
```

#### 187. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2141-L2142` → after: `L2145-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2145-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2145-L2146) · [Before (L2141-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2141-L2142)

```diff
-         if (!rx) throw new Error(`Type ${Kx} has no named nodes, cannot get named node ${Ex}`);
-         return null !== (Hx = rx[Ex]) && void 0 !== Hx ? Hx : null
+         if (!Tp) throw new Error(`Type ${Zp} has no named nodes, cannot get named node ${op}`);
+         return null !== (gp = Tp[op]) && void 0 !== gp ? gp : null
```

#### 188. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2147` → after: `L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2151) · [Before (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2147)

```diff
-         if (!Hx) throw new Error(`Type ${Ex} has no named nodes`);
+         if (!gp) throw new Error(`Type ${op} has no named nodes`);
```

#### 189. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2152-L2153` → after: `L2156-L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2156-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2156-L2157) · [Before (L2152-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2152-L2153)

```diff
-         if (!Ex.nr) throw new Error(`Object ${xx} of type ${Ex.type} has no entity ID`);
-         return Ex.nr
+         if (!op.uz) throw new Error(`Object ${pp} of type ${op.type} has no entity ID`);
+         return op.uz
```

#### 190. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2156` → after: `L2160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2160) · [Before (L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2156)

```diff
-         this.getObjectData(xx).nr = Ex
+         this.getObjectData(pp).uz = op
```

#### 191. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2181` → after: `L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2185) · [Before (L2181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2181)

```diff
-           this.refreshStaleWorld(Kx, Hx), this.JQ(xx, this.nodeDrawn(Kx, rx))
+           this.refreshStaleWorld(Zp, gp), this.dF(pp, this.nodeDrawn(Zp, Tp))
```

#### 192. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2185` → after: `L2189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2189) · [Before (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2185)

```diff
-         this.updateChildEnabled(xx, 0, vx, rx.yrx), this.updateAttachmentReach(Kx)
+         this.updateChildEnabled(pp, 0, zp, Tp.wTp), this.updateAttachmentReach(Zp)
```

#### 193. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2189` → after: `L2193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2193) · [Before (L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2189)

```diff
-         if (null === Ex.parentThinObjectId) throw new Error(`Object ${xx} is not attached`);
+         if (null === op.parentThinObjectId) throw new Error(`Object ${pp} is not attached`);
```

#### 194. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2192` → after: `L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2196) · [Before (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2192)

```diff
-         const Hx = this.HJ(xx, Ex);
+         const gp = this.iG(pp, op);
```

#### 195. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2197` → after: `L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2201) · [Before (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2197)

```diff
-           Kx = this.HJ(xx, Ex);
+           Zp = this.iG(pp, op);
```

#### 196. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2209` → after: `L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2213) · [Before (L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2209)

```diff
-           Kx = this.HJ(xx, Ex);
+           Zp = this.iG(pp, op);
```

#### 197. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2219-L2221` → after: `L2223-L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2223-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2223-L2225) · [Before (L2219-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2219-L2221)

```diff
-         if (rx.attachedTransformNodes.push(xx), Kx.attachmentsVersion++, this.refreshStaleWorld(Kx, Hx), xx.JQ(this.nodeDrawn(Kx, rx)), rx.tempTransformNode) {
-           if ((0, ox.e)(xx) !== (0, ox.e)(rx.tempTransformNode)) throw new Error(`${xx.name} and ${rx.tempTransformNode.name} are not both handles`)
-         } else if ((0, ox.e)(xx)) rx.tempTransformNode = xx.carrier(`${xx.name}TransformNode`, rx.worldMatrix.m);
+         if (Tp.attachedTransformNodes.push(pp), Zp.attachmentsVersion++, this.refreshStaleWorld(Zp, gp), pp.dF(this.nodeDrawn(Zp, Tp)), Tp.tempTransformNode) {
+           if ((0, Dp.g)(pp) !== (0, Dp.g)(Tp.tempTransformNode)) throw new Error(`${pp.name} and ${Tp.tempTransformNode.name} are not both handles`)
+         } else if ((0, Dp.g)(pp)) Tp.tempTransformNode = pp.carrier(`${pp.name}TransformNode`, Tp.worldMatrix.m);
```

#### 198. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2224` → after: `L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2228) · [Before (L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2224)

```diff
-             xx: Ex
+             ip: op
```

#### 199. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2226` → after: `L2230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2230) · [Before (L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2226)

```diff
-           rx.tempTransformNode = new((0, Tx.c)().TransformNode)(`${xx.name}TransformNode`, Hx ? xx.r_() : Ex, !Hx), Hx || (rx.tempTransformNode.parent = Ex.rootNodes[0]), rx.tempTransformNode.UKx(), rx.tempTransformNode._worldMatrix = rx.worldMatrix, Hx && (rx.tempTransformNode.p … [truncated]
+           Tp.tempTransformNode = new((0, Ip.b)().TransformNode)(`${pp.name}TransformNode`, gp ? pp.rK() : op, !gp), gp || (Tp.tempTransformNode.parent = op.rootNodes[0]), Tp.tempTransformNode.wZp(), Tp.tempTransformNode._worldMatrix = Tp.worldMatrix, gp && (Tp.tempTransformNode.p … [truncated]
```

#### 200. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2231` → after: `L2235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2235) · [Before (L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2231)

```diff
-         if (!this.tryDetachTransformNodeInternal(xx, Ex, Hx)) throw new Error(`Transform node ${xx.name} not found in thin object ${Ex} node ${Hx}`)
+         if (!this.tryDetachTransformNodeInternal(pp, op, gp)) throw new Error(`Transform node ${pp.name} not found in thin object ${op} node ${gp}`)
```

#### 201. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2236` → after: `L2240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2240) · [Before (L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2236)

```diff
-       Orx(xx) {
+       hTp(pp) {
```

#### 202. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2239` → after: `L2243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2243) · [Before (L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2239)

```diff
-       Wrx(xx) {
+       tTp(pp) {
```

#### 203. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2245` → after: `L2249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2249) · [Before (L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2245)

```diff
-         return this.HJ(xx, Ex).attachedTransformNodes
+         return this.iG(pp, op).attachedTransformNodes
```

#### 204. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2248` → after: `L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2252) · [Before (L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2248)

```diff
-         const Hx = this.HJ(xx, Ex);
+         const gp = this.iG(pp, op);
```

#### 205. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2252` → after: `L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2256) · [Before (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2252)

```diff
-         const Hx = this.HJ(xx, Ex);
+         const gp = this.iG(pp, op);
```

#### 206. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2262` → after: `L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2266) · [Before (L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2262)

```diff
-           ZC: -1,
+           EY: -1,
```

#### 207. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2280` → after: `L2284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2284) · [Before (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2280)

```diff
-             if (Bx.yrx && null !== Bx.thinInstanceId) {
+             if (Op.wTp && null !== Op.thinInstanceId) {
```

#### 208. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2288` → after: `L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2292) · [Before (L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2288)

```diff
-           vx = this.getEntityId(Kx.ZC);
+           zp = this.getEntityId(Zp.EY);
```

#### 209. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2299-L2300` → after: `L2303-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2303-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2303-L2304) · [Before (L2299-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2299-L2300)

```diff
-         if (!xx) throw new Error(`Falsy type name: ${xx}`);
-         if (this.hasType(xx)) throw new Error(`Type ${xx} already defined`);
+         if (!pp) throw new Error(`Falsy type name: ${pp}`);
+         if (this.hasType(pp)) throw new Error(`Type ${pp} already defined`);
```

#### 210. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2333` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2337) · [Before (L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2333)

```diff
-         if (!xx) throw new Error(`Falsy mesh: ${xx}`);
+         if (!pp) throw new Error(`Falsy mesh: ${pp}`);
```

#### 211. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2338` → after: `L2342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2342) · [Before (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2338)

```diff
-         if (0 === Ex.length) throw new Error(`Type ${xx} defined with no nodes`);
+         if (0 === op.length) throw new Error(`Type ${pp} defined with no nodes`);
```

#### 212. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2347-L2351` → after: `L2351-L2355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2351-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2351-L2355) · [Before (L2347-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2347-L2351)

```diff
-             if (null !== vx.thinMeshIndex && !this.thinMeshes[vx.thinMeshIndex]) throw new Error(`Node ${rx} of type ${xx} has invalid mesh index ${vx.thinMeshIndex}`);
-             if (rx === Bx) throw new Error(`Node ${rx} of type ${xx} cannot be its own parent`);
-             if (rx < Bx) throw new Error(`Node ${rx} of type ${xx} is defined before parent ${Bx}`);
-             if (Bx < 0 || !Number.isInteger(Bx)) throw new Error(`Node ${rx} of type ${xx} has invalid parent index ${Bx}`);
-             if (null === (Kx = Ex[Bx].children) || void 0 === Kx || !Kx.includes(rx)) throw new Error(`Node ${rx} of type ${xx} is not listed as a child of parent ${Bx}`);
+             if (null !== zp.thinMeshIndex && !this.thinMeshes[zp.thinMeshIndex]) throw new Error(`Node ${Tp} of type ${pp} has invalid mesh index ${zp.thinMeshIndex}`);
+             if (Tp === Op) throw new Error(`Node ${Tp} of type ${pp} cannot be its own parent`);
+             if (Tp < Op) throw new Error(`Node ${Tp} of type ${pp} is defined before parent ${Op}`);
+             if (Op < 0 || !Number.isInteger(Op)) throw new Error(`Node ${Tp} of type ${pp} has invalid parent index ${Op}`);
+             if (null === (Zp = op[Op].children) || void 0 === Zp || !Zp.includes(Tp)) throw new Error(`Node ${Tp} of type ${pp} is not listed as a child of parent ${Op}`);
```

#### 213. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2353` → after: `L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2357) · [Before (L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2353)

```diff
-               if (0 === vx.children.length) throw new Error(`Node ${rx} of type ${xx} has a zero-length array at index ${rx} - use null instead`);
+               if (0 === zp.children.length) throw new Error(`Node ${Tp} of type ${pp} has a zero-length array at index ${Tp} - use null instead`);
```

#### 214. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2356` → after: `L2360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2360) · [Before (L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2356)

```diff
-                 if (Kx < 0 || !Number.isInteger(Kx) || Kx >= Ex.length) throw new Error(`Node ${rx} of type ${xx} has invalid child ${Kx}`);
+                 if (Zp < 0 || !Number.isInteger(Zp) || Zp >= op.length) throw new Error(`Node ${Tp} of type ${pp} has invalid child ${Zp}`);
```

#### 215. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2358` → after: `L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2362) · [Before (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2358)

```diff
-                 if (Hx > 0 && Kx <= Bx) throw new Error(`Node ${rx} of type ${xx} has children out of order:\n${Hx-1}: ${Bx}\n${Hx}: ${Kx}`)
+                 if (gp > 0 && Zp <= Op) throw new Error(`Node ${Tp} of type ${pp} has children out of order:\n${gp-1}: ${Op}\n${gp}: ${Zp}`)
```

#### 216. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2363` → after: `L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2367) · [Before (L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2363)

```diff
-         if (1 !== Hx) throw new Error(`Type ${xx} has ${Hx} root nodes, expected 1`)
+         if (1 !== gp) throw new Error(`Type ${pp} has ${gp} root nodes, expected 1`)
```

#### 217. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2368-L2369` → after: `L2372-L2373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2372-L2373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2372-L2373) · [Before (L2368-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2368-L2369)

```diff
-         if (rx.yrx === vx) return;
-         rx.yrx = vx, 0 === Ex && this.updateCullActive(Hx), vx && rx.worldStale && this.setDirtyInternal(xx, Hx, Ex);
+         if (Tp.wTp === zp) return;
+         Tp.wTp = zp, 0 === op && this.updateCullActive(gp), zp && Tp.worldStale && this.setDirtyInternal(pp, gp, op);
```

#### 218. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2371` → after: `L2375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2375) · [Before (L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2371)

```diff
-         if (Hx.visible && !Hx.cull && (null !== rx.thinInstanceId && this.thinMeshes[Bx.thinMeshIndex].JQ(rx.thinInstanceId, vx), this.updateAttachmentsEnabled(rx, vx)), Bx.children)
+         if (gp.visible && !gp.cull && (null !== Tp.thinInstanceId && this.thinMeshes[Op.thinMeshIndex].dF(Tp.thinInstanceId, zp), this.updateAttachmentsEnabled(Tp, zp)), Op.children)
```

#### 219. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2376` → after: `L2380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2380) · [Before (L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2376)

```diff
-         const xx = this.xx.frustumPlanes;
+         const pp = this.ip.frustumPlanes;
```

#### 220. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2386` → after: `L2390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2390) · [Before (L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2386)

```diff
-         if (!this.types[Ex.type].cullable || !Ex.nodes[0].yrx) return this.updateCullActive(Ex), !1;
+         if (!this.types[op.type].cullable || !op.nodes[0].wTp) return this.updateCullActive(op), !1;
```

#### 221. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2400` → after: `L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2404) · [Before (L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2400)

```diff
-         null === xx.parentThinObjectId ? Kx.bC(xx.nodes[0].scale) : lx(Hx, Kx);
+         null === pp.parentThinObjectId ? Zp.Ix(pp.nodes[0].scale) : cp(gp, Zp);
```

#### 222. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2422` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2426) · [Before (L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2422)

```diff
-         null !== this.onCatchUpCulled && null !== Ex.nr && this.onCatchUpCulled(Ex.nr, xx)
+         null !== this.onCatchUpCulled && null !== op.uz && this.onCatchUpCulled(op.uz, pp)
```

#### 223. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2442` → after: `L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2446) · [Before (L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2442)

```diff
-           Ex.yrx && xx.visible && (null !== Ex.thinInstanceId && this.thinMeshes[rx.thinMeshIndex].JQ(Ex.thinInstanceId, !xx.cull), this.updateAttachmentsEnabled(Ex, !xx.cull))
+           op.wTp && pp.visible && (null !== op.thinInstanceId && this.thinMeshes[Tp.thinMeshIndex].dF(op.thinInstanceId, !pp.cull), this.updateAttachmentsEnabled(op, !pp.cull))
```

#### 224. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2450` → after: `L2454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2454) · [Before (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2450)

```diff
-           Ex.yrx && !xx.cull && (null !== Ex.thinInstanceId && this.thinMeshes[rx.thinMeshIndex].JQ(Ex.thinInstanceId, xx.visible), this.updateAttachmentsEnabled(Ex, xx.visible))
+           op.wTp && !pp.cull && (null !== op.thinInstanceId && this.thinMeshes[Tp.thinMeshIndex].dF(op.thinInstanceId, pp.visible), this.updateAttachmentsEnabled(op, pp.visible))
```

#### 225. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2454` → after: `L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2458) · [Before (L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2454)

```diff
-         return Ex.yrx && xx.visible && !xx.cull
+         return op.wTp && pp.visible && !pp.cull
```

#### 226. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2457-L2458` → after: `L2461-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2461-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2461-L2462) · [Before (L2457-L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2457-L2458)

```diff
-         for (const Hx of xx.attachedTransformNodes) Hx.JQ(Ex);
-         for (const Hx of xx.attachedThinObjectIds) this.JQ(Hx, Ex)
+         for (const gp of pp.attachedTransformNodes) gp.dF(op);
+         for (const gp of pp.attachedThinObjectIds) this.dF(gp, op)
```

#### 227. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2479` → after: `L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2483) · [Before (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2479)

```diff
-             if (null !== rx && this.objectData[rx].inDirtyBatch && (!Hx.nodes[0].yrx || !this.isDeferrable(this.objectData[rx]))) {
+             if (null !== Tp && this.objectData[Tp].inDirtyBatch && (!gp.nodes[0].wTp || !this.isDeferrable(this.objectData[Tp]))) {
```

#### 228. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2528` → after: `L2532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2532) · [Before (L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2528)

```diff
-           if (!fx.yrx && !this.hasAttachmentsBelow(xx, Ex, hx)) {
+           if (!ap.wTp && !this.hasAttachmentsBelow(pp, op, bp)) {
```

#### 229. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2533-L2534` → after: `L2537-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2537-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2537-L2538) · [Before (L2533-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2533-L2534)

```diff
-           const cx = null === ox ? px : Hx[ox];
-           cx && (Qx.d.matMulToRef(cx.worldMatrix, fx.matrix, fx.worldMatrix), 0 === hx && this.updateCullSphere(xx)), fx.invWorldMatrixDirty = !0, null !== Kx.thinMeshIndex && this.thinMeshes[Kx.thinMeshIndex].setMatrix(fx.thinInstanceId, fx.worldMatrix.m);
+           const Bp = null === Dp ? lp : gp[Dp];
+           Bp && (yp.b.matMulToRef(Bp.worldMatrix, ap.matrix, ap.worldMatrix), 0 === bp && this.updateCullSphere(pp)), ap.invWorldMatrixDirty = !0, null !== Zp.thinMeshIndex && this.thinMeshes[Zp.thinMeshIndex].setMatrix(ap.thinInstanceId, ap.worldMatrix.m);
```

#### 230. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2541` → after: `L2545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2545) · [Before (L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2541)

```diff
-               Qx.d.matMulToRef(fx.worldMatrix, xx.matrix, xx.worldMatrix), xx.invWorldMatrixDirty = !0, this.setDirtyInternal(Ex, Hx, 0)
+               yp.b.matMulToRef(ap.worldMatrix, pp.matrix, pp.worldMatrix), pp.invWorldMatrixDirty = !0, this.setDirtyInternal(op, gp, 0)
```

#### 231. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2550` → after: `L2554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2554) · [Before (L2550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2550)

```diff
-         if (null !== Kx.parent ? rx = this.refreshStaleWorld(xx, Kx.parent) || rx : null !== xx.parentThinObjectId && (rx = this.refreshStaleWorld(this.objectData[xx.parentThinObjectId], xx.parentNodeIndex) || rx), !rx) return !1;
+         if (null !== Zp.parent ? Tp = this.refreshStaleWorld(pp, Zp.parent) || Tp : null !== pp.parentThinObjectId && (Tp = this.refreshStaleWorld(this.objectData[pp.parentThinObjectId], pp.parentNodeIndex) || Tp), !Tp) return !1;
```

#### 232. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2552` → after: `L2556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2556) · [Before (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2552)

```diff
-         return vx && Qx.d.matMulToRef(vx.worldMatrix, Hx.matrix, Hx.worldMatrix), Hx.invWorldMatrixDirty = !0, !0
+         return zp && yp.b.matMulToRef(zp.worldMatrix, gp.matrix, gp.worldMatrix), gp.invWorldMatrixDirty = !0, !0
```

#### 233. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2578` → after: `L2582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2582) · [Before (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2578)

```diff
-         xx && "object" === typeof xx && (xx.mat = this.xx.materials.length, xx.mesh = this.xx.meshes.length, xx.node = this.xx.transformNodes.length, xx.tex = this.xx.textures.length, xx.thin = this.thinMeshes.reduce(((xx, Ex) => xx + Ex.count()), 0), xx.thinEnabled = this.thinMe … [truncated]
+         pp && "object" === typeof pp && (pp.mat = this.ip.materials.length, pp.mesh = this.ip.meshes.length, pp.node = this.ip.transformNodes.length, pp.tex = this.ip.textures.length, pp.thin = this.thinMeshes.reduce(((pp, op) => pp + op.count()), 0), pp.thinEnabled = this.thinMe … [truncated]
```

#### 234. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2589` → after: `L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2593) · [Before (L2589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2589)

```diff
-         if (Dx.m.DistanceSquared(rx, fx) > Px * Px) return;
+         if (Lp.r.DistanceSquared(Tp, ap) > jp * jp) return;
```

#### 235. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2592` → after: `L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2596) · [Before (L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2592)

```diff
-         Kx.invWorldMatrixDirty && (Qx.d.matInverseToRef(Kx.worldMatrix, Kx.invWorldMatrix), Kx.invWorldMatrixDirty = !1);
+         Zp.invWorldMatrixDirty && (yp.b.matInverseToRef(Zp.worldMatrix, Zp.invWorldMatrix), Zp.invWorldMatrixDirty = !1);
```

#### 236. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2594` → after: `L2598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2598) · [Before (L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2594)

```diff
-         Dx.m.TransformCoordinatesToRef(rx, Kx.invWorldMatrix, jx.origin), Dx.m.TransformNormalToRef(vx, Kx.invWorldMatrix, jx.direction);
+         Lp.r.TransformCoordinatesToRef(Tp, Zp.invWorldMatrix, Cp.origin), Lp.r.TransformNormalToRef(zp, Zp.invWorldMatrix, Cp.direction);
```

#### 237. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2598-L2599` → after: `L2602-L2603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2602-L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2602-L2603) · [Before (L2598-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2598-L2599)

```diff
-           dx = "vertexAttributes" in Sx ? (0, cx.b)(Sx, jx, Vx.TEMP_MODEL_POINT) : this.callbacks.aKx(Sx, jx);
-         dx && (Bx.ZC = xx, Bx.thinInstanceId = Hx, Bx.thinMeshIndex = Ex, Dx.m.TransformCoordinatesToRef(dx, Kx.worldMatrix, Bx.position), Bx.sqrDistance = Dx.m.DistanceSquared(rx, Bx.position), Bx.distance = Math.sqrt(Bx.sqrDistance))
+           rp = "vertexAttributes" in Up ? (0, Bp.e)(Up, Cp, mp.TEMP_MODEL_POINT) : this.callbacks.vZp(Up, Cp);
+         rp && (Op.EY = pp, Op.thinInstanceId = gp, Op.thinMeshIndex = op, Lp.r.TransformCoordinatesToRef(rp, Zp.worldMatrix, Op.position), Op.sqrDistance = Lp.r.DistanceSquared(Tp, Op.position), Op.distance = Math.sqrt(Op.sqrDistance))
```

#### 238. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2602` → after: `L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2606) · [Before (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2602)

```diff
-         const rx = Dx.m.Dot(xx, Hx);
+         const Tp = Lp.r.Dot(pp, gp);
```

#### 239. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2610-L2611` → after: `L2614-L2615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2614-L2615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2614-L2615) · [Before (L2610-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2610-L2611)

```diff
-           Tx = fx ? rx + cx : rx - cx;
-         return Tx < 0 || Tx >= Kx ? fx ? Kx : null : Tx
+           Ip = ap ? Tp + Bp : Tp - Bp;
+         return Ip < 0 || Ip >= Zp ? ap ? Zp : null : Ip
```

#### 240. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2615` → after: `L2619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2619) · [Before (L2615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2615)

```diff
-         if (!Ex) throw new Error(`Object ${xx} not found`);
+         if (!op) throw new Error(`Object ${pp} not found`);
```

#### 241. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2620` → after: `L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2624) · [Before (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2620)

```diff
-         if (!Hx) throw new Error(`Node index ${Ex} out of bounds for type ${xx.type} with ${xx.nodes.length} nodes`);
+         if (!gp) throw new Error(`Node index ${op} out of bounds for type ${pp.type} with ${pp.nodes.length} nodes`);
```

#### 242. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2625` → after: `L2629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2629) · [Before (L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2625)

```diff
-         if (!Ex) throw new Error(`Type ${xx} not found`);
+         if (!op) throw new Error(`Type ${pp} not found`);
```

#### 243. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2636` → after: `L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2640) · [Before (L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2636)

```diff
-         if (!Hx) throw new Error(`Type ${xx.type} has no group ${Ex}`);
+         if (!gp) throw new Error(`Type ${pp.type} has no group ${op}`);
```

#### 244. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2640` → after: `L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2644) · [Before (L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2640)

```diff
-         if (xx.length !== Ex) throw new Error(`Expected ${Ex} args, got ${xx.length}`)
+         if (pp.length !== op) throw new Error(`Expected ${op} args, got ${pp.length}`)
```

#### 245. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2690` → after: `L2694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2694) · [Before (L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2690)

```diff
-         if (void 0 === Hx) console.warn(`Thin object ${xx} is attached to deleted object ${Ex.parentThinObjectId}`);
+         if (void 0 === gp) console.warn(`Thin object ${pp} is attached to deleted object ${op.parentThinObjectId}`);
```

#### 246. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2699` → after: `L2703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2703) · [Before (L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2699)

```diff
-         return void 0 === Ex ? (console.warn(`Thin object ${xx} was deleted while still listed as attached`), null) : Ex
+         return void 0 === op ? (console.warn(`Thin object ${pp} was deleted while still listed as attached`), null) : op
```

#### 247. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2702` → after: `L2706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2706) · [Before (L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2702)

```diff
-         const Kx = this.HJ(Ex, Hx),
+         const Zp = this.iG(op, gp),
```

#### 248. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2764` → after: `L2768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2768) · [Before (L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2764)

```diff
-         if (!Qx.d.matInverseToRef(xx.nodes[0].worldMatrix, Ex) || !Number.isFinite(Ex.m[12] + Ex.m[13] + Ex.m[14])) return;
+         if (!yp.b.matInverseToRef(pp.nodes[0].worldMatrix, op) || !Number.isFinite(op.m[12] + op.m[13] + op.m[14])) return;
```

#### 249. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2772` → after: `L2776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2776) · [Before (L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2772)

```diff
-           Qx.d.matMulToRef(Ex, fx.worldMatrix, Hx);
+           yp.b.matMulToRef(op, ap.worldMatrix, gp);
```

#### 250. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2783` → after: `L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2787) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2783)

```diff
-             Dx.c.ComposeToRef(vx.scale, vx.rotationQuat, vx.position, Kx), Qx.d.matMulToRef(Hx, Kx, rx);
+             Lp.c.ComposeToRef(zp.scale, zp.rotationQuat, zp.position, Zp), yp.b.matMulToRef(gp, Zp, Tp);
```

#### 251. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2795` → after: `L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2799) · [Before (L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2795)

```diff
-         if (Ex.attachedTransformNodes.length > 0 && !Qx.d.matInverseToRef(Ex.worldMatrix, Hx)) return;
+         if (op.attachedTransformNodes.length > 0 && !yp.b.matInverseToRef(op.worldMatrix, gp)) return;
```

#### 252. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2806` → after: `L2810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2810) · [Before (L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2806)

```diff
-                 for (const ox of [xx.z, Ex.z]) Dx.m.TransformCoordinatesFromFloatsToRef(vx, Bx, ox, Hx, Kx), rx = Math.max(rx, Kx.length())
+                 for (const Dp of [pp.z, op.z]) Lp.r.TransformCoordinatesFromFloatsToRef(zp, Op, Dp, gp, Zp), Tp = Math.max(Tp, Zp.length())
```

#### 253. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2811` → after: `L2815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2815) · [Before (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2811)

```diff
-         this.cullSpheres.setActive(xx.cullSlot, this.types[xx.type].cullable && xx.nodes[0].yrx)
+         this.cullSpheres.setActive(pp.cullSlot, this.types[pp.type].cullable && pp.nodes[0].wTp)
```

#### 254. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2832-L2838` → after: `L2836-L2842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2836-L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2836-L2842) · [Before (L2832-L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2832-L2838)

```diff
-     Vx.TEMP_RESULT_POS = new Dx.m, Vx.TEMP_MODEL_POINT = new Dx.m, Vx.TEMP_CANDIDATE_POS = new Dx.m, Vx.TEMP_SPHERE_SCALE = new Dx.m, Vx.TEMP_SPHERE_OFFSET = new Dx.m, Vx.TEMP_LOCAL_RAY = new wx.d(new Dx.m, new Dx.m, 1), Vx.TEMP_REACH_LOCAL = new Dx.c, Vx.TEMP_REACH_WORLD = new D … [truncated]
-     var yx = Hx(42954),
-       Ux = Hx(42773),
-       kx = Hx(42790);
-     var Mx = Hx(42872),
-       Jx = Hx(42960),
-       ex = Hx(42967);
+     mp.TEMP_RESULT_POS = new Lp.r, mp.TEMP_MODEL_POINT = new Lp.r, mp.TEMP_CANDIDATE_POS = new Lp.r, mp.TEMP_SPHERE_SCALE = new Lp.r, mp.TEMP_SPHERE_OFFSET = new Lp.r, mp.TEMP_LOCAL_RAY = new Jp.f(new Lp.r, new Lp.r, 1), mp.TEMP_REACH_LOCAL = new Lp.c, mp.TEMP_REACH_WORLD = new L … [truncated]
+     var Gp = gp(43883),
+       wp = gp(43684),
+       Pp = gp(43698);
+     var Hp = gp(43795),
+       Yp = gp(43890),
+       xp = gp(43893);
```

#### 255. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2846` → after: `L2850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2850) · [Before (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2846)

```diff
-       Vk: !0,
+       fW: !0,
```

#### 256. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2849-L2854` → after: `L2853-L2858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2853-L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2853-L2858) · [Before (L2849-L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2849-L2854)

```diff
-       Tvx: [1, 1, 1],
-       pvx: [1, 1, 1],
-       ZKx: [1, -1, .5],
-       hvx: !0,
-       Pvx: [.93, .8, .5],
-       Zvx: 1,
+       bzp: [1, 1, 1],
+       jzp: [1, 1, 1],
+       qZp: [1, -1, .5],
+       qzp: !0,
+       Czp: [.93, .8, .5],
+       izp: 1,
```

#### 257. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2856-L2859` → after: `L2860-L2863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2860-L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2860-L2863) · [Before (L2856-L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2856-L2859)

```diff
-       TKx: 2,
-       jvx: !0,
-       oq: null,
-       rG: null
+       BZp: 2,
+       Uzp: !0,
+       pL: null,
+       jV: null
```

#### 258. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2871` → after: `L2875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2875) · [Before (L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2871)

```diff
-       this.Yvx = !1, this.eId = null, this.pU = null, this[cE] = !1, this[Wx] = void 0, this[ix] = void 0, this[zx] = void 0, this[Nx] = void 0, this[vx.d] = void 0, this.noa_object_base_mesh = void 0, this[Cx] = void 0, this[sx] = void 0, this[xE] = void 0, this[EE] = void 0
+       this.rzp = !1, this.eId = null, this.jW = null, this[Io] = !1, this[tp] = void 0, this[ep] = void 0, this[fp] = void 0, this[Kp] = void 0, this[zp.c] = void 0, this.noa_object_base_mesh = void 0, this[Np] = void 0, this[po] = void 0, this[oo] = void 0, this[go] = void 0
```

#### 259. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2875` → after: `L2879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2879) · [Before (L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2875)

```diff
-         Ex = Object.assign({}, Ox, Ex), this.Oh = xx, this.jvx = !!Ex.jvx, this.hvx = !!Ex.hvx, this.Svx = Ex.Pvx, this.dvx = Ex.Zvx, this.Gvx = 6, this.engine = null, this.xx = null, this.camera = null, this.cKx = null, this.hKx = null, this.avx = null, this.Rvx = null, this.oq  … [truncated]
+         op = Object.assign({}, hp, op), this.sb = pp, this.Uzp = !!op.Uzp, this.qzp = !!op.qzp, this.dzp = op.Czp, this.Vzp = op.izp, this.vzp = 6, this.engine = null, this.ip = null, this.camera = null, this.aZp = null, this.lZp = null, this.Szp = null, this.Rzp = null, this.pL  … [truncated]
```

#### 260. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2892-L2894` → after: `L2896-L2898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2896-L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2896-L2898) · [Before (L2892-L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2892-L2894)

```diff
-         }(), this.YC = new Vx(this.xx, {
-           vvx: xx => {
-             this.yvx(xx)
+         }(), this.fY = new mp(this.ip, {
+           Dzp: pp => {
+             this.wzp(pp)
```

#### 261. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2896-L2897` → after: `L2900-L2901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2900-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2900-L2901) · [Before (L2896-L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2896-L2897)

```diff
-           aKx: this.YKx.aKx
-         }), this.oq && this.oq.attach(this)
+           vZp: this.iZp.vZp
+         }), this.pL && this.pL.attach(this)
```

#### 262. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2900` → after: `L2904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2904) · [Before (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2900)

```diff
-         return this.Uvx
+         return this.Pzp
```

#### 263. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2902-L2903` → after: `L2906-L2907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2906-L2907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2906-L2907) · [Before (L2902-L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2902-L2903)

```diff
-       fKx(xx, Ex) {
-         this.engine = this.oq?.kvx || this.YKx.SKx(xx, Ex), this.oq || (xx.addEventListener("webglcontextlost", (Ex => {
+       DZp(pp, op) {
+         this.engine = this.pL?.Hzp || this.iZp.UZp(pp, op), this.pL || (pp.addEventListener("webglcontextlost", (op => {
```

#### 264. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2909-L2910` → after: `L2913-L2914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2913-L2914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2913-L2914) · [Before (L2909-L2910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2909-L2910)

```diff
-                 ZBx: Hx,
-                 KB: `${Ex.width}x${Ex.height}`,
+                 iOp: gp,
+                 TO: `${op.width}x${op.height}`,
```

#### 265. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2912-L2913` → after: `L2916-L2917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2916-L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2916-L2917) · [Before (L2912-L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2912-L2913)

```diff
-                 jBx: null,
-                 YBx: null
+                 UOp: null,
+                 rOp: null
```

#### 266. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2916-L2919` → after: `L2920-L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2920-L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2920-L2923) · [Before (L2916-L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2916-L2919)

```diff
-             rx && (Kx.jBx = {
-               YG: Math.round(rx.YG / 1e6) + "MB",
-               SBx: Math.round(rx.SBx / 1e6) + "MB",
-               uG: Math.round(rx.uG / 1e6) + "MB"
+             Tp && (Zp.UOp = {
+               cV: Math.round(Tp.cV / 1e6) + "MB",
+               vOp: Math.round(Tp.vOp / 1e6) + "MB",
+               GV: Math.round(Tp.GV / 1e6) + "MB"
```

#### 267. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2925` → after: `L2929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2929) · [Before (L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2925)

```diff
-                 Ex && (Kx.YBx = {
+                 op && (Zp.rOp = {
```

#### 268. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2931` → after: `L2935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2935) · [Before (L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2931)

```diff
-               Kx.YBx = "Unable to retrieve GPU info: " + vx.message
+               Zp.rOp = "Unable to retrieve GPU info: " + zp.message
```

#### 269. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2933-L2937` → after: `L2937-L2941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2937-L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2937-L2941) · [Before (L2933-L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2933-L2937)

```diff
-             xx.xx && (Kx.dBx = {
-               GBx: xx.xx.meshes.length,
-               uBx: xx.xx.materials.length,
-               VKx: xx.xx.textures.length,
-               HBx: xx.HBx()
+             pp.ip && (Zp.ROp = {
+               FOp: pp.ip.meshes.length,
+               AOp: pp.ip.materials.length,
+               WZp: pp.ip.textures.length,
+               ZOp: pp.ZOp()
```

#### 270. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2940` → after: `L2944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2944) · [Before (L2940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2940)

```diff
-           }(this, xx, this.Uvx ? "WebGL2" : "WebGL1");
+           }(this, pp, this.Pzp ? "WebGL2" : "WebGL1");
```

#### 271. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2948` → after: `L2952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2952) · [Before (L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2948)

```diff
-         }))), this.Uvx = null !== this.oq || !("dF" in this.engine) || this.engine.dF >= 2, this.engine.uC = !1, this.Jvx(), this.YKx.jKx(this, Ex), (0, ex.i)(this, Ex.ZKx), this.evx = 0, this.mvx = !1
+         }))), this.Pzp = null !== this.pL || !("qJ" in this.engine) || this.engine.qJ >= 2, this.engine.Bx = !1, this.uzp(), this.iZp.CZp(this, op), (0, xp.j)(this, op.qZp), this.Yzp = 0, this.Qzp = !1
```

#### 272. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2950-L2951` → after: `L2954-L2955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2954-L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2954-L2955) · [Before (L2950-L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2950-L2951)

```diff
-       Jvx() {
-         var xx = this.Oh.xh.Lvx,
+       uzp() {
+         var pp = this.sb.Xl.Ezp,
```

#### 273. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2953-L2969` → after: `L2957-L2973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2957-L2973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2957-L2973) · [Before (L2953-L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2953-L2969)

```diff
-           Hx = this.Oh.xh.yp;
-         this.Z2().far = Hx * (Ex + 2) * 2, this.Qvx?.()
-       }
-       Ovx = null;
-       Vrx = null
-     }
-     KE.prototype.r_ = function() {
-       return this.xx
-     }, KE.prototype.Wvx = function() {
-       return this.oq ? Mx.h.Wvx(this) : null
-     }, KE.prototype.Z2 = function() {
-       return Mx.h.Z2(this)
-     }, KE.prototype.zp = function(xx) {}, KE.prototype.render = function() {
-       if (Math.max(this.nvx[0], this.nvx[1], this.nvx[2]) > 0)
-         if (this.wvx > 0) {
-           var xx = this.Oh.camera.XKx();
- ... (1 more removed lines; see GitHub link above)
+           gp = this.sb.Xl.Vl;
+         this.zK().far = gp * (op + 2) * 2, this.szp?.()
+       }
+       hzp = null;
+       WTp = null
+     }
+     To.prototype.rK = function() {
+       return this.ip
+     }, To.prototype.tzp = function() {
+       return this.pL ? Hp.d.tzp(this) : null
+     }, To.prototype.zK = function() {
+       return Hp.d.zK(this)
+     }, To.prototype.Ll = function(pp) {}, To.prototype.render = function() {
+       if (Math.max(this.Jzp[0], this.Jzp[1], this.Jzp[2]) > 0)
+         if (this.Lzp > 0) {
+           var pp = this.sb.camera.nZp();
+ ... (1 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2971` → after: `L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2975) · [Before (L2971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2971)

```diff
-           var Ex = this.Oh.uF.K8(this.Oh.gM);
+           var op = this.sb.iJ.sE(this.sb.dW);
```

#### 275. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2973-L2981` → after: `L2977-L2985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2977-L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2977-L2985) · [Before (L2973-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2973-L2981)

```diff
-             var Hx = Ex.B3;
-             this.Fvx[0] = Hx[0], this.Fvx[1] = Hx[1], this.Fvx[2] = Hx[2]
-           }
-         } if (this.Ivx.update(performance.now()), PE("start"), pE(this), PE("updateCamera"), this.oq) return this.cX = this.oq.Jp, this.oq.render(this), void ZE();
-       mx(this.engine) ? this.cX = !1 : (this.cX = !0, this.engine.JF(), PE("JF"), this.xx.render(), PE("render"), ZE(), this.engine.ep(), PE("ep"), PE("end"))
-     }, KE.prototype.ivx = function() {}, KE.prototype.resize = function() {
-       this.engine.resize(), this.Oh.Wp && this.jvx && !mx(this.engine) && this.xx.render()
-     }, KE.prototype.zvx = function(xx, Ex, Hx) {
-       var rx = this.Avx;
+             var gp = op.XE;
+             this.Mzp[0] = gp[0], this.Mzp[1] = gp[1], this.Mzp[2] = gp[2]
+           }
+         } if (this.czp.update(performance.now()), Co("start"), jo(this), Co("updateCamera"), this.pL) return this.xJ = this.pL.Rl, this.pL.render(this), void io();
+       Qp(this.engine) ? this.xJ = !1 : (this.xJ = !0, this.engine.LJ(), Co("LJ"), this.ip.render(), Co("render"), io(), this.engine.Fl(), Co("Fl"), Co("end"))
+     }, To.prototype.ezp = function() {}, To.prototype.resize = function() {
+       this.engine.resize(), this.sb.Jl && this.Uzp && !Qp(this.engine) && this.ip.render()
+     }, To.prototype.fzp = function(pp, op, gp) {
+       var Tp = this.Azp;
```

#### 276. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2983-L2985` → after: `L2987-L2989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2987-L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2987-L2989) · [Before (L2983-L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2983-L2985)

```diff
-         this.Oh.iHx(Ex, null, rE);
-         var vx = this.Oh.xh.FHx(Ex[0], Ex[1], Ex[2]);
-         (0, Kx.b)(this.Oh.Xp.Cvx(vx), Hx, vE, BE);
+         this.sb.Egp(op, null, zo);
+         var zp = this.sb.Xl.ygp(op[0], op[1], op[2]);
+         (0, Zp.b)(this.sb.ql.Nzp(zp), gp, Oo, Do);
```

#### 277. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2987` → after: `L2991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2991) · [Before (L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2987)

```diff
-         0 !== Hx[0] ? (oE[0] = 0, oE[1] = Hx[0] > 0 ? -Math.PI / 2 : Math.PI / 2) : 0 !== Hx[1] ? (oE[0] = Hx[1] > 0 ? Math.PI / 2 : -Math.PI / 2, oE[1] = 0) : 0 !== Hx[2] && (oE[0] = 0, oE[1] = Hx[2] > 0 ? Math.PI : 0), (0, Jx.e)(rx, rE[0], rE[1], rE[2], BE, oE), (0, Bx.e)(this. … [truncated]
+         0 !== gp[0] ? (ao[0] = 0, ao[1] = gp[0] > 0 ? -Math.PI / 2 : Math.PI / 2) : 0 !== gp[1] ? (ao[0] = gp[1] > 0 ? Math.PI / 2 : -Math.PI / 2, ao[1] = 0) : 0 !== gp[2] && (ao[0] = 0, ao[1] = gp[2] > 0 ? Math.PI : 0), (0, Yp.d)(Tp, zo[0], zo[1], zo[2], Do, ao), (0, Op.d)(this. … [truncated]
```

#### 278. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2989` → after: `L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2993) · [Before (L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2989)

```diff
-       rx.JQ(xx)
+       Tp.dF(pp)
```

#### 279. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2995` → after: `L2999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L2999) · [Before (L2995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2995)

```diff
-     KE.prototype.yvx = function(xx) {
+     To.prototype.wzp = function(pp) {
```

#### 280. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2997` → after: `L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3001) · [Before (L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L2997)

```diff
-       if (xx.metadata || (xx.metadata = new this.Oh.Op.o_), xx.metadata[cE]) this.rKx(xx, !0);
+       if (pp.metadata || (pp.metadata = new this.sb.sl.WK), pp.metadata[Io]) this.ZZp(pp, !0);
```

#### 281. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3000-L3001` → after: `L3004-L3005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3004-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3004-L3005) · [Before (L3000-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3000-L3001)

```diff
-         var Hx = Ex || xx.SHx || xx.GHx ? null : this.oq?.EBx;
-         Hx ? (xx.metadata[EE] = !0, Hx.add(xx)) : (Mx.h.gC(xx) || this.cKx.tHx(xx, !1, xx.position.THx()), Mx.h.tHx(this, xx)), xx.metadata[fE] = xx.h_.add((() => {
+         var gp = op || pp.jgp || pp.Cgp ? null : this.pL?.gOp;
+         gp ? (pp.metadata[go] = !0, gp.add(pp)) : (Hp.d.vx(pp) || this.aZp.Vgp(pp, !1, pp.position.Dgp()), Hp.d.Vgp(this, pp)), pp.metadata[Bo] = pp.NK.add((() => {
```

#### 282. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3003` → after: `L3007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3007) · [Before (L3003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3003)

```diff
-             Ex.metadata[EE] ? (xx.oq?.EBx?.remove(Ex), Ex.metadata[EE] = !1) : Mx.h.gC(Ex) || xx.cKx.CHx(Ex);
+             op.metadata[go] ? (pp.pL?.gOp?.remove(op), op.metadata[go] = !1) : Hp.d.vx(op) || pp.aZp.fgp(op);
```

#### 283. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3008-L3012` → after: `L3012-L3016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3012-L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3012-L3016) · [Before (L3008-L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3008-L3012)

```diff
-     }, KE.prototype.eC = function(xx, Ex) {
-       var Hx = this.oq?.particles;
-       return Hx ? Hx.eC(xx, Ex) : this.YKx.dKx(this, xx, Ex)
-     }, KE.prototype.HBx = function() {
-       return this.xx.mD.length + (this.oq?.particles?.KBx ?? 0)
+     }, To.prototype.Nx = function(pp, op) {
+       var gp = this.pL?.particles;
+       return gp ? gp.Nx(pp, op) : this.iZp.rZp(this, pp, op)
+     }, To.prototype.ZOp = function() {
+       return this.ip.gJ.length + (this.pL?.particles?.TOp ?? 0)
```

#### 284. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3015` → after: `L3019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3019) · [Before (L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3015)

```diff
-     KE.prototype.UHx = function(xx) {
+     To.prototype.Wgp = function(pp) {
```

#### 285. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3019` → after: `L3023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3023) · [Before (L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3019)

```diff
-       if (xx.metadata || (xx.metadata = new HE), xx.metadata[cE]) this.rKx(xx, !0);
+       if (pp.metadata || (pp.metadata = new Zo), pp.metadata[Io]) this.ZZp(pp, !0);
```

#### 286. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3022-L3029` → after: `L3026-L3033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3026-L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3026-L3033) · [Before (L3022-L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3022-L3029)

```diff
-           Hx || (Hx = xx.position.THx());
-           var rx = this.Oh.iHx(Hx, null, []);
-           xx.position.tp(rx)
-         }
-         Ex && (xx.UKx(), xx.IHx && xx.IHx(), xx.gHx = !0), xx.KJ = Kx;
-         var vx = !Mx.h.gC(xx);
-         vx && this.cKx.tHx(xx, Ex, Hx), Mx.h.tHx(this, xx), xx.h_.add((() => {
-           vx && this.cKx.CHx(xx), xx.metadata[cE] = !1
+           gp || (gp = pp.position.Dgp());
+           var Tp = this.sb.Egp(gp, null, []);
+           pp.position.zl(Tp)
+         }
+         op && (pp.wZp(), pp.ngp && pp.ngp(), pp.kgp = !0), pp.rG = Zp;
+         var zp = !Hp.d.vx(pp);
+         zp && this.aZp.Vgp(pp, op, gp), Hp.d.Vgp(this, pp), pp.NK.add((() => {
+           zp && this.aZp.fgp(pp), pp.metadata[Io] = !1
```

#### 287. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3036` → after: `L3040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3040) · [Before (L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3036)

```diff
-       return !!(xx.parent || xx.WKx || xx.infiniteDistance || "__root__" === xx.name)
+       return !!(pp.parent || pp.hZp || pp.infiniteDistance || "__root__" === pp.name)
```

#### 288. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3040-L3042` → after: `L3044-L3046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3044-L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3044-L3046) · [Before (L3040-L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3040-L3042)

```diff
-       (0, ex.l)(xx), xx.YKx.pKx(xx);
-       var Ex = xx.Oh.camera.I9(),
-         Hx = xx.Oh.gZ,
+       (0, xp.m)(pp), pp.iZp.IZp(pp);
+       var op = pp.sb.camera.OE(),
+         gp = pp.sb.Cq,
```

#### 289. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3046` → after: `L3050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3050) · [Before (L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3046)

```diff
-         Bx = xx.Oh.xG(Kx, rx, vx);
+         Op = pp.sb.oV(Zp, Tp, zp);
```

#### 290. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3051-L3055` → after: `L3055-L3059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3055-L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3055-L3059) · [Before (L3051-L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3051-L3055)

```diff
-       var Hx = xx.Oh.fR.cameraTint;
-       Hx && Array.isArray(Hx) && Hx.length >= 4 ? xx.mvx = !0 : xx.mvx && (xx.mvx = !1, xx.evx = -1);
-       const Kx = Ex !== xx.evx;
-       if (!xx.mvx && Kx && 0 !== Ex) {
-         const Kx = xx.Oh.Xp.TBx(Ex, 0);
+       var gp = pp.sb.iR.cameraTint;
+       gp && Array.isArray(gp) && gp.length >= 4 ? pp.Qzp = !0 : pp.Qzp && (pp.Qzp = !1, pp.Yzp = -1);
+       const Zp = op !== pp.Yzp;
+       if (!pp.Qzp && Zp && 0 !== op) {
+         const Zp = pp.sb.ql.bOp(op, 0);
```

#### 291. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3057` → after: `L3061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3061) · [Before (L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3057)

```diff
-           const Ex = xx.Oh.Xp.pBx(Kx),
+           const op = pp.sb.ql.jOp(Zp),
```

#### 292. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3063` → after: `L3067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3067) · [Before (L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3063)

```diff
-       xx.evx = Ex, (Kx || xx.mvx) && (Hx ? (! function(xx, Ex) {
+       pp.Yzp = op, (Zp || pp.Qzp) && (gp ? (! function(pp, op) {
```

#### 293. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3067-L3068` → after: `L3071-L3072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3071-L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3071-L3072) · [Before (L3067-L3068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3067-L3068)

```diff
-         } = (0, Ux.S)(xx);
-         Ex[0] === Hx[0] && Ex[1] === Hx[1] && Ex[2] === Hx[2] && Ex[3] === Kx || ((0, kx.D)(xx, {
+         } = (0, wp.N)(pp);
+         op[0] === gp[0] && op[1] === gp[1] && op[2] === gp[2] && op[3] === Zp || ((0, Pp.B)(pp, {
```

#### 294. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3072` → after: `L3076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3076) · [Before (L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3072)

```diff
-       }(xx.Rvx, Hx), xx.avx.JQ(!0)) : xx.avx.JQ(!1))
+       }(pp.Rzp, gp), pp.Szp.dF(!0)) : pp.Szp.dF(!1))
```

#### 295. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3074` → after: `L3078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3078) · [Before (L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3074)

```diff
-     KE.prototype.rKx = function(xx) {
+     To.prototype.ZZp = function(pp) {
```

#### 296. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3077` → after: `L3081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3081) · [Before (L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3077)

```diff
-         var Hx = this.oq?.EBx;
+         var gp = this.pL?.gOp;
```

#### 297. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3079-L3099` → after: `L3083-L3103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3083-L3103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3083-L3103) · [Before (L3079-L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3079-L3099)

```diff
-       } else xx.metadata[cE] ? (Mx.h.gC(xx) || this.cKx.rKx(xx, Ex), Mx.h.rKx(this, xx, Ex)) : Ex && this.UHx(xx)
-     }, KE.prototype.rBx = function() {
-       return this.gvx && performance.now() >= this.Vvx
-     }, KE.prototype.vBx = function(xx) {
-       this.Vvx = Math.max(this.Vvx, performance.now() + xx)
-     }, KE.prototype.BBx = function(xx, Ex) {
-       this.Ivx.Up(xx, Ex)
-     }, KE.prototype.kHx = function(xx) {
-       this.YKx.kHx(xx)
-     }, KE.prototype.oBx = function(xx) {}, KE.prototype.fBx = function(xx) {}, KE.prototype.AHx = function(xx) {
-       var Ex = new rx.l(xx[0], xx[1], xx[2]);
-       this.xx.meshes.forEach((xx => {
-         TE(xx) || (xx.position.xKx(Ex), xx.metadata && xx.metadata.Yvx && xx.wKx(), xx.JKx && xx.UKx())
-       })), this.YKx.RKx(this, xx), this.oq?.particles?.bHx(xx, this.Oh.gZ), Mx.h.bHx(this, xx), this.cKx?.bHx(Ex)
-     }, KE.prototype.cBx = function(xx, Ex) {
-       xx && xx.isEnabled() !== Ex && xx.JQ(Ex)
- ... (5 more removed lines; see GitHub link above)
+       } else pp.metadata[Io] ? (Hp.d.vx(pp) || this.aZp.ZZp(pp, op), Hp.d.ZZp(this, pp, op)) : op && this.Wgp(pp)
+     }, To.prototype.zOp = function() {
+       return this.mzp && performance.now() >= this.Wzp
+     }, To.prototype.DOp = function(pp) {
+       this.Wzp = Math.max(this.Wzp, performance.now() + pp)
+     }, To.prototype.aOp = function(pp, op) {
+       this.czp.vl(pp, op)
+     }, To.prototype.Ggp = function(pp) {
+       this.iZp.Ggp(pp)
+     }, To.prototype.BOp = function(pp) {}, To.prototype.IOp = function(pp) {}, To.prototype.vgp = function(pp) {
+       var op = new Tp.j(pp[0], pp[1], pp[2]);
+       this.ip.meshes.forEach((pp => {
+         bo(pp) || (pp.position.Ngp(op), pp.metadata && pp.metadata.rzp && pp.LZp(), pp.uZp && pp.wZp())
+       })), this.iZp.SZp(this, pp), this.pL?.particles?.Sgp(pp, this.sb.Cq), Hp.d.Sgp(this, pp), this.aZp?.Sgp(op)
+     }, To.prototype.lOp = function(pp, op) {
+       pp && pp.isEnabled() !== op && pp.dF(op)
+ ... (5 more added lines; see GitHub link above)
```

#### 298. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3103` → after: `L3107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3107) · [Before (L3103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3103)

```diff
-           ox = this.xx.materials,
+           Dp = this.ip.materials,
```

#### 299. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3106` → after: `L3110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3110) · [Before (L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3106)

```diff
-           xx.LKx ? xx.LKx.forEach((xx => fx.push(xx))) : fx.push(xx)
+           pp.QZp ? pp.QZp.forEach((pp => ap.push(pp))) : ap.push(pp)
```

#### 300. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3114` → after: `L3118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3118) · [Before (L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3114)

```diff
-         var Tx = !!this.oq?.terrain;
+         var Ip = !!this.pL?.terrain;
```

#### 301. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3116` → after: `L3120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3120) · [Before (L3116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3116)

```diff
-           if ((xx.JC() && Px(xx, "disposed mesh in scene"), 0 !== xx.gKx().length) && (!Tx || !xx.metadata?.[vx.d]))
+           if ((pp.Kx() && jp(pp, "disposed mesh in scene"), 0 !== pp.mZp().length) && (!Ip || !pp.metadata?.[zp.c]))
```

#### 302. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3119-L3120` → after: `L3123-L3124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3123-L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3123-L3124) · [Before (L3119-L3120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3119-L3120)

```diff
-             Bx += xx.lD ? xx.lD.length : 1;
-             var Ex = xx.material.LKx || [xx.material];
+             Op += pp.Ey ? pp.Ey.length : 1;
+             var op = pp.material.QZp || [pp.material];
```

#### 303. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3130` → after: `L3134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3134) · [Before (L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3130)

```diff
-             (xx.material === Ex && (Hx = !0), xx.material) && ((xx.material.LKx || [xx.material]).includes(Ex) && (Hx = !0))
+             (pp.material === op && (gp = !0), pp.material) && ((pp.material.QZp || [pp.material]).includes(op) && (gp = !0))
```

#### 304. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3148` → after: `L3152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3152) · [Before (L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3148)

```diff
-     }, KE.prototype.PBx = function() {
+     }, To.prototype.COp = function() {
```

#### 305. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3150` → after: `L3154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3154) · [Before (L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3150)

```diff
-       for (var Ex in this.xx.meshes.forEach((Ex => {
+       for (var op in this.ip.meshes.forEach((op => {
```

#### 306. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3158` → after: `L3162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3162) · [Before (L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3158)

```diff
-   43066: (xx, Ex, Hx) => {
+   44001: (pp, op, gp) => {
```

#### 307. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3170-L3171` → after: `L3174-L3175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3174-L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3174-L3175) · [Before (L3170-L3171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3170-L3171)

```diff
-         Qp: rx,
-         YL: Math.atan2(-Hx, vx)
+         al: Tp,
+         mw: Math.atan2(-gp, zp)
```

#### 308. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3175-L3176` → after: `L3179-L3180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3179-L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3179-L3180) · [Before (L3175-L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3175-L3176)

```diff
-       e: () => Kx,
-       h: () => rx
+       c: () => Zp,
+       g: () => Tp
```

#### 309. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3179` → after: `L3183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3183) · [Before (L3179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3179)

```diff
-   42932: (xx, Ex, Hx) => {
+   43849: (pp, op, gp) => {
```

#### 310. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3186-L3189` → after: `L3191-L3193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3191-L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3191-L3193) · [Before (L3186-L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3186-L3189)

```diff
-       f: () => Bx,
-       g: () => rx,
-       i: () => ox,
-       k: () => Kx
+       h: () => Tp,
+       j: () => Dp,
+       m: () => Zp
```

#### 311. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3197` → after: `L3201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3201) · [Before (L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3197)

```diff
-         this.hash = {}, this.version = 0, this.tBx = null
+         this.hash = {}, this.version = 0, this.JOp = null
```

#### 312. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3199` → after: `L3203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3203) · [Before (L3199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3199)

```diff
-       Zrx() {
+       iTp() {
```

#### 313. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3204` → after: `L3208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3208) · [Before (L3204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3204)

```diff
-         return Kx && Kx.i === xx && Kx.j === Ex && Kx.k === Hx ? Kx : null
+         return Zp && Zp.i === pp && Zp.j === op && Zp.k === gp ? Zp : null
```

#### 314. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3206` → after: `L3210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3210) · [Before (L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3206)

```diff
-       bBx() {
+       LOp() {
```

#### 315. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3211` → after: `L3215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3215) · [Before (L3211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3211)

```diff
-         this.hash[rx(xx, Ex, Hx)] = Kx, this.version++, this.tBx && this.tBx(xx, Ex, Hx)
+         this.hash[Tp(pp, op, gp)] = Zp, this.version++, this.JOp && this.JOp(pp, op, gp)
```

#### 316. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3213` → after: `L3217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3217) · [Before (L3213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3213)

```diff
-       QBx() {
+       MOp() {
```

#### 317. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3217` → after: `L3221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3221) · [Before (L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3217)

```diff
-         this.Zrx(xx, Ex, Hx) && (delete this.hash[rx(xx, Ex, Hx)], this.version++, this.tBx && this.tBx(xx, Ex, Hx))
+         this.iTp(pp, op, gp) && (delete this.hash[Tp(pp, op, gp)], this.version++, this.JOp && this.JOp(pp, op, gp))
```

#### 318. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3222` → after: `L3226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3226) · [Before (L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3222)

```diff
-         this.np = [], this.hash = {}
+         this.Bl = [], this.hash = {}
```

#### 319. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3225` → after: `L3229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3229) · [Before (L3225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3225)

```diff
-         this.np.forEach(xx, Ex)
+         this.Bl.forEach(pp, op)
```

#### 320. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3228` → after: `L3232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3232) · [Before (L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3228)

```diff
-         var Kx = this.nBx(xx, Ex, Hx);
+         var Zp = this.nOp(pp, op, gp);
```

#### 321. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3231` → after: `L3235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3235) · [Before (L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3231)

```diff
-       nBx(xx, Ex, Hx) {
+       nOp(pp, op, gp) {
```

#### 322. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3239` → after: `L3243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3243) · [Before (L3239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3239)

```diff
-           Kx ? this.np.unshift(Bx) : this.np.push(Bx), this.hash[vx] = Bx
+           Zp ? this.Bl.unshift(Op) : this.Bl.push(Op), this.hash[zp] = Op
```

#### 323. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3242-L3244` → after: `L3246-L3248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3246-L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3246-L3248) · [Before (L3242-L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3242-L3244)

```diff
-       wBx(xx) {
-         var Ex = this.np[xx];
-         delete this.hash[Ex[3]], this.np.splice(xx, 1)
+       XOp(pp) {
+         var op = this.Bl[pp];
+         delete this.hash[op[3]], this.Bl.splice(pp, 1)
```

#### 324. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3248-L3249` → after: `L3252-L3253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3252-L3253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3252-L3253) · [Before (L3248-L3249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3248-L3249)

```diff
-           var Kx = this.nBx(xx, Ex, Hx),
-             rx = this.np.indexOf(Kx);
+           var Zp = this.nOp(pp, op, gp),
+             Tp = this.Bl.indexOf(Zp);
```

#### 325. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3251` → after: `L3255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3255) · [Before (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3251)

```diff
-           delete this.hash[Kx[3]], this.np.splice(rx, 1)
+           delete this.hash[Zp[3]], this.Bl.splice(Tp, 1)
```

#### 326. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3255` → after: `L3259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3259) · [Before (L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3255)

```diff
-         return this.np.length
+         return this.Bl.length
```

#### 327. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3257-L3258` → after: `L3261-L3262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3261-L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3261-L3262) · [Before (L3257-L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3257-L3258)

```diff
-       kp() {
-         return 0 === this.np.length
+       isEmpty() {
+         return 0 === this.Bl.length
```

#### 328. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3261` → after: `L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3265) · [Before (L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3261)

```diff
-         this.np = [], this.hash = {}
+         this.Bl = [], this.hash = {}
```

#### 329. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3264` → after: `L3268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3268) · [Before (L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3264)

```diff
-         var xx = this.np.pop();
+         var pp = this.Bl.pop();
```

#### 330. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3268` → after: `L3272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3272) · [Before (L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3268)

```diff
-         for (var Ex in this.np = xx.np.slice(), this.hash = {}, xx.hash) this.hash[Ex] = xx.hash[Ex]
+         for (var op in this.Bl = pp.Bl.slice(), this.hash = {}, pp.hash) this.hash[op] = pp.hash[op]
```

#### 331. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3270` → after: `L3274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3274) · [Before (L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3270)

```diff
-       DBx(xx) {
+       mOp(pp) {
```

#### 332. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3277` → after: `L3281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3281) · [Before (L3277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3277)

```diff
-         }(this.np, xx, Ex)
+         }(this.Bl, pp, op)
```

#### 333. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3293-L3294` → after: `L3297-L3298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3297-L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3297-L3298) · [Before (L3293-L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3293-L3294)

```diff
-             var vx = `${Ex}: ${(ox/xx).toFixed(2)}ms  --  `;
-             vx += Object.keys(Kx).map((xx => Hx && Kx[xx] / ox < .05 ? "" : `${xx}: ${(Kx[xx]/Bx).toFixed(2)}ms`)).join("  "), console.log(vx + `    (avg over ${xx} runs)`), Kx = {}, Bx = ox = 0
+             var zp = `${op}: ${(Dp/pp).toFixed(2)}ms  --  `;
+             zp += Object.keys(Zp).map((pp => gp && Zp[pp] / Dp < .05 ? "" : `${pp}: ${(Zp[pp]/Op).toFixed(2)}ms`)).join("  "), console.log(zp + `    (avg over ${pp} runs)`), Zp = {}, Op = Dp = 0
```

#### 334. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3303` → after: `L3307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3307) · [Before (L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3303)

```diff
-   42793: (xx, Ex, Hx) => {
+   38111: (pp, op, gp) => {
```

#### 335. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3305-L3306` → after: `L3309-L3310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3309-L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3309-L3310) · [Before (L3305-L3306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3305-L3306)

```diff
-       b: () => fx,
-       c: () => ox
+       d: () => Cp,
+       g: () => qp
```

#### 336. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3308-L3312` → after: `L3312-L3316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3312-L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3312-L3316) · [Before (L3308-L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3308-L3312)

```diff
-     var Kx = Hx(142);
-     const rx = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
-     let vx = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       Bx = rx;
-     new Map, new Map, new Map;
+     gp(38115);
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(64),
+       Op = gp(38088);
```

#### 337. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3314-L3316` → after: `L3318-L3319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3318-L3319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3318-L3319) · [Before (L3314-L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3314-L3316)

```diff
-     function ox(xx) {
-       var Ex;
-       return null !== (Ex = (0, Kx.b)(vx, xx)) && void 0 !== Ex ? Ex : null
+     function Dp(pp, op) {
+       return Math.max(1, Math.round(pp * op))
```

#### 338. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3319-L3321` → after: `L3322-L3397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3322-L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3322-L3397) · [Before (L3319-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3319-L3321)

```diff
-     function fx(xx) {
-       var Ex;
-       return null !== (Ex = (0, Kx.b)(Bx, xx)) && void 0 !== Ex ? Ex : null
+     function ap(pp, op) {
+       const gp = op * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
+         Zp = function(pp, op) {
+           if (pp.lines) return Dp(pp.lineThickness, op) % 2;
+           if (pp.dot) return Dp(pp.dotSize, op) % 2;
+           return Bp(pp, op) % 2
+         }(pp, op),
+         Tp = Ip(pp.lineThickness * gp, Zp),
+         zp = Dp(pp.lineLength, gp),
+         Op = Math.round(pp.gap * gp),
+         ap = pp.outline > 0 ? Dp(pp.outline, gp) : 0,
+         bp = [];
+       if (pp.lines && (bp.push({
+           x: Tp + Op,
+           y: 0,
+           w: zp,
+ ... (60 more added lines; see GitHub link above)
```

#### 339. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3323-L3326` → after: `L3399-L3401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3399-L3401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3399-L3401) · [Before (L3323-L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3323-L3326)

```diff
-   },
-   42675: (xx, Ex, Hx) => {
-     function Kx(xx) {
-       return "CubeBlock" === xx || "SlabBlock" === xx || "StairsBlock" === xx
+ 
+     function Bp(pp, op) {
+       return Math.round(pp.circleRadius * op * 2 + Dp(pp.circleThickness, op))
```

#### 340. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3329-L3330` → after: `L3404-L3405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3404-L3405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3404-L3405) · [Before (L3329-L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3329-L3330)

```diff
-     function rx(xx) {
-       return Kx(xx) || "TwoDBlock" === xx
+     function Ip(pp, op) {
+       return Math.max(2 - op, 2 * Math.round((pp - op) / 2) + op)
```

#### 341. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3358` → after: `L3409-L3416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3409-L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3409-L3416) · [Before (L3358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3358)

```diff
-       return new Kx.e(xx / 255, Ex / 255, Hx / 255)
+       const Zp = 2 * gp >= op - 1;
+       return {
+         x: pp,
+         y: pp,
+         size: op,
+         border: Math.min(gp, Math.floor(op / 2)),
+         filled: Zp
+       }
```

#### 342. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3361-L3362` → after: `L3421-L3422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3421-L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3421-L3422) · [Before (L3361-L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3361-L3362)

```diff
-     function Bx(xx, Ex, Hx, rx) {
-       return new Kx.h(xx / 255, Ex / 255, Hx / 255, rx)
+     function qp(pp, op) {
+       return pp && op ? `scale(${jp})` : "scale(1)"
```

#### 343. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3366` → after: `L3426-L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3426-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3426-L3445) · [Before (L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3366)

```diff
-       return vx(xx[0], xx[1], xx[2])
+       return "classic" === pp.settings.style ? (0, bp.jsx)(rp, {
+         ...pp
+       }) : (0, bp.jsx)(Ap, {
+         ...pp
+       })
+     }
+     const ip = .125;
+ 
+     function Up(pp, op) {
+       const gp = {};
+       if (pp.color !== Op.f.color && (gp.color = (0, Op.m)(pp.color)), pp.opacity !== Op.f.opacity && (gp.opacity = pp.opacity / 100), pp.outline !== Op.f.outline || pp.outlineColor !== Op.f.outlineColor) {
+         const op = pp.outline,
+           Zp = (0, Op.m)(pp.outlineColor);
+         gp.textShadow = op > 0 ? `-${op}px 0 ${Zp}, 0 ${op}px ${Zp}, ${op}px 0 ${Zp}, 0 -${op}px ${Zp}` : "none"
+       }
+       if (pp.size !== Op.f.size) {
+ ... (4 more added lines; see GitHub link above)
```

#### 344. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3370` → after: `L3449-L3469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3449-L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3449-L3469) · [Before (L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3370)

```diff
-       return Bx(xx[0], xx[1], xx[2], xx[3])
+       let {
+         settings: op,
+         touch: gp,
+         inPreview: Zp,
+         inEditor: zp,
+         pressed: Op = !1,
+         pressRef: Dp
+       } = pp;
+       return (0, bp.jsx)("div", {
+         className: Tp()("Crosshair", {
+           Touch: gp,
+           CrosshairInPreview: Zp,
+           CrosshairInEditor: zp || Zp
+         }),
+         ref: Dp,
+         style: {
+ ... (5 more added lines; see GitHub link above)
```

#### 345. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3374-L3375` → after: `L3473-L3482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3473-L3482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3473-L3482) · [Before (L3374-L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3374-L3375)

```diff
-       const Hx = xx.gZ;
-       Ex.worldOffset.x = -Hx[0], Ex.worldOffset.y = -Hx[1], Ex.worldOffset.z = -Hx[2]
+       return pp / op + "px"
+     }
+ 
+     function Vp(pp, op, gp, Zp) {
+       return {
+         ...Rp(pp, op, gp),
+         width: dp(pp.w, gp),
+         height: dp(pp.h, gp),
+         background: Zp
+       }
```

#### 346. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3379` → after: `L3486-L3494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3486-L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3486-L3494) · [Before (L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3379)

```diff
-       xx.minEmitBox.x = Ex[0], xx.minEmitBox.y = Ex[1], xx.minEmitBox.z = Ex[2], xx.maxEmitBox.x = Hx[0], xx.maxEmitBox.y = Hx[1], xx.maxEmitBox.z = Hx[2]
+       return {
+         left: dp(pp.x, op),
+         top: dp(pp.y, op),
+         width: dp(pp.size, op),
+         height: dp(pp.size, op),
+         borderWidth: dp(pp.border, op),
+         borderColor: gp,
+         background: pp.filled ? gp : void 0
+       }
```

#### 347. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3381-L3417` → after: `L3496-L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3496-L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3496-L3501) · [Before (L3381-L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3381-L3417)

```diff
-   },
-   43136: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => UE,
-       g: () => kE,
-       k: () => hE,
-       o: () => PE,
-       s: () => XE,
-       v: () => ME,
-       y: () => SE
-     });
-     var Kx = Hx(12047),
-       rx = Hx(12151),
-       vx = Hx(43160);
-     const Bx = (0, rx.g)("Placed Water", 1),
-       ox = Kx.h.Water.id,
- ... (21 more removed lines; see GitHub link above)
+     const Sp = {
+       left: [-1, 0],
+       right: [1, 0],
+       up: [0, -1],
+       down: [0, 1]
+     };
```

#### 348. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3419-L3421` → after: `L3503-L3508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3503-L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3503-L3508) · [Before (L3419-L3421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3419-L3421)

```diff
-     function hx(xx) {
-       var Ex;
-       return null !== xx && (null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta.rootId) === ox
+     function Rp(pp, op, gp) {
+       const [Zp, Tp] = pp.arm ? Sp[pp.arm] : [0, 0], zp = Math.round(op * gp);
+       return {
+         left: dp(pp.x + Zp * zp, gp),
+         top: dp(pp.y + Tp * zp, gp)
+       }
```

#### 349. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3424-L3428` → after: `L3511-L3516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3511-L3516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3511-L3516) · [Before (L3424-L3428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3424-L3428)

```diff
-     function Px(xx, Ex, Hx, Kx, rx) {
-       return px.some((vx => {
-         let [Bx, ox, fx] = vx;
-         return rx(xx(Ex + Bx, Hx + ox, Kx + fx))
-       }))
+     function Fp(pp) {
+       return pp.arm ? {
+         "data-arm": pp.arm,
+         "data-x": pp.x,
+         "data-y": pp.y
+       } : {}
```

#### 350. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3432` → after: `L3520-L3629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3520-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3520-L3629) · [Before (L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3432)

```diff
-       return null !== xx && Tx.has(xx)
+       let {
+         settings: op,
+         inPreview: gp,
+         inEditor: Zp,
+         pressed: Dp = !1,
+         spread: Bp,
+         spreadRef: Ip
+       } = pp;
+       const lp = (0, zp.useRef)(null),
+         {
+           box: qp,
+           dpr: Cp
+         } = function(pp) {
+           const [op, gp] = (0, zp.useState)({
+             box: {
+               left: 0,
+ ... (94 more added lines; see GitHub link above)
```

#### 351. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3434-L3461` → after: `L3631-L3645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3631-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3631-L3645) · [Before (L3434-L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3434-L3461)

```diff
-     var jx = Hx(43242),
-       Yx = Hx(873),
-       Sx = Hx(468),
-       dx = Hx(444),
-       Gx = Hx(41257),
-       ux = Hx(12135),
-       ax = (Hx(39928), Hx(5607)),
-       Rx = Hx(43140),
-       tx = Hx(43191),
-       Ax = Hx(43146),
-       bx = Hx(43110),
-       Qx = Hx(480),
-       nx = Hx.n(Qx),
-       wx = Hx(3118),
-       Dx = Hx(43091),
-       Fx = Hx(12032),
- ... (12 more removed lines; see GitHub link above)
+   },
+   38132: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Ip,
+       g: () => ip,
+       j: () => Cp
+     });
+     var Zp = gp(38088);
+     const Tp = "XH1-",
+       zp = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
+       Op = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
+       Dp = ["color", "outlineColor"],
+       ap = 1 + 3 * Dp.length + Op.length + 1,
+       Bp = Math.ceil(8 * ap / Math.log2(62)),
+       Ip = Tp.length + Bp;
```

#### 352. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3464-L3468` → after: `L3648-L3650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3648-L3650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3648-L3650) · [Before (L3464-L3468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3464-L3468)

```diff
-       var Ex;
-       xx.mKx("aOpacity", 1), xx.kKx.aOpacity = 1, xx.material && (Ex = xx.material, (0, Mx.d)(Ex, (xx => {
-         const Ex = (0, ex.S)(xx);
-         Ex && (0, Jx.e)(Ex, !0)
-       })))
+       let op = 90;
+       for (const gp of pp) op = 31 * op + gp & 255;
+       return op
```

#### 353. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3470-L3495` → after: `L3652-L3653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3652-L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3652-L3653) · [Before (L3470-L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3470-L3495)

```diff
-     new Set;
-     var Lx = Hx(43182);
-     Hx(43250);
-     const Ox = [4, 5, 0, 1, 2, 3],
-       Wx = [5, 4, 0, 1, 2, 3];
-     var ix = Hx(42765),
-       zx = Hx(42756),
-       Nx = Hx(42723),
-       Cx = Hx(43069);
-     const sx = {
-       opaque: 1,
-       emissive: 2,
-       vegetation: 4,
-       dirt: 8,
-       sand: 16,
-       rock: 32,
- ... (10 more removed lines; see GitHub link above)
+     const bp = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
+       jp = BigInt(bp.length);
```

#### 354. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3498` → after: `L3656-L3665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3656-L3665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3656-L3665) · [Before (L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3498)

```diff
-       return EE(xx) + 4 * EE(Ex)
+       let gp = 0n;
+       for (const Tp of pp) {
+         const pp = bp.indexOf(Tp);
+         if (pp < 0) return null;
+         gp = gp * jp + BigInt(pp)
+       }
+       if (gp >> BigInt(8 * op) !== 0n) return null;
+       const Zp = [];
+       for (let Tp = 0; Tp < op; Tp++) Zp.unshift(Number(0xffn & gp)), gp >>= 8n;
+       return Zp
```

#### 355. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3502` → after: `L3669-L3691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3669-L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3669-L3691) · [Before (L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3502)

```diff
-       return (Math.round(xx / (Math.PI / 2)) % 4 + 4) % 4
+       let op = "shapes" === pp.style ? 1 : 0;
+       zp.forEach(((gp, Zp) => {
+         pp[gp] && (op |= 1 << Zp + 1)
+       }));
+       const gp = [op];
+       for (const Tp of Dp) {
+         const op = (0, Zp.j)(Tp, pp[Tp]);
+         gp.push(op >> 16 & 255, op >> 8 & 255, 255 & op)
+       }
+       for (const Tp of Op) {
+         const {
+           min: op,
+           step: zp
+         } = Zp.e[Tp];
+         gp.push(Math.round(((0, Zp.j)(Tp, pp[Tp]) - op) / zp))
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 356. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3517-L3555` → after: `L3695-L3697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3695-L3697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3695-L3697) · [Before (L3517-L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3517-L3555)

```diff
-       var Ex;
-       Vx.l.ap("localBlockMined");
-       const Hx = (0, BE.d)(),
-         rx = Hx.xG(xx[0], xx[1], xx[2]);
-       SE(rx, !0);
-       const Bx = Hx.getMetaInfo(rx).rootId,
-         Tx = null === (Ex = Kx.h[Bx].solid) || void 0 === Ex || Ex,
-         px = yx.e.getUniqueColoursForParticleSystem(xx);
-       yx.h.emit(50, {
-         ...(0, fE.e)(xx, Kx.h[rx].sj, .05, .95),
-         minEmitPower: Tx ? 15 : 0,
-         maxEmitPower: Tx ? 60 : 0,
-         colorGradients: px.map((xx => ({
-           color: xx
-         })))
-       });
- ... (23 more removed lines; see GitHub link above)
+       for (const op of pp.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Bp}})`, "gi"))) {
+         const pp = Up(qp(op[1], ap));
+         if (pp) return pp
```

#### 357. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3557-L3565` → after: `L3699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3699) · [Before (L3557-L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3557-L3565)

```diff
-       Hx.Sh(xx[0], xx[1], xx[2], Yx), (0, cE.f)(xx[0], xx[1], xx[2]), Hx.client.triggerGameCallback("onPlayerChangeBlock", (0, BE.e)().gM, xx[0], xx[1], xx[2], (0, Kx.e)(rx), "Air")
-     }
-     let PE;
-     const ZE = ["length", 0, 3, 2, 1, 154, 7, !1, 5, 6, 4, "a", 233, 8, 16, "b", "KASipS", "8", 512, "012345", 15, 78, 188, 153, 60, "e", "c", 204, 169, 1023, 63, 128, 12, 130, 255, 122, 212, 132, 32, 45, 24, 18, 10, 19, 64, 65535, 50, "=", 27, ";", "d", " ", 167];
- 
-     function jE() {}
- 
-     function YE() {
-       YE = function() {}
+       return null
```

#### 358. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3568-L3582` → after: `L3702-L4221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3702-L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L3702-L4221) · [Before (L3568-L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3568-L3582)

```diff
-     function SE(xx, Ex) {
-       const Hx = (0, Fx.i)((0, jx.e)(xx, Ex));
-       Xx.e.play(Hx, 1)
-     }
-     "VhPqRs" in jE && function(...xx) {
-       YE(xx[ZE[0]] = ZE[1], xx[ZE[11]] = function(...Ex) {
-         return YE(Ex[ZE[0]] = ZE[2], Ex[ZE[2]] = {}), Ex[ZE[3]].length !== Ex[ZE[1]].length + Ex[ZE[4]].length ? ZE[7] : xx[ZE[5]](Ex[ZE[1]], Ex[ZE[4]], Ex[ZE[3]], ZE[1], ZE[1], ZE[1], Ex[ZE[2]])
-       }, xx[ZE[5]] = function(...Ex) {
-         return YE(Ex[ZE[0]] = ZE[6], Ex[ZE[6]] = ZE[7]), Ex[ZE[8]] >= Ex[ZE[3]].length || (void 0 !== Ex[ZE[9]]["" + Ex[ZE[2]] + Ex[ZE[10]] + Ex[ZE[8]]] ? Ex[ZE[9]]["" + Ex[ZE[2]] + Ex[ZE[10]] + Ex[ZE[8]]] : (Ex[ZE[3]][Ex[ZE[8]]] === Ex[ZE[1]][Ex[ZE[2]]] && Ex[ZE[3]][Ex[ZE[8]]] = … [truncated]
-       }, console.log(xx[ZE[11]]))
-     }(), ((...xx) => {
-       xx[ZE[0]] = ZE[1], "XSaolFy" in jE && function(...xx) {
-         xx[ZE[0]] = ZE[1]
-       }(), YE(xx[-ZE[46]] = ZE[1], PE = () => {
-         if (xx[-ZE[46]]++, xx[-ZE[46]] === ZE[8]) {
+     function Up(pp) {
+       if (!pp || pp.length !== ap || lp(pp.slice(0, -1)) !== pp[pp.length - 1]) return null;
+       const op = pp[0],
+         gp = {
+           ...Zp.f,
+           style: 1 & op ? "shapes" : "classic"
+         };
+       zp.forEach(((pp, Zp) => {
+         gp[pp] = 0 !== (op & 1 << Zp + 1)
+       }));
+       let Tp = 1;
+       for (const Zp of Dp) gp[Zp] = pp[Tp] << 16 | pp[Tp + 1] << 8 | pp[Tp + 2], Tp += 3;
+       for (const zp of Op) {
+         const {
+           min: op,
+           step: Op
+ ... (504 more added lines; see GitHub link above)
```

#### 359. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3584` → after: `L4223-L4235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4223-L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4223-L4235) · [Before (L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3584)

```diff
-             xx[ZE[0]] = ZE[1]
+             var op;
+             ro(pp[io[2]] = io[1], op = function(...pp) {
+               ro(pp[io[2]] = io[3], this.capacity = pp[io[1]], this.length = io[1], this.map = {}, this.head = io[0], this.tail = io[0])
+             }, op.prototype.get = function(...pp) {
+               var op;
+               return ro(pp[io[2]] = io[3], op = this.map[pp[io[1]]]), op ? (this.remove(op), this.insert(op.key, op.val), op.val) : -io[3]
+             }, op.prototype.put = function(pp, op) {
+               this.map[pp] ? (this.remove(this.map[pp]), this.insert(pp, op)) : this.length === this.capacity ? (this.remove(this.head), this.insert(pp, op)) : (this.insert(pp, op), this.length++)
+             }, op.prototype.remove = function(...pp) {
+               ro(pp[io[2]] = io[3], pp[io[10]] = pp[io[1]].prev, pp[io[9]] = pp[io[1]].next), pp[io[9]] && (pp[io[9]].prev = pp[io[10]]), pp[io[10]] && (pp[io[10]].next = pp[io[9]]), this.head === pp[io[1]] && (this.head = pp[io[9]]), this.tail === pp[io[1]] && (this.tail = pp[io … [truncated]
+             }, op.prototype.insert = function(...pp) {
+               ro(pp[io[2]] = io[4], pp[io[10]] = new List(pp[io[1]], pp[io[3]]), this.tail ? (this.tail.next = pp[io[10]], pp[io[10]].prev = this.tail, this.tail = pp[io[10]]) : (this.tail = pp[io[10]], this.head = pp[io[10]]), this.map[pp[io[1]]] = pp[io[10]])
+             }, console.log(op))
```

#### 360. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3586` → after: `L4237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4237) · [Before (L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3586)

```diff
-           return "F6tDdPQ" in jE && Ex(), xx[-ZE[46]] = ZE[1], "es"
+           return "Dsh6ht" in Uo && gp(), pp = io[1], "es"
```

#### 361. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3589` → after: `L4240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4240) · [Before (L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3589)

```diff
-       })
+       }
```

#### 362. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3593` → after: `L4244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4244) · [Before (L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3593)

```diff
-       (0, BE.e)().qh && (xx.mKx("aShaderPackItem", 4), xx.kKx.aShaderPackItem = oE.o.FromArray(Ex))
+       (0, Do.g)().jb && (pp.xZp("aShaderPackItem", 4), pp.PZp.aShaderPackItem = ao.l.FromArray(op))
```

#### 363. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3605` → after: `L4256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4256) · [Before (L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3605)

```diff
-         ...Ax.b,
+         ...Fp.e,
```

#### 364. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3616-L3619` → after: `L4267-L4270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4267-L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4267-L4270) · [Before (L3616-L3619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3616-L3619)

```diff
-       const rx = (0, BE.e)();
-       Hx && (Ex.sideOrientation = HE.b.ClockWiseSideOrientation);
-       const vx = rx.Op.YC,
-         Bx = rx.qh ? {
+       const Tp = (0, Do.g)();
+       gp && (op.sideOrientation = Zo.e.ClockWiseSideOrientation);
+       const zp = Tp.sl.fY,
+         Op = Tp.jb ? {
```

#### 365. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3630` → after: `L4281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4281) · [Before (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3630)

```diff
-       }), vx.setPickableForType(xx, !1), rx.Op.yvx(Ex), xx
+       }), zp.setPickableForType(pp, !1), Tp.sl.wzp(op), pp
```

#### 366. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3640` → after: `L4291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4291) · [Before (L3640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3640)

```diff
-       const vx = (0, TE.l)(Ex, Hx),
+       const zp = (0, bo.j)(op, gp),
```

#### 367. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3644` → after: `L4295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4295) · [Before (L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3644)

```diff
-       return rx && (Bx.color = (0, Nx.n)(vx.positions.length / 3, Nx.b)), (0, KE.h)((0, BE.e)().Op, xx, {
+       return Tp && (Op.color = (0, Kp.g)(zp.positions.length / 3, Kp.b)), (0, To.h)((0, Do.g)().sl, pp, {
```

#### 368. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3652` → after: `L4303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4303) · [Before (L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3652)

```diff
-       }, (() => new oE.o(0, 1 - tx.c, 1, tx.c)));
+       }, (() => new ao.l(0, 1 - Rp.e, 1, Rp.e)));
```

#### 369. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3655` → after: `L4306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4306) · [Before (L3655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3655)

```diff
-       return !xx || "object" !== typeof xx || Array.isArray(xx) ? null : "animTextures" in xx ? xx : null
+       return !pp || "object" !== typeof pp || Array.isArray(pp) ? null : "animTextures" in pp ? pp : null
```

#### 370. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3660-L3663` → after: `L4311-L4314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4311-L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4311-L4314) · [Before (L3660-L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3660-L3663)

```diff
-       const Kx = `cuboidBlock|${Hx.name}|${Ex.key}|${(0,Cx.i)(xx)}`;
-       if ((0, BE.e)().Op.YC.hasType(Kx)) return Kx;
-       const rx = bE(Kx, Ex, nE, (0, TE.r)(Ex, QE));
-       return rx.material = Hx, (0, kx.c)(rx), rx.JQ(!1), rx.KJ = !1, DE.set(Kx, rx), tE(Kx, rx, xx, AE)
+       const Zp = `cuboidBlock|${gp.name}|${op.key}|${(0,Np.i)(pp)}`;
+       if ((0, Do.g)().sl.fY.hasType(Zp)) return Zp;
+       const Tp = Jo(Zp, op, ko, (0, bo.o)(op, Lo));
+       return Tp.material = gp, (0, Pp.c)(Tp), Tp.dF(!1), Tp.rG = !1, no.set(Zp, Tp), yo(Zp, Tp, pp, so)
```

#### 371. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3671` → after: `L4322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4322) · [Before (L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3671)

```diff
-       return Array.isArray(xx) ? oE.l.FromArray(xx) : new oE.l(xx, xx, xx)
+       return Array.isArray(pp) ? ao.j.FromArray(pp) : new ao.j(pp, pp, pp)
```

#### 372. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3676-L3677` → after: `L4327-L4328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4327-L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4327-L4328) · [Before (L3676-L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3676-L3677)

```diff
-         this.bakeInScaling = void 0, this.name = void 0, this.xx = void 0, this.weight = void 0, this.heldItemScale = void 0, this.heldItemGlb = void 0, this.stackable = void 0, this.textureInfo = void 0, this.itemTexture = void 0, this.solid = void 0, this.droppedMeshOffset = vo … [truncated]
-         const ox = (0, BE.d)().Xp.metadatas[xx];
+         this.bakeInScaling = void 0, this.name = void 0, this.ip = void 0, this.weight = void 0, this.heldItemScale = void 0, this.heldItemGlb = void 0, this.stackable = void 0, this.textureInfo = void 0, this.itemTexture = void 0, this.solid = void 0, this.droppedMeshOffset = vo … [truncated]
+         const Dp = (0, Do.e)().ql.metadatas[pp];
```

#### 373. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3679` → after: `L4330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4330) · [Before (L3679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3679)

```diff
-         this.bakeInScaling = 1, this.name = xx, this.xx = Ex, this.weight = null !== (Hx = ox.weight) && void 0 !== Hx ? Hx : 1, this.heldItemScale = null !== (Kx = ox.heldItemScale) && void 0 !== Kx ? Kx : 1, this.stackable = null === (rx = ox.stackable) || void 0 === rx || rx,  … [truncated]
+         this.bakeInScaling = 1, this.name = pp, this.ip = op, this.weight = null !== (gp = Dp.weight) && void 0 !== gp ? gp : 1, this.heldItemScale = null !== (Zp = Dp.heldItemScale) && void 0 !== Zp ? Zp : 1, this.stackable = null === (Tp = Dp.stackable) || void 0 === Tp || Tp,  … [truncated]
```

#### 374. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3681-L3682` → after: `L4332-L4333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4332-L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4332-L4333) · [Before (L3681-L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3681-L3682)

```diff
-           type: Ux.e.ITEM
-         }, this.modelSource = ax.d.getModel(this.modelDefault.name, Ux.e.ITEM), this.displayName = xx
+           type: wp.d.ITEM
+         }, this.modelSource = vp.c.getModel(this.modelDefault.name, wp.d.ITEM), this.displayName = pp
```

#### 375. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3709-L3711` → after: `L4360-L4362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4360-L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4360-L4362) · [Before (L3709-L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3709-L3711)

```diff
-           const vx = `item|${xx}|${Ex}|${Hx.uniqueId}`;
-           Hx.material || console.error(`${xx} thin base has no material`);
-           const Bx = Hx.clone(`${xx}ThinBase|${Ex}`, null);
+           const zp = `item|${pp}|${op}|${gp.uniqueId}`;
+           gp.material || console.error(`${pp} thin base has no material`);
+           const Op = gp.clone(`${pp}ThinBase|${op}`, null);
```

#### 376. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3718` → after: `L4369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4369) · [Before (L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3718)

```diff
-         const Kx = (0, BE.e)().Op.YC,
+         const Zp = (0, Do.g)().sl.fY,
```

#### 377. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3720` → after: `L4371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4371) · [Before (L3720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3720)

```diff
-         if (Kx.set(rx, "aLightLevels", rE.d), Kx.set(rx, "aOpacity", 1), (0, BE.e)().qh) {
+         if (Zp.set(Tp, "aLightLevels", zo.c), Zp.set(Tp, "aOpacity", 1), (0, Do.g)().jb) {
```

#### 378. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3726` → after: `L4377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4377) · [Before (L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3726)

```diff
-       FBx() {
+       WOp() {
```

#### 379. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3730` → after: `L4381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4381) · [Before (L3730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3730)

```diff
-         return [(Hx = this.FBx() | xx, Kx = (0, bx.d)(Ex), Hx + 65536 * Kx), ...this.shaderPackLocalFrame()];
+         return [(gp = this.WOp() | pp, Zp = (0, Ap.c)(op), gp + 65536 * Zp), ...this.shaderPackLocalFrame()];
```

#### 380. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3734-L3735` → after: `L4385-L4386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4385-L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4385-L4386) · [Before (L3734-L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3734-L3735)

```diff
-         const xx = Kx.h[this.name];
-         if (null === xx || void 0 === xx || !xx.blockModelItem) return [Ix.c / this.bakeInScaling, 0, 0];
+         const pp = Zp.k[this.name];
+         if (null === pp || void 0 === pp || !pp.blockModelItem) return [Wp.e / this.bakeInScaling, 0, 0];
```

#### 381. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3741` → after: `L4392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4392) · [Before (L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3741)

```diff
-         } = (0, Ix.k)((0, Ix.r)(xx));
+         } = (0, Wp.k)((0, Wp.n)(pp));
```

#### 382. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3745` → after: `L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4396) · [Before (L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3745)

```diff
-         (0, BE.e)().qh && (xx.kKx.aShaderPackItem = oE.o.FromArray(this.shaderPackItem(Ex, Hx)))
+         (0, Do.g)().jb && (pp.PZp.aShaderPackItem = ao.l.FromArray(this.shaderPackItem(op, gp)))
```

#### 383. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3754` → after: `L4405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4405) · [Before (L3754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3754)

```diff
-         const Ex = Kx.h[this.name],
+         const op = Zp.k[this.name],
```

#### 384. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3756` → after: `L4407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4407) · [Before (L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3756)

```diff
-         return Hx && Ex.blockModelItem ? Hx * this.bakeInScaling / (0, Ix.g)(Ex) : 0
+         return gp && op.blockModelItem ? gp * this.bakeInScaling / (0, Wp.h)(op) : 0
```

#### 385. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3763-L3765` → after: `L4414-L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4414-L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4414-L4416) · [Before (L3763-L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3763-L3765)

```diff
-         const vx = (0, BE.e)().Op.YC,
-           Bx = null !== (Kx = Dx.i[Ex]) && void 0 !== Kx ? Kx : Dx.i.None;
-         vx.set(xx, "aEnchantmentColour", Bx.r, Bx.g, Bx.b), vx.set(xx, "aEnchantmentSpeed", null !== (rx = Sx.ib[Ex]) && void 0 !== rx ? rx : Sx.ib.None)
+         const zp = (0, Do.g)().sl.fY,
+           Op = null !== (Zp = Lp.p[op]) && void 0 !== Zp ? Zp : Lp.p.None;
+         zp.set(pp, "aEnchantmentColour", Op.r, Op.g, Op.b), zp.set(pp, "aEnchantmentSpeed", null !== (Tp = Up.lb[op]) && void 0 !== Tp ? Tp : Up.lb.None)
```

#### 386. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3773` → after: `L4424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4424) · [Before (L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3773)

```diff
-           Hx.kKx.aEnchantmentColour = null !== (Kx = Dx.i[xx]) && void 0 !== Kx ? Kx : Dx.i.None, Hx.kKx.aEnchantmentSpeed = null !== (rx = Sx.ib[xx]) && void 0 !== rx ? rx : Sx.ib.None, this._markForShaderPack(Hx, pE, xx)
+           gp.PZp.aEnchantmentColour = null !== (Zp = Lp.p[pp]) && void 0 !== Zp ? Zp : Lp.p.None, gp.PZp.aEnchantmentSpeed = null !== (Tp = Up.lb[pp]) && void 0 !== Tp ? Tp : Up.lb.None, this._markForShaderPack(gp, jo, pp)
```

#### 387. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3783-L3784` → after: `L4434-L4435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4434-L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4434-L4435) · [Before (L3783-L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3783-L3784)

```diff
-           const Hx = (0, KE.j)((0, BE.e)().Op, `${this.name}AbstractMeshParent${this._meshCounter++}`);
-           return Hx.mp = qE(xx), this._attachNewMeshInstanceToParent(Hx, Ex), Hx
+           const gp = (0, To.i)((0, Do.g)().sl, `${this.name}AbstractMeshParent${this._meshCounter++}`);
+           return gp.Al = Wo(pp), this._attachNewMeshInstanceToParent(gp, op), gp
```

#### 388. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3787-L3788` → after: `L4438-L4439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4438-L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4438-L4439) · [Before (L3787-L3788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3787-L3788)

```diff
-           const Hx = (0, KE.j)((0, BE.e)().Op, `earlyLoaded${this.name}AbstractMeshParent${this._meshParents.length}`);
-           return Hx.mp = qE(xx), this._sourceMeshLoadFailed || this._meshParents.push({
+           const gp = (0, To.i)((0, Do.g)().sl, `earlyLoaded${this.name}AbstractMeshParent${this._meshParents.length}`);
+           return gp.Al = Wo(pp), this._sourceMeshLoadFailed || this._meshParents.push({
```

#### 389. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3795` → after: `L4446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4446) · [Before (L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3795)

```diff
-         xx.mKx("aEnchantmentColour", 3), xx.mKx("aEnchantmentSpeed", 1), xx.kKx.aEnchantmentColour = (0, Dx.e)(0, 0, 0), xx.kKx.aEnchantmentSpeed = 0, (0, kx.c)(xx), mx(xx), dE(xx, this.shaderPackItem(0, void 0))
+         pp.xZp("aEnchantmentColour", 3), pp.xZp("aEnchantmentSpeed", 1), pp.PZp.aEnchantmentColour = (0, Lp.g)(0, 0, 0), pp.PZp.aEnchantmentSpeed = 0, (0, Pp.c)(pp), Qp(pp), vo(pp, this.shaderPackItem(0, void 0))
```

#### 390. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3803` → after: `L4454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4454) · [Before (L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3803)

```diff
-           const rx = Kx === Ux.j.BASE64;
+           const Tp = Zp === wp.h.BASE64;
```

#### 391. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3805` → after: `L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4456) · [Before (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3805)

```diff
-             source: rx ? Hx : "",
+             source: Tp ? gp : "",
```

#### 392. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3819` → after: `L4470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4470) · [Before (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3819)

```diff
-             return xx && ax.d.getModelOverride(xx.name) ? Ex(ax.d.getModel(xx.name, xx.type, !0)) : null
+             return pp && vp.c.getModelOverride(pp.name) ? op(vp.c.getModel(pp.name, pp.type, !0)) : null
```

#### 393. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3828` → after: `L4479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4479) · [Before (L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3828)

```diff
-         } = this.modelGlbLoad(Ex), vx = (await (0, lx.c)(Hx, xx, Kx, rx)).meshes.filter((xx => xx.getTotalVertices() > 0));
+         } = this.modelGlbLoad(op), zp = (await (0, cp.d)(gp, pp, Zp, Tp)).meshes.filter((pp => pp.getTotalVertices() > 0));
```

#### 394. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3832-L3833` → after: `L4483-L4484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4483-L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4483-L4484) · [Before (L3832-L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3832-L3833)

```diff
-         const Bx = (0, KE.d)(vx, !Ex, !1);
-         return Bx.name = `${this.name}GlbModel`, Bx.KJ = !1, (0, Nx.i)(Bx, this.bakeInScaling), Bx
+         const Op = (0, To.f)(zp, !op, !1);
+         return Op.name = `${this.name}GlbModel`, Op.rG = !1, (0, Kp.d)(Op, this.bakeInScaling), Op
```

#### 395. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3838` → after: `L4489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4489) · [Before (L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3838)

```diff
-         this.loadModel(this.xx, !!Ex).then((xx => {
+         this.loadModel(this.ip, !!op).then((pp => {
```

#### 396. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3841-L3844` → after: `L4492-L4495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4492-L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4492-L4495) · [Before (L3841-L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3841-L3844)

```diff
-             for (const Ex of xx.material.LKx) Ex.name = `${this.name}ItemMat`;
-           (0, Mx.d)(xx.material, (xx => {
-             (0, ex.I)((0, ex.S)(xx)), (0, ix.c)(xx, (() => {
-               (0, ex.p)((0, ex.S)(xx), Lx.e)
+             for (const op of pp.material.QZp) op.name = `${this.name}ItemMat`;
+           (0, Hp.b)(pp.material, (pp => {
+             (0, xp.x)((0, xp.N)(pp)), (0, ep.e)(pp, (() => {
+               (0, xp.l)((0, xp.N)(pp), Ep.b)
```

#### 397. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3846` → after: `L4497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4497) · [Before (L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3846)

```diff
-           })), xx.JQ(!1), this._registerSourceMeshBuffers(xx), (0, Mx.d)(xx.material, ix.f), this._sourceMesh = xx;
+           })), pp.dF(!1), this._registerSourceMeshBuffers(pp), (0, Hp.b)(pp.material, ep.g), this._sourceMesh = pp;
```

#### 398. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3851` → after: `L4502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4502) · [Before (L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3851)

```diff
-             of this._meshParents) Ex.JC() || this._attachNewMeshInstanceToParent(Ex, Kx);
+             of this._meshParents) op.Kx() || this._attachNewMeshInstanceToParent(op, Zp);
```

#### 399. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3872-L3874` → after: `L4523-L4525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4523-L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4523-L4525) · [Before (L3872-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3872-L3874)

```diff
-           Op: Kx
-         } = (0, BE.e)();
-         Kx.UHx(Hx, !1), (0, vE.p)(Hx, 0, 0, 0), null === Ex || void 0 === Ex || Ex(xx, Hx)
+           sl: Zp
+         } = (0, Do.g)();
+         Zp.Wgp(gp, !1), (0, Oo.q)(gp, 0, 0, 0), null === op || void 0 === op || op(pp, gp)
```

#### 400. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3879-L3880` → after: `L4530-L4531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4530-L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4530-L4531) · [Before (L3879-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3879-L3880)

```diff
-             const Hx = (0, BE.d)(),
-               Kx = Hx.Xp.metadatas;
+             const gp = (0, Do.e)(),
+               Zp = gp.ql.metadatas;
```

#### 401. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3883` → after: `L4534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4534) · [Before (L3883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3883)

```diff
-               for (const Ex in (0, dx.R)(Gx.s)) {
+               for (const op in (0, rp.O)(dp.q)) {
```

#### 402. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3893` → after: `L4544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4544) · [Before (L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3893)

```diff
-             return null !== (Ex = VE.byRoot.get(xx)) && void 0 !== Ex ? Ex : IE
+             return null !== (op = Go.byRoot.get(pp)) && void 0 !== op ? op : wo
```

#### 403. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3905` → after: `L4556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4556) · [Before (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3905)

```diff
-         const Hx = (0, BE.d)().Xp.metadatas[xx];
+         const gp = (0, Do.e)().ql.metadatas[pp];
```

#### 404. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3908` → after: `L4559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4559) · [Before (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3908)

```diff
-       FBx() {
+       WOp() {
```

#### 405. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3910` → after: `L4561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4561) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3910)

```diff
-         return null !== (xx = (0, BE.e)().Xp.qBx(this.id)) && void 0 !== xx ? xx : 0
+         return null !== (pp = (0, Do.g)().ql.GOp(this.id)) && void 0 !== pp ? pp : 0
```

#### 406. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3915-L3916` → after: `L4566-L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4566-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4566-L4567) · [Before (L3915-L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3915-L3916)

```diff
-         super(xx, Ex), this.cuboidShape = TE.d, this.harvestLevel = void 0, this.meshMaterial = void 0, this._sourceMeshGrowing = void 0, this.transTex = void 0, this.texturePerSide = void 0, this.model = void 0, this._shareThinBase = null, this._heldSourceMesh = null;
-         const Hx = Kx.h[xx];
+         super(pp, op), this.cuboidShape = bo.c, this.harvestLevel = void 0, this.meshMaterial = void 0, this._sourceMeshGrowing = void 0, this.transTex = void 0, this.texturePerSide = void 0, this.model = void 0, this._shareThinBase = null, this._heldSourceMesh = null;
+         const gp = Zp.k[pp];
```

#### 407. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3935-L3937` → after: `L4586-L4588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4586-L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4586-L4588) · [Before (L3935-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3935-L3937)

```diff
-           Kx = (0, zx.d)({
-             name: `${Ex}BlockMaterial`,
-             xx: xx,
+           Zp = (0, fp.b)({
+             name: `${op}BlockMaterial`,
+             ip: pp,
```

#### 408. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3943` → after: `L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4594) · [Before (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3943)

```diff
-                 transparencyMode: ex.l.alphaTest,
+                 transparencyMode: xp.j.alphaTest,
```

#### 409. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3949` → after: `L4600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4600) · [Before (L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3949)

```diff
-               (0, Jx.e)(xx, !0), (0, ex.I)(xx)
+               (0, Yp.e)(pp, !0), (0, xp.x)(pp)
```

#### 410. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3969` → after: `L4620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4620) · [Before (L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3969)

```diff
-         return this._needsHeldBase(xx) ? `${Ex}|held` : Ex
+         return this._needsHeldBase(pp) ? `${op}|held` : op
```

#### 411. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3982` → after: `L4633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4633) · [Before (L3982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3982)

```diff
-         return this._shareThinBase ??= this.usesBlockAtlasMaterial() && (0, tx.f)() && null !== (xx = null === (Ex = this._perFaceAtlasIdx(!1)) || void 0 === Ex ? void 0 : Ex.every(Number.isFinite)) && void 0 !== xx && xx, this._shareThinBase
+         return this._shareThinBase ??= this.usesBlockAtlasMaterial() && (0, Rp.k)() && null !== (pp = null === (op = this._perFaceAtlasIdx(!1)) || void 0 === op ? void 0 : op.every(Number.isFinite)) && void 0 !== pp && pp, this._shareThinBase
```

#### 412. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3990` → after: `L4641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4641) · [Before (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3990)

```diff
-           rx = (0, BE.e)().Op.YC;
+           Tp = (0, Do.g)().sl.fY;
```

#### 413. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3994` → after: `L4645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4645) · [Before (L3994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L3994)

```diff
-         const Ex = xx ? Wx : Ox,
+         const op = pp ? tp : hp,
```

#### 414. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4001` → after: `L4652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4652) · [Before (L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4001)

```diff
-           return Ex.map((xx => Kx.x[(0, ux.o)(Hx[rx[xx]])]))
+           return op.map((pp => Zp.w[(0, Vp.l)(gp[Tp[pp]])]))
```

#### 415. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4003` → after: `L4654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4654) · [Before (L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4003)

```diff
-         const vx = "string" === typeof Hx ? Hx : wE(Hx);
+         const zp = "string" === typeof gp ? gp : Mo(gp);
```

#### 416. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4005` → after: `L4656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4656) · [Before (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4005)

```diff
-           const xx = Kx.x[(0, ux.o)(vx)];
+           const pp = Zp.w[(0, Vp.l)(zp)];
```

#### 417. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4021-L4023` → after: `L4672-L4674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4672-L4674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4672-L4674) · [Before (L4021-L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4021-L4023)

```diff
-             Op: rx
-           } = (0, BE.e)();
-         rx.UHx(Kx, !1);
+             sl: Tp
+           } = (0, Do.g)();
+         Tp.Wgp(Zp, !1);
```

#### 418. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4025` → after: `L4676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4676) · [Before (L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4025)

```diff
-         return (0, vE.p)(Kx, 0, 0, 0), Kx.mp.set(vx.x, vx.y, vx.z), Kx.kKx.aLightLevels === (null === (xx = this._sourceMesh.kKx) || void 0 === xx ? void 0 : xx.aLightLevels) && (Kx.kKx.aLightLevels = (0, rE.m)()), null === Hx || void 0 === Hx || Hx(Kx, Kx), Kx
+         return (0, Oo.q)(Zp, 0, 0, 0), Zp.Al.set(zp.x, zp.y, zp.z), Zp.PZp.aLightLevels === (null === (pp = this._sourceMesh.PZp) || void 0 === pp ? void 0 : pp.aLightLevels) && (Zp.PZp.aLightLevels = (0, zo.j)()), null === gp || void 0 === gp || gp(Zp, Zp), Zp
```

#### 419. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4031` → after: `L4682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4682) · [Before (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4031)

```diff
-           const Ex = (0, BE.e)().Op.r_();
+           const op = (0, Do.g)().sl.rK();
```

#### 420. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4038-L4040` → after: `L4689-L4691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4689-L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4689-L4691) · [Before (L4038-L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4038-L4040)

```diff
-             Op: Hx
-           } = (0, BE.e)();
-         return Hx.UHx(Ex, !1), (0, vE.p)(Ex, 0, 0, 0), Ex
+             sl: gp
+           } = (0, Do.g)();
+         return gp.Wgp(op, !1), (0, Oo.q)(op, 0, 0, 0), op
```

#### 421. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4048` → after: `L4699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4699) · [Before (L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4048)

```diff
-         } = null !== xx && void 0 !== xx ? xx : {}, vx = [], Bx = (0, tx.f)(), ox = this._perFaceAtlasIdx(Hx);
+         } = null !== pp && void 0 !== pp ? pp : {}, zp = [], Op = (0, Rp.k)(), Dp = this._perFaceAtlasIdx(gp);
```

#### 422. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4052-L4054` → after: `L4703-L4705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4703-L4705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4703-L4705) · [Before (L4052-L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4052-L4054)

```diff
-               Ex = (0, tx.e)(xx, 0, Bx),
-               Hx = (0, tx.e)(xx, 1, Bx);
-             vx.push(new oE.o(0, Hx, 1, Ex))
+               op = (0, Rp.g)(pp, 0, Op),
+               gp = (0, Rp.g)(pp, 1, Op);
+             zp.push(new ao.l(0, gp, 1, op))
```

#### 423. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4056-L4059` → after: `L4707-L4710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4707-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4707-L4710) · [Before (L4056-L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4056-L4059)

```diff
-             for (let Tx = 0; Tx < 6; Tx++) vx.push(new oE.o(0, 0, 1, 1));
-         const fx = ox ? (0, TE.r)(Kx, ox) : void 0,
-           cx = bE(`${this.name}${Hx?"Held":""}Block`, Kx, vx, fx, rx);
-         return cx.material = null !== Ex && void 0 !== Ex ? Ex : this.meshMaterial, Ex || ((0, kx.c)(cx), mx(cx), dE(cx, this.shaderPackItem(0, void 0))), cx.JQ(!1), cx.KJ = !1, cx
+             for (let Ip = 0; Ip < 6; Ip++) zp.push(new ao.l(0, 0, 1, 1));
+         const ap = Dp ? (0, bo.o)(Zp, Dp) : void 0,
+           Bp = Jo(`${this.name}${gp?"Held":""}Block`, Zp, zp, ap, Tp);
+         return Bp.material = null !== op && void 0 !== op ? op : this.meshMaterial, op || ((0, Pp.c)(Bp), Qp(Bp), vo(Bp, this.shaderPackItem(0, void 0))), Bp.dF(!1), Bp.rG = !1, Bp
```

#### 424. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4064` → after: `L4715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4715) · [Before (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4064)

```diff
-         super(xx, Ex), this.type = "SlabBlock", this.cuboidShape = TE.e
+         super(pp, op), this.type = "SlabBlock", this.cuboidShape = bo.g
```

#### 425. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4069` → after: `L4720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4720) · [Before (L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4069)

```diff
-         super(xx, Ex), this.type = "StairsBlock", this.cuboidShape = TE.h
+         super(pp, op), this.type = "StairsBlock", this.cuboidShape = bo.i
```

#### 426. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4074` → after: `L4725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4725) · [Before (L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4074)

```diff
-   43212: (xx, Ex, Hx) => {
+   44147: (pp, op, gp) => {
```

#### 427. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4077` → after: `L4728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4728) · [Before (L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4077)

```diff
-       h: () => Yx
+       g: () => ip
```

#### 428. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4079-L4082` → after: `L4730-L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4730-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4730-L4733) · [Before (L4079-L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4079-L4082)

```diff
-     var Kx = Hx(3722),
-       rx = Hx(12047),
-       vx = Hx(5607),
-       Bx = Hx(480),
+     var Zp = gp(3944),
+       Tp = gp(12357),
+       zp = gp(5932),
+       Op = gp(455),
```

#### 429. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4084-L4088` → after: `L4735-L4739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4735-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4735-L4739) · [Before (L4084-L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4084-L4088)

```diff
-       fx = Hx(3130),
-       cx = Hx(43091),
-       Tx = Hx(42783),
-       px = Hx(41945),
-       hx = Hx(43215);
+       ap = gp(3329),
+       Bp = gp(44019),
+       Ip = gp(43691),
+       lp = gp(42747),
+       bp = gp(44149);
```

#### 430. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4090` → after: `L4741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4741) · [Before (L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4090)

```diff
-     const Px = (0, vx.g)("square_particle"),
+     const jp = (0, zp.e)("square_particle"),
```

#### 431. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4094-L4096` → after: `L4745-L4747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4745-L4747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4745-L4747) · [Before (L4094-L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4094-L4096)

```diff
-         this.pSystem = void 0, this.startedSystem = !1, this.Oh = void 0, this.boxWidth = .8, this.currentRampColoursBlockId = void 0, this.Oh = xx;
-         const Ex = xx.Op.eC("breakingParticles", 430);
-         this.pSystem = Ex, Ex.texture = (0, Tx.k)(xx.Op.r_(), Px), Ex.blendMode = Kx.f.Standard, this.pSystem.addColorGradient(1, (0, cx.g)(255, 255, 255, Zx), (0, cx.g)(255, 255, 255, 1)), this.pSystem.useRampGradients = !0, this.pSystem.addColorRemapGradient(0, Zx, 1), this.pSy … [truncated]
+         this.pSystem = void 0, this.startedSystem = !1, this.sb = void 0, this.boxWidth = .8, this.currentRampColoursBlockId = void 0, this.sb = pp;
+         const op = pp.sl.Nx("breakingParticles", 430);
+         this.pSystem = op, op.texture = (0, Ip.n)(pp.sl.rK(), jp), op.blendMode = Zp.e.Standard, this.pSystem.addColorGradient(1, (0, Bp.m)(255, 255, 255, qp), (0, Bp.m)(255, 255, 255, 1)), this.pSystem.useRampGradients = !0, this.pSystem.addColorRemapGradient(0, qp, 1), this.pSy … [truncated]
```

#### 432. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4099-L4100` → after: `L4750-L4751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4750-L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4750-L4751) · [Before (L4099-L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4099-L4100)

```diff
-         if (!xx || null === this.Oh.gBx) return void(this.startedSystem && (this.pSystem.stop(), this.startedSystem = !1));
-         const Ex = this.Oh.gBx,
+         if (!pp || null === this.sb.wOp) return void(this.startedSystem && (this.pSystem.stop(), this.startedSystem = !1));
+         const op = this.sb.wOp,
```

#### 433. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4104-L4105` → after: `L4755-L4756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4755-L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4755-L4756) · [Before (L4104-L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4104-L4105)

```diff
-           } = (0, hx.e)(Ex.position, rx.h[Ex.dL].sj, 0, this.boxWidth);
-         (0, cx.j)(this.pSystem, Hx, Kx), this.updateParticleSystemColour();
+           } = (0, bp.b)(op.position, Tp.k[op.Gw].nC, 0, this.boxWidth);
+         (0, Bp.q)(this.pSystem, gp, Zp), this.updateParticleSystemColour();
```

#### 434. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4108` → after: `L4759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4759) · [Before (L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4108)

```diff
-         vx.x = this.Oh.gBx.normal[0] + 1, vx.y = this.Oh.gBx.normal[1] + 1, vx.z = this.Oh.gBx.normal[2] + 1, Bx.x = this.Oh.gBx.normal[0] - 1, Bx.y = this.Oh.gBx.normal[1] - 1, Bx.z = this.Oh.gBx.normal[2] - 1, 0 !== this.Oh.gBx.normal[0] ? (vx.x = this.Oh.gBx.normal[0], Bx.x =  … [truncated]
+         zp.x = this.sb.wOp.normal[0] + 1, zp.y = this.sb.wOp.normal[1] + 1, zp.z = this.sb.wOp.normal[2] + 1, Op.x = this.sb.wOp.normal[0] - 1, Op.y = this.sb.wOp.normal[1] - 1, Op.z = this.sb.wOp.normal[2] - 1, 0 !== this.sb.wOp.normal[0] ? (zp.x = this.sb.wOp.normal[0], Op.x =  … [truncated]
```

#### 435. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4111` → after: `L4762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4762) · [Before (L4111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4111)

```diff
-         const xx = this.Oh.xG(this.Oh.gBx.position);
+         const pp = this.sb.oV(this.sb.wOp.position);
```

#### 436. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4113` → after: `L4764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4764) · [Before (L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4113)

```diff
-         const Ex = jx.getUniqueColoursForParticleSystem(this.Oh.gBx.position);
+         const op = Cp.getUniqueColoursForParticleSystem(this.sb.wOp.position);
```

#### 437. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4123` → after: `L4774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4774) · [Before (L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4123)

```diff
-         xx.addRampGradient(0, (0, cx.d)(Kx));
+         pp.addRampGradient(0, (0, Bp.e)(Zp));
```

#### 438. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4127` → after: `L4778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4778) · [Before (L4127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4127)

```diff
-           xx.addRampGradient(vx / Ex.length - 1e-4, (0, cx.d)(Hx)), xx.addRampGradient(vx / Ex.length, (0, cx.d)(Kx))
+           pp.addRampGradient(zp / op.length - 1e-4, (0, Bp.e)(gp)), pp.addRampGradient(zp / op.length, (0, Bp.e)(Zp))
```

#### 439. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4130` → after: `L4781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4781) · [Before (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4130)

```diff
-         xx.addRampGradient(1, (0, cx.d)(rx))
+         pp.addRampGradient(1, (0, Bp.e)(Tp))
```

#### 440. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4133-L4135` → after: `L4784-L4786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4784-L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4784-L4786) · [Before (L4133-L4135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4133-L4135)

```diff
-         const Ex = (0, fx.e)().xG(xx);
-         if (0 !== Ex) return vx.d.getAverageColours((0, fx.d)().getMetaInfo(Ex).rootName);
-         console.error(new Error(`getPosColourForParticleSystem called on air block ${JSON.stringify(xx)}`).stack)
+         const op = (0, ap.g)().oV(pp);
+         if (0 !== op) return zp.c.getAverageColours((0, ap.e)().getMetaInfo(op).rootName);
+         console.error(new Error(`getPosColourForParticleSystem called on air block ${JSON.stringify(pp)}`).stack)
```

#### 441. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4137-L4138` → after: `L4788-L4789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4788-L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4788-L4789) · [Before (L4137-L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4137-L4138)

```diff
-     }(0, vx.g)("generic_2");
-     (0, vx.g)("critical_hit");
+     }(0, zp.e)("generic_2");
+     (0, zp.e)("critical_hit");
```

#### 442. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4140` → after: `L4791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4791) · [Before (L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4140)

```diff
-     (0, rx.l)("Fat Brown Mushroom")
+     (0, Tp.m)("Fat Brown Mushroom")
```

#### 443. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4142` → after: `L4793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4793) · [Before (L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4142)

```diff
-   43140: (xx, Ex, Hx) => {
+   44079: (pp, op, gp) => {
```

#### 444. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4146-L4147` → after: `L4797-L4798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4797-L4798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4797-L4798) · [Before (L4146-L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4146-L4147)

```diff
-     var Kx = Hx(42773),
-       rx = Hx(42783);
+     var Zp = gp(43684),
+       Tp = gp(43691);
```

#### 445. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4153` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4804) · [Before (L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4153)

```diff
-       return (0, rx.l)(Ex, {
+       return (0, Tp.o)(op, {
```

#### 446. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4163-L4172` → after: `L4814-L4823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4814-L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4814-L4823) · [Before (L4163-L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4163-L4172)

```diff
-     var Bx = Hx(43173),
-       ox = Hx(42851),
-       fx = Hx(43164),
-       cx = Hx(43182),
-       Tx = Hx(5607),
-       px = Hx(43151),
-       hx = Hx(43146),
-       Px = Hx(42836),
-       Zx = Hx(42756),
-       jx = Hx(3130);
+     var Op = gp(44104),
+       Dp = gp(43764),
+       ap = gp(44096),
+       Bp = gp(44109),
+       Ip = gp(5932),
+       lp = gp(44090),
+       bp = gp(44082),
+       jp = gp(43752),
+       qp = gp(43675),
+       Cp = gp(3329);
```

#### 447. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4183-L4184` → after: `L4834-L4835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4834-L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4834-L4835) · [Before (L4183-L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4183-L4184)

```diff
-           ambientLevel: hx.b.ambient,
-           diffuseLevel: hx.b.diffuse
+           ambientLevel: bp.e.ambient,
+           diffuseLevel: bp.e.diffuse
```

#### 448. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4205` → after: `L4856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4856) · [Before (L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4205)

```diff
-           alpha: px.f
+           alpha: lp.g
```

#### 449. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4222-L4224` → after: `L4873-L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4873-L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4873-L4875) · [Before (L4222-L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4222-L4224)

```diff
-         } = (0, Zx.d)({
-           name: `${ax}${px}`,
-           xx: Ex,
+         } = (0, qp.b)({
+           name: `${vp}${lp}`,
+           ip: op,
```

#### 450. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4227-L4228` → after: `L4878-L4879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4878-L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4878-L4879) · [Before (L4227-L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4227-L4228)

```diff
-         hx && (0, Kx.I)(Rx);
-         const Ax = Tx.d.getBlockAtlasArr().map((xx => vx(xx, Ex, Hx)));
+         bp && (0, Zp.x)(Sp);
+         const Fp = Ip.c.getBlockAtlasArr().map((pp => zp(pp, op, gp)));
```

#### 451. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4231` → after: `L4882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4882) · [Before (L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4231)

```diff
-               transparencyMode: Kx.l.alphaTest,
+               transparencyMode: Zp.j.alphaTest,
```

#### 452. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4245` → after: `L4896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4896) · [Before (L4245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4245)

```diff
-               transparencyMode: Kx.l.alphaBlend
+               transparencyMode: Zp.j.alphaBlend
```

#### 453. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4247` → after: `L4898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4898) · [Before (L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4247)

```diff
-           }), Yx && (0, ox.d)(Rx, (0, jx.e)().Op), Sx && (0, Px.e)(Rx, !0), Ax.length > 0) {
+           }), ip && (0, Dp.c)(Sp, (0, Cp.g)().sl), Up && (0, jp.e)(Sp, !0), Fp.length > 0) {
```

#### 454. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4249-L4251` → after: `L4900-L4902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4900-L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4900-L4902) · [Before (L4249-L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4249-L4251)

```diff
-             urls: Tx.d.getBlockAtlasArr(),
-             pixels: Tx.d.getBlockAtlasPixels(),
-             layerWidth: Tx.d.getBlockAtlasWidth()
+             urls: Ip.c.getBlockAtlasArr(),
+             pixels: Ip.c.getBlockAtlasPixels(),
+             layerWidth: Ip.c.getBlockAtlasWidth()
```

#### 455. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4253` → after: `L4904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4904) · [Before (L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4253)

```diff
-           (0, Kx.p)(Rx, fx.h, (0, Bx.j)(xx, Ax, void 0, this.zD(), !1))
+           (0, Zp.l)(Sp, ap.d, (0, Op.j)(pp, Fp, void 0, this.bJ(), !1))
```

#### 456. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4255` → after: `L4906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4906) · [Before (L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4255)

```diff
-         return (0, Zx.h)(tx), xx[ax] = tx, tx
+         return (0, qp.f)(Rp), pp[vp] = Rp, Rp
```

#### 457. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4264` → after: `L4915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4915) · [Before (L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4264)

```diff
-     (0, cx.h)(Yx);
+     (0, Bp.f)(ip);
```

#### 458. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4267` → after: `L4918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4918) · [Before (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4267)

```diff
-   43464: (xx, Ex, Hx) => {
+   44398: (pp, op, gp) => {
```

#### 459. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4269` → after: `L4920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4920) · [Before (L4269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4269)

```diff
-       d: () => yx
+       b: () => Gp
```

#### 460. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4271` → after: `L4922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4922) · [Before (L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4271)

```diff
-     var Kx = Hx(43025);
+     var Zp = gp(43956);
```

#### 461. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4292` → after: `L4943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4943) · [Before (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4292)

```diff
-     var Bx = Hx(42659);
+     var Op = gp(43572);
```

#### 462. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4320-L4321` → after: `L4971-L4972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4971-L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4971-L4972) · [Before (L4320-L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4320-L4321)

```diff
-             Kx = Number.isNaN(Kx) ? xx : Kx, Ex += this.childWeights[rx], Hx += this.childWeights[rx] * xx
-           } return Ex > 0 ? Hx / Ex : Number.isNaN(Kx) ? 0 : Kx
+             Zp = Number.isNaN(Zp) ? pp : Zp, op += this.childWeights[Tp], gp += this.childWeights[Tp] * pp
+           } return op > 0 ? gp / op : Number.isNaN(Zp) ? 0 : Zp
```

#### 463. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4333` → after: `L4984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4984) · [Before (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4333)

```diff
-         Kx = Hx > 0 ? Kx / Hx : 1 / rx;
+         Zp = gp > 0 ? Zp / gp : 1 / Tp;
```

#### 464. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4348` → after: `L4999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L4999) · [Before (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4348)

```diff
-           const xx = this.gaitPhase + this.restGap() * (0, Bx.u)(8 * Hx, Ex);
+           const pp = this.gaitPhase + this.restGap() * (0, Op.o)(8 * gp, op);
```

#### 465. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4365` → after: `L5016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5016) · [Before (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4365)

```diff
-         Bx !== (null !== (Kx = null === (rx = this.current) || void 0 === rx ? void 0 : rx.state) && void 0 !== Kx ? Kx : null) && (this.current = null === Bx ? null : this.enter(Bx, vx)), this.updateWeights(Ex, Hx)
+         Op !== (null !== (Zp = null === (Tp = this.current) || void 0 === Tp ? void 0 : Tp.state) && void 0 !== Zp ? Zp : null) && (this.current = null === Op ? null : this.enter(Op, zp)), this.updateWeights(op, gp)
```

#### 466. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4380` → after: `L5031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5031) · [Before (L4380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4380)

```diff
-           const xx = this.instances.reduce(((xx, Ex) => Ex !== Kx && (xx === Kx || Ex.weight < xx.weight) ? Ex : xx));
+           const pp = this.instances.reduce(((pp, op) => op !== Zp && (pp === Zp || op.weight < pp.weight) ? op : pp));
```

#### 467. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4395` → after: `L5046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5046) · [Before (L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4395)

```diff
-         for (const px of this.instances) px.weight = px === Kx ? Bx : px.weight * cx, (px === Kx || px.weight > ox) && (this.instances[Tx++] = px);
+         for (const lp of this.instances) lp.weight = lp === Zp ? Op : lp.weight * Bp, (lp === Zp || lp.weight > Dp) && (this.instances[Ip++] = lp);
```

#### 468. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4402` → after: `L5053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5053) · [Before (L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4402)

```diff
-         this.inputs = new Float64Array(Kx.g.Count), this.states = [], this.sleptSeconds = 0
+         this.inputs = new Float64Array(Zp.j.Count), this.states = [], this.sleptSeconds = 0
```

#### 469. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4405` → after: `L5056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5056) · [Before (L4405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4405)

```diff
-         for (let Hx = 0; Hx < Kx.g.Count; Hx++) this.inputs[Hx] = xx[Hx];
+         for (let gp = 0; gp < Zp.j.Count; gp++) this.inputs[gp] = pp[gp];
```

#### 470. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4450-L4451` → after: `L5101-L5102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5101-L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5101-L5102) · [Before (L4450-L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4450-L4451)

```diff
-     var Yx = Hx(42985),
-       Sx = Hx(43032);
+     var ip = gp(43909),
+       Up = gp(43963);
```

#### 471. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4469` → after: `L5120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5120) · [Before (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4469)

```diff
-         return null !== (Ex = this.indexByLowerName.get(xx.toLowerCase())) && void 0 !== Ex ? Ex : -1
+         return null !== (op = this.indexByLowerName.get(pp.toLowerCase())) && void 0 !== op ? op : -1
```

#### 472. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4472-L4473` → after: `L5123-L5124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5123-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5123-L5124) · [Before (L4472-L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4472-L4473)

```diff
-     var ux = Hx(42999),
-       ax = Hx(43010);
+     var Vp = gp(43923),
+       vp = gp(43937);
```

#### 473. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4478` → after: `L5129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5129) · [Before (L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4478)

```diff
-         this.name = xx, this.clip = Ex, this.pool = Hx, this.mode = rx, this.mask = vx, this.fadeInSeconds = Bx, this.fadeOutSeconds = ox, this.speed = fx, this.elapsed = void 0, this.weight = 0, this.stopping = !1, this.heldInputs = new Float64Array(Kx.c.length), this.elapsed =  … [truncated]
+         this.name = pp, this.clip = op, this.pool = gp, this.mode = Tp, this.mask = zp, this.fadeInSeconds = Op, this.fadeOutSeconds = Dp, this.speed = ap, this.elapsed = void 0, this.weight = 0, this.stopping = !1, this.heldInputs = new Float64Array(Zp.e.length), this.elapsed =  … [truncated]
```

#### 474. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4486` → after: `L5137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5137) · [Before (L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4486)

```diff
-         return xx === ax.e.Once && (Hx > 0 ? this.elapsed >= Kx : this.elapsed > Kx)
+         return pp === vp.g.Once && (gp > 0 ? this.elapsed >= Zp : this.elapsed > Zp)
```

#### 475. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4517` → after: `L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5168) · [Before (L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4517)

```diff
-           Hx.elapsed < Ex.startDelaySeconds || (Hx.weight = Hx.fadeInSeconds > 0 ? Math.min(1, Hx.weight + xx / Hx.fadeInSeconds) : 1, Ex.loop === ax.e.Once && Hx.weight >= 1 && Hx.elapsed >= Ex.startDelaySeconds + Ex.lengthSeconds - Hx.fadeOutSeconds * Hx.speed && (Hx.stopping = … [truncated]
+           gp.elapsed < op.startDelaySeconds || (gp.weight = gp.fadeInSeconds > 0 ? Math.min(1, gp.weight + pp / gp.fadeInSeconds) : 1, op.loop === vp.g.Once && gp.weight >= 1 && gp.elapsed >= op.startDelaySeconds + op.lengthSeconds - gp.fadeOutSeconds * gp.speed && (gp.stopping = … [truncated]
```

#### 476. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4529-L4532` → after: `L5180-L5183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5180-L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5180-L5183) · [Before (L4529-L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4529-L4532)

```diff
-     var Ax = Hx(43018),
-       bx = Hx(43041),
-       Qx = Hx(40409),
-       nx = Hx(43016);
+     var Fp = gp(43948),
+       Ap = gp(43974),
+       yp = gp(41200),
+       sp = gp(43944);
```

#### 477. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4539` → after: `L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5190) · [Before (L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4539)

```diff
-         this.pose = new Qx.f(Hx), this.accumulator = new Qx.c(Hx), this.inputs = new Float64Array(Kx.g.Count + Ex.filters.length), this.layers = Ex.layers.map(((Ex, Hx) => new cx(Ex, xx.layerMasks[Hx]))), this.runtimes = Ex.pools.map((xx => ({
+         this.pose = new yp.h(gp), this.accumulator = new yp.d(gp), this.inputs = new Float64Array(Zp.j.Count + op.filters.length), this.layers = op.layers.map(((op, gp) => new Bp(op, pp.layerMasks[gp]))), this.runtimes = op.pools.map((pp => ({
```

#### 478. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4544` → after: `L5195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5195) · [Before (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4544)

```diff
-           return null !== (Hx = xx.variables.slots.get(Ex.name)) && void 0 !== Hx ? Hx : -1
+           return null !== (gp = pp.variables.slots.get(op.name)) && void 0 !== gp ? gp : -1
```

#### 479. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4548` → after: `L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5199) · [Before (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4548)

```diff
-             const vx = Kx.c.indexOf(Ex.variables[rx].input);
+             const zp = Zp.e.indexOf(op.variables[Tp].input);
```

#### 480. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4560` → after: `L5211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5211) · [Before (L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4560)

```diff
-         this.inputs[xx] = Number.isFinite(Ex) ? Ex : 0
+         this.inputs[pp] = Number.isFinite(op) ? op : 0
```

#### 481. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4578` → after: `L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5229) · [Before (L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4578)

```diff
-         for (let Ex = 0; Ex < Kx.c.length; Ex++) xx.heldInputs[Ex] = this.inputs[Kx.c[Ex]];
+         for (let op = 0; op < Zp.e.length; op++) pp.heldInputs[op] = this.inputs[Zp.e[op]];
```

#### 482. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4587` → after: `L5238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5238) · [Before (L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4587)

```diff
-           ox = (0, Ax.d)(this.rigged.binding.pools, xx);
+           Dp = (0, Fp.i)(this.rigged.binding.pools, pp);
```

#### 483. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4592` → after: `L5243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5243) · [Before (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4592)

```diff
-         } = ox, Tx = qx(Hx, 0, 1), px = (Tx > 0 || 0 === Bx ? fx.startDelaySeconds + Tx * fx.lengthSeconds : 0) + qx(rx, 0, Xx) * Bx, hx = new Rx(wx + fx.id, fx, cx, ux.h.Add, null, vx, vx, Bx, px);
+         } = Dp, Ip = np(gp, 0, 1), lp = (Ip > 0 || 0 === Op ? ap.startDelaySeconds + Ip * ap.lengthSeconds : 0) + np(Tp, 0, Mp) * Op, bp = new Sp(Jp + ap.id, ap, Bp, Vp.j.Add, null, zp, zp, Op, lp);
```

#### 484. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4596` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5247) · [Before (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4596)

```diff
-         const Ex = (0, Ax.d)(this.rigged.binding.pools, xx);
+         const op = (0, Fp.i)(this.rigged.binding.pools, pp);
```

#### 485. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4600` → after: `L5251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5251) · [Before (L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4600)

```diff
-         const Ex = (0, Ax.d)(this.rigged.binding.pools, xx);
+         const op = (0, Fp.i)(this.rigged.binding.pools, pp);
```

#### 486. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4611` → after: `L5262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5262) · [Before (L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4611)

```diff
-         const Hx = Math.max(0, Number.isFinite(xx) ? xx : 0);
+         const gp = Math.max(0, Number.isFinite(pp) ? pp : 0);
```

#### 487. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4618` → after: `L5269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5269) · [Before (L4618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4618)

```diff
-         const vx = this.travelBacklog * (0, Bx.u)(20, Hx);
+         const zp = this.travelBacklog * (0, Op.o)(20, gp);
```

#### 488. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4626` → after: `L5277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5277) · [Before (L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4626)

```diff
-               for (let Hx = 0; Hx < xx.length; Hx++) Ex[Kx.g.Count + Hx] = (0, Kx.h)(xx[Hx], Ex)
+               for (let gp = 0; gp < pp.length; gp++) op[Zp.j.Count + gp] = (0, Zp.m)(pp[gp], op)
```

#### 489. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4644-L4645` → after: `L5295-L5296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5295-L5296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5295-L5296) · [Before (L4644-L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4644-L4645)

```diff
-               const rx = (0, Kx.h)(xx[Hx], Ex);
-               if (Math.abs(Ex[Kx.g.Count + Hx] - rx) > 1e-6 * Math.max(1, Math.abs(rx))) return !1
+               const Tp = (0, Zp.m)(pp[gp], op);
+               if (Math.abs(op[Zp.j.Count + gp] - Tp) > 1e-6 * Math.max(1, Math.abs(Tp))) return !1
```

#### 490. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4658-L4659` → after: `L5309-L5310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5309-L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5309-L5310) · [Before (L4658-L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4658-L4659)

```diff
-             ox = (0, Kx.h)(vx, this.inputs),
-             fx = Kx.g.Count + rx,
+             Dp = (0, Zp.m)(zp, this.inputs),
+             ap = Zp.j.Count + Tp,
```

#### 491. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4662` → after: `L5313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5313) · [Before (L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4662)

```diff
-           this.inputs[fx] = Ex ? ox : cx + (ox - cx) * (0, Bx.u)(Tx, xx)
+           this.inputs[ap] = op ? Dp : Bp + (Dp - Bp) * (0, Op.o)(Ip, pp)
```

#### 492. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4670` → after: `L5321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5321) · [Before (L4670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4670)

```diff
-           (0, Kx.i)(rx, this.inputs, this.ageSeconds, xx, this.travelled);
+           (0, Zp.n)(Tp, this.inputs, this.ageSeconds, pp, this.travelled);
```

#### 493. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4699` → after: `L5350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5350) · [Before (L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4699)

```diff
-         fx && this.accumulator.applyTo(this.pose, xx.weight, vx.mode === ux.h.Override), this.accumulator.clear()
+         ap && this.accumulator.applyTo(this.pose, pp.weight, zp.mode === Vp.j.Override), this.accumulator.clear()
```

#### 494. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4712` → after: `L5363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5363) · [Before (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4712)

```diff
-           Kx.strideBlocks > 0 ? Px = xx.gaitPhase * vx.lengthSeconds : (xx.elapsed[cx] = hx ? Fx(vx, xx.elapsed[cx], Hx * fx, Tx) : xx.elapsed[cx] + Hx * fx, Px = (0, bx.e)(vx, xx.elapsed[cx])), xx.childTimes[cx] = Px, hx && !Number.isNaN(Px) && this.sampleClip(vx, Tx, Px, px, Ex … [truncated]
+           Zp.strideBlocks > 0 ? jp = pp.gaitPhase * zp.lengthSeconds : (pp.elapsed[Bp] = bp ? kp(zp, pp.elapsed[Bp], gp * ap, Ip) : pp.elapsed[Bp] + gp * ap, jp = (0, Ap.g)(zp, pp.elapsed[Bp])), pp.childTimes[Bp] = jp, bp && !Number.isNaN(jp) && this.sampleClip(zp, Ip, jp, lp, op … [truncated]
```

#### 495. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4724` → after: `L5375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5375) · [Before (L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4724)

```diff
-               rx = (0, bx.e)(Kx.clip, Kx.elapsed);
+               Tp = (0, Ap.g)(Zp.clip, Zp.elapsed);
```

#### 496. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4732` → after: `L5383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5383) · [Before (L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4732)

```diff
-           this.accumulator.applyTo(this.pose, 1, xx.mode === ux.h.Override, !0), this.accumulator.clear()
+           this.accumulator.applyTo(this.pose, 1, pp.mode === Vp.j.Override, !0), this.accumulator.clear()
```

#### 497. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4740` → after: `L5391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5391) · [Before (L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4740)

```diff
-           fx = xx.loop === ax.e.Loop,
+           ap = pp.loop === vp.g.Loop,
```

#### 498. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4749` → after: `L5400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5400) · [Before (L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4749)

```diff
-             (0, bx.f)(px.rotation, Hx, fx, Ex, Tx);
+             (0, Ap.i)(lp.rotation, gp, ap, op, Ip);
```

#### 499. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4753` → after: `L5404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5404) · [Before (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4753)

```diff
-             (0, bx.f)(px.position, Hx, fx, Ex, Tx);
+             (0, Ap.i)(lp.position, gp, ap, op, Ip);
```

#### 500. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4757` → after: `L5408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5408) · [Before (L4757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4757)

```diff
-             (0, bx.f)(px.scale, Hx, fx, Ex, Tx);
+             (0, Ap.i)(lp.scale, gp, ap, op, Ip);
```

#### 501. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4768` → after: `L5419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5419) · [Before (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4768)

```diff
-         return Hx < 0 ? xx.constant : Hx < Kx.g.Count ? Ex[Hx] : this.inputs[Hx]
+         return gp < 0 ? pp.constant : gp < Zp.j.Count ? op[gp] : this.inputs[gp]
```

#### 502. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4782` → after: `L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5433) · [Before (L4782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4782)

```diff
-           inputs: [...[...Kx.f].map((xx => {
+           inputs: [...[...Zp.h].map((pp => {
```

#### 503. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4791-L4792` → after: `L5442-L5443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5442-L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5442-L5443) · [Before (L4791-L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4791-L4792)

```diff
-             raw: (0, Kx.h)(xx, this.inputs),
-             value: this.inputs[Kx.g.Count + Ex]
+             raw: (0, Zp.m)(pp, this.inputs),
+             value: this.inputs[Zp.j.Count + op]
```

#### 504. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4831` → after: `L5482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5482) · [Before (L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4831)

```diff
-       return Number.isNaN(xx) ? Kx : Math.min(Hx, Math.max(Ex, xx))
+       return Number.isNaN(pp) ? Zp : Math.min(gp, Math.max(op, pp))
```

#### 505. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4833-L4834` → after: `L5484-L5485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5484-L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5484-L5485) · [Before (L4833-L4834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4833-L4834)

```diff
-     var gx = Hx(42994),
-       Vx = Hx(5711);
+     var Xp = gp(43914),
+       mp = gp(6031);
```

#### 506. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4839` → after: `L5490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5490) · [Before (L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4839)

```diff
-         (Hx.severity === ax.b.Error ? console.error : console.warn)(`Animation for ${xx}: ${Hx.source}: ${Hx.message}`)
+         (gp.severity === vp.e.Error ? console.error : console.warn)(`Animation for ${pp}: ${gp.source}: ${gp.message}`)
```

#### 507. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4844` → after: `L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5495) · [Before (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4844)

```diff
-           this.bindings = new Map, this.pack = null, this.drawnWithPlayerRig = () => !1, this.rigged = new WeakMap, this.CBx = 0
+           this.bindings = new Map, this.pack = null, this.drawnWithPlayerRig = () => !1, this.rigged = new WeakMap, this.oDp = 0
```

#### 508. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4847` → after: `L5498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5498) · [Before (L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4847)

```diff
-           return this.CBx
+           return this.oDp
```

#### 509. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4850` → after: `L5501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5501) · [Before (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4850)

```diff
-           this.CBx++
+           this.oDp++
```

#### 510. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4873` → after: `L5524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5524) · [Before (L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4873)

```diff
-           return [Hx, Kx].some((Hx => null !== Hx && new Sx.c(Hx, new Gx(xx, Ex)).animatesAnyBone))
+           return [gp, Zp].some((gp => null !== gp && new Up.e(gp, new dp(pp, op)).animatesAnyBone))
```

#### 511. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4899` → after: `L5550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5550) · [Before (L4899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4899)

```diff
-               Kx = Array.from(rx, (xx => null !== xx && void 0 !== xx ? xx : "")), Ux.set(Hx, Kx)
+               Zp = Array.from(Tp, (pp => null !== pp && void 0 !== pp ? pp : "")), wp.set(gp, Zp)
```

#### 512. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4916` → after: `L5567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5567) · [Before (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4916)

```diff
-             rx = new Sx.c(Ex, new Gx(xx, Hx));
+             Tp = new Up.e(op, new dp(pp, gp));
```

#### 513. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4918` → after: `L5569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5569) · [Before (L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4918)

```diff
-             lx(vx ? `${xx} (texture pack)` : xx, rx.diagnostics), vx && !rx.animatesAnyBone && console.error(`Animation for ${xx} (texture pack): its clips move none of the model's bones (Root alone, the whole model, doesn't count), so it plays its own animation`), Kx.set(Hx, rx)
+             cp(zp ? `${pp} (texture pack)` : pp, Tp.diagnostics), zp && !Tp.animatesAnyBone && console.error(`Animation for ${pp} (texture pack): its clips move none of the model's bones (Root alone, the whole model, doesn't count), so it plays its own animation`), Zp.set(gp, Tp)
```

#### 514. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4927-L4929` → after: `L5578-L5580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5578-L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5578-L5580) · [Before (L4927-L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4927-L4929)

```diff
-           const Ex = (0, Yx.b)(),
-             Hx = gx.d.has(xx) || this.drawnWithPlayerRig(xx),
-             Kx = (0, gx.g)(Ex, Hx ? "Player" : xx, []);
+           const op = (0, ip.d)(),
+             gp = Xp.c.has(pp) || this.drawnWithPlayerRig(pp),
+             Zp = (0, Xp.e)(op, gp ? "Player" : pp, []);
```

#### 515. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4933-L4934` → after: `L5584-L5585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5584-L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5584-L5585) · [Before (L4933-L4934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4933-L4934)

```diff
-             const Hx = (0, gx.h)(this.getPack(), Ex, xx);
-             lx(`${xx} (texture pack)`, Hx.diagnostics), rx = Hx.binding
+             const gp = (0, Xp.f)(this.getPack(), op, pp);
+             cp(`${pp} (texture pack)`, gp.diagnostics), Tp = gp.binding
```

#### 516. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4942` → after: `L5593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5593) · [Before (L4942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4942)

```diff
-           null === this.pack && (this.pack = (0, gx.i)(null !== null ? null : (0, Vx.e)(), "texturePack"), lx("the texture pack", this.pack.diagnostics));
+           null === this.pack && (this.pack = (0, Xp.h)(null !== null ? null : (0, mp.b)(), "texturePack"), cp("the texture pack", this.pack.diagnostics));
```

#### 517. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4948` → after: `L5599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5599) · [Before (L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4948)

```diff
-   42983: (xx, Ex, Hx) => {
+   43906: (pp, op, gp) => {
```

#### 518. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4950` → after: `L5601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5601) · [Before (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4950)

```diff
-       e: () => cx,
+       d: () => Bp,
```

#### 519. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4954` → after: `L5605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5605) · [Before (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4954)

```diff
-       q: () => ox
+       t: () => Dp
```

#### 520. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4956-L4957` → after: `L5607-L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5607-L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5607-L5608) · [Before (L4956-L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4956-L4957)

```diff
-     var Kx = Hx(42985),
-       rx = Hx(43035);
+     var Zp = gp(43909),
+       Tp = gp(43969);
```

#### 521. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4962-L4963` → after: `L5613-L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5613-L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5613-L5614) · [Before (L4962-L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4962-L4963)

```diff
-       } = (0, Kx.b)(), vx = Hx.find(xx);
-       return null === vx ? (console.warn(`Cosmetic clip ${xx} is not a built-in clip`), null) : new rx.e(vx, Hx.variables.createValues(), Ex)
+       } = (0, Zp.d)(), zp = gp.find(pp);
+       return null === zp ? (console.warn(`Cosmetic clip ${pp} is not a built-in clip`), null) : new Tp.e(zp, gp.variables.createValues(), op)
```

#### 522. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4970` → after: `L5621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5621) · [Before (L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4970)

```diff
-         scale: xx.mp.clone()
+         scale: pp.Al.clone()
```

#### 523. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4984` → after: `L5635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5635) · [Before (L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L4984)

```diff
-         ox.rotationQuaternion.set(Hx[xx], Hx[xx + 1], Hx[xx + 2], Hx[xx + 3]), ox.position.set(Kx[Bx], Kx[Bx + 1], Kx[Bx + 2]), ox.mp.set(rx[Bx], rx[Bx + 1], rx[Bx + 2])
+         Dp.rotationQuaternion.set(gp[pp], gp[pp + 1], gp[pp + 2], gp[pp + 3]), Dp.position.set(Zp[Op], Zp[Op + 1], Zp[Op + 2]), Dp.Al.set(Tp[Op], Tp[Op + 1], Tp[Op + 2])
```

#### 524. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5007` → after: `L5658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5658) · [Before (L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5007)

```diff
-           return null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : null
+           return null !== (op = Zp.get(pp)) && void 0 !== op ? op : null
```

#### 525. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5038` → after: `L5689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5689) · [Before (L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5038)

```diff
-   43113: (xx, Ex, Hx) => {
+   44037: (pp, op, gp) => {
```

#### 526. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5042-L5048` → after: `L5693-L5699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5693-L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5693-L5699) · [Before (L5042-L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5042-L5048)

```diff
-     var Kx = Hx(41945),
-       rx = Hx(43035),
-       vx = Hx(42985),
-       Bx = Hx(142),
-       ox = Hx(3058),
-       fx = Hx(42711),
-       cx = Hx(42983);
+     var Zp = gp(42747),
+       Tp = gp(43969),
+       zp = gp(43909),
+       Op = gp(133),
+       Dp = gp(3257),
+       ap = gp(43613),
+       Bp = gp(43906);
```

#### 527. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5061-L5062` → after: `L5712-L5713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5712-L5713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5712-L5713) · [Before (L5061-L5062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5061-L5062)

```diff
-       Zx = new Kx.e,
-       jx = new Kx.l;
+       qp = new Zp.d,
+       Cp = new Zp.j;
```

#### 528. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5068` → after: `L5719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5719) · [Before (L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5068)

```diff
-           ZC: Kx,
+           EY: Zp,
```

#### 529. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5072` → after: `L5723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5723) · [Before (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5072)

```diff
-           const rx = Hx.getNamedNodeOrNull(Kx, null !== (Ex = null === Bx || void 0 === Bx ? void 0 : Bx[xx]) && void 0 !== Ex ? Ex : xx);
+           const Tp = gp.getNamedNodeOrNull(Zp, null !== (op = null === Op || void 0 === Op ? void 0 : Op[pp]) && void 0 !== op ? op : pp);
```

#### 530. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5075` → after: `L5726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5726) · [Before (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5075)

```diff
-         this.pose = new rx.e(xx, (0, vx.b)().pool.variables.createValues(), (xx => {
+         this.pose = new Tp.e(pp, (0, zp.d)().pool.variables.createValues(), (pp => {
```

#### 531. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5092` → after: `L5743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5743) · [Before (L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5092)

```diff
-           (null !== Hx.scale || null !== Hx.rotation && !vx) && console.warn(`${xx.id} scales or turns ${Ex}, which a walk moves only by position`), this.isArm[rx] = Kx ? 1 : 0, this.isSwing[rx] = vx ? 1 : 0, this.writesPosition[rx] = null !== Hx.position ? 1 : 0, ox(Ex).toEulerA … [truncated]
+           (null !== gp.scale || null !== gp.rotation && !zp) && console.warn(`${pp.id} scales or turns ${op}, which a walk moves only by position`), this.isArm[Tp] = Zp ? 1 : 0, this.isSwing[Tp] = zp ? 1 : 0, this.writesPosition[Tp] = null !== gp.position ? 1 : 0, Dp(op).toEulerA … [truncated]
```

#### 532. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5148` → after: `L5799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5799) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5148)

```diff
-           if (null === vx.ZC) continue;
+           if (null === zp.EY) continue;
```

#### 533. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5150` → after: `L5801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5801) · [Before (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5150)

```diff
-           void 0 === Ex && (Ex = this.typePose(xx, vx), this.attachmentPoses.set(vx, Ex)), null === (rx = Ex) || void 0 === rx || rx.write(xx, vx.ZC, Hx * Ex.lengthSeconds, Kx)
+           void 0 === op && (op = this.typePose(pp, zp), this.attachmentPoses.set(zp, op)), null === (Tp = op) || void 0 === Tp || Tp.write(pp, zp.EY, gp * op.lengthSeconds, Zp)
```

#### 534. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5156-L5158` → after: `L5807-L5809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5807-L5809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5807-L5809) · [Before (L5156-L5158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5156-L5158)

```diff
-         if (void 0 !== Ex.animation) return console.warn(`${Ex.modelGlb} plays its own clip, which walk clip ${Hx} would fight`), null;
-         const Kx = `${(0,fx.i)(Ex.modelGlb,Ex.texture)}|${Ex.modelNode}`,
-           rx = `${Hx}|${Kx}`;
+         if (void 0 !== op.animation) return console.warn(`${op.modelGlb} plays its own clip, which walk clip ${gp} would fight`), null;
+         const Zp = `${(0,ap.e)(op.modelGlb,op.texture)}|${op.modelNode}`,
+           Tp = `${gp}|${Zp}`;
```

#### 535. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5160` → after: `L5811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5811) · [Before (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5160)

```diff
-         return void 0 === vx && (vx = cx.e.fromRests(xx, Kx, Hx, (0, cx.p)(xx, Ex.ZC)), this.typePoses.set(rx, vx)), vx
+         return void 0 === zp && (zp = Bp.d.fromRests(pp, Zp, gp, (0, Bp.p)(pp, op.EY)), this.typePoses.set(Tp, zp)), zp
```

#### 536. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5170` → after: `L5821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5821) · [Before (L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5170)

```diff
-         const rx = null === (Hx = (0, ox.m)("walk", xx)) || void 0 === Hx ? void 0 : Hx.walk;
+         const Tp = null === (gp = (0, Dp.j)("walk", pp)) || void 0 === gp ? void 0 : gp.walk;
```

#### 537. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5172` → after: `L5823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5823) · [Before (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5172)

```diff
-           const Hx = (0, vx.b)().pool.find(rx.clip);
+           const gp = (0, zp.d)().pool.find(Tp.clip);
```

#### 538. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5174-L5175` → after: `L5825-L5826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5825-L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5825-L5826) · [Before (L5174-L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5174-L5175)

```diff
-           if (null === Hx) console.warn(`Walk ${xx}'s clip ${rx.clip} is not a built-in clip`);
-           else Ex = new Sx(Hx, null !== (Kx = rx.attachmentClips) && void 0 !== Kx ? Kx : {})
+           if (null === gp) console.warn(`Walk ${pp}'s clip ${Tp.clip} is not a built-in clip`);
+           else op = new Up(gp, null !== (Zp = Tp.attachmentClips) && void 0 !== Zp ? Zp : {})
```

#### 539. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5182` → after: `L5833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5833) · [Before (L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5182)

```diff
-   43191: (xx, Ex, Hx) => {
+   44113: (pp, op, gp) => {
```

#### 540. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5186` → after: `L5836-L5837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5836-L5837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5836-L5837) · [Before (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5186)

```diff
-       f: () => Bx
+       g: () => Dp,
+       k: () => Op
```

#### 541. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5188-L5189` → after: `L5839-L5840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5839-L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5839-L5840) · [Before (L5188-L5189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5188-L5189)

```diff
-     var Kx = Hx(5607),
-       rx = Hx(43140);
+     var Zp = gp(5932),
+       Tp = gp(44079);
```

#### 542. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5193` → after: `L5844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5844) · [Before (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5193)

```diff
-       return Kx.d.getImagesPerAtlas().length > 1 && rx.c.zD()
+       return Zp.c.getImagesPerAtlas().length > 1 && Tp.c.bJ()
```

#### 543. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5198` → after: `L5849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5849) · [Before (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5198)

```diff
-       return Hx ? rx : (xx + rx) / Kx.d.getImagesPerAtlas()[0]
+       return gp ? Tp : (pp + Tp) / Zp.c.getImagesPerAtlas()[0]
```

#### 544. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5201` → after: `L5852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5852) · [Before (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5201)

```diff
-   43202: (xx, Ex, Hx) => {
+   44126: (pp, op, gp) => {
```

#### 545. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5203` → after: `L5854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5854) · [Before (L5203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5203)

```diff
-       c: () => qx,
+       e: () => np,
```

#### 546. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5205-L5207` → after: `L5856-L5858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5856-L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5856-L5858) · [Before (L5205-L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5205-L5207)

```diff
-       g: () => gx,
-       n: () => mx,
-       r: () => Ix
+       h: () => Xp,
+       l: () => Qp,
+       n: () => Wp
```

#### 547. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5209-L5223` → after: `L5860-L5874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5860-L5874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5860-L5874) · [Before (L5209-L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5209-L5223)

```diff
-     var Kx = Hx(41945),
-       rx = Hx(12135),
-       vx = Hx(12047),
-       Bx = Hx(735),
-       ox = Hx(42729),
-       fx = Hx(42790),
-       cx = Hx(43127),
-       Tx = Hx(42773),
-       px = Hx(43210),
-       hx = Hx(43130),
-       Px = Hx(5664),
-       Zx = Hx(43206),
-       jx = Hx(42723),
-       Yx = Hx(5607),
-       Sx = Hx(5616);
+     var Zp = gp(42747),
+       Tp = gp(12454),
+       zp = gp(12357),
+       Op = gp(776),
+       Dp = gp(43640),
+       ap = gp(43698),
+       Bp = gp(44050),
+       Ip = gp(43684),
+       lp = gp(44144),
+       bp = gp(44057),
+       jp = gp(5979),
+       qp = gp(44132),
+       Cp = gp(43631),
+       ip = gp(5932),
+       Up = gp(5936);
```

#### 548. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5241` → after: `L5892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5892) · [Before (L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5241)

```diff
-               const Kx = [...null !== (Ex = xx.extensionsUsed) && void 0 !== Ex ? Ex : [], ...null !== (Hx = xx.extensionsRequired) && void 0 !== Hx ? Hx : []];
+               const Zp = [...null !== (op = pp.extensionsUsed) && void 0 !== op ? op : [], ...null !== (gp = pp.extensionsRequired) && void 0 !== gp ? gp : []];
```

#### 549. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5244-L5245` → after: `L5895-L5896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5895-L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5895-L5896) · [Before (L5244-L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5244-L5245)

```diff
-           const Px = null !== (Ex = px.materials) && void 0 !== Ex ? Ex : [],
-             Zx = null !== (Hx = px.meshes) && void 0 !== Hx ? Hx : [];
+           const jp = null !== (op = lp.materials) && void 0 !== op ? op : [],
+             qp = null !== (gp = lp.meshes) && void 0 !== gp ? gp : [];
```

#### 550. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5247` → after: `L5898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5898) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5247)

```diff
-           const jx = null !== (Kx = Zx[0].primitives) && void 0 !== Kx ? Kx : [];
+           const Cp = null !== (Zp = qp[0].primitives) && void 0 !== Zp ? Zp : [];
```

#### 551. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5251` → after: `L5902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5902) · [Before (L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5251)

```diff
-               const Hx = null !== (Ex = xx.nodes) && void 0 !== Ex ? Ex : [];
+               const gp = null !== (op = pp.nodes) && void 0 !== op ? op : [];
```

#### 552. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5255` → after: `L5906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5906) · [Before (L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5255)

```diff
-             Sx = null !== (rx = Yx.pbrMetallicRoughness) && void 0 !== rx ? rx : {},
+             Up = null !== (Tp = ip.pbrMetallicRoughness) && void 0 !== Tp ? Tp : {},
```

#### 553. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5259` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5910) · [Before (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5259)

```diff
-           return JSON.stringify([dx, Gx, null !== (vx = Sx.baseColorFactor) && void 0 !== vx ? vx : [1, 1, 1, 1], null !== (Bx = Yx.emissiveFactor) && void 0 !== Bx ? Bx : [0, 0, 0], null !== (ox = Yx.doubleSided) && void 0 !== ox && ox, null !== (fx = Yx.alphaMode) && void 0 !== … [truncated]
+           return JSON.stringify([rp, dp, null !== (zp = Up.baseColorFactor) && void 0 !== zp ? zp : [1, 1, 1, 1], null !== (Op = ip.emissiveFactor) && void 0 !== Op ? Op : [0, 0, 0], null !== (Dp = ip.doubleSided) && void 0 !== Dp && Dp, null !== (ap = ip.alphaMode) && void 0 !== … [truncated]
```

#### 554. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5288` → after: `L5939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5939) · [Before (L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5288)

```diff
-         if ("extensions" === Ex && Object.keys(null !== Hx && void 0 !== Hx ? Hx : {}).some((xx => !tx.has(xx))) || bx(Hx)) return !0
+         if ("extensions" === op && Object.keys(null !== gp && void 0 !== gp ? gp : {}).some((pp => !Rp.has(pp))) || Ap(gp)) return !0
```

#### 555. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5300` → after: `L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5951) · [Before (L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5300)

```diff
-       const jx = null !== (Bx = Zx.byteOffset) && void 0 !== Bx ? Bx : 0,
+       const Cp = null !== (Op = qp.byteOffset) && void 0 !== Op ? Op : 0,
```

#### 556. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5306` → after: `L5957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5957) · [Before (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5306)

```diff
-       return [(Gx = Ex.subarray(jx, jx + Yx), `${nx(Gx,2166136261).toString(16)}-${nx(Gx,1867293075).toString(16)}-${Gx.length}`), Px.mimeType, null !== (ox = Hx.texCoord) && void 0 !== ox ? ox : 0, null !== (fx = Sx.wrapS) && void 0 !== fx ? fx : ax, null !== (cx = Sx.wrapT) &&  … [truncated]
+       return [(dp = op.subarray(Cp, Cp + ip), `${sp(dp,2166136261).toString(16)}-${sp(dp,1867293075).toString(16)}-${dp.length}`), jp.mimeType, null !== (Dp = gp.texCoord) && void 0 !== Dp ? Dp : 0, null !== (ap = Up.wrapS) && void 0 !== ap ? ap : vp, null !== (Bp = Up.wrapT) &&  … [truncated]
```

#### 557. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5314-L5317` → after: `L5965-L5968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5965-L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5965-L5968) · [Before (L5314-L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5314-L5317)

```diff
-     var wx = Hx(43208),
-       Dx = Hx(42801),
-       Fx = Hx(42756),
-       Xx = Hx(3130);
+     var Jp = gp(44139),
+       Lp = gp(43712),
+       kp = gp(43675),
+       Mp = gp(3329);
```

#### 558. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5322` → after: `L5973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5973) · [Before (L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5322)

```diff
-       return qx * (null !== (Ex = xx.modelScale) && void 0 !== Ex ? Ex : 1)
+       return np * (null !== (op = pp.modelScale) && void 0 !== op ? op : 1)
```

#### 559. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5331` → after: `L5982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5982) · [Before (L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5331)

```diff
-       } = null !== (Ex = xx.customModelInfo) && void 0 !== Ex ? Ex : {}, fx = null !== (Hx = null === (Kx = xx.model) || void 0 === Kx ? void 0 : Kx.split("|")) && void 0 !== Hx ? Hx : [], cx = fx.includes("rotatable") && rx.g.includes(fx[0]), Tx = cx || "CustomModel" === fx[0];
+       } = null !== (op = pp.customModelInfo) && void 0 !== op ? op : {}, ap = null !== (gp = null === (Zp = pp.model) || void 0 === Zp ? void 0 : Zp.split("|")) && void 0 !== gp ? gp : [], Bp = ap.includes("rotatable") && Tp.f.includes(ap[0]), Ip = Bp || "CustomModel" === ap[0];
```

#### 560. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5334-L5336` → after: `L5985-L5987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5985-L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5985-L5987) · [Before (L5334-L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5334-L5336)

```diff
-         yOffset: Tx ? vx : 0,
-         yRotation: cx ? Bx : 0,
-         xRotation: cx ? ox : 0
+         yOffset: Ip ? zp : 0,
+         yRotation: Bp ? Op : 0,
+         xRotation: Bp ? Dp : 0
```

#### 561. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5341-L5342` → after: `L5992-L5993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5992-L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L5992-L5993) · [Before (L5341-L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5341-L5342)

```diff
-       const Ex = vx.h[xx.meta.rootName];
-       return (0, Bx.F)(xx.blockModel) || xx.blockModel === Ex.blockModel ? Ex : xx
+       const op = zp.k[pp.meta.rootName];
+       return (0, Op.G)(pp.blockModel) || pp.blockModel === op.blockModel ? op : pp
```

#### 562. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5369-L5370` → after: `L6020-L6021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6020-L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6020-L6021) · [Before (L5369-L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5369-L5370)

```diff
-         emissiveColor: null !== (Ex = null === (Hx = xx.emissiveColor) || void 0 === Hx ? void 0 : Hx.join(",")) && void 0 !== Ex ? Ex : "",
-         textureAnimation: xx.textureAnimation ? `${xx.textureAnimation.frames}x${xx.textureAnimation.animationInterval}` : ""
+         emissiveColor: null !== (op = null === (gp = pp.emissiveColor) || void 0 === gp ? void 0 : gp.join(",")) && void 0 !== op ? op : "",
+         textureAnimation: pp.textureAnimation ? `${pp.textureAnimation.frames}x${pp.textureAnimation.animationInterval}` : ""
```

#### 563. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5381` → after: `L6032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6032) · [Before (L5381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5381)

```diff
-       if (Yx.d.getModelOverride(Ex)) return null;
+       if (ip.c.getModelOverride(op)) return null;
```

#### 564. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5385` → after: `L6036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6036) · [Before (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5385)

```diff
-         const Hx = (0, Px.j)(Yx.d.getModel(xx, Sx.e.BLOCK).url);
+         const gp = (0, jp.f)(ip.c.getModel(pp, Up.d.BLOCK).url);
```

#### 565. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5388` → after: `L6039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6039) · [Before (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5388)

```diff
-           Kx = Ax((0, Px.e)(Hx.base64))
+           Zp = Fp((0, jp.b)(gp.base64))
```

#### 566. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5394` → after: `L6045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6045) · [Before (L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5394)

```diff
-       return null === Kx ? null : `${Kx}|${Mx(Hx)}`
+       return null === Zp ? null : `${Zp}|${Hp(gp)}`
```

#### 567. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5398` → after: `L6049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6049) · [Before (L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5398)

```diff
-       if ((0, Zx.d)(xx), !Ex.blockModel) throw new Error(`"${Ex.name}" has a GLB model type ("${Ex.model}") but no blockModel`);
+       if ((0, qp.e)(pp), !op.blockModel) throw new Error(`"${op.name}" has a GLB model type ("${op.model}") but no blockModel`);
```

#### 568. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5436-L5439` → after: `L6087-L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6087-L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6087-L6090) · [Before (L5436-L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5436-L5439)

```diff
-           await Yx.d.requiredAssetsAreGenerated();
-           const Zx = Yx.d.getModelOverride(vx) ? void 0 : Px.textureAnimation,
-             dx = Yx.d.getModel(vx, Sx.e.BLOCK).url,
-             Gx = () => Yx.d.getModelOverride(vx) ? {
+           await ip.c.requiredAssetsAreGenerated();
+           const qp = ip.c.getModelOverride(zp) ? void 0 : jp.textureAnimation,
+             rp = ip.c.getModel(zp, Up.d.BLOCK).url,
+             dp = () => ip.c.getModelOverride(zp) ? {
```

#### 569. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5442` → after: `L6093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6093) · [Before (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5442)

```diff
-                 rootUrl: Yx.d.getModel(vx, Sx.e.BLOCK, !0).url
+                 rootUrl: ip.c.getModel(zp, Up.d.BLOCK, !0).url
```

#### 570. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5460-L5462` → after: `L6111-L6113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6111-L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6111-L6113) · [Before (L5460-L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5460-L5462)

```diff
-                 } = (0, Fx.d)({
-                   name: `${vx}BlockModelMeshMat`,
-                   xx: xx,
+                 } = (0, kp.b)({
+                   name: `${zp}BlockModelMeshMat`,
+                   ip: pp,
```

#### 571. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5464` → after: `L6115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6115) · [Before (L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5464)

```diff
-                     ...(0, wx.c)(Ex, rx, Lx, !!Px.unlit),
+                     ...(0, Jp.b)(op, Tp, Ep, !!jp.unlit),
```

#### 572. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5471` → after: `L6122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6122) · [Before (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5471)

```diff
-                     fillMode: 0 === Kx.primitive.mode ? ox.b.PointListDrawMode : ox.b.TriangleFillMode
+                     fillMode: 0 === Zp.primitive.mode ? Dp.e.PointListDrawMode : Dp.e.TriangleFillMode
```

#### 573. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5474` → after: `L6125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6125) · [Before (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5474)

```diff
-                     (0, Tx.p)(xx, px.b, (0, px.e)(Zx.frames, Zx.animationInterval))
+                     (0, Ip.l)(pp, lp.d, (0, lp.h)(qp.frames, qp.animationInterval))
```

#### 574. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5481` → after: `L6132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6132) · [Before (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5481)

```diff
-             const hx = (await Promise.allSettled([Ex.decodeGeometries(), cx && (0, fx.o)(cx)])).find((xx => "rejected" === xx.status));
+             const bp = (await Promise.allSettled([op.decodeGeometries(), Bp && (0, ap.n)(Bp)])).find((pp => "rejected" === pp.status));
```

#### 575. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5491` → after: `L6142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6142) · [Before (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5491)

```diff
-           if (!ux) throw new Error(`"${vx}" imported no renderable mesh`);
+           if (!Vp) throw new Error(`"${zp}" imported no renderable mesh`);
```

#### 576. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5495` → after: `L6146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6146) · [Before (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5495)

```diff
-           } = ux, Ax = null !== (rx = ux.material) && void 0 !== rx ? rx : await Hx, bx = (0, jx.p)(ax, Rx);
+           } = Vp, Fp = null !== (Tp = Vp.material) && void 0 !== Tp ? Tp : await gp, Ap = (0, Cp.j)(vp, Sp);
```

#### 577. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5498` → after: `L6149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6149) · [Before (L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5498)

```diff
-           (0, hx.i)(bx, ax.worldMatrix(Rx, !0, Bx.scale), !0);
+           (0, bp.g)(Ap, vp.worldMatrix(Sp, !0, Op.scale), !0);
```

#### 578. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5505` → after: `L6156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6156) · [Before (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5505)

```diff
-             return Kx.d.Translation(0, Ex, 0).multiply(Kx.d.RotationYawPitchRoll(Hx, rx, 0))
+             return Zp.c.Translation(0, op, 0).multiply(Zp.c.RotationYawPitchRoll(gp, Tp, 0))
```

#### 579. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5507` → after: `L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6158) · [Before (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5507)

```diff
-           Qx.isIdentity() || (0, hx.i)(bx, Qx.m, !0);
+           yp.isIdentity() || (0, bp.g)(Ap, yp.m, !0);
```

#### 580. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5509-L5511` → after: `L6160-L6162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6160-L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6160-L6162) · [Before (L5509-L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5509-L5511)

```diff
-           Px.unlit || tx || (bx.named.color = (0, jx.n)(bx.positions.length / 3, jx.b, bx.named.color));
-           const nx = (0, cx.h)((0, Xx.e)().Op, `${vx}blockGlbMesh`, bx);
-           return nx.sideOrientation = ox.b.ClockWiseSideOrientation, nx.rotationQuaternion = Rx.part ? null : Kx.e.Identity(), nx.hasVertexAlpha = !Rx.primitive.draco && (0, wx.g)(Rx.primitive), nx.material = Ax, nx.KJ = !1, nx
+           jp.unlit || Rp || (Ap.named.color = (0, Cp.g)(Ap.positions.length / 3, Cp.b, Ap.named.color));
+           const sp = (0, Bp.h)((0, Mp.g)().sl, `${zp}blockGlbMesh`, Ap);
+           return sp.sideOrientation = Dp.e.ClockWiseSideOrientation, sp.rotationQuaternion = Sp.part ? null : Zp.d.Identity(), sp.hasVertexAlpha = !Sp.primitive.draco && (0, Jp.f)(Sp.primitive), sp.material = Fp, sp.rG = !1, sp
```

#### 581. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5530` → after: `L6181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6181) · [Before (L5530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5530)

```diff
-   43206: (xx, Ex, Hx) => {
+   44132: (pp, op, gp) => {
```

#### 582. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5532` → after: `L6183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6183) · [Before (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5532)

```diff
-       d: () => Kx
+       e: () => Zp
```

#### 583. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5537` → after: `L6188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6188) · [Before (L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5537)

```diff
-   43215: (xx, Ex, Hx) => {
+   44149: (pp, op, gp) => {
```

#### 584. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5539` → after: `L6190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6190) · [Before (L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5539)

```diff
-       e: () => rx
+       b: () => Tp
```

#### 585. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5541` → after: `L6192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6192) · [Before (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5541)

```diff
-     var Kx = Hx(42935);
+     var Zp = gp(43858);
```

#### 586. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5558` → after: `L6209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6209) · [Before (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5558)

```diff
-   42656: (xx, Ex, Hx) => {
+   43570: (pp, op, gp) => {
```

#### 587. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5560-L5561` → after: `L6211-L6212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6211-L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6211-L6212) · [Before (L5560-L5561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5560-L5561)

```diff
-       b: () => Ax,
-       e: () => tx
+       d: () => Fp,
+       g: () => Rp
```

#### 588. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5563-L5567` → after: `L6214-L6218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6214-L6218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6214-L6218) · [Before (L5563-L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5563-L5567)

```diff
-     var Kx = Hx(468),
-       rx = Hx(2391),
-       vx = Hx(40411),
-       Bx = Hx(41945),
-       ox = Hx(42659);
+     var Zp = gp(441),
+       Tp = gp(2550),
+       zp = gp(41204),
+       Op = gp(42747),
+       Dp = gp(43572);
```

#### 589. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5602` → after: `L6253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/121.js#L6253) · [Before (L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/121.js#L5602)

```diff
-       dx = new Bx.e;
+       rp = new Op.d;
```
