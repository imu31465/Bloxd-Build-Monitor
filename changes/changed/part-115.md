# Changed — Bundle Modifications Report (Part 115 / 129)

- **Updated at**: `2026-12-19T01:32 JST`
- **Part**: `115 / 129` (**413** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 114](part-114.md) · [Part 116 →](part-116.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50 · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1139 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 196. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1977` → after: `L2046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2046) · [Before (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1977)

```diff
-         const FU = this.shot ? this.shot.update(eU, jU) : this.Cu.getDefaultPose();
+         const qe = this.shot ? this.shot.update(Ne, Pe) : this.xR.getDefaultPose();
```

#### 197. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1983` → after: `L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2052) · [Before (L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1983)

```diff
-         if (OU.headingDelta = Number.isFinite(OU.headingDelta) ? (0, IU.A)(OU.headingDelta, FU.heading - OU.from.heading) : (0, IU.z)(OU.from.heading, FU.heading), function(UU, jU, eU, nU, FU) {
+         if (ye.headingDelta = Number.isFinite(ye.headingDelta) ? (0, Ue.D)(ye.headingDelta, qe.heading - ye.from.heading) : (0, Ue.A)(ye.from.heading, qe.heading), function(ee, Pe, Ne, Me, qe) {
```

#### 198. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1985-L1986` → after: `L2054-L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2054-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2054-L2055) · [Before (L1985-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1985-L1986)

```diff
-             FU.heading = (0, IU.w)(UU.heading + eU * nU), FU.pitch = UU.pitch + (jU.pitch - UU.pitch) * nU, FU.fov = UU.fov + (jU.fov - UU.fov) * nU
-           }(OU.from, FU, OU.headingDelta, (0, wj.r)(pU, OU.easing), this.mixed), pU >= 1) {
+             qe.heading = (0, Ue.x)(ee.heading + Ne * Me), qe.pitch = ee.pitch + (Pe.pitch - ee.pitch) * Me, qe.fov = ee.fov + (Pe.fov - ee.fov) * Me
+           }(ye.from, qe, ye.headingDelta, (0, QP.m)(Ye, ye.easing), this.mixed), Ye >= 1) {
```

#### 199. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1999-L2000` → after: `L2068-L2069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2068-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2068-L2069) · [Before (L1999-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1999-L2000)

```diff
-         aj(UU) ? Jj(UU, jU) : this.hasOutput || Jj(this.Cu.getDefaultPose(), jU), jU.pitch = (0, IU.m)(jU.pitch);
-         const eU = this.Cu.getDefaultFov(),
+         HP(ee) ? hP(ee, Pe) : this.hasOutput || hP(this.xR.getDefaultPose(), Pe), Pe.pitch = (0, Ue.j)(Pe.pitch);
+         const Ne = this.xR.getDefaultFov(),
```

#### 200. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2007-L2008` → after: `L2076-L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2076-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2076-L2077) · [Before (L2007-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2007-L2008)

```diff
-     var He = eU(44159),
-       De = eU(4307);
+     var FN = Ne(43702),
+       SN = Ne(4231);
```

#### 201. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2013` → after: `L2082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2082) · [Before (L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2013)

```diff
-       return (0 | jU) === jU ? jU : null
+       return (0 | Pe) === Pe ? Pe : null
```

#### 202. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2022` → after: `L2091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2091) · [Before (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2022)

```diff
-         }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.nn = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localI … [truncated]
+         }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Ay = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localI … [truncated]
```

#### 203. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2025` → after: `L2094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2094) · [Before (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2025)

```diff
-         this.defaultPoseRead = !1, this.nn = null;
+         this.defaultPoseRead = !1, this.Ay = null;
```

#### 204. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2027` → after: `L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2096) · [Before (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2027)

```diff
-         null !== UU && (this.defaultFov = (0, YU.s)(WU.xb.fov(UU, 0)), this.baseFov = (0, YU.s)(WU.xb.baseFov(UU, 0)), this.aspect = WU.xb.aspect(UU, 0), this.bodyHeading = WU.xb.bodyHeading(UU, 0))
+         null !== ee && (this.defaultFov = (0, ne.E)(he.xb.fov(ee, 0)), this.baseFov = (0, ne.E)(he.xb.baseFov(ee, 0)), this.aspect = he.xb.aspect(ee, 0), this.bodyHeading = he.xb.bodyHeading(ee, 0))
```

#### 205. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2049` → after: `L2118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2118) · [Before (L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2049)

```diff
-         return jU === eU && eU !== WU.cd ? this.viewHeading : this.readEntity(UU) ? this.entityHeading : null
+         return Pe === Ne && Ne !== he.$c ? this.viewHeading : this.readEntity(ee) ? this.entityHeading : null
```

#### 206. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2059` → after: `L2128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2128) · [Before (L2059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2059)

```diff
-         return nU < eU - 1e-6 ? nU : null
+         return Me < Ne - 1e-6 ? Me : null
```

#### 207. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2066` → after: `L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2135) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2066)

```diff
-         const jU = this.api.queries.directorDefaultPose() >= WU.pb.BYTES ? this.api.scratchData(WU.pb.BYTES, "the director's default pose") : null;
+         const Pe = this.api.queries.directorDefaultPose() >= he.qb.BYTES ? this.api.scratchData(he.qb.BYTES, "the director's default pose") : null;
```

#### 208. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2068-L2069` → after: `L2137-L2138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2137-L2138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2137-L2138) · [Before (L2068-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2068-L2069)

```diff
-         for (let eU = 0; eU < 3; eU++) UU.position[eU] = WU.pb.eye(jU, 0, eU);
-         return UU.heading = WU.pb.heading(jU, 0), UU.pitch = WU.pb.pitch(jU, 0), UU
+         for (let Ne = 0; Ne < 3; Ne++) ee.position[Ne] = he.qb.eye(Pe, 0, Ne);
+         return ee.heading = he.qb.heading(Pe, 0), ee.pitch = he.qb.pitch(Pe, 0), ee
```

#### 209. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2083-L2084` → after: `L2152-L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2152-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2152-L2153) · [Before (L2083-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2083-L2084)

```diff
-         if (jU === this.nn) return this.entityLive;
-         this.nn = jU;
+         if (Pe === this.Ay) return this.entityLive;
+         this.Ay = Pe;
```

#### 210. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2108-L2110` → after: `L2177-L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2177-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2177-L2179) · [Before (L2108-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2108-L2110)

```diff
-         this.options = UU, this.Cu = void 0, this.director = void 0, this.latest = Se, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
-           mI: 0,
-           nG: 0
+         this.options = ee, this.xR = void 0, this.director = void 0, this.latest = KN, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
+           gJ: 0,
+           iJ: 0
```

#### 211. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2119` → after: `L2188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2188) · [Before (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2119)

```diff
-         }, this.lastAnswer = WU.nb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.QA = new Int32Array(3 * WU.Td), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * WU.Td), this.Cu = new Le(UU.api), this.director = new te(this.C … [truncated]
+         }, this.lastAnswer = he.nb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.PL = new Int32Array(3 * he.Od), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * he.Od), this.xR = new jN(ee.api), this.director = new VN(this.x … [truncated]
```

#### 212. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2124` → after: `L2193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2193) · [Before (L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2124)

```diff
-           jU = (0, He.c)(UU)
+           Pe = (0, FN.b)(ee)
```

#### 213. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2147` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2216) · [Before (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2147)

```diff
-           Cu: pU
+           xR: Ye
```

#### 214. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2150` → after: `L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2219) · [Before (L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2150)

```diff
-         if (0 !== (nU & WU.vb.Held) || pU.setViewHeading((0, IU.w)(pU.bodyHeading)), void 0 !== this.pending) {
+         if (0 !== (Me & he.vb.Held) || Ye.setViewHeading((0, Ue.x)(Ye.bodyHeading)), void 0 !== this.pending) {
```

#### 215. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2154` → after: `L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2223) · [Before (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2154)

```diff
-         this.readLook((0, De.c)(jU), (0, De.c)(eU), nU, (0, De.c)(FU), (0, De.c)(OU));
+         this.readLook((0, SN.e)(Pe), (0, SN.e)(Ne), Me, (0, SN.e)(qe), (0, SN.e)(ye));
```

#### 216. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2158` → after: `L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2227) · [Before (L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2158)

```diff
-         return lj(KU.position, TU.position), TU.heading = (0, IU.w)(KU.heading), TU.pitch = (0, IU.m)(KU.pitch), TU.fovRadians = (0, YU.g)(KU.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
+         return mP(te.position, le.position), le.heading = (0, Ue.x)(te.heading), le.pitch = (0, Ue.j)(te.pitch), le.fovRadians = (0, ne.m)(te.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
```

#### 217. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2192` → after: `L2261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2261) · [Before (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2192)

```diff
-         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new te(this.Cu), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (UU = … [truncated]
+         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new VN(this.xR), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ee = … [truncated]
```

#### 218. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2200` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2269) · [Before (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2200)

```diff
-           const eU = "default" === UU.mode ? "movement" : null !== (jU = UU.playerFacing) && void 0 !== jU ? jU : "movement";
+           const Ne = "default" === ee.mode ? "movement" : null !== (Pe = ee.playerFacing) && void 0 !== Pe ? Pe : "movement";
```

#### 219. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2213` → after: `L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2282) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2213)

```diff
-         (0, hj.j)(OU);
+         (0, EP.h)(ye);
```

#### 220. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2215` → after: `L2284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2284) · [Before (L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2215)

```diff
-         if (null === this.mouseTurns && !pU) return OU.mI = 0, OU.nG = 0, void(OU.pointedAt = void 0);
+         if (null === this.mouseTurns && !Ye) return ye.gJ = 0, ye.iJ = 0, void(ye.pointedAt = void 0);
```

#### 221. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2219` → after: `L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2288) · [Before (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2219)

```diff
-           Cu: TU
+           xR: le
```

#### 222. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2222` → after: `L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2291) · [Before (L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2222)

```diff
-           return OU.mI = 0, OU.nG = 0, OU.pointedAt = void 0, void 0 !== nU ? FU ? (OU.pointedAt = nU, UU) : (0, IU.w)(nU.heading) : FU ? (OU.mI = jU, OU.nG = eU, UU) : (0, IU.w)(UU + jU)
+           return ye.gJ = 0, ye.iJ = 0, ye.pointedAt = void 0, void 0 !== Me ? qe ? (ye.pointedAt = Me, ee) : (0, Ue.x)(Me.heading) : qe ? (ye.gJ = Pe, ye.iJ = Ne, ee) : (0, Ue.x)(ee + Pe)
```

#### 223. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2227` → after: `L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2296) · [Before (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2227)

```diff
-           eU = Math.min(UU.length, WU.Td);
+           Ne = Math.min(ee.length, he.Od);
```

#### 224. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2229` → after: `L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2298) · [Before (L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2229)

```diff
-           for (let eU = 0; eU < 3; eU++) jU[3 * nU + eU] = Math.floor(UU[nU][eU] / WU.C);
+           for (let Ne = 0; Ne < 3; Ne++) Pe[3 * Me + Ne] = Math.floor(ee[Me][Ne] / he.B);
```

#### 225. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2234` → after: `L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2303) · [Before (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2234)

```diff
-           QA: jU,
+           PL: Pe,
```

#### 226. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2243` → after: `L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2312) · [Before (L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2243)

```diff
-         null !== UU && (0, WU.Nf)(UU, 0, this.QA, this.centresLen) && (this.centresUnsent = !1)
+         null !== ee && (0, he.Gf)(ee, 0, this.PL, this.centresLen) && (this.centresUnsent = !1)
```

#### 227. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2247` → after: `L2316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2316) · [Before (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2247)

```diff
-         return null !== (UU = null === (jU = (eU = this.options).screen) || void 0 === jU ? void 0 : jU.call(eU)) && void 0 !== UU ? UU : ce
+         return null !== (ee = null === (Pe = (Ne = this.options).screen) || void 0 === Pe ? void 0 : Pe.call(Ne)) && void 0 !== ee ? ee : zN
```

#### 228. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2251` → after: `L2320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2320) · [Before (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2251)

```diff
-         return (null !== (UU = this.options.isPageHidden) && void 0 !== UU ? UU : Ne)()
+         return (null !== (ee = this.options.isPageHidden) && void 0 !== ee ? ee : WN)()
```

#### 229. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2255` → after: `L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2324) · [Before (L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2255)

```diff
-         return null !== (UU = null === (jU = (eU = this.options).now) || void 0 === jU ? void 0 : jU.call(eU)) && void 0 !== UU ? UU : performance.now()
+         return null !== (ee = null === (Pe = (Ne = this.options).now) || void 0 === Pe ? void 0 : Pe.call(Ne)) && void 0 !== ee ? ee : performance.now()
```

#### 230. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2258-L2262` → after: `L2327-L2331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2327-L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2327-L2331) · [Before (L2258-L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2258-L2262)

```diff
-     var oe = eU(938);
-     var Ee = eU(41934);
-     const Be = WU.C * WU.C * WU.C,
-       Ze = Math.log2(WU.C),
-       re = WU.C - 1,
+     var DN = Ne(923);
+     var JN = Ne(41463);
+     const vN = he.B * he.B * he.B,
+       pN = Math.log2(he.B),
+       AN = he.B - 1,
```

#### 231. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2264` → after: `L2333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2333) · [Before (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2264)

```diff
-       Ie = WU.T.BYTES / 4,
+       UN = he.Q.BYTES / 4,
```

#### 232. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2268` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2337) · [Before (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2268)

```diff
-       return UU * WU.C * WU.C + jU * WU.C + eU
+       return ee * he.B * he.B + Pe * he.B + Ne
```

#### 233. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2288` → after: `L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2357) · [Before (L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2288)

```diff
-         this.table = UU, this.slot = jU, this.generation = eU, this.epoch = nU, this.EA = new Ve(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = Ge, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
+         this.table = ee, this.slot = Pe, this.generation = Ne, this.epoch = Me, this.cR = new TN(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = wN, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
```

#### 234. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2290` → after: `L2359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2359) · [Before (L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2290)

```diff
-       get VjU() {
+       get eNe() {
```

#### 235. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2295` → after: `L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2364) · [Before (L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2295)

```diff
-           jU = this.layers ??= new Uint16Array(WU.C);
+           Pe = this.layers ??= new Uint16Array(he.B);
```

#### 236. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2352-L2353` → after: `L2421-L2422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2421-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2421-L2422) · [Before (L2352-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2352-L2353)

```diff
-       const eU = UU[jU * WU.C];
-       for (let nU = 0; nU < WU.C; nU++) {
+       const Ne = ee[Pe * he.B];
+       for (let Me = 0; Me < he.B; Me++) {
```

#### 237. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2355` → after: `L2424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2424) · [Before (L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2355)

```diff
-         for (let jU = 0; jU < WU.C; jU++)
+         for (let Pe = 0; Pe < he.B; Pe++)
```

#### 238. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2370-L2374` → after: `L2439-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2439-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2439-L2443) · [Before (L2370-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2370-L2374)

```diff
-         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, OU === WU.W.ResetAll) return this.chunks.clear(), void this.epoch++;
-         if (OU !== WU.W.Stored && OU !== WU.W.Unloaded) throw new JU.b(`ChunkSlot flags ${OU}`);
-         const pU = (0, Ee.e)(UU, jU, eU);
-         if (pU < 0) return;
-         if (OU === WU.W.Unloaded) return void this.chunks.delete(pU);
+         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, ye === he.T.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
+         if (ye !== he.T.Stored && ye !== he.T.Unloaded) throw new me.b(`ChunkSlot flags ${ye}`);
+         const Ye = (0, JN.d)(ee, Pe, Ne);
+         if (Ye < 0) return null;
+         if (ye === he.T.Unloaded) return this.chunks.delete(Ye), null;
```

#### 239. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2376` → after: `L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2445) · [Before (L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2376)

```diff
-         (null === KU || void 0 === KU ? void 0 : KU.slot) === nU && KU.generation === FU || this.chunks.set(pU, new ie(this, nU, FU, this.epoch))
+         return (null === te || void 0 === te ? void 0 : te.slot) === Me && te.generation === qe || this.chunks.set(Ye, new gN(this, Me, qe, this.epoch)), void 0 === te ? "arrived" : null
```

#### 240. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2404` → after: `L2473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2473) · [Before (L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2404)

```diff
-         UU !== this.slotsBuffer && (this.slotsBuffer = UU, this.slots = null !== (jU = (0, JU.m)(Uint32Array, UU, this.slotsPtr, this.slotsLen * Ie, "the chunk directory")) && void 0 !== jU ? jU : Qe);
+         ee !== this.slotsBuffer && (this.slotsBuffer = ee, this.slots = null !== (Pe = (0, me.m)(Uint32Array, ee, this.slotsPtr, this.slotsLen * UN, "the chunk directory")) && void 0 !== Pe ? Pe : rN);
```

#### 241. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2410` → after: `L2479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2479) · [Before (L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2410)

```diff
-           return null !== (eU = (0, JU.m)(Uint16Array, UU, jU, Be, "a chunk's voxels")) && void 0 !== eU ? eU : Ge
+           return null !== (Ne = (0, me.m)(Uint16Array, ee, Pe, vN, "a chunk's voxels")) && void 0 !== Ne ? Ne : wN
```

#### 242. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2418` → after: `L2487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2487) · [Before (L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2418)

```diff
-         return null !== (nU = this.chunks.get((0, Ee.e)(UU, jU, eU))) && void 0 !== nU ? nU : null
+         return null !== (Me = this.chunks.get((0, JN.d)(ee, Pe, Ne))) && void 0 !== Me ? Me : null
```

#### 243. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2431` → after: `L2500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2500) · [Before (L2431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2431)

```diff
-         return null !== (nU = KU.written(TU)) && void 0 !== nU ? nU : KU.voxelData()[TU]
+         return null !== (Me = te.written(le)) && void 0 !== Me ? Me : te.voxelData()[le]
```

#### 244. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2440` → after: `L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2509) · [Before (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2440)

```diff
-         return null !== (nU = null === (FU = this.chunks.get((0, Ee.e)(UU, jU, eU))) || void 0 === FU ? void 0 : FU.VjU) && void 0 !== nU ? nU : null
+         return null !== (Me = null === (qe = this.chunks.get((0, JN.d)(ee, Pe, Ne))) || void 0 === qe ? void 0 : qe.eNe) && void 0 !== Me ? Me : null
```

#### 245. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2443` → after: `L2512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2512) · [Before (L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2443)

```diff
-         const TU = WU.C;
+         const le = he.B;
```

#### 246. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2452` → after: `L2521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2521) · [Before (L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2452)

```diff
-               const WU = this.chunks.get((0, Ee.e)(FU, qU, nU));
+               const he = this.chunks.get((0, JN.d)(qe, Qe, Me));
```

#### 247. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2457` → after: `L2526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2526) · [Before (L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2457)

```diff
-                 tU = WU.HW,
+                 de = he.rh,
```

#### 248. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2479` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2548) · [Before (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2479)

```diff
-           const uU = oe.g.ou,
+           const xe = DN.d.ix,
```

#### 249. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2496-L2497` → after: `L2565-L2566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2565-L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2565-L2566) · [Before (L2496-L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2496-L2497)

```diff
-                   SU = HU.HW,
-                   cU = HU.EA,
+                   je = Ve.rh,
+                   Ke = Ve.cR,
```

#### 250. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2518` → after: `L2587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2587) · [Before (L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2518)

```diff
-           return null !== (nU = this.chunks.get((0, Ee.e)(UU, jU, eU))) && void 0 !== nU ? nU : null
+           return null !== (Me = this.chunks.get((0, JN.d)(ee, Pe, Ne))) && void 0 !== Me ? Me : null
```

#### 251. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2537` → after: `L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2606) · [Before (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2537)

```diff
-         UU !== this.walkBuffer && (this.walkBuffer = UU, this.walk = null !== (jU = (0, JU.m)(Uint32Array, UU, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== jU ? jU : Qe);
+         ee !== this.walkBuffer && (this.walkBuffer = ee, this.walk = null !== (Pe = (0, me.m)(Uint32Array, ee, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Pe ? Pe : rN);
```

#### 252. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2542` → after: `L2611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2611) · [Before (L2542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2542)

```diff
-         const nU = (0, Ee.e)(UU >> Ze, jU >> Ze, eU >> Ze);
+         const Me = (0, JN.d)(ee >> pN, Pe >> pN, Ne >> pN);
```

#### 253. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2546-L2554` → after: `L2615-L2623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2615-L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2615-L2623) · [Before (L2546-L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2546-L2554)

```diff
-     var ke = eU(46753),
-       se = eU(45605),
-       be = eU(45716),
-       Me = eU(38984),
-       xe = eU(15),
-       ve = eU(46759),
-       Pe = eU(42474),
-       de = eU(39323),
-       Un = eU(46763);
+     var fN = Ne(46234),
+       IN = Ne(45104),
+       iN = Ne(45232),
+       ON = Ne(38536),
+       cN = Ne(23),
+       aN = Ne(46236),
+       bN = Ne(42023),
+       eM = Ne(38843),
+       PM = Ne(46244);
```

#### 254. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2564` → after: `L2633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2633) · [Before (L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2564)

```diff
-       en = Un.d / Un.g * 1e3 + 200;
+       MM = PM.g / PM.l * 1e3 + 200;
```

#### 255. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2570-L2571` → after: `L2639-L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2639-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2639-L2640) · [Before (L2570-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2570-L2571)

```diff
-         const eU = (0, Un.k)(UU, jU);
-         null !== eU && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(UU)}: 100 are already waiting to be sent`) : (this.held.push({
+         const Ne = (0, PM.m)(ee, Pe);
+         null !== Ne && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(ee)}: 100 are already waiting to be sent`) : (this.held.push({
```

#### 256. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2580` → after: `L2649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2649) · [Before (L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2580)

```diff
-         return this.sentAt.length < Un.d || this.clock.now() - this.sentAt[0] >= en
+         return this.sentAt.length < PM.g || this.clock.now() - this.sentAt[0] >= MM
```

#### 257. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2583` → after: `L2652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2652) · [Before (L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2583)

```diff
-         this.sentAt.push(this.clock.now()), this.sentAt.length > Un.d && this.sentAt.shift(), this.send(UU)
+         this.sentAt.push(this.clock.now()), this.sentAt.length > PM.g && this.sentAt.shift(), this.send(ee)
```

#### 258. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2586` → after: `L2655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2655) · [Before (L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2586)

```diff
-         if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= Un.e) return;
+         if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= PM.j) return;
```

#### 259. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2591` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2660) · [Before (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2591)

```diff
-           return jU.tq
+           return Pe.xl
```

#### 260. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2593` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2662) · [Before (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2593)

```diff
-         this.held.length = 0, console.warn(`Dropping ${UU.length} game messages, the oldest held over ${Un.e} ms: ${JSON.stringify(UU)}`)
+         this.held.length = 0, console.warn(`Dropping ${ee.length} game messages, the oldest held over ${PM.j} ms: ${JSON.stringify(ee)}`)
```

#### 261. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2607` → after: `L2676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2676) · [Before (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2607)

```diff
-     var Fn = eU(4409),
+     var yM = Ne(4330),
```

#### 262. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2617` → after: `L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2686) · [Before (L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2617)

```diff
-         return console.warn(`Invalid groundArrowPath colour "${UU}":`, jU), [...pn]
+         return console.warn(`Invalid groundArrowPath colour "${ee}":`, Pe), [...tM]
```

#### 263. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2620-L2621` → after: `L2689-L2690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2689-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2689-L2690) · [Before (L2620-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2620-L2621)

```diff
-     var Tn = eU(38980),
-       wn = eU(38969);
+     var sM = Ne(38529),
+       QM = Ne(38517);
```

#### 264. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3152-L3155` → after: `L3221-L3224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3221-L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3221-L3224) · [Before (L3152-L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3152-L3155)

```diff
-     var fn = eU(13538),
-       tn = eU(38949),
-       Hn = eU(1731),
-       Dn = eU(38974);
+     var XM = Ne(13347),
+       dM = Ne(38495),
+       VM = Ne(1723),
+       FM = Ne(38526);
```

#### 265. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3164-L3165` → after: `L3233-L3234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3233-L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3233-L3234) · [Before (L3164-L3165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3164-L3165)

```diff
-     var Zn = eU(38947),
-       rn = eU(966);
+     var JM = Ne(38493),
+       vM = Ne(948);
```

#### 266. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3168` → after: `L3237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3237) · [Before (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3168)

```diff
-         let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rn.c;
+         let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vM.d;
```

#### 267. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3211` → after: `L3280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3280) · [Before (L3211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3211)

```diff
-     var In = eU(44317);
+     var AM = Ne(43897);
```

#### 268. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3233` → after: `L3302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3302) · [Before (L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3233)

```diff
-       return 1 === eU ? jU : jU + Math.floor(nU() * eU)
+       return 1 === Ne ? Pe : Pe + Math.floor(Me() * Ne)
```

#### 269. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3266` → after: `L3335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3335) · [Before (L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3266)

```diff
-       Cn = oe.g.Tl * oe.g.playerEyeToHeightRatio,
+       gM = DN.d.jL * DN.d.playerEyeToHeightRatio,
```

#### 270. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3295` → after: `L3364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3364) · [Before (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3295)

```diff
-         this.createHowl = UU, this.listener = jU, this.now = eU, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwate … [truncated]
+         this.createHowl = ee, this.listener = Pe, this.now = Ne, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwate … [truncated]
```

#### 271. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3305-L3306` → after: `L3374-L3375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3374-L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3374-L3375) · [Before (L3305-L3306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3305-L3306)

```diff
-             const wU = 0 !== (FU & WU.be.Loop);
-             (0, Hn.k)("audio") && An[nU].startsWith("water") && (0, Hn.h)("audio", `water: play ${An[nU]} volume ${pU.toFixed(2)}${wU?" loop":""}${FU&WU.be.TwoD?"":" spatial (not the local player's)"}`), FU & WU.be.TwoD ? this.start(nU, !1, pU, OU, KU, wU, Vn(nU)) : this.startSpa … [truncated]
+             const se = 0 !== (qe & he.Yd.Loop);
+             (0, VM.p)("audio") && LM[Me].startsWith("water") && (0, VM.l)("audio", `water: play ${LM[Me]} volume ${Ye.toFixed(2)}${se?" loop":""}${qe&he.Yd.TwoD?"":" spatial (not the local player's)"}`), qe & he.Yd.TwoD ? this.start(Me, !1, Ye, ye, te, se, wM(Me)) : this.startSpa … [truncated]
```

#### 272. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3322` → after: `L3391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3391) · [Before (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3322)

```diff
-             void 0 !== FU && this.fade(FU, jU, eU, 0 !== (nU & WU._d.StopAfter))
+             void 0 !== qe && this.fade(qe, Pe, Ne, 0 !== (Me & he.Xd.StopAfter))
```

#### 273. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3344` → after: `L3413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3413) · [Before (L3344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3344)

```diff
-           if (tn.d.has(qn[Jn[UU]])) continue;
+           if (dM.b.has(xM[mM[ee]])) continue;
```

#### 274. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3364` → after: `L3433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3433) · [Before (L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3364)

```diff
-               of jU) this.howls.delete(UU), "loaded" === eU.state() ? (0, fn.f)(eU) : eU.unload()
+               of Pe) this.howls.delete(ee), "loaded" === Ne.state() ? (0, XM.i)(Ne) : Ne.unload()
```

#### 275. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3368` → after: `L3437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3437) · [Before (L3368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3368)

```diff
-         if (UU < WU.p.PlaySound || UU > WU.p.SoundReset) return !1;
+         if (ee < he.q.PlaySound || ee > he.q.SoundReset) return !1;
```

#### 276. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3370` → after: `L3439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3439) · [Before (L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3370)

```diff
-           return (0, WU.ke)(UU, jU, eU, nU, this.handlers)
+           return (0, he.ie)(ee, Pe, Ne, Me, this.handlers)
```

#### 277. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3376` → after: `L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3445) · [Before (L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3376)

```diff
-         const jU = 0 !== WU.w.underwater(UU, 0);
+         const Pe = 0 !== he.v.underwater(ee, 0);
```

#### 278. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3378` → after: `L3447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3447) · [Before (L3378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3378)

```diff
-         const eU = 0 !== WU.w.waterNear(UU, 0);
+         const Ne = 0 !== he.v.waterNear(ee, 0);
```

#### 279. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3388` → after: `L3457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3457) · [Before (L3388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3388)

```diff
-         for (let pU = 0; pU < 3; pU++) nU[2 - pU] = WU.w.listener(UU, 0, pU), nU[5 - pU] = WU.w.forward(UU, 0, pU), nU[8 - pU] = WU.w.up(UU, 0, pU);
+         for (let Ye = 0; Ye < 3; Ye++) Me[2 - Ye] = he.v.listener(ee, 0, Ye), Me[5 - Ye] = he.v.forward(ee, 0, Ye), Me[8 - Ye] = he.v.up(ee, 0, Ye);
```

#### 280. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3404` → after: `L3473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3473) · [Before (L3404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3404)

```diff
-           wU = KU[1] > 1 ? KU : null;
+           se = te[1] > 1 ? te : null;
```

#### 281. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3431` → after: `L3500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3500) · [Before (L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3431)

```diff
-           for (const [UU, jU] of this.live) jU.fadeMs = 0, jU.gain = jU.rel * this.master, (0, fn.c)(jU.howl, jU.gain, UU)
+           for (const [ee, Pe] of this.live) Pe.fadeMs = 0, Pe.gain = Pe.rel * this.master, (0, XM.f)(Pe.howl, Pe.gain, ee)
```

#### 282. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3454` → after: `L3523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3523) · [Before (L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3454)

```diff
-             const KU = this.level > 0 ? eU / this.level : eU > 0 && null !== (OU = null === (pU = this.live.get(jU)) || void 0 === pU ? void 0 : pU.rel) && void 0 !== OU ? OU : 0;
+             const te = this.level > 0 ? Ne / this.level : Ne > 0 && null !== (ye = null === (Ye = this.live.get(Pe)) || void 0 === Ye ? void 0 : Ye.rel) && void 0 !== ye ? ye : 0;
```

#### 283. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3460` → after: `L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3529) · [Before (L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3460)

```diff
-               return UU > 0 && UU < 1 / 0 ? UU : 1
+               return ee > 0 && ee < 1 / 0 ? ee : 1
```

#### 284. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3465` → after: `L3534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3534) · [Before (L3465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3465)

```diff
-             return (null !== (UU = null === (eU = this.live.get(jU)) || void 0 === eU ? void 0 : eU.rel) && void 0 !== UU ? UU : 0) * this.level
+             return (null !== (ee = null === (Ne = this.live.get(Pe)) || void 0 === Ne ? void 0 : Ne.rel) && void 0 !== ee ? ee : 0) * this.level
```

#### 285. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3469` → after: `L3538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3538) · [Before (L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3469)

```diff
-             return null !== (UU = null === (eU = this.live.get(jU)) || void 0 === eU ? void 0 : eU.rel) && void 0 !== UU ? UU : 0
+             return null !== (ee = null === (Ne = this.live.get(Pe)) || void 0 === Ne ? void 0 : Ne.rel) && void 0 !== ee ? ee : 0
```

#### 286. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3476` → after: `L3545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3545) · [Before (L3476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3476)

```diff
-                 refDistance: Me.e
+                 refDistance: ON.f
```

#### 287. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3495-L3496` → after: `L3564-L3565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3564-L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3564-L3565) · [Before (L3495-L3496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3495-L3496)

```diff
-           const eU = Jn[UU] === kn ? null : (0, Zn.h)(An[UU]),
-             nU = (0, Zn.f)(sn(jU), Math.sqrt(wU), TU);
+           const Ne = mM[ee] === rM ? null : (0, JM.j)(LM[ee]),
+             Me = (0, JM.h)(BM(Pe), Math.sqrt(se), le);
```

#### 288. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3514` → after: `L3583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3583) · [Before (L3514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3514)

```diff
-         }, lU.id), uU.pos(KU, pU, OU, lU.id), !FU && this.posed && (0, Dn.m)() && (0, Dn.i)(qn[Jn[UU]], An[UU], OU - this.pose[2], KU - this.pose[0]), lU
+         }, Le.id), xe.pos(te, Ye, ye, Le.id), !qe && this.posed && (0, FM.f)() && (0, FM.e)(xM[mM[ee]], LM[ee], ye - this.pose[2], te - this.pose[0]), Le
```

#### 289. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3534` → after: `L3603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3603) · [Before (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3534)

```diff
-         const wU = TU.play(fn.b),
+         const se = le.play(XM.d),
```

#### 290. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3536` → after: `L3605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3605) · [Before (L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3536)

```diff
-         return (0, fn.c)(TU, qU, wU), this.live.set(wU, {
+         return (0, XM.f)(le, Qe, se), this.live.set(se, {
```

#### 291. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3585` → after: `L3654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3654) · [Before (L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3585)

```diff
-         eU && (vn(eU), eU.fadeMs = 0, eU.rel = sn(jU), eU.gain = eU.rel * this.master, (0, fn.c)(eU.howl, eU.gain, UU))
+         Ne && (iM(Ne), Ne.fadeMs = 0, Ne.rel = BM(Pe), Ne.gain = Ne.rel * this.master, (0, XM.f)(Ne.howl, Ne.gain, ee))
```

#### 292. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3598` → after: `L3667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3667) · [Before (L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3598)

```diff
-         FU.fadeMs = wU ? 0 : KU, wU ? (0, fn.c)(OU, FU.gain, UU) : (FU.fadeFrom = pU, FU.fadeAt = this.now(), OU.fade(pU, FU.gain, KU, UU)), nU && (wU ? OU.stop(UU) : FU.stopTimer = setTimeout((() => {
+         qe.fadeMs = se ? 0 : te, se ? (0, XM.f)(ye, qe.gain, ee) : (qe.fadeFrom = Ye, qe.fadeAt = this.now(), ye.fade(Ye, qe.gain, te, ee)), Me && (se ? ye.stop(ee) : qe.stopTimer = setTimeout((() => {
```

#### 293. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3624` → after: `L3693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3693) · [Before (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3624)

```diff
-     var Pn = eU(44149);
+     var OM = Ne(43685);
```

#### 294. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3631` → after: `L3700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3700) · [Before (L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3631)

```diff
-         this.key = UU, this.model = jU, this.host = nU, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Rm = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
+         this.key = ee, this.model = Pe, this.host = Me, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.wG = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
```

#### 295. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3637` → after: `L3706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3706) · [Before (L3637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3637)

```diff
-         !this.ll && UU >= 0 && UU < this.capacity && UU < WU.wc.Max && this.aY(UU, UU + 1)
+         !this.DL && ee >= 0 && ee < this.capacity && ee < he.wc.Max && this.rD(ee, ee + 1)
```

#### 296. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3640-L3641` → after: `L3709-L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3709-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3709-L3710) · [Before (L3640-L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3640-L3641)

```diff
-         if (this.ll) return;
-         (UU = Math.min(Math.max(Math.floor(UU), 0), this.capacity, WU.wc.Max)) > this.count && this.aY(this.count, UU), this.count = UU;
+         if (this.DL) return;
+         (ee = Math.min(Math.max(Math.floor(ee), 0), this.capacity, he.wc.Max)) > this.count && this.rD(this.count, ee), this.count = ee;
```

#### 297. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3646` → after: `L3715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3715) · [Before (L3646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3646)

```diff
-         } = this, FU = this.Rm !== UU, OU = eU[0] !== jU[0] || eU[1] !== jU[1] || eU[2] !== jU[2];
+         } = this, qe = this.wG !== ee, ye = Ne[0] !== Pe[0] || Ne[1] !== Pe[1] || Ne[2] !== Pe[2];
```

#### 298. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3657` → after: `L3726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3726) · [Before (L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3657)

```diff
-             jU = UU * ke.e,
+             Pe = ee * fN.c,
```

#### 299. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3662` → after: `L3731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3731) · [Before (L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3662)

```diff
-         if ((0, WU.We)(pU, 0, this.key, UU, jU, KU, this.tailOf(KU))) {
+         if ((0, he.Oe)(Ye, 0, this.key, ee, Pe, te, this.tailOf(te))) {
```

#### 300. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3664` → after: `L3733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3733) · [Before (L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3664)

```diff
-           nU.length = 0, this.Rm = UU, eU[0] = jU[0], eU[1] = jU[1], eU[2] = jU[2]
+           Me.length = 0, this.wG = ee, Ne[0] = Pe[0], Ne[1] = Pe[1], Ne[2] = Pe[2]
```

#### 301. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3668` → after: `L3737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3737) · [Before (L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3668)

```diff
-         (UU = Math.ceil(UU)) <= this.capacity || this.ll || (this.records = dn(this.records, new Float32Array(UU * ke.e)), this.isDirty = dn(this.isDirty, new Uint8Array(UU)), this.tail = new Uint8Array(UU * WU.wc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capac … [truncated]
+         (ee = Math.ceil(ee)) <= this.capacity || this.DL || (this.records = cM(this.records, new Float32Array(ee * fN.c)), this.isDirty = cM(this.isDirty, new Uint8Array(ee)), this.tail = new Uint8Array(ee * he.wc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capac … [truncated]
```

#### 302. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3671` → after: `L3740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3740) · [Before (L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3671)

```diff
-         this.ll || (this.ll = !0, this.host.ll(this, this.made ? this.key : null))
+         this.DL || (this.DL = !0, this.host.DL(this, this.made ? this.key : null))
```

#### 303. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3680` → after: `L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3749) · [Before (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3680)

```diff
-           this.made = (0, WU.$e)(UU, 0, this.key, jU, eU, nU)
+           this.made = (0, he.Ue)(ee, 0, this.key, Pe, Ne, Me)
```

#### 304. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3696-L3697` → after: `L3765-L3766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3765-L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3765-L3766) · [Before (L3696-L3697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3696-L3697)

```diff
-     var jF = eU(778),
-       eF = eU(46769);
+     var bM = Ne(749),
+       eq = Ne(46251);
```

#### 305. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3715-L3716` → after: `L3784-L3785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3784-L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3784-L3785) · [Before (L3715-L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3715-L3716)

```diff
-         return eU = UU, jF.o.includes(eU) ? this.add({
-           lifeform: uU.i.indexOf(UU)
+         return Ne = ee, bM.p.includes(Ne) ? this.add({
+           lifeform: xe.f.indexOf(ee)
```

#### 306. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3742` → after: `L3811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3811) · [Before (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3742)

```diff
-         this.key = UU, this.source = jU, this.scale = eU, this.host = nU, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = FF, this.perch = null, this.owed = 1, this.ll = !1, this.sync()
+         this.key = ee, this.source = Pe, this.scale = Ne, this.host = Me, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Nq, this.perch = null, this.opacity = 1, this.owed = 1, this.DL = !1, this.sync()
```

#### 307. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3745` → after: `L3814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3814) · [Before (L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3745)

```diff
-         this.ll || (this.feet[0] = UU[0], this.feet[1] = UU[1], this.feet[2] = UU[2], this.yaw = jU, this.owed |= 2, this.sync())
+         this.DL || (this.feet[0] = ee[0], this.feet[1] = ee[1], this.feet[2] = ee[2], this.yaw = Pe, this.owed |= 2, this.sync())
```

#### 308. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3748` → after: `L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3817) · [Before (L3748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3748)

```diff
-         this.ll || UU === this.visible || (this.visible = UU, this.owed |= 4, this.sync())
+         this.DL || ee === this.visible || (this.visible = ee, this.owed |= 4, this.sync())
```

#### 309. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3751` → after: `L3820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3820) · [Before (L3751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3751)

```diff
-         this.ll || UU === this.clip || (this.clip = UU, this.clipBytes = null === UU ? FF : nF.encode(UU), this.owed |= 16, this.sync())
+         this.DL || ee === this.clip || (this.clip = ee, this.clipBytes = null === ee ? Nq : Pq.encode(ee), this.owed |= 16, this.sync())
```

#### 310. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3754` → after: `L3823-L3826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3823-L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3823-L3826) · [Before (L3754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3754)

```diff
-         this.ll || (this.perch = UU, this.owed |= 32, this.sync())
+         this.DL || (this.perch = ee, this.owed |= 32, this.sync())
+       }
+       setOpacity(ee) {
+         !this.DL && ee !== this.opacity && Number.isFinite(ee) && (this.opacity = ee, this.owed |= 64, this.sync())
```

#### 311. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3757` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3829) · [Before (L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3757)

```diff
-         this.ll || (this.ll = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
+         this.DL || (this.DL = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
```

#### 312. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3761` → after: `L3833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3833) · [Before (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3761)

```diff
-         return this.write(UU) ? (this.host.settled(this, this.ll), !0) : (this.host.owes(this), !1)
+         return this.write(ee) ? (this.host.settled(this, this.DL), !0) : (this.host.owes(this), !1)
```

#### 313. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3766` → after: `L3838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3838) · [Before (L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3766)

```diff
-           if (!("lifeform" in this.source ? (0, WU.hf)(UU, 0, this.key, this.source.lifeform, this.scale) : (0, WU.ve)(UU, 0, this.key, this.source.attachment, this.scale))) return !1;
+           if (!("lifeform" in this.source ? (0, he.bf)(ee, 0, this.key, this.source.lifeform, this.scale) : (0, he.te)(ee, 0, this.key, this.source.attachment, this.scale))) return !1;
```

#### 314. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3772` → after: `L3844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3844) · [Before (L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3772)

```diff
-         } = this, nU = (2 & jU ? WU.Wc.Pose : 0) | (4 & jU ? WU.Wc.Visible : 0) | (16 & jU ? WU.Wc.Clip : 0) | (32 & jU ? WU.Wc.Perch : 0);
+         } = this, Me = (2 & Pe ? he.Wc.Pose : 0) | (4 & Pe ? he.Wc.Visible : 0) | (16 & Pe ? he.Wc.Clip : 0) | (32 & Pe ? he.Wc.Perch : 0) | (64 & Pe ? he.Wc.Opacity : 0);
```

#### 315. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3775-L3776` → after: `L3847-L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3847-L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3847-L3848) · [Before (L3775-L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3775-L3776)

```diff
-           if (!(0, WU.ef)(UU, 0, this.key, nU, this.visible ? 1 : 0, eU ? 1 : 0, this.feet, this.yaw, eU ? this.host.serverId(eU.nn) : 0, null !== (FU = null === eU || void 0 === eU ? void 0 : eU.offset) && void 0 !== FU ? FU : OF, null !== (OU = null === eU || void 0 === eU ? vo … [truncated]
-           this.owed &= -55
+           if (!(0, he._e)(ee, 0, this.key, Me, this.visible ? 1 : 0, Ne ? 1 : 0, this.feet, this.yaw, Ne ? this.host.serverId(Ne.Ay) : 0, null !== (qe = null === Ne || void 0 === Ne ? void 0 : Ne.offset) && void 0 !== qe ? qe : Mq, null !== (ye = null === Ne || void 0 === Ne ? vo … [truncated]
+           this.owed &= -119
```

#### 316. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3779` → after: `L3851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3851) · [Before (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3779)

```diff
-           if (!(0, WU.cf)(UU, 0, this.key)) return !1;
+           if (!(0, he.Xe)(ee, 0, this.key)) return !1;
```

#### 317. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3785` → after: `L3857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3857) · [Before (L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3785)

```diff
-     var TF = eU(44447);
+     var Yq = Ne(44032);
```

#### 318. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3788` → after: `L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3860) · [Before (L3788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3788)

```diff
-       return (0, TF.e)(), (0, WU.Pf)(UU, jU, eU, nU)
+       return (0, Yq.c)(), (0, he.Kf)(ee, Pe, Ne, Me)
```

#### 319. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3790-L3791` → after: `L3862-L3863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3862-L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3862-L3863) · [Before (L3790-L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3790-L3791)

```diff
-     var qF = eU(44141),
-       uF = eU(44465);
+     var lq = Ne(43677),
+       sq = Ne(44052);
```

#### 320. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3804` → after: `L3876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3876) · [Before (L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3804)

```diff
-     const DF = se.d;
+     const dq = IN.f;
```

#### 321. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3808` → after: `L3880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3880) · [Before (L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3808)

```diff
-         eU = jU && se.d[jU.mainMultiblock];
+         Ne = Pe && IN.f[Pe.mainMultiblock];
```

#### 322. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3818` → after: `L3890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3890) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3818)

```diff
-       if (null === UU || void 0 === UU) return WU.cd;
+       if (null === ee || void 0 === ee) return he.$c;
```

#### 323. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3820` → after: `L3892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3892) · [Before (L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3820)

```diff
-       return Number.isInteger(jU) && jU >= -2147483648 && jU <= 2147483647 && String(jU) === String(UU) ? jU : WU.cd
+       return Number.isInteger(Pe) && Pe >= -2147483648 && Pe <= 2147483647 && String(Pe) === String(ee) ? Pe : he.$c
```

#### 324. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3824` → after: `L3896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3896) · [Before (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3824)

```diff
-       return (0, WU.Vf)(UU, 0, jU, null !== eU && void 0 !== eU ? eU : Number.NaN)
+       return (0, he.Wf)(ee, 0, Pe, null !== Ne && void 0 !== Ne ? Ne : Number.NaN)
```

#### 325. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3828` → after: `L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3900) · [Before (L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3828)

```diff
-         this.deps = UU, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new pF((() => thi … [truncated]
+         this.deps = ee, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new qq((() => thi … [truncated]
```

#### 326. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3832` → after: `L3904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3904) · [Before (L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3832)

```diff
-           null !== jU && wF(jU, 0, qF.b.GameCodeMessage, (0, He.g)((0, qF.F)(UU)))
+           null !== Pe && tq(Pe, 0, lq.e.GameCodeMessage, (0, FN.e)((0, lq.w)(ee)))
```

#### 327. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3835` → after: `L3907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3907) · [Before (L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3835)

```diff
-           ll: (UU, jU) => {
+           DL: (ee, Pe) => {
```

#### 328. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3844` → after: `L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3916) · [Before (L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3844)

```diff
-         if (!this.isLocal(UU)) throw new Error(`Attempted to ${jU} for a player that is not the local player`)
+         if (!this.isLocal(ee)) throw new Error(`Attempted to ${Pe} for a player that is not the local player`)
```

#### 329. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3847-L3848` → after: `L3919-L3920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3919-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3919-L3920) · [Before (L3847-L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3847-L3848)

```diff
-         const jU = this.api.jR(UU);
-         if (!jU) throw new Error(`Entity ${UU} has no replicated position`);
+         const Pe = this.api.oV(ee);
+         if (!Pe) throw new Error(`Entity ${ee} has no replicated position`);
```

#### 330. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3866` → after: `L3938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3938) · [Before (L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3866)

```diff
-         this.assertLocal(UU, "open shop"), KU.m.Au("showShopFromServer", {
+         this.assertLocal(ee, "open shop"), te.l.Dx("showShopFromServer", {
```

#### 331. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3868` → after: `L3940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3940) · [Before (L3868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3868)

```diff
-           Aj: eU
+           zq: Ne
```

#### 332. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3877` → after: `L3949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3949) · [Before (L3877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3877)

```diff
-         KU.m.Au("chat", {
+         te.l.Dx("chat", {
```

#### 333. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3886` → after: `L3958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3958) · [Before (L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3886)

```diff
-         return jU === WU.cd ? void 0 : (0, Pn.f)(this.api, jU)
+         return Pe === he.$c ? void 0 : (0, OM.g)(this.api, Pe)
```

#### 334. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3890` → after: `L3962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3962) · [Before (L3890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3890)

```diff
-         return eU !== WU.cd && (0, Pn.e)(this.api, eU, jU)
+         return Ne !== he.$c && (0, OM.f)(this.api, Ne, Pe)
```

#### 335. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3899` → after: `L3971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3971) · [Before (L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3899)

```diff
-         if (!this.chunks.dataCleared(UU, jU, eU)) return (0, Pn.b)(this.api, UU, jU, eU)
+         if (!this.chunks.dataCleared(ee, Pe, Ne)) return (0, OM.c)(this.api, ee, Pe, Ne)
```

#### 336. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3906-L3907` → after: `L3978-L3979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3978-L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3978-L3979) · [Before (L3906-L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3906-L3907)

```diff
-         if (!Object.hasOwn(WU.td, eU)) throw new Error(`Unknown other-entity setting ${eU}`);
-         const FU = WU.td[eU],
+         if (!Object.hasOwn(he.jd, Ne)) throw new Error(`Unknown other-entity setting ${Ne}`);
+         const qe = he.jd[Ne],
```

#### 337. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3909-L3911` → after: `L3981-L3983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3981-L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3981-L3983) · [Before (L3909-L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3909-L3911)

```diff
-         if (OU === WU.cd || !this.deps.beforeWrite()) return;
-         const pU = (0, He.g)(nU);
-         if (pU.length > 16384) throw new Error(`The other-entity setting ${eU}'s value is over 16384 bytes`);
+         if (ye === he.$c || !this.deps.beforeWrite()) return;
+         const Ye = (0, FN.e)(Me);
+         if (Ye.length > 16384) throw new Error(`The other-entity setting ${Ne}'s value is over 16384 bytes`);
```

#### 338. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3926` → after: `L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3998) · [Before (L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3926)

```diff
-         return this.isLocal(UU) && 0 === (WU.u.playerFlags(eU, 0) & WU.Ld.FreeCam) ? WU.u.heading(eU, 0) : null
+         return this.isLocal(ee) && 0 === (he.u.playerFlags(Ne, 0) & he.Hd.FreeCam) ? he.u.heading(Ne, 0) : null
```

#### 339. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3931` → after: `L4003-L4007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4003-L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4003-L4007) · [Before (L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3931)

```diff
-         return eU > 0 ? eU : null
+         return Ne > 0 ? Ne : null
+       }
+       getServerOpacity(ee) {
+         const Pe = this.drawnEntity(ee);
+         return Pe ? he.rb.opacity(Pe, 0) : 1
```

#### 340. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3935` → after: `L4011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4011) · [Before (L3935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3935)

```diff
-         return null !== eU && 0 !== (WU.rb.armourWorn(eU, 0) & 1 << uU.c.indexOf(jU))
+         return null !== Ne && 0 !== (he.rb.armourWorn(Ne, 0) & 1 << xe.b.indexOf(Pe))
```

#### 341. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3939` → after: `L4015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4015) · [Before (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3939)

```diff
-         return jU === WU.cd || this.api.queries.directorEntity(jU) < WU.rb.BYTES ? null : this.api.scratchData(WU.rb.BYTES, "the drawn DirectorEntity")
+         return Pe === he.$c || this.api.queries.directorEntity(Pe) < he.rb.BYTES ? null : this.api.scratchData(he.rb.BYTES, "the drawn DirectorEntity")
```

#### 342. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3943` → after: `L4019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4019) · [Before (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3943)

```diff
-         return jU !== WU.cd && 1 === this.api.queries.entityDrawn(jU)
+         return Pe !== he.$c && 1 === this.api.queries.entityDrawn(Pe)
```

#### 343. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3950` → after: `L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4026) · [Before (L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3950)

```diff
-         return null !== (jU = (0, uF.g)(UU)) && void 0 !== jU ? jU : null
+         return null !== (Pe = (0, sq.g)(ee)) && void 0 !== Pe ? Pe : null
```

#### 344. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3954-L3956` → after: `L4030-L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4030-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4030-L4032) · [Before (L3954-L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3954-L3956)

```diff
-         return 0 === (UU & WU.Ld.Replay) && this.api.readDrawnPosition(this.api.localId, JF) ? {
-           onGround: 0 !== (UU & WU.Ld.OnGround),
-           jumpHeld: 0 !== (UU & WU.Ld.JumpHeld)
+         return 0 === (ee & he.Hd.Replay) && this.api.readDrawnPosition(this.api.localId, Rq) ? {
+           onGround: 0 !== (ee & he.Hd.OnGround),
+           jumpHeld: 0 !== (ee & he.Hd.JumpHeld)
```

#### 345. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3977` → after: `L4053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4053) · [Before (L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3977)

```diff
-         const eU = (0, Pe.c)(xe.e.get("crosshairGameView"), xe.e.get("crosshairShownOverride"));
+         const Ne = (0, bN.e)(cN.d.get("crosshairGameView"), cN.d.get("crosshairShownOverride"));
```

#### 346. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3982-L3983` → after: `L4058-L4059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4058-L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4058-L4059) · [Before (L3982-L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3982-L3983)

```diff
-           pU = 0 === (WU.u.playerFlags(this.api.apiView, 0) & WU.Ld.ZoomFirstPerson),
-           KU = null !== (jU = this.tables.getClientOption("gunshotOrigin")) && void 0 !== jU ? jU : null;
+           Ye = 0 === (he.u.playerFlags(this.api.apiView, 0) & he.Hd.ZoomFirstPerson),
+           te = null !== (Pe = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Pe ? Pe : null;
```

#### 347. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3990` → after: `L4066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4066) · [Before (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3990)

```diff
-         xe.e.set({
+         cN.d.set({
```

#### 348. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4007` → after: `L4083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4083) · [Before (L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4007)

```diff
-         if (this.isLocal(UU)) return 0 !== (WU.u.playerFlags(this.api.apiView, 0) & WU.Ld.Crouching);
+         if (this.isLocal(ee)) return 0 !== (he.u.playerFlags(this.api.apiView, 0) & he.Hd.Crouching);
```

#### 349. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4009` → after: `L4085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4085) · [Before (L4009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4009)

```diff
-         return jU !== WU.cd && 1 === this.api.queries.entityCrouching(jU)
+         return Pe !== he.$c && 1 === this.api.queries.entityCrouching(Pe)
```

#### 350. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4015` → after: `L4091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4091) · [Before (L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4015)

```diff
-         return 0 !== (WU.u.playerFlags(this.api.apiView, 0) & WU.Ld.AttemptingBreak)
+         return 0 !== (he.u.playerFlags(this.api.apiView, 0) & he.Hd.AttemptingBreak)
```

#### 351. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4018` → after: `L4094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4094) · [Before (L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4018)

```diff
-         return this.live.Fy()
+         return this.live.XE()
```

#### 352. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4022` → after: `L4098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4098) · [Before (L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4022)

```diff
-         for (let jU = 0; jU < 3; jU++) aF.origin[jU] = WU.u.ijU(UU, 0, jU), aF.direction[jU] = WU.u.actionDir(UU, 0, jU);
+         for (let Pe = 0; Pe < 3; Pe++) mq.origin[Pe] = he.u.NNe(ee, 0, Pe), mq.direction[Pe] = he.u.actionDir(ee, 0, Pe);
```

#### 353. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4038-L4039` → after: `L4114-L4115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4114-L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4114-L4115) · [Before (L4038-L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4038-L4039)

```diff
-       gjU(UU, jU, eU, nU, FU) {
-         return 1 === this.api.queries.terrainBlocked(nU, UU, jU, eU, LF(null !== FU && void 0 !== FU ? FU : null))
+       MNe(ee, Pe, Ne, Me, qe) {
+         return 1 === this.api.queries.terrainBlocked(Me, ee, Pe, Ne, Fq(null !== qe && void 0 !== qe ? qe : null))
```

#### 354. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4057` → after: `L4133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4133) · [Before (L4057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4057)

```diff
-         return this.chunks.Qq(UU, jU, eU)
+         return this.chunks.xt(ee, Pe, Ne)
```

#### 355. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4063` → after: `L4139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4139) · [Before (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4063)

```diff
-         return 1 === nU ? pU : pU.rate(nU)
+         return 1 === Me ? Ye : Ye.rate(Me)
```

#### 356. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4070` → after: `L4146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4146) · [Before (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4070)

```diff
-         (0, Tn.g)(UU)
+         (0, sM.e)(ee)
```

#### 357. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4073` → after: `L4149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4149) · [Before (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4073)

```diff
-         (0, wn.f)(UU)
+         (0, QM.h)(ee)
```

#### 358. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4079-L4081` → after: `L4155-L4157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4155-L4157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4155-L4157) · [Before (L4079-L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4079-L4081)

```diff
-         const KU = null === eU || void 0 === eU ? void 0 : eU.ij,
-           TU = null !== (FU = null === eU || void 0 === eU ? void 0 : eU.maxHearDist) && void 0 !== FU ? FU : Me.d,
-           wU = null !== (OU = null === eU || void 0 === eU ? void 0 : eU.refDistance) && void 0 !== OU ? OU : Me.e;
+         const te = null === Ne || void 0 === Ne ? void 0 : Ne.Ze,
+           le = null !== (qe = null === Ne || void 0 === Ne ? void 0 : Ne.maxHearDist) && void 0 !== qe ? qe : ON.d,
+           se = null !== (ye = null === Ne || void 0 === Ne ? void 0 : Ne.refDistance) && void 0 !== ye ? ye : ON.f;
```

#### 359. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4100` → after: `L4176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4176) · [Before (L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4100)

```diff
-         return Number.isFinite(lF[0] + lF[1] + lF[2]) ? lF : null
+         return Number.isFinite(xq[0] + xq[1] + xq[2]) ? xq : null
```

#### 360. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4103` → after: `L4179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4179) · [Before (L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4103)

```diff
-         if (!Number.isInteger(nU) || nU < 0 || nU > 65535) throw new Error(`Invalid block id ${nU}`);
+         if (!Number.isInteger(Me) || Me < 0 || Me > 65535) throw new Error(`Invalid block id ${Me}`);
```

#### 361. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4109` → after: `L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4185) · [Before (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4109)

```diff
-         if (1 === this.api.queries.qA(FU, OU, pU, nU)) {
+         if (1 === this.api.queries.KR(qe, ye, Ye, Me)) {
```

#### 362. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4118` → after: `L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4194) · [Before (L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4118)

```diff
-         return (0, ve.f)(xe.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, UU)
+         return (0, aN.e)(cN.d.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, ee)
```

#### 363. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4141` → after: `L4217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4217) · [Before (L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4141)

```diff
-                 look: WU._b.FlatOnTop,
+                 look: he.bc.FlatOnTop,
```

#### 364. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4144` → after: `L4220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4220) · [Before (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4144)

```diff
-                 look: WU._b.FlatOpaque,
+                 look: he.bc.FlatOpaque,
```

#### 365. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4147` → after: `L4223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4223) · [Before (L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4147)

```diff
-                 look: WU._b.Flat,
+                 look: he.bc.Flat,
```

#### 366. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4152` → after: `L4228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4228) · [Before (L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4152)

```diff
-                 look: WU._b.Chevrons, colour: [...Kn(UU.colour), UU.alpha]
+                 look: he.bc.Chevrons, colour: [...lM(ee.colour), ee.alpha]
```

#### 367. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4156` → after: `L4232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4232) · [Before (L4156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4156)

```diff
-                 look: WU._b.FurnaceFire, colour: [1, 1, 1, 1]
+                 look: he.bc.FurnaceFire, colour: [1, 1, 1, 1]
```

#### 368. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4168` → after: `L4244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4244) · [Before (L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4168)

```diff
-             const jU = null !== (KU = UU.uvs) && void 0 !== KU ? KU : [];
+             const Pe = null !== (te = ee.uvs) && void 0 !== te ? te : [];
```

#### 369. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4171` → after: `L4247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4247) · [Before (L4171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4171)

```diff
-               pU.setFloat32(4 * (3 * eU + UU), null !== (TU = jU[UU]) && void 0 !== TU ? TU : 0, !0)
+               Ye.setFloat32(4 * (3 * Ne + ee), null !== (le = Pe[ee]) && void 0 !== le ? le : 0, !0)
```

#### 370. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4176-L4177` → after: `L4252-L4253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4252-L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4252-L4253) · [Before (L4176-L4177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4176-L4177)

```diff
-         }(UU, (0, ke.m)(jU));
-         return (0, WU.Ie)(FU, 0, nU, OU, pU, eU, KU, UU.indices.length, TU) && this.liveMeshes.add(nU), nU
+         }(ee, (0, fN.n)(Pe));
+         return (0, he.Fe)(qe, 0, Me, ye, Ye, Ne, te, ee.indices.length, le) && this.liveMeshes.add(Me), Me
```

#### 371. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4184-L4186` → after: `L4260-L4262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4260-L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4260-L4262) · [Before (L4184-L4186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4184-L4186)

```diff
-         jU.anchor && (FU |= WU.ac.Anchor, zF[0] = jU.anchor[0], zF[1] = jU.anchor[1], zF[2] = jU.anchor[2]), void 0 !== jU.visible && (FU |= WU.ac.Visible), jU.uvOffset && (FU |= WU.ac.UvOffset, fF[0] = jU.uvOffset[0], fF[1] = jU.uvOffset[1]);
-         const OU = null !== (eU = jU.visibility) && void 0 !== eU ? eU : 1;
-         void 0 !== jU.visibility && (FU |= WU.ac.Visibility), jU.scale && (FU |= WU.ac.Scale, tF[0] = jU.scale[0], tF[1] = jU.scale[1], tF[2] = jU.scale[2]), 0 !== FU && (0, WU.Pe)(nU, 0, UU, FU, jU.visible ? 1 : 0, zF, fF, OU, tF)
+         Pe.anchor && (qe |= he.fc.Anchor, hq[0] = Pe.anchor[0], hq[1] = Pe.anchor[1], hq[2] = Pe.anchor[2]), void 0 !== Pe.visible && (qe |= he.fc.Visible), Pe.uvOffset && (qe |= he.fc.UvOffset, uq[0] = Pe.uvOffset[0], uq[1] = Pe.uvOffset[1]);
+         const ye = null !== (Ne = Pe.visibility) && void 0 !== Ne ? Ne : 1;
+         void 0 !== Pe.visibility && (qe |= he.fc.Visibility), Pe.scale && (qe |= he.fc.Scale, Hq[0] = Pe.scale[0], Hq[1] = Pe.scale[1], Hq[2] = Pe.scale[2]), 0 !== qe && (0, he.Je)(Me, 0, ee, qe, Pe.visible ? 1 : 0, hq, uq, ye, Hq)
```

#### 372. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4190` → after: `L4266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4266) · [Before (L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4190)

```diff
-         jU && !(0, WU.Me)(jU, 0, UU) || this.liveMeshes.delete(UU)
+         Pe && !(0, he.He)(Pe, 0, ee) || this.liveMeshes.delete(ee)
```

#### 373. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4245` → after: `L4321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4321) · [Before (L4245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4245)

```diff
-         const jU = `${UU.colour} ${UU.alpha}`;
+         const Pe = `${ee.colour} ${ee.alpha}`;
```

#### 374. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4281` → after: `L4357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4357) · [Before (L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4281)

```diff
-         const eU = 4 * Math.max(0, Math.min(jU, ke.j));
+         const Ne = 4 * Math.max(0, Math.min(Pe, fN.k));
```

#### 375. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4292` → after: `L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4368) · [Before (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4292)

```diff
-         for (; eU < UU.length && (0, WU.Ye)(jU, 0, UU[eU]);) eU++;
+         for (; Ne < ee.length && (0, he.Re)(Pe, 0, ee[Ne]);) Ne++;
```

#### 376. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4296` → after: `L4372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4372) · [Before (L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4296)

```diff
-           (nU ? (0, WU.Zf)(jU, 0, nU.width, nU.alpha, 1, nU.endAtSolidFace ? 1 : 0) : (0, WU.Zf)(jU, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
+           (Me ? (0, he.Yf)(Pe, 0, Me.width, Me.alpha, 1, Me.endAtSolidFace ? 1 : 0) : (0, he.Yf)(Pe, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
```

#### 377. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4299` → after: `L4375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4375) · [Before (L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4299)

```diff
-         void 0 !== FU && (0, WU.Tf)(jU, 0, null !== FU && void 0 !== FU ? FU : 0, null === FU ? 1 : 0) && (this.pendingFar = void 0);
+         void 0 !== qe && (0, he.Sf)(Pe, 0, null !== qe && void 0 !== qe ? qe : 0, null === qe ? 1 : 0) && (this.pendingFar = void 0);
```

#### 378. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4306` → after: `L4382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4382) · [Before (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4306)

```diff
-         eU && nU !== WU.cd && (0, WU.eg)(eU, 0, nU, jU)
+         Ne && Me !== he.$c && (0, he.gg)(Ne, 0, Me, Pe)
```

#### 379. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4311` → after: `L4387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4387) · [Before (L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4311)

```diff
-         eU && nU !== WU.cd && SF(eU, nU, jU)
+         Ne && Me !== he.$c && Sq(Ne, Me, Pe)
```

#### 380. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4327` → after: `L4403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4403) · [Before (L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4327)

```diff
-         return jU !== WU.cd && 1 === this.api.queries.entityInteractable(jU)
+         return Pe !== he.$c && 1 === this.api.queries.entityInteractable(Pe)
```

#### 381. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4340` → after: `L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4416) · [Before (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4340)

```diff
-           return null !== UU && void 0 !== UU ? UU : null
+           return null !== ee && void 0 !== ee ? ee : null
```

#### 382. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4363` → after: `L4439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4439) · [Before (L4363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4363)

```diff
-         this.pendingTurn = jU && !(0, WU.ne)(jU, 0, UU.direction, UU.ms) ? UU : void 0
+         this.pendingTurn = Pe && !(0, he.ne)(Pe, 0, ee.direction, ee.ms) ? ee : void 0
```

#### 383. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4368` → after: `L4444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4444) · [Before (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4368)

```diff
-         jU && eU !== WU.cd && (0, WU.oe)(jU, 0, eU)
+         Pe && Ne !== he.$c && (0, he.pe)(Pe, 0, Ne)
```

#### 384. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4373-L4375` → after: `L4449-L4451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4449-L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4449-L4451) · [Before (L4373-L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4373-L4375)

```diff
-         return null !== eU && wF(eU, 0, qF.b.Chat, (0, He.g)((0, qF.n)({
-           DK: UU,
-           RK: jU
+         return null !== Ne && tq(Ne, 0, lq.e.Chat, (0, FN.e)((0, lq.o)({
+           Rt: ee,
+           Lt: Pe
```

#### 385. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4387` → after: `L4463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4463) · [Before (L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4387)

```diff
-           KU = FU.Qq(UU, jU, eU),
+           te = qe.xt(ee, Pe, Ne),
```

#### 386. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4390-L4391` → after: `L4466-L4467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4466-L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4466-L4467) · [Before (L4390-L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4390-L4391)

```diff
-           const [nU, OU, wU] = [UU - TU.x, jU - TU.y, eU - TU.z], qU = DF[FU.Qq(nU, OU, wU)], uU = null === qU || void 0 === qU ? void 0 : qU.positions.some((UU => UU.id === KU && UU.x === TU.x && UU.y === TU.y && UU.z === TU.z));
-           for (const UU of (uU && qU ? qU : TU.main).positions) FU.Qq(nU + UU.x, OU + UU.y, wU + UU.z) === UU.id && pU(nU + UU.x, OU + UU.y, wU + UU.z, 0, UU.id)
+           const [Me, ye, se] = [ee - le.x, Pe - le.y, Ne - le.z], Qe = dq[qe.xt(Me, ye, se)], xe = null === Qe || void 0 === Qe ? void 0 : Qe.positions.some((ee => ee.id === te && ee.x === le.x && ee.y === le.y && ee.z === le.z));
+           for (const ee of (xe && Qe ? Qe : le.main).positions) qe.xt(Me + ee.x, ye + ee.y, se + ee.z) === ee.id && Ye(Me + ee.x, ye + ee.y, se + ee.z, 0, ee.id)
```

#### 387. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4397` → after: `L4473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4473) · [Before (L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4397)

```diff
-             pU(nU, OU, KU, uU.id, FU.Qq(nU, OU, KU))
+             Ye(Me, ye, te, xe.id, qe.xt(Me, ye, te))
```

#### 388. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4401` → after: `L4477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4477) · [Before (L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4401)

```diff
-           let TU = FU.Qq(UU, jU + 1, eU);
+           let le = qe.xt(ee, Pe + 1, Ne);
```

#### 389. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4413` → after: `L4489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4489) · [Before (L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4413)

```diff
-         return 0 !== FU && 0 !== OU && nU.blockRootId(UU) === nU.blockRootId(jU) ? pU && eU !== OU ? OU : void 0 : 0 === OU || !pU && 0 !== eU ? pU ? 0 : void 0 : OU
+         return 0 !== qe && 0 !== ye && Me.blockRootId(ee) === Me.blockRootId(Pe) ? Ye && Ne !== ye ? ye : void 0 : 0 === ye || !Ye && 0 !== Ne ? Ye ? 0 : void 0 : ye
```

#### 390. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4416` → after: `L4492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4492) · [Before (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4416)

```diff
-     const NF = WU.pc + WU.tc * WU.Cc.BYTES,
+     const jq = he.rc + he.sc * he.Bc.BYTES,
```

#### 391. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4421-L4422` → after: `L4497-L4498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4497-L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4497-L4498) · [Before (L4421-L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4421-L4422)

```diff
-         Mp: 0,
-         bw: null,
+         ux: 0,
+         el: null,
```

#### 392. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4426` → after: `L4502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4502) · [Before (L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4426)

```diff
-         get: () => () => WU.pd
+         get: () => () => he.gd
```

#### 393. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4438` → after: `L4514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4514) · [Before (L4438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4438)

```diff
-         this.deps = UU, this.Be = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(WU.tc), this.ids = new Uint16Array(WU.tc), this.amounts = new Uint16Array(WU.tc), this.attrRead = new Float64Array(WU.tc).fill(-1 … [truncated]
+         this.deps = ee, this.jP = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(he.sc), this.ids = new Uint16Array(he.sc), this.amounts = new Uint16Array(he.sc), this.attrRead = new Float64Array(he.sc).fill(-1 … [truncated]
```

#### 394. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4454` → after: `L4530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4530) · [Before (L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4454)

```diff
-         return Number.isInteger(UU) && UU >= 0 && UU < this.len && 0 !== this.ids[UU] && null !== (jU = this.facades[UU]) && void 0 !== jU ? jU : null
+         return Number.isInteger(ee) && ee >= 0 && ee < this.len && 0 !== this.ids[ee] && null !== (Pe = this.facades[ee]) && void 0 !== Pe ? Pe : null
```

#### 395. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4461` → after: `L4537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4537) · [Before (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4461)

```diff
-         for (let jU = 0; jU < Math.min(WU.Ad, this.len); jU++) UU.push(this.slot(jU));
+         for (let Pe = 0; Pe < Math.min(he.qd, this.len); Pe++) ee.push(this.slot(Pe));
```

#### 396. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4466` → after: `L4542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4542) · [Before (L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4466)

```diff
-         for (let jU = 0; jU < Math.min(WU.Ad - WU.h, this.len); jU++) 0 === this.ids[jU] && UU++;
+         for (let Pe = 0; Pe < Math.min(he.qd - he.g, this.len); Pe++) 0 === this.ids[Pe] && ee++;
```

#### 397. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4471` → after: `L4547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4547) · [Before (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4471)

```diff
-         for (let nU = 0; nU < Math.min(WU.Ad, this.len); nU++) {
+         for (let Me = 0; Me < Math.min(he.qd, this.len); Me++) {
```

#### 398. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4474` → after: `L4550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4550) · [Before (L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4474)

```diff
-           if ((null === FU || void 0 === FU ? void 0 : FU.name) === UU) jU += null !== (eU = FU.amount) && void 0 !== eU ? eU : 1
+           if ((null === qe || void 0 === qe ? void 0 : qe.name) === ee) Pe += null !== (Ne = qe.amount) && void 0 !== Ne ? Ne : 1
```

#### 399. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4480` → after: `L4556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4556) · [Before (L4480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4480)

```diff
-         return null !== (jU = this.instances[UU]) && void 0 !== jU ? jU : 0
+         return null !== (Pe = this.instances[ee]) && void 0 !== Pe ? Pe : 0
```

#### 400. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4501` → after: `L4577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4577) · [Before (L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4501)

```diff
-         this.Be[0] = UU, this.Be[1] = jU, this.Be[2] = eU, this.version++
+         this.jP[0] = ee, this.jP[1] = Pe, this.jP[2] = Ne, this.version++
```

#### 401. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4513` → after: `L4589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4589) · [Before (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4513)

```diff
-           pU = OU ? Math.min(OU.getUint32(0, !0), WU.tc) : 0;
+           Ye = ye ? Math.min(ye.getUint32(0, !0), he.sc) : 0;
```

#### 402. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4516-L4518` → after: `L4592-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4592-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4592-L4594) · [Before (L4516-L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4516-L4518)

```diff
-         for (let TU = 0; TU < WU.tc; TU++) {
-           const UU = WU.pc + TU * WU.Cc.BYTES,
-             jU = null !== OU && TU < pU ? WU.Cc.item(OU, UU) : 0;
+         for (let le = 0; le < he.sc; le++) {
+           const ee = he.rc + le * he.Bc.BYTES,
+             Pe = null !== ye && le < Ye ? he.Bc.item(ye, ee) : 0;
```

#### 403. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4523-L4524` → after: `L4599-L4600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4599-L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4599-L4600) · [Before (L4523-L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4523-L4524)

```diff
-           const eU = WU.Cc.amount(OU, UU),
-             nU = WU.Cc.attrVersion(OU, UU);
+           const Ne = he.Bc.amount(ye, ee),
+             Me = he.Bc.attrVersion(ye, ee);
```

#### 404. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4586-L4587` → after: `L4662-L4663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4662-L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4662-L4663) · [Before (L4586-L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4586-L4587)

```diff
-           KU = pU === WU.pd ? WU.Lb : null !== (FU = null === (OU = this.extras()) || void 0 === OU ? void 0 : OU[1]) && void 0 !== FU ? FU : WU.Lb;
-         return this.settle(pU), KU === WU.Lb ? null : KU
+           te = Ye === he.gd ? he.Nb : null !== (qe = null === (ye = this.extras()) || void 0 === ye ? void 0 : ye[1]) && void 0 !== qe ? qe : he.Nb;
+         return this.settle(Ye), te === he.Nb ? null : te
```

#### 405. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4614` → after: `L4690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4690) · [Before (L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4614)

```diff
-         const KU = OU === WU.pd ? null : this.extras();
+         const te = ye === he.gd ? null : this.extras();
```

#### 406. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4618-L4619` → after: `L4694-L4695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4694-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4694-L4695) · [Before (L4618-L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4618-L4619)

```diff
-             Mp: UU,
-             bw: jU === WU.Lb ? null : jU,
+             ux: ee,
+             el: Pe === he.Nb ? null : Pe,
```

#### 407. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4642` → after: `L4718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4718) · [Before (L4642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4642)

```diff
-           if (pU.length > 1024) return OU(new Error(`The crafting station ${UU}'s name is over 1024 bytes`)), null;
+           if (Ye.length > 1024) return ye(new Error(`The crafting station ${ee}'s name is over 1024 bytes`)), null;
```

#### 408. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4648-L4649` → after: `L4724-L4725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4724-L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4724-L4725) · [Before (L4648-L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4648-L4649)

```diff
-           TU = FU.queries.craftingView(null !== (nU = null === pU || void 0 === pU ? void 0 : pU.length) && void 0 !== nU ? nU : 0, KU ? jU : 0, KU ? eU : 0);
-         return TU < WU.kb.BYTES ? (FU.reportCorruption(`crafting_view's answer of ${TU} bytes`), null) : FU.memoryData(FU.scratch(), TU, 1, "crafting_view's answer")
+           le = qe.queries.craftingView(null !== (Me = null === Ye || void 0 === Ye ? void 0 : Ye.length) && void 0 !== Me ? Me : 0, te ? Pe : 0, te ? Ne : 0);
+         return le < he.lb.BYTES ? (qe.reportCorruption(`crafting_view's answer of ${le} bytes`), null) : qe.memoryData(qe.scratch(), le, 1, "crafting_view's answer")
```

#### 409. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4662-L4663` → after: `L4738-L4739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4738-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4738-L4739) · [Before (L4662-L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4662-L4663)

```diff
-         if (UU === WU.ld)(0, TF.e)();
-         else if (UU !== WU.pd) {
+         if (ee === he.ed)(0, Yq.c)();
+         else if (ee !== he.gd) {
```

#### 410. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4666-L4667` → after: `L4742-L4743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4742-L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4742-L4743) · [Before (L4666-L4667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4666-L4667)

```diff
-             return (0, TF.e)(), (0, WU.qg)(UU, jU, eU)
-           }(jU, 0, UU) || this.deps.onError(new Error(`Sync op ${UU}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
+             return (0, Yq.c)(), (0, he.qg)(ee, Pe, Ne)
+           }(Pe, 0, ee) || this.deps.onError(new Error(`Sync op ${ee}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
```

#### 411. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4669` → after: `L4745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4745) · [Before (L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4669)

```diff
-         return this.stopped || this.refresh(), UU !== WU.pd
+         return this.stopped || this.refresh(), ee !== he.gd
```

#### 412. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4676` → after: `L4752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4752) · [Before (L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4676)

```diff
-       iF = 1.2 * oe.g.Kl,
+       Eq = 1.2 * DN.d.ZL,
```

#### 413. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4684` → after: `L4760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4760) · [Before (L4684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4684)

```diff
-       return jU || (mF.size >= 64 && mF.clear(), jU = gF.encode(`{"emitRate":${UU}}`), mF.set(UU, jU)), jU
+       return Pe || (Gq.size >= 64 && Gq.clear(), Pe = Tq.encode(`{"emitRate":${ee}}`), Gq.set(ee, Pe)), Pe
```

#### 414. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4688` → after: `L4764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4764) · [Before (L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4688)

```diff
-       return Number.isFinite(UU) && UU > 0 ? UU : 0
+       return Number.isFinite(ee) && ee > 0 ? ee : 0
```

#### 415. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4704` → after: `L4780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4780) · [Before (L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4704)

```diff
-       return UU.length > WU.Kd.MaxOpts ? (eU(new Error(`${jU}'s particle opts are over ${WU.Kd.MaxOpts} bytes of JSON`)), null) : UU
+       return ee.length > he.Dd.MaxOpts ? (Ne(new Error(`${Pe}'s particle opts are over ${he.Dd.MaxOpts} bytes of JSON`)), null) : ee
```

#### 416. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4729-L4730` → after: `L4805-L4806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4805-L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4805-L4806) · [Before (L4729-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4729-L4730)

```diff
-           FU = null !== (eU = jU.half) && void 0 !== eU ? eU : VF;
-         if (!nU || this.live >= WU.Kd.MaxLiveKeys || this.nextKey > WU.Kd.MaxKey || !bF(jU.pos, FU)) return vF;
+           qe = null !== (Ne = Pe.half) && void 0 !== Ne ? Ne : Uq;
+         if (!Me || this.live >= he.Dd.MaxLiveKeys || this.nextKey > he.Dd.MaxKey || !Cq(Pe.pos, qe)) return iq;
```

#### 417. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4744-L4746` → after: `L4820-L4822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4820-L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4820-L4822) · [Before (L4744-L4746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4744-L4746)

```diff
-               gravity: null !== (jU = UU.gravity) && void 0 !== jU ? jU : VF,
-               dir1: null !== (eU = UU.dir1) && void 0 !== eU ? eU : hF,
-               dir2: null !== (nU = UU.dir2) && void 0 !== nU ? nU : hF,
+               gravity: null !== (Pe = ee.gravity) && void 0 !== Pe ? Pe : Uq,
+               dir1: null !== (Ne = ee.dir1) && void 0 !== Ne ? Ne : nq,
+               dir2: null !== (Me = ee.dir2) && void 0 !== Me ? Me : nq,
```

#### 418. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4752-L4753` → after: `L4828-L4829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4828-L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4828-L4829) · [Before (L4752-L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4752-L4753)

```diff
-           KU = UU.isLocal ? WU.Kd.Local : 0;
-         return pU && (0, WU.uf)(nU, 0, OU, 0, WU.Kd.PresetNone, KU, QF, CF, pU) ? (this.nextKey++, this.live++, this.started = !0, new dF(this, this.session, OU, UU, FU)) : vF
+           te = ee.isLocal ? he.Dd.Local : 0;
+         return Ye && (0, he.lf)(Me, 0, ye, 0, he.Dd.PresetNone, te, oq, gq, Ye) ? (this.nextKey++, this.live++, this.started = !0, new cq(this, this.session, ye, ee, qe)) : iq
```

#### 419. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4765` → after: `L4841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4841) · [Before (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4765)

```diff
-         FU && (0, WU.nf)(jU, 0, 0, WU.Kd.PresetNone, WU.Kd.HasBox, 0, QF, CF, FU)
+         qe && (0, he.ff)(Pe, 0, 0, he.Dd.PresetNone, he.Dd.HasBox, 0, oq, gq, qe)
```

#### 420. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4769-L4770` → after: `L4845-L4846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4845-L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4845-L4846) · [Before (L4769-L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4769-L4770)

```diff
-           FU = Math.min(Math.floor(eU), WU.Kd.MaxBurst);
-         if (!nU || !Object.hasOwn(WU.bc, UU) || !(FU > 0)) return;
+           qe = Math.min(Math.floor(Ne), he.Dd.MaxBurst);
+         if (!Me || !Object.hasOwn(he.ic, ee) || !(qe > 0)) return;
```

#### 421. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4773` → after: `L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4849) · [Before (L4773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4773)

```diff
-         Number.isFinite(QF[0] + QF[1] + QF[2]) && (0, WU.nf)(nU, 0, 0, WU.bc[UU], WU.Kd.HasBox, FU, QF, CF, yF)
+         Number.isFinite(oq[0] + oq[1] + oq[2]) && (0, he.ff)(Me, 0, 0, he.ic[ee], he.Dd.HasBox, qe, oq, gq, wq)
```

#### 422. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4778` → after: `L4854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4854) · [Before (L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4778)

```diff
-         return this.started = !1, this.nextKey = 1, this.live = 0, !UU || (0, WU.vf)(UU, 0)
+         return this.started = !1, this.nextKey = 1, this.live = 0, !ee || (0, he.nf)(ee, 0)
```

#### 423. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4788` → after: `L4864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4864) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4788)

```diff
-         eU && (0, WU.xf)(eU, 0, jU) && this.live--
+         Ne && (0, he.pf)(Ne, 0, Pe) && this.live--
```

#### 424. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4805` → after: `L4881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4881) · [Before (L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4805)

```diff
-           bF(UU, this.half) && (0, WU.zf)(eU, 0, this.key, WU.Kd.HasBox, QF, CF, yF)
+           Cq(ee, this.half) && (0, he.sf)(Ne, 0, this.key, he.Dd.HasBox, oq, gq, wq)
```

#### 425. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4811` → after: `L4887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4887) · [Before (L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4811)

```diff
-         jU && eU !== this.rate && (0, WU.zf)(jU, 0, this.key, 0, VF, VF, kF(eU)) && (this.rate = eU, this.emitted ||= eU > 0)
+         Pe && Ne !== this.rate && (0, he.sf)(Pe, 0, this.key, 0, Uq, Uq, rq(Ne)) && (this.rate = Ne, this.emitted ||= Ne > 0)
```

#### 426. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4815-L4816` → after: `L4891-L4892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4891-L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4891-L4892) · [Before (L4815-L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4815-L4816)

```diff
-           eU = Math.min(Math.floor(UU), WU.Kd.MaxBurst);
-         jU && eU > 0 && (0, WU.nf)(jU, 0, this.key, WU.Kd.PresetNone, 0, eU, VF, VF, yF) && (this.emitted = !0)
+           Ne = Math.min(Math.floor(ee), he.Dd.MaxBurst);
+         Pe && Ne > 0 && (0, he.ff)(Pe, 0, this.key, he.Dd.PresetNone, 0, Ne, Uq, Uq, wq) && (this.emitted = !0)
```

#### 427. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4820` → after: `L4896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4896) · [Before (L4820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4820)

```diff
-           FU = Math.min(Math.floor(eU), WU.Kd.MaxPoints, Math.floor(jU.length / 4));
+           qe = Math.min(Math.floor(Ne), he.Dd.MaxPoints, Math.floor(Pe.length / 4));
```

#### 428. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4822-L4823` → after: `L4898-L4899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4898-L4899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4898-L4899) · [Before (L4822-L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4822-L4823)

```diff
-         const OU = new Uint8Array(jU.buffer, jU.byteOffset, FU * WU.Kd.PointBytes);
-         (0, WU.qf)(nU, 0, this.key, FU, UU, OU) && (this.emitted = !0)
+         const ye = new Uint8Array(Pe.buffer, Pe.byteOffset, qe * he.Dd.PointBytes);
+         (0, he.if)(Me, 0, this.key, qe, ee, ye) && (this.emitted = !0)
```

#### 429. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4832` → after: `L4908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4908) · [Before (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4832)

```diff
-         (0, WU.zf)(eU, 0, this.key, 0, VF, VF, nU)
+         (0, he.sf)(Ne, 0, this.key, 0, Uq, Uq, Me)
```

#### 430. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4836` → after: `L4912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4912) · [Before (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4836)

```diff
-         this.stopped = !0, UU && (this.emitted ? (this.rate > 0 && (0, WU.zf)(UU, 0, this.key, 0, VF, VF, kF(0)), setTimeout((() => {
+         this.stopped = !0, ee && (this.emitted ? (this.rate > 0 && (0, he.sf)(ee, 0, this.key, 0, Uq, Uq, rq(0)), setTimeout((() => {
```

#### 431. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4850` → after: `L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4926) · [Before (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4850)

```diff
-     const UO = jF.p,
+     const aq = bM.q,
```

#### 432. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4861` → after: `L4937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4937) · [Before (L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4861)

```diff
-         if (UU !== WU.cd && !RU(nU[OU])) {
+         if (ee !== he.$c && !Se(Me[ye])) {
```

#### 433. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4876` → after: `L4952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4952) · [Before (L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4876)

```diff
-       return UU.length >= jU ? UU : new Int32Array(Math.max(jU, 2 * UU.length))
+       return ee.length >= Pe ? ee : new Int32Array(Math.max(Pe, 2 * ee.length))
```

#### 434. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4888-L4890` → after: `L4964-L4966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4964-L4966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4964-L4966) · [Before (L4888-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4888-L4890)

```diff
-         for (let UU = 0; UU + WU.Tb.BYTES <= KU;) {
-           const jU = WU.Tb.len(TU, UU);
-           nU(WU.Tb.serverId(TU, UU), OO(TU, UU, jU)), UU += WU.Tb.BYTES + (0, lU.Ge)(jU)
+         for (let ee = 0; ee + he.Wb.BYTES <= te;) {
+           const Pe = he.Wb.len(le, ee);
+           Me(he.Wb.serverId(le, ee), My(le, ee, Pe)), ee += he.Wb.BYTES + (0, Le.Ge)(Pe)
```

#### 435. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4898` → after: `L4974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4974) · [Before (L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4898)

```diff
-       const pU = WU.Tb.kind(UU, jU),
+       const Ye = he.Wb.kind(ee, Pe),
```

#### 436. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4901-L4905` → after: `L4977-L4981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4977-L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4977-L4981) · [Before (L4901-L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4901-L4905)

```diff
-       const TU = WU.Tb.variation(UU, jU),
-         wU = WU.Tb.pose(UU, jU),
-         qU = WU.Tb.meta(UU, jU),
-         uU = WU.Tb.mesh(UU, jU),
-         AU = 0 !== (WU.Tb.flags(UU, jU) & WU.Pb.HasOpts),
+       const le = he.Wb.variation(ee, Pe),
+         se = he.Wb.pose(ee, Pe),
+         Qe = he.Wb.meta(ee, Pe),
+         xe = he.Wb.mesh(ee, Pe),
+         Re = 0 !== (he.Wb.flags(ee, Pe) & he.Tb.HasOpts),
```

#### 437. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4909-L4913` → after: `L4985-L4989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4985-L4989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4985-L4989) · [Before (L4909-L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4909-L4913)

```diff
-         variation: TU === WU.id ? void 0 : null !== (nU = null !== (FU = null === lU || void 0 === lU ? void 0 : lU[TU]) && void 0 !== FU ? FU : null === lU || void 0 === lU ? void 0 : lU[0]) && void 0 !== nU ? nU : "default",
-         pose: wU === WU.lc ? void 0 : null !== (OU = WU.Fb[wU]) && void 0 !== OU ? OU : WU.Fb[0],
-         metaInfo: qU === WU.lc ? void 0 : WU.Vc[qU],
-         meshKind: uU === WU.lc ? void 0 : WU.Rc[uU],
-         meshOpts: AU ? jO.decode(new Uint8Array(UU.buffer, UU.byteOffset + jU + WU.Tb.BYTES, eU)) : void 0
+         variation: le === he.dd ? void 0 : null !== (Me = null !== (qe = null === Le || void 0 === Le ? void 0 : Le[le]) && void 0 !== qe ? qe : null === Le || void 0 === Le ? void 0 : Le[0]) && void 0 !== Me ? Me : "default",
+         pose: se === he.oc ? void 0 : null !== (ye = he.Jb[se]) && void 0 !== ye ? ye : he.Jb[0],
+         metaInfo: Qe === he.oc ? void 0 : he.Tc[Qe],
+         meshKind: xe === he.oc ? void 0 : he.Rc[xe],
+         meshOpts: Re ? bq.decode(new Uint8Array(ee.buffer, ee.byteOffset + Pe + he.Wb.BYTES, Ne)) : void 0
```

#### 438. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4926` → after: `L5002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5002) · [Before (L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4926)

```diff
-         this.wanted = jU ? this.wanted | UU : this.wanted & ~UU;
+         this.wanted = Pe ? this.wanted | ee : this.wanted & ~ee;
```

#### 439. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4930` → after: `L5006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5006) · [Before (L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4930)

```diff
-         null !== nU ? (0, WU.wg)(nU, 0, eU ? 1 : 0) ? (this.held = eU, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
+         null !== Me ? (0, he.tg)(Me, 0, Ne ? 1 : 0) ? (this.held = Ne, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
```

#### 440. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4939` → after: `L5015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5015) · [Before (L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4939)

```diff
-         return this.complete || this.fill(), null !== (jU = this.entries.get("string" === typeof UU ? UU : String(UU))) && void 0 !== jU ? jU : null
+         return this.complete || this.fill(), null !== (Pe = this.entries.get("string" === typeof ee ? ee : String(ee))) && void 0 !== Pe ? Pe : null
```

#### 441. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4998` → after: `L5074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5074) · [Before (L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4998)

```diff
-     var qO = eU(7970);
+     var ly = Ne(7850);
```

#### 442. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5001-L5002` → after: `L5077-L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5077-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5077-L5078) · [Before (L5001-L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5001-L5002)

```diff
-       if ("message" !== UU.type || UU.DK !== qO.oc.NewClientOptions || UU.payloadKind !== lU.Bc.Msgpack) return null;
-       const jU = (0, He.c)(UU.payload);
+       if ("message" !== ee.type || ee.Rt !== ly.sc.NewClientOptions || ee.payloadKind !== Le.zc.Msgpack) return null;
+       const Pe = (0, FN.b)(ee.payload);
```

#### 443. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5006-L5007` → after: `L5082-L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5082-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5082-L5083) · [Before (L5006-L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5006-L5007)

```diff
-     var AO = eU(811),
-       lO = eU(42482);
+     var Qy = Ne(792),
+       xy = Ne(42028);
```

#### 444. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5012-L5014` → after: `L5088-L5090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5088-L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5088-L5090) · [Before (L5012-L5014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5012-L5014)

```diff
-         case WU.fe.ToggleMenu: {
-           const UU = WU.I[jU];
-           nU.d.toggleDialog("inventory", null !== UU && void 0 !== UU ? UU : null);
+         case he.$d.ToggleMenu: {
+           const ee = he.F[Pe];
+           Me.h.toggleDialog("inventory", null !== ee && void 0 !== ee ? ee : null);
```

#### 445. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5017-L5018` → after: `L5093-L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5093-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5093-L5094) · [Before (L5017-L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5017-L5018)

```diff
-         case WU.fe.EditBoard:
-           KU.m.Au("EditBoard", {
+         case he.$d.EditBoard:
+           te.l.Dx("EditBoard", {
```

#### 446. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5022-L5024` → after: `L5098-L5100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5098-L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5098-L5100) · [Before (L5022-L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5022-L5024)

```diff
-         case WU.fe.EditCodeBlock:
-         case WU.fe.ViewCodeBlock:
-           KU.m.Au("EditCodeBlock", {
+         case he.$d.EditCodeBlock:
+         case he.$d.ViewCodeBlock:
+           te.l.Dx("EditCodeBlock", {
```

#### 447. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5026` → after: `L5102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5102) · [Before (L5026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5026)

```diff
-             canChangePos: UU === WU.fe.EditCodeBlock,
+             canChangePos: ee === he.$d.EditCodeBlock,
```

#### 448. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5030-L5031` → after: `L5106-L5107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5106-L5107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5106-L5107) · [Before (L5030-L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5030-L5031)

```diff
-         case WU.fe.EditCustomLobbyBlock:
-           KU.m.Au("EditCustomLobbyBlock", {
+         case he.$d.EditCustomLobbyBlock:
+           te.l.Dx("EditCustomLobbyBlock", {
```

#### 449. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5035-L5036` → after: `L5111-L5112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5111-L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5111-L5112) · [Before (L5035-L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5035-L5036)

```diff
-         case WU.fe.OpenIronChest:
-           KU.m.Au("OpenIronChest", {
+         case he.$d.OpenIronChest:
+           te.l.Dx("OpenIronChest", {
```

#### 450. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5040-L5041` → after: `L5116-L5117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5116-L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5116-L5117) · [Before (L5040-L5041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5040-L5041)

```diff
-         case WU.fe.EditNameTag:
-           KU.m.Au("EditNameTag", null !== (wU = null === (qU = OU.held()) || void 0 === qU || null === (uU = qU.attributes.customAttributes) || void 0 === uU ? void 0 : uU.text) && void 0 !== wU ? wU : "");
+         case he.$d.EditNameTag:
+           te.l.Dx("EditNameTag", null !== (se = null === (Qe = ye.held()) || void 0 === Qe || null === (xe = Qe.attributes.customAttributes) || void 0 === xe ? void 0 : xe.text) && void 0 !== se ? se : "");
```

#### 451. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5043-L5044` → after: `L5119-L5120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5119-L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5119-L5120) · [Before (L5043-L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5043-L5044)

```diff
-         case WU.fe.EditBook: {
-           var AU, lU, aU;
+         case he.$d.EditBook: {
+           var Re, Le, ue;
```

#### 452. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5046-L5048` → after: `L5122-L5124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5122-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5122-L5124) · [Before (L5046-L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5046-L5048)

```diff
-           KU.m.Au("EditBook", {
-             pages: (0, AO.N)(null === UU || void 0 === UU || null === (lU = UU.customAttributes) || void 0 === lU ? void 0 : lU.pages),
-             title: null !== (aU = null === UU || void 0 === UU ? void 0 : UU.customDisplayName) && void 0 !== aU ? aU : "Title",
+           te.l.Dx("EditBook", {
+             pages: (0, Qy.L)(null === ee || void 0 === ee || null === (Le = ee.customAttributes) || void 0 === Le ? void 0 : Le.pages),
+             title: null !== (ue = null === ee || void 0 === ee ? void 0 : ee.customDisplayName) && void 0 !== ue ? ue : "Title",
```

#### 453. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5053` → after: `L5129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5129) · [Before (L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5053)

```diff
-         case WU.fe.CantChangeBlock:
+         case he.$d.CantChangeBlock:
```

#### 454. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5057-L5058` → after: `L5133-L5134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5133-L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5133-L5134) · [Before (L5057-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5057-L5058)

```diff
-               FU = UU ? eU : nU;
-             (jU.getClientOption("canChange") || FU || "You cannot modify this block" !== eU) && KU.m.Au("showBottomMessage", {
+               qe = ee ? Ne : Me;
+             (Pe.getClientOption("canChange") || qe || "You cannot modify this block" !== Ne) && te.l.Dx("showBottomMessage", {
```

#### 455. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5064-L5065` → after: `L5140-L5141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5140-L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5140-L5141) · [Before (L5064-L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5064-L5065)

```diff
-         case WU.fe.MiddleBarStart:
-           KU.m.Au("middleScreenBarInitiate", {
+         case he.$d.MiddleBarStart:
+           te.l.Dx("middleScreenBarInitiate", {
```

#### 456. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5067` → after: `L5143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5143) · [Before (L5067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5067)

```diff
-             IO: 1 === eU[0],
+             lP: 1 === Ne[0],
```

#### 457. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5071-L5072` → after: `L5147-L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5147-L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5147-L5148) · [Before (L5071-L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5071-L5072)

```diff
-         case WU.fe.MiddleBarStop:
-           KU.m.Au("middleScreenBarRemove");
+         case he.$d.MiddleBarStop:
+           te.l.Dx("middleScreenBarRemove");
```

#### 458. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5074-L5076` → after: `L5150-L5152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5150-L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5150-L5152) · [Before (L5074-L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5074-L5076)

```diff
-         case WU.fe.Hitmarker:
-           KU.m.Au("localGunHitmarker", {
-             nU: 1 === jU
+         case he.$d.Hitmarker:
+           te.l.Dx("localGunHitmarker", {
+             QP: 1 === Pe
```

#### 459. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5079-L5080` → after: `L5155-L5156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5155-L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5155-L5156) · [Before (L5079-L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5079-L5080)

```diff
-         case WU.fe.ShotsLeft:
-           KU.m.Au("localPlayerNewShotsLeft", FU);
+         case he.$d.ShotsLeft:
+           te.l.Dx("localPlayerNewShotsLeft", qe);
```

#### 460. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5082-L5083` → after: `L5158-L5159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5158-L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5158-L5159) · [Before (L5082-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5082-L5083)

```diff
-         case WU.fe.AimingOverlay:
-           KU.m.Au("aimingOverlay", 3 === (3 & jU) ? "sniper" : "none");
+         case he.$d.AimingOverlay:
+           te.l.Dx("aimingOverlay", 3 === (3 & Pe) ? "sniper" : "none");
```

#### 461. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5085-L5086` → after: `L5161-L5162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5161-L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5161-L5162) · [Before (L5085-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5085-L5086)

```diff
-         case WU.fe.BottomMessage:
-           KU.m.Au("showBottomMessage", JSON.parse(TU()));
+         case he.$d.BottomMessage:
+           te.l.Dx("showBottomMessage", JSON.parse(le()));
```

#### 462. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5088-L5089` → after: `L5164-L5165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5164-L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5164-L5165) · [Before (L5088-L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5088-L5089)

```diff
-         case WU.fe.Crosshair:
-           OU.inaccuracy = (0, De.c)(FU), (0, lO.d)().crosshairAccuracy(OU.inaccuracy);
+         case he.$d.Crosshair:
+           ye.inaccuracy = (0, SN.e)(qe), (0, xy.d)().crosshairAccuracy(ye.inaccuracy);
```

#### 463. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5091` → after: `L5167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5167) · [Before (L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5091)

```diff
-         case WU.fe.ChargeStage:
+         case he.$d.ChargeStage:
```

#### 464. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5093-L5094` → after: `L5169-L5170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5169-L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5169-L5170) · [Before (L5093-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5093-L5094)

```diff
-         case WU.fe.EmoteWheelClose:
-           KU.m.Au("requestEmoteWheelClose");
+         case he.$d.EmoteWheelClose:
+           te.l.Dx("requestEmoteWheelClose");
```

#### 465. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5096-L5097` → after: `L5172-L5173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5172-L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5172-L5173) · [Before (L5096-L5097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5096-L5097)

```diff
-         case WU.fe.BlockMined:
-           KU.m.Au("localBlockMined");
+         case he.$d.BlockMined:
+           te.l.Dx("localBlockMined");
```

#### 466. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5100` → after: `L5176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5176) · [Before (L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5100)

```diff
-           throw new JU.b(`UiEvent of no kind: what ${UU}`)
+           throw new me.b(`UiEvent of no kind: what ${ee}`)
```

#### 467. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5103-L5108` → after: `L5179-L5184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5179-L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5179-L5184) · [Before (L5103-L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5103-L5108)

```diff
-     var WO = eU(45708),
-       aO = eU(39383),
-       zO = eU(2729),
-       fO = eU(42548),
-       tO = eU(39407),
-       HO = eU(7950);
+     var Ly = Ne(45217),
+       my = Ne(38896),
+       hy = Ne(2684),
+       uy = Ne(42115),
+       Hy = Ne(38923),
+       Xy = Ne(7832);
```

#### 468. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5133` → after: `L5209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5209) · [Before (L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5133)

```diff
-       const OU = () => (eU = (0, zO.n)(eU, jU()), eU);
+       const ye = () => (Ne = (0, hy.l)(Ne, Pe()), Ne);
```

#### 469. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5186` → after: `L5262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5262) · [Before (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5186)

```diff
-             displayName: null !== (nU = qU.attributes.customDisplayName) && void 0 !== nU ? nU : jU.getDisplayName(uU),
+             displayName: null !== (Me = Qe.attributes.customDisplayName) && void 0 !== Me ? Me : Pe.getDisplayName(xe),
```

#### 470. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5188` → after: `L5264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5264) · [Before (L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5188)

```diff
-             clipSize: null !== (FU = null !== (OU = null === (pU = qU.attributes.customAttributes) || void 0 === pU || null === (KU = pU.gunStats) || void 0 === KU ? void 0 : KU.clipSize) && void 0 !== OU ? OU : null === (TU = jU.getGunStats(uU)) || void 0 === TU ? void 0 : TU.cl … [truncated]
+             clipSize: null !== (qe = null !== (ye = null === (Ye = Qe.attributes.customAttributes) || void 0 === Ye || null === (te = Ye.gunStats) || void 0 === te ? void 0 : te.clipSize) && void 0 !== ye ? ye : null === (le = Pe.getGunStats(xe)) || void 0 === le ? void 0 : le.cl … [truncated]
```

#### 471. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5198` → after: `L5274-L5275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5274-L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5274-L5275) · [Before (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5198)

```diff
-             FU = -1;
+             qe = -1,
+             ye = !1;
```

#### 472. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5202` → after: `L5279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5279) · [Before (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5202)

```diff
-               var OU, pU;
+               var Ye, te, le;
```

#### 473. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5207` → after: `L5284-L5286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5284-L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5284-L5286) · [Before (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5207)

```diff
-               if (nU.focus === eU && FU === UU.changes) return nU;
+               const se = qe === ee.changes;
+               if (Me.focus === Ne && se) return Me;
+               const Qe = se && ye && (null === (Ye = Me.focus) || void 0 === Ye ? void 0 : Ye.station) === Ne.station ? Me.recipes : null;
```

#### 474. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5217-L5218` → after: `L5296-L5297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5296-L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5296-L5297) · [Before (L5217-L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5217-L5218)

```diff
-               const TU = UU.craftingView(eU.station, KU, null !== (OU = null === (pU = eU.recipe) || void 0 === pU ? void 0 : pU.bp) && void 0 !== OU ? OU : 0);
-               return nU = null === TU ? {
+               const Re = ee.craftingView(Ne.station, xe, null !== (te = null === (le = Ne.recipe) || void 0 === le ? void 0 : le.hx) && void 0 !== te ? te : 0);
+               return ye = null !== Re, Me = null === Re ? {
```

#### 475. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5222-L5245` → after: `L5301-L5336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5301-L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5301-L5336) · [Before (L5222-L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5222-L5245)

```diff
-               } : function(UU, jU, eU) {
-                 let nU = WU.kb.BYTES;
-                 const FU = [];
-                 for (let qU = WU.kb.recipes(UU, 0); qU > 0; qU--) {
-                   const eU = WU.fb.flags(UU, nU),
-                     OU = {
-                       name: jU.nameOfId(WU.fb.item(UU, nU)),
-                       bp: WU.fb.recipe(UU, nU),
-                       requires: [],
-                       produces: WU.fb.produces(UU, nU),
-                       haveIngredients: 0 !== (eU & WU.eb.HaveIngredients),
-                       listed: 0 !== (eU & WU.eb.Listed)
-                     };
-                   let pU = WU.fb.requires(UU, nU);
-                   for (nU += WU.fb.BYTES; pU > 0; pU--) {
-                     const eU = WU.gb.items(UU, nU);
- ... (8 more removed lines; see GitHub link above)
+               } : function(ee, Pe, Ne, Me) {
+                 const qe = null === Me ? function(ee, Pe) {
+                     let Ne = he.lb.BYTES;
+                     const Me = [];
+                     for (let qe = he.lb.recipes(ee, 0); qe > 0; qe--) {
+                       const qe = he.fb.flags(ee, Ne),
+                         ye = {
+                           name: Pe.nameOfId(he.fb.item(ee, Ne)),
+                           hx: he.fb.recipe(ee, Ne),
+                           requires: [],
+                           produces: he.fb.produces(ee, Ne),
+                           haveIngredients: 0 !== (qe & he.db.HaveIngredients),
+                           listed: 0 !== (qe & he.db.Listed)
+                         };
+                       Ne = py(ee, Ne, ((Ne, Me, qe) => {
+                         ye.requires.push({
+ ... (20 more added lines; see GitHub link above)
```

#### 476. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5253-L5258` → after: `L5344-L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5344-L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5344-L5349) · [Before (L5253-L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5253-L5258)

```diff
-                 for (let qU = WU.kb.ingredients(UU, 0); qU > 0; qU--) {
-                   const eU = WU.ab.item(UU, nU),
-                     FU = WU.ab.from(UU, nU),
-                     OU = WU.ab.amount(UU, nU);
-                   nU += WU.ab.BYTES;
-                   const TU = FU === WU.E ? null : rO(UU, nU, FU, jU);
+                 for (let Re = he.lb.ingredients(ee, 0); Re > 0; Re--) {
+                   const Ne = he.$.item(ee, Ye),
+                     Me = he.$.from(ee, Ye),
+                     qe = he.$.amount(ee, Ye);
+                   Ye += he.$.BYTES;
+                   const ye = Me === he.D ? null : Jy(ee, Ye, Me, Pe);
```

#### 477. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5265` → after: `L5356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5356) · [Before (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5265)

```diff
-                   bp: wU
+                   hx: xe
```

#### 478. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5272-L5273` → after: `L5363-L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5363-L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5363-L5364) · [Before (L5272-L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5272-L5273)

```diff
-                     bp: wU,
-                     craftAllTimes: WU.kb.craftAllTimes(UU, 0),
+                     hx: xe,
+                     craftAllTimes: he.lb.craftAllTimes(ee, 0),
```

#### 479. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5280` → after: `L5371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5371) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5280)

```diff
-               }(TU, jU, eU), nU
+               }(Re, Pe, Ne, Qe), Me
```

#### 480. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5297` → after: `L5388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5388) · [Before (L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5297)

```diff
-             for (let jU = 0; jU < WU.Ad; jU++) nU.push(NO(UU.slot(jU)));
+             for (let Pe = 0; Pe < he.qd; Pe++) Me.push(jy(ee.slot(Pe)));
```

#### 481. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5307-L5308` → after: `L5398-L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5398-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5398-L5399) · [Before (L5307-L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5307-L5308)

```diff
-             if (eU > WU.Ad) {
-               for (let jU = WU.Ad; jU < eU; jU++) KU.push(NO(UU.slot(jU)));
+             if (Ne > he.qd) {
+               for (let Pe = he.qd; Pe < Ne; Pe++) te.push(jy(ee.slot(Pe)));
```

#### 482. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5311-L5312` → after: `L5402-L5403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5402-L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5402-L5403) · [Before (L5311-L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5311-L5312)

```diff
-                 pos: [...UU.Be],
-                 numSlots: eU - WU.Ad,
+                 pos: [...ee.jP],
+                 numSlots: Ne - he.qd,
```

#### 483. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5324` → after: `L5415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5415) · [Before (L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5324)

```diff
-           }), (0, zO.h)("creative")),
+           }), (0, hy.g)("creative")),
```

#### 484. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5334` → after: `L5425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5425) · [Before (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5334)

```diff
-           }), (0, zO.g)("DisplayName", "GunStats")),
+           }), (0, hy.f)("DisplayName", "GunStats")),
```

#### 485. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5350` → after: `L5441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5441) · [Before (L5350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5350)

```diff
-             return (0, HO.x)((() => {
+             return (0, Xy.w)((() => {
```

#### 486. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5367` → after: `L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5458) · [Before (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5367)

```diff
-               Qq: nU
+               xt: Me
```

#### 487. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5412` → after: `L5503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5503) · [Before (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5412)

```diff
-             UU.closeChest(), UU.flush(nU), KU.m.Au("chestClosedByPlayer")
+             ee.closeChest(), ee.flush(Me), te.l.Dx("chestClosedByPlayer")
```

#### 488. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5420` → after: `L5511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5511) · [Before (L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5420)

```diff
-               bp: nU,
+               hx: Me,
```

#### 489. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5450` → after: `L5541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5541) · [Before (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5450)

```diff
-               if (!FU || !jU.getClientOption("canCraft") || !(0, aO.m)(nU) || (0, aO.l)(FU.attributes)) return BO;
+               if (!qe || !Pe.getClientOption("canCraft") || !(0, my.j)(Me) || (0, my.h)(qe.attributes)) return ky;
```

#### 490. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5454` → after: `L5545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5545) · [Before (L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5454)

```diff
-               for (let KU = 0; KU < fO.g; KU++) {
+               for (let te = 0; te < uy.c; te++) {
```

#### 491. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5462` → after: `L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5553) · [Before (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5462)

```diff
-                 } = (0, aO.e)(nU, KU);
+                 } = (0, my.b)(Me, te);
```

#### 492. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5497` → after: `L5603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5603) · [Before (L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5497)

```diff
-           Gy: 0,
+           TE: 0,
```

#### 493. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5500` → after: `L5606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5606) · [Before (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5500)

```diff
-           fl: [0, 0, 0]
+           pL: [0, 0, 0]
```

#### 494. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5516` → after: `L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5622) · [Before (L5516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5516)

```diff
-         if (this.refreshTarget(), this.isBreaking = 0 !== (WU.u.playerFlags(UU, 0) & WU.Ld.Breaking) && WU.u.breakingProgress(UU, 0) >= 0, this.isBreaking)
+         if (this.refreshTarget(), this.isBreaking = 0 !== (he.u.playerFlags(ee, 0) & he.Hd.Breaking) && he.u.breakingProgress(ee, 0) >= 0, this.isBreaking)
```

#### 495. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5522` → after: `L5628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5628) · [Before (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5522)

```diff
-         if (this.hasTarget = jU !== WU.fd, this.hasTarget) {
+         if (this.hasTarget = Pe !== he.bd, this.hasTarget) {
```

#### 496. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5524-L5525` → after: `L5630-L5631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5630-L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5630-L5631) · [Before (L5524-L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5524-L5525)

```diff
-           eU.Gy = jU;
-           for (let jU = 0; jU < 3; jU++) eU.position[jU] = WU.u.targetBlock(UU, 0, jU), eU.normal[jU] = WU.u.targetNormal(UU, 0, jU), eU.fl[jU] = WU.u.targetAdjacent(UU, 0, jU)
+           Ne.TE = Pe;
+           for (let Pe = 0; Pe < 3; Pe++) Ne.position[Pe] = he.u.targetBlock(ee, 0, Pe), Ne.normal[Pe] = he.u.targetNormal(ee, 0, Pe), Ne.pL[Pe] = he.u.targetAdjacent(ee, 0, Pe)
```

#### 497. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5533-L5536` → after: `L5639-L5642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5639-L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5639-L5642) · [Before (L5533-L5536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5533-L5536)

```diff
-     var IO = eU(44166),
-       GO = eU(44153),
-       hO = eU(42082),
-       VO = eU(38993);
+     var ny = Ne(43709),
+       Uy = Ne(43694),
+       wy = Ne(41647),
+       Ey = Ne(38541);
```

#### 498. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5541` → after: `L5647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5647) · [Before (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5541)

```diff
-         this.game = new VO.b, this.client = new VO.b, this.held = 0, this.movesFly = null
+         this.game = new Ey.c, this.client = new Ey.c, this.held = 0, this.movesFly = null
```

#### 499. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5555` → after: `L5661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5661) · [Before (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5555)

```diff
-         this.game = new VO.b, this.movesFly = null
+         this.game = new Ey.c, this.movesFly = null
```

#### 500. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5561` → after: `L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5667) · [Before (L5561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5561)

```diff
-         return (this.game._getTotalBooleanVal() ? yO : 0) | (this.client._getTotalBooleanVal() ? iO : 0)
+         return (this.game._getTotalBooleanVal() ? Ty : 0) | (this.client._getTotalBooleanVal() ? oy : 0)
```

#### 501. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5569-L5570` → after: `L5675-L5676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5675-L5676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5675-L5676) · [Before (L5569-L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5569-L5570)

```diff
-         let nU = WU.Vb.Keep;
-         return null !== eU && (nU = eU ? WU.Vb.On : WU.Vb.Off), !(!UU || !(0, WU.Ce)(UU, 0, nU, jU, eU ? 1 : 0)) && (this.held = jU, this.movesFly = null, !0)
+         let Me = he.Xb.Keep;
+         return null !== Ne && (Me = Ne ? he.Xb.On : he.Xb.Off), !(!ee || !(0, he.ye)(ee, 0, Me, Pe, Ne ? 1 : 0)) && (this.held = Pe, this.movesFly = null, !0)
```

#### 502. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5573` → after: `L5679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5679) · [Before (L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5573)

```diff
-     var QO = eU(44345);
+     var Gy = Ne(43930);
```

#### 503. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5578` → after: `L5684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5684) · [Before (L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5578)

```diff
-           x: TU.c,
+           x: le.e,
```

#### 504. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5643-L5644` → after: `L5749-L5750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5749-L5750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5749-L5750) · [Before (L5643-L5644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5643-L5644)

```diff
-           wU = pU > 0 ? eU / pU : 0,
-           qU = pU > 0 ? -nU / pU : 0,
+           se = Ye > 0 ? Ne / Ye : 0,
+           Qe = Ye > 0 ? -Me / Ye : 0,
```

#### 505. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5671` → after: `L5777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5777) · [Before (L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5671)

```diff
-         jU && (0, QO.b)();
+         Pe && (0, Gy.e)();
```

#### 506. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5680` → after: `L5786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5786) · [Before (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5680)

```diff
-         return (0, TU.f)(UU, jU, this.screenBandPct.x, this.screenBandPct.y)
+         return (0, le.i)(ee, Pe, this.screenBandPct.x, this.screenBandPct.y)
```

#### 507. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5683` → after: `L5789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5789) · [Before (L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5683)

```diff
-     var mO = eU(7981);
+     var By = Ne(7864);
```

#### 508. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5685` → after: `L5791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5791) · [Before (L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5685)

```diff
-       sO = new Uint8Array(WU.P * WU.M);
+       fy = new Uint8Array(he.M * he.I);
```

#### 509. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5698-L5699` → after: `L5804-L5805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5804-L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5804-L5805) · [Before (L5698-L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5698-L5699)

```diff
-         const jU = new Uint8Array(WU.P),
-           eU = new Uint8Array(WU.P);
+         const Pe = new Uint8Array(he.M),
+           Ne = new Uint8Array(he.M);
```

#### 510. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5707` → after: `L5813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5813) · [Before (L5707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5707)

```diff
-           if (nU === WU.P) break;
+           if (Me === he.M) break;
```

#### 511. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5711` → after: `L5817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5817) · [Before (L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5711)

```diff
-           } = kO.encodeInto(OU, sO.subarray(FU, FU + WU.M));
+           } = Cy.encodeInto(ye, fy.subarray(qe, qe + he.I));
```

#### 512. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5713-L5714` → after: `L5819-L5820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5819-L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5819-L5820) · [Before (L5713-L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5713-L5714)

```diff
-           const TU = mO.m[pU];
-           jU[nU] = "number" === typeof TU ? TU : 0, eU[nU] = KU, nU++, FU += KU
+           const le = By.k[Ye];
+           Pe[Me] = "number" === typeof le ? le : 0, Ne[Me] = te, Me++, qe += te
```

#### 513. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5716` → after: `L5822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5822) · [Before (L5716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5716)

```diff
-         this.held = (0, WU.le)(UU, 0, nU, jU, eU, sO.subarray(0, FU))
+         this.held = (0, he.ke)(ee, 0, Me, Pe, Ne, fy.subarray(0, qe))
```

#### 514. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5722-L5723` → after: `L5828-L5829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5828-L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5828-L5829) · [Before (L5722-L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5722-L5723)

```diff
-       return nU.length <= WU.M && function(UU, jU, eU, nU) {
-         return (0, TF.e)(), (0, WU.Df)(UU, jU, eU, nU)
+       return Me.length <= he.I && function(ee, Pe, Ne, Me) {
+         return (0, Yq.c)(), (0, he.uf)(ee, Pe, Ne, Me)
```

#### 515. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5738-L5740` → after: `L5844-L5846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5844-L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5844-L5846) · [Before (L5738-L5740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5738-L5740)

```diff
-         off: WU.Md.Off,
-         key: WU.Md.Key,
-         touch: WU.Md.Touch
+         off: he.Id.Off,
+         key: he.Id.Key,
+         touch: he.Id.Touch
```

#### 516. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5745-L5746` → after: `L5851-L5852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5851-L5852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5851-L5852) · [Before (L5745-L5746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5745-L5746)

```diff
-         this.options = UU, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
-           if ((0, JU.f)(UU)) throw UU;
+         this.options = ee, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
+           if ((0, me.e)(ee)) throw ee;
```

#### 517. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5748` → after: `L5854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5854) · [Before (L5748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5748)

```diff
-         }, this.api = UU.api, this.tables = UU.tables, this.onError = null !== (jU = UU.onError) && void 0 !== jU ? jU : UU => {
+         }, this.api = ee.api, this.tables = ee.tables, this.onError = null !== (Pe = ee.onError) && void 0 !== Pe ? Pe : ee => {
```

#### 518. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5801` → after: `L5907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5907) · [Before (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5801)

```diff
-             this.Hu(jU), null === (eU = UU.reportCameraFault) || void 0 === eU || eU.call(UU, jU)
+             this.Tx(Pe), null === (Ne = ee.reportCameraFault) || void 0 === Ne || Ne.call(ee, Pe)
```

#### 519. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5809` → after: `L5915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5915) · [Before (L5809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5809)

```diff
-         return this.itemSources ??= EO(this.items, this.tables, (() => this.localPlayerAlive()), this.Hu), this.itemSources
+         return this.itemSources ??= Wy(this.items, this.tables, (() => this.localPlayerAlive()), this.Tx), this.itemSources
```

#### 520. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5825` → after: `L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5931) · [Before (L5825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5825)

```diff
-         return null !== jU && (eU = jU, nU = 0, FU = UU[0], OU = UU[1], pU = UU[2], (0, TF.e)(), (0, WU.re)(eU, nU, FU, OU, pU));
+         return null !== Pe && (Ne = Pe, Me = 0, qe = ee[0], ye = ee[1], Ye = ee[2], (0, Yq.c)(), (0, he.re)(Ne, Me, qe, ye, Ye));
```

#### 521. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5833` → after: `L5939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5939) · [Before (L5833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5833)

```diff
-         return null === jU ? (this.pendingZoom = UU, !1) : (this.pendingZoom = null, (0, WU.mg)(jU, 0, UU, 1))
+         return null === Pe ? (this.pendingZoom = ee, !1) : (this.pendingZoom = null, (0, he.og)(Pe, 0, ee, 1))
```

#### 522. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5837` → after: `L5943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5943) · [Before (L5837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5837)

```diff
-         return null !== jU && (0, WU.hg)(jU, 0, UU ? 1 : 0)
+         return null !== Pe && (0, he.jg)(Pe, 0, ee ? 1 : 0)
```

#### 523. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5841` → after: `L5947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5947) · [Before (L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5841)

```diff
-         return null !== UU && (jU = UU, eU = 0, (0, TF.e)(), (0, WU.Mf)(jU, eU));
+         return null !== ee && (Pe = ee, Ne = 0, (0, Yq.c)(), (0, he.Ff)(Pe, Ne));
```

#### 524. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5853` → after: `L5959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5959) · [Before (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5853)

```diff
-         return null !== pU && (0, WU.kf)(pU, 0, UU, jU, eU, nU, FU, OU)
+         return null !== Ye && (0, he.cf)(Ye, 0, ee, Pe, Ne, Me, qe, ye)
```

#### 525. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5857` → after: `L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5963) · [Before (L5857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5857)

```diff
-         return null !== jU && (0, WU.sg)(jU, 0, null !== UU && void 0 !== UU ? UU : 1 / 0)
+         return null !== Pe && (0, he.rg)(Pe, 0, null !== ee && void 0 !== ee ? ee : 1 / 0)
```

#### 526. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5862` → after: `L5968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5968) · [Before (L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5862)

```diff
-         return null !== nU && wF(nU, eU ? lU.Bd : 0, UU, (0, He.g)(jU))
+         return null !== Me && tq(Me, Ne ? Le.yd : 0, ee, (0, FN.e)(Pe))
```

#### 527. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5894` → after: `L6000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6000) · [Before (L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5894)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? WU.Ac.None : WU.u.interactLabel(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? he.zc.None : he.u.interactLabel(this.api.apiView, 0)
```

#### 528. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5907` → after: `L6013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6013) · [Before (L5907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5907)

```diff
-         "connection" === UU.type ? UU.phase === lU.H.Activated && UU.conn !== this.activeConn && UU.conn > this.closedThrough ? (this.endSession(), this.activeConn = UU.conn, this.endGameGrants(), this.dropGameCamera()) : UU.phase !== lU.H.Left && UU.phase !== lU.H.Closed || UU.c … [truncated]
+         "connection" === ee.type ? ee.phase === Le.F.Activated && ee.conn !== this.activeConn && ee.conn > this.closedThrough ? (this.endSession(), this.activeConn = ee.conn, this.endGameGrants(), this.dropGameCamera()) : ee.phase !== Le.F.Left && ee.phase !== Le.F.Closed || ee.c … [truncated]
```

#### 529. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5928-L5929` → after: `L6034-L6035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6034-L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6034-L6035) · [Before (L5928-L5929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5928-L5929)

```diff
-             if ("message" !== UU.type || UU.DK !== qO.oc.GameCodeMessage || UU.payloadKind !== lU.Bc.Msgpack) return null;
-             const jU = (0, He.c)(UU.payload);
+             if ("message" !== ee.type || ee.Rt !== ly.sc.GameCodeMessage || ee.payloadKind !== Le.zc.Msgpack) return null;
+             const Pe = (0, FN.b)(ee.payload);
```

#### 530. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5941-L5942` → after: `L6047-L6048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6047-L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6047-L6048) · [Before (L5941-L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5941-L5942)

```diff
-           if ((0, EU.h)(UU)) return void this.guard((() => {
-             (0, EU.e)(UU, eU)
+           if ((0, Je.e)(ee)) return void this.guard((() => {
+             (0, Je.c)(ee, Ne)
```

#### 531. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5976` → after: `L6082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6082) · [Before (L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5976)

```diff
-         this.highlightOwed = null === jU ? !(0, WU.Te)(UU, 0, Up, Up, 0) : !(0, WU.Te)(UU, 0, jU.pos, jU.normal, 1)
+         this.highlightOwed = null === Pe ? !(0, he.Le)(ee, 0, eY, eY, 0) : !(0, he.Le)(ee, 0, Pe.pos, Pe.normal, 1)
```

#### 532. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5989` → after: `L6095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6095) · [Before (L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5989)

```diff
-           FU = UU.gameNameWithVariation, pU = null !== (wU = (0, OU.Ib)(FU)) && void 0 !== wU ? wU : void 0, KU = (0, oU.j)(UU.lobbyName), TU = (0, oU.z)(UU.lobbyName)
+           qe = ee.gameNameWithVariation, Ye = null !== (se = (0, ye.Jb)(qe)) && void 0 !== se ? se : void 0, te = (0, ke.i)(ee.lobbyName), le = (0, ke.z)(ee.lobbyName)
```

#### 533. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6000` → after: `L6106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6106) · [Before (L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6000)

```diff
-           uU = null !== (lU = null === (JU = this.options.gameFactory((0, OU.Nb)(FU))) || void 0 === JU ? void 0 : JU(TU, KU, pU, qU)) && void 0 !== lU ? lU : {}
+           xe = null !== (Le = null === (me = this.options.gameFactory((0, ye.Qb)(qe))) || void 0 === me ? void 0 : me(le, te, Ye, Qe)) && void 0 !== Le ? Le : {}
```

#### 534. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6002` → after: `L6108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6108) · [Before (L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6002)

```diff
-           this.Hu(tU)
+           this.Tx(de)
```

#### 535. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6013` → after: `L6119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6119) · [Before (L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6013)

```diff
-           this.Hu(tU)
+           this.Tx(de)
```

#### 536. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6016` → after: `L6122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6122) · [Before (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6016)

```diff
-         this.owners = zU, this.tickers = zU.filter((UU => void 0 !== UU.yu)), this.renderers = zU.filter((UU => void 0 !== UU.onAfterRender)), this.receivers = zU.filter((UU => void 0 !== UU.onReceivedMessageFromServer)), this.writeAltVeto(zU), this.writeHooks(zU), this.writePubl … [truncated]
+         this.owners = He, this.tickers = He.filter((ee => void 0 !== ee.tR)), this.renderers = He.filter((ee => void 0 !== ee.onAfterRender)), this.receivers = He.filter((ee => void 0 !== ee.onReceivedMessageFromServer)), this.writeAltVeto(He), this.writeHooks(He), this.writePubl … [truncated]
```

#### 537. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6026` → after: `L6132-L6133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6132-L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6132-L6133) · [Before (L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6026)

```diff
-         this.chunks.apply(UU, jU, eU, nU, FU, OU)
+         const Ye = this.chunks.apply(ee, Pe, Ne, Me, qe, ye);
+         "arrived" === Ye ? (0, De.h)() : "reset" === Ye && (0, De.d)()
```

#### 538. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6042` → after: `L6149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6149) · [Before (L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6042)

```diff
-           this.round(this.tickers, Fp), (0, HO.c)(performance.now() - UU)
+           this.round(this.tickers, qY), (0, Xy.b)(performance.now() - ee)
```

#### 539. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6053-L6054` → after: `L6160-L6161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6160-L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6160-L6161) · [Before (L6053-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6053-L6054)

```diff
-         hO.i.frame(nU, WU.u.heading(eU, 0), WU.u.pitch(eU, 0), hO.g[UU]);
-         const FU = (0, HO.k)(UU, nU);
+         wy.q.frame(Me, he.u.heading(Ne, 0), he.u.pitch(Ne, 0), wy.k[ee]);
+         const qe = (0, Xy.i)(ee, Me);
```

#### 540. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6069` → after: `L6176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6176) · [Before (L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6069)

```diff
-           this.Hu(pU)
+           this.Tx(Ye)
```

#### 541. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6071` → after: `L6178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6178) · [Before (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6071)

```diff
-         this.showZoom(), this.items.flush(this.Hu), this.writePromptWatch(), this.writeCustomButtons();
+         this.showZoom(), this.items.flush(this.Tx), this.writePromptWatch(), this.writeCustomButtons();
```

#### 542. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6073` → after: `L6180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6180) · [Before (L6073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6073)

```diff
-         this.ticks = 0, (0, HO.h)(OU, UU, FU, this.Hu)
+         this.ticks = 0, (0, Xy.e)(ye, ee, qe, this.Tx)
```

#### 543. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6086` → after: `L6193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6193) · [Before (L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6086)

```diff
-         0 === nU || null === FU || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, WU.ye)(FU, 0, nU);
+         0 === Me || null === qe || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, he.ve)(qe, 0, Me);
```

#### 544. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6093` → after: `L6200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6200) · [Before (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6093)

```diff
-         if (UU === WU.jc.Director) try {
+         if (ee === he.nc.Director) try {
```

#### 545. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6096` → after: `L6203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6203) · [Before (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6096)

```diff
-           return this.Hu(wU), WU.nb.None
+           return this.Tx(se), he.nb.None
```

#### 546. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6098` → after: `L6205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6205) · [Before (L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6098)

```diff
-         if (!this.sessionLive || void 0 !== this.fault) return UU === WU.jc.AltVeto ? WU.l.Allow : 0;
+         if (!this.sessionLive || void 0 !== this.fault) return ee === he.nc.AltVeto ? he.k.Allow : 0;
```

#### 547. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6102` → after: `L6209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6209) · [Before (L6102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6102)

```diff
-           throw (0, JU.f)(wU) && (this.fault = wU), wU
+           throw (0, me.e)(se) && (this.fault = se), se
```

#### 548. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6115-L6116` → after: `L6222-L6223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6222-L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6222-L6223) · [Before (L6115-L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6115-L6116)

```diff
-           case WU.jc.AltVeto:
-           case WU.jc.AltAction: {
+           case he.nc.AltVeto:
+           case he.nc.AltAction: {
```

#### 549. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6121` → after: `L6228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6228) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6121)

```diff
-             if (UU === WU.jc.AltAction) return this.first((UU => {
+             if (ee === he.nc.AltAction) return this.first((ee => {
```

#### 550. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6129` → after: `L6236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6236) · [Before (L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6129)

```diff
-             return "preventAction" === aU ? WU.l.Prevent : "preventPlacement" === aU ? WU.l.PreventPlacement : WU.l.Allow
+             return "preventAction" === ue ? he.k.Prevent : "preventPlacement" === ue ? he.k.PreventPlacement : he.k.Allow
```

#### 551. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6131` → after: `L6238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6238) · [Before (L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6131)

```diff
-           case WU.jc.Click: {
+           case he.nc.Click: {
```

#### 552. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6133-L6134` → after: `L6240-L6241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6240-L6241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6240-L6241) · [Before (L6133-L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6133-L6134)

```diff
-               qU = 0 !== (UU & WU.Z.Alt),
-               uU = 0 !== (UU & WU.Z.HasPos),
+               Qe = 0 !== (ee & he.W.Alt),
+               xe = 0 !== (ee & he.W.HasPos),
```

#### 553. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6138` → after: `L6245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6245) · [Before (L6138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6138)

```diff
-               fU = 0 !== (UU & WU.Z.Up),
+               Xe = 0 !== (ee & he.W.Up),
```

#### 554. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6140` → after: `L6247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6247) · [Before (L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6140)

```diff
-             if (0 === (UU & WU.Z.AttackOnly) && this.first((UU => {
+             if (0 === (ee & he.W.AttackOnly) && this.first((ee => {
```

#### 555. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6153` → after: `L6260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6260) · [Before (L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6153)

```diff
-           case WU.jc.ChangeBlock: {
+           case he.nc.ChangeBlock: {
```

#### 556. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6161` → after: `L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6268) · [Before (L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6161)

```diff
-           case WU.jc.DropItem: {
+           case he.nc.DropItem: {
```

#### 557. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6169` → after: `L6276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6276) · [Before (L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6169)

```diff
-             return this.onError(new Error(`Unknown game call kind ${UU}`)), 0
+             return this.onError(new Error(`Unknown game call kind ${ee}`)), 0
```

#### 558. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6173` → after: `L6280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6280) · [Before (L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6173)

```diff
-         const KU = FU === WU.Xc ? null : vO.decode(this.api.eventBytes(OU, Math.min(FU, pU)));
+         const te = qe === he.Zc ? null : cy.decode(this.api.eventBytes(ye, Math.min(qe, Ye)));
```

#### 559. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6175-L6177` → after: `L6282-L6284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6282-L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6282-L6284) · [Before (L6175-L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6175-L6177)

```diff
-           LU: [UU, jU, eU],
-           SU: nU,
-           cU: KU
+           ne: [ee, Pe, Ne],
+           Ue: Me,
+           Ee: te
```

#### 560. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6185` → after: `L6292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6292) · [Before (L6185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6185)

```diff
-         })), this.Au("blockChangeRefused", null), this.Au("EditBoard", {
+         })), this.Dx("blockChangeRefused", null), this.Dx("EditBoard", {
```

#### 561. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6187` → after: `L6294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6294) · [Before (L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6187)

```diff
-         }), this.Au("EditCodeBlock", {
+         }), this.Dx("EditCodeBlock", {
```

#### 562. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6197` → after: `L6304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6304) · [Before (L6197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6197)

```diff
-                 KU.m.Au("syncedInvenFromServer");
+                 te.l.Dx("syncedInvenFromServer");
```

#### 563. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6201` → after: `L6308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6308) · [Before (L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6201)

```diff
-                 KU.m.Au("chestToggleFromServer", UU === WU.Ec.ChestOpened, !0);
+                 te.l.Dx("chestToggleFromServer", ee === he.Ec.ChestOpened, !0);
```

#### 564. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6204` → after: `L6311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6311) · [Before (L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6204)

```diff
-                 KU.m.Au("chestRefreshedFromServer");
+                 te.l.Dx("chestRefreshedFromServer");
```

#### 565. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6207-L6208` → after: `L6314-L6315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6314-L6315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6314-L6315) · [Before (L6207-L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6207-L6208)

```diff
-                 KU.m.Au("enchantingTable", {
-                   Qq: nU,
+                 te.l.Dx("enchantingTable", {
+                   xt: Me,
```

#### 566. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6213` → after: `L6320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6320) · [Before (L6213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6213)

```diff
-                 KU.m.Au("setSelectedInventorySlotI", jU, !0);
+                 te.l.Dx("setSelectedInventorySlotI", Pe, !0);
```

#### 567. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6216` → after: `L6323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6323) · [Before (L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6216)

```diff
-                 KU.m.Au("ScrollInventorySlot", jU);
+                 te.l.Dx("ScrollInventorySlot", Pe);
```

#### 568. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6219` → after: `L6326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6326) · [Before (L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6219)

```diff
-                 KU.m.Au("numkeyPressed", jU + 1);
+                 te.l.Dx("numkeyPressed", Pe + 1);
```

#### 569. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6222` → after: `L6329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6329) · [Before (L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6222)

```diff
-                 KU.m.Au("DropInvenItem", 0 !== jU);
+                 te.l.Dx("DropInvenItem", 0 !== Pe);
```

#### 570. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6225` → after: `L6332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6332) · [Before (L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6225)

```diff
-                 throw new JU.b(`InventoryEvent of no kind: what ${UU}`)
+                 throw new me.b(`InventoryEvent of no kind: what ${ee}`)
```

#### 571. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6234` → after: `L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6341) · [Before (L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6234)

```diff
-         this.Au("shotPlayer", {
+         this.Dx("shotPlayer", {
```

#### 572. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6242-L6243` → after: `L6349-L6350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6349-L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6349-L6350) · [Before (L6242-L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6242-L6243)

```diff
-         if (0 === (eU & lU.Zb.Watched)) this.Au("closeShopOnDamaged", null);
-         else if (!(0, ZU.f)()) return;
+         if (0 === (Ne & Le.Xb.Watched)) this.Dx("closeShopOnDamaged", null);
+         else if (!(0, pe.g)()) return;
```

#### 573. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6245-L6246` → after: `L6352-L6353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6352-L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6352-L6353) · [Before (L6245-L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6245-L6246)

```diff
-           KU.m.Au("damagedByOtherPlayer", {
-             Jj: null,
+           te.l.Dx("damagedByOtherPlayer", {
+             yP: null,
```

#### 574. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6248` → after: `L6355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6355) · [Before (L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6248)

```diff
-             se: UU
+             bM: ee
```

#### 575. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6254-L6255` → after: `L6361-L6362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6361-L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6361-L6362) · [Before (L6254-L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6254-L6255)

```diff
-           KU.m.Au("yourAttackHit", {
-             nU: nU,
+           te.l.Dx("yourAttackHit", {
+             QP: Me,
```

#### 576. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6262` → after: `L6369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6369) · [Before (L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6262)

```diff
-         this.localPhysicsType = UU, this.Au("PlayerPhysicsTypeUpdate", UU)
+         this.localPhysicsType = ee, this.Dx("PlayerPhysicsTypeUpdate", ee)
```

#### 577. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6266` → after: `L6373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6373) · [Before (L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6266)

```diff
-           UU === lU.Td.UPDATE ? (0, rU.f)(jU, {
+           ee === Le.Id.UPDATE ? (0, Ae.e)(Pe, {
```

#### 578. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6278` → after: `L6385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6385) · [Before (L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6278)

```diff
-         this.Au("showBottomMessage", {
+         this.Dx("showBottomMessage", {
```

#### 579. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6285` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6392) · [Before (L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6285)

```diff
-         this.Au("showBottomMessage", xO)
+         this.Dx("showBottomMessage", Oy)
```

#### 580. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6289` → after: `L6396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6396) · [Before (L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6289)

```diff
-         !this.zoomUnshown || UU && this.zoomHeld || (this.zoomUnshown = !1, this.Au("cameraZoomSet", this.zoom)), this.zoomHeld = UU
+         !this.zoomUnshown || ee && this.zoomHeld || (this.zoomUnshown = !1, this.Dx("cameraZoomSet", this.zoom)), this.zoomHeld = ee
```

#### 581. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6294-L6298` → after: `L6401-L6405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6401-L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6401-L6405) · [Before (L6294-L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6294-L6298)

```diff
-             Jj: jU,
-             Wj: eU
-           } = (0, IO.c)(GO.s, UU);
-           KU.m.Au("damagedByOtherPlayer", {
-             Jj: jU,
+             yP: Pe,
+             YP: Ne
+           } = (0, ny.d)(Uy.t, ee);
+           te.l.Dx("damagedByOtherPlayer", {
+             yP: Pe,
```

#### 582. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6319` → after: `L6426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6426) · [Before (L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6319)

```diff
-                   mode: WU.ge.All,
+                   mode: he.de.All,
```

#### 583. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6323-L6324` → after: `L6430-L6431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6430-L6431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6430-L6431) · [Before (L6323-L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6323-L6324)

```diff
-               } return nU ? eU.size > WU.Qc ? {
-               mode: WU.ge.All,
+               } return Me ? Ne.size > he.Nc ? {
+               mode: he.de.All,
```

#### 584. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6327` → after: `L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6434) · [Before (L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6327)

```diff
-               mode: WU.ge.Filter,
+               mode: he.de.Filter,
```

#### 585. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6330` → after: `L6437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6437) · [Before (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6330)

```diff
-               mode: WU.ge.Off,
+               mode: he.de.Off,
```

#### 586. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6336` → after: `L6443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6443) · [Before (L6336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6336)

```diff
-             mode: WU.ge.All,
+             mode: he.de.All,
```

#### 587. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6340` → after: `L6447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6447) · [Before (L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6340)

```diff
-         if (eU.mode === WU.ge.Off && !this.vetoSet) return;
+         if (Ne.mode === he.de.Off && !this.vetoSet) return;
```

#### 588. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6342` → after: `L6449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6449) · [Before (L6342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6342)

```diff
-         (0, WU.Qf)(jU, 0, eU.mode, eU.roots.length, nU) ? this.vetoSet = eU.mode !== WU.ge.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
+         (0, he.Of)(Pe, 0, Ne.mode, Ne.roots.length, Me) ? this.vetoSet = Ne.mode !== he.de.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
```

#### 589. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6355` → after: `L6462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6462) · [Before (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6355)

```diff
-           for (const eU of UU) eU.onPlayerAltAction && (jU |= 1 << WU.jc.AltAction), (eU.onPlayerClick || eU.onPlayerClickUp || eU.onPlayerAttackEntity) && (jU |= 1 << WU.jc.Click), eU.onPlayerChangeBlock && (jU |= 1 << WU.jc.ChangeBlock), eU.onPlayerDropItem && (jU |= 1 << WU.jc … [truncated]
+           for (const Ne of ee) Ne.onPlayerAltAction && (Pe |= 1 << he.nc.AltAction), (Ne.onPlayerClick || Ne.onPlayerClickUp || Ne.onPlayerAttackEntity) && (Pe |= 1 << he.nc.Click), Ne.onPlayerChangeBlock && (Pe |= 1 << he.nc.ChangeBlock), Ne.onPlayerDropItem && (Pe |= 1 << he.nc … [truncated]
```

#### 590. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6358` → after: `L6465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6465) · [Before (L6358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6358)

```diff
-         (0 !== eU || this.hooksSet) && ((0, WU.$f)(jU, 0, eU) ? this.hooksSet = 0 !== eU : this.onError(new Error("SetHooks didn't fit the command ring")))
+         (0 !== Ne || this.hooksSet) && ((0, he.$f)(Pe, 0, Ne) ? this.hooksSet = 0 !== Ne : this.onError(new Error("SetHooks didn't fit the command ring")))
```

#### 591. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6367` → after: `L6474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6474) · [Before (L6367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6367)

```diff
-         jU !== this.promptWatchSent && UU && !this.stopped() && (0, WU.yg)(UU, 0, jp[jU]) && (this.promptWatchSent = jU)
+         Pe !== this.promptWatchSent && ee && !this.stopped() && (0, he.wg)(ee, 0, PY[Pe]) && (this.promptWatchSent = Pe)
```

#### 592. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6371` → after: `L6478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6478) · [Before (L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6371)

```diff
-         jU && UU !== this.writtenPublicLobby && ((0, WU.kg)(jU, 0, UU ? 1 : 0) ? this.writtenPublicLobby = UU : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
+         Pe && ee !== this.writtenPublicLobby && ((0, he.kg)(Pe, 0, ee ? 1 : 0) ? this.writtenPublicLobby = ee : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
```

#### 593. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6375` → after: `L6482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6482) · [Before (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6375)

```diff
-         jU && ((0, WU.dg)(jU, 0, null === UU ? 0 : 1, null === UU ? dO : PO.encode(UU)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
+         Pe && ((0, he.fg)(Pe, 0, null === ee ? 0 : 1, null === ee ? by : ay.encode(ee)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
```

#### 594. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6385` → after: `L6492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6492) · [Before (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6385)

```diff
-             this.Hu(eU)
+             this.Tx(Ne)
```

#### 595. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6391` → after: `L6498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6498) · [Before (L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6391)

```diff
-           KU.m.Au(UU, jU)
+           te.l.Dx(ee, Pe)
```

#### 596. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6398` → after: `L6505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6505) · [Before (L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6398)

```diff
-           this.Hu(UU)
+           this.Tx(ee)
```

#### 597. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6405` → after: `L6512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6512) · [Before (L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6405)

```diff
-           this.Hu(UU)
+           this.Tx(ee)
```

#### 598. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6410` → after: `L6517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6517) · [Before (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6410)

```diff
-         this.sessionLive = !1, this.localPhysicsType = XU.q.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
+         this.sessionLive = !1, this.localPhysicsType = We.n.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
```

#### 599. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6440` → after: `L6547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6547) · [Before (L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6440)

```diff
-         void 0 !== jU && this.Hu(jU)
+         void 0 !== Pe && this.Tx(Pe)
```

#### 600. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6450` → after: `L6557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6557) · [Before (L6450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6450)

```diff
-             eU ? this.onError(FU) : this.Hu(FU)
+             Ne ? this.onError(qe) : this.Tx(qe)
```

#### 601. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6458` → after: `L6565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6565) · [Before (L6458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6458)

```diff
-           this.Hu(jU)
+           this.Tx(Pe)
```

#### 602. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6464` → after: `L6571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6571) · [Before (L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6464)

```diff
-       return UU === WU.$c ? null : String(UU)
+       return ee === he._c ? null : String(ee)
```

#### 603. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6468` → after: `L6575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6575) · [Before (L6468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6468)

```diff
-       UU.yu(lU.Kd)
+       ee.tR(Le.Cd)
```

#### 604. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6497-L6500` → after: `L6604-L6608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6604-L6608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6604-L6608) · [Before (L6497-L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6497-L6500)

```diff
-     var lp = eU(38939),
-       Jp = eU(8051),
-       Wp = eU(13544),
-       ap = eU(38959);
+     var RY = Ne(38505),
+       LY = Ne(38486),
+       mY = Ne(7918),
+       hY = Ne(13351),
+       uY = Ne(38507);
```

#### 605. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6504` → after: `L6612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6612) · [Before (L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6504)

```diff
-           src: [...(0, Wp.r)(UU).src],
+           src: [...(0, hY.q)(ee).src],
```

#### 606. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6509` → after: `L6617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6617) · [Before (L6509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6509)

```diff
-       return jU.load = () => (jU._preload = !0, (0, ap.i)(UU), eU()), jU
+       return Pe.load = () => (Pe._preload = !0, (0, uY.b)(ee), Ne()), Pe
```

#### 607. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6537` → after: `L6645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6645) · [Before (L6537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6537)

```diff
-         (0, wn.i)(UU)
+         (0, QM.j)(ee)
```

#### 608. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6543` → after: `L6651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6651) · [Before (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6543)

```diff
-     var Dp = eU(42298);
+     var FY = Ne(41855);
```
