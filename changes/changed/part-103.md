# Changed — Bundle Modifications Report (Part 103 / 119)

- **Updated at**: `2026-12-28T00:08 JST`
- **Part**: `103 / 119` (**412** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 102](part-102.md) · [Part 104 →](part-104.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1416 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 125. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1216` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1078) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1216)

```diff
-         this.mF.fill(0), this.started = !1
+         this.DH.fill(0), this.started = !1
```

#### 126. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1227` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1089) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1227)

```diff
-           const tt = this.targets.aimPoint(this.Nn.localPlayerId);
+           const ZZ = this.targets.aimPoint(this.JC.localPlayerId);
```

#### 127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1243-L1246` → after: `L1105-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1105-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1105-L1108) · [Before (L1243-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1243-L1246)

```diff
-         const Nt = Math.tan((0, Jt.h)(tt) / 2),
-           gt = Math.atan(Nt * (!0 === this.settings.letterbox ? lr.g : 1)),
-           Lt = Math.atan(Nt * this.Nn.getAspectRatio()),
-           Yt = (St + (null !== (rt = this.settings.padding) && void 0 !== rt ? rt : 2)) / Math.sin(Math.min(gt, Lt));
+         const GZ = Math.tan((0, kZ.k)(ZZ) / 2),
+           pZ = Math.atan(GZ * (!0 === this.settings.letterbox ? Tf.h : 1)),
+           yZ = Math.atan(GZ * this.JC.getAspectRatio()),
+           rZ = (sZ + (null !== (fZ = this.settings.padding) && void 0 !== fZ ? fZ : 2)) / Math.sin(Math.min(pZ, yZ));
```

#### 128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1258` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1120) · [Before (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1258)

```diff
-         this.limits = tt, this.yawOffset = 0, this.pitchOffset = 0, this.oV = 0, this.pointedAt = null
+         this.limits = ZZ, this.yawOffset = 0, this.pitchOffset = 0, this.jV = 0, this.pointedAt = null
```

#### 129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1261` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1123) · [Before (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1261)

```diff
-         this.limits && (this.yawOffset = tt.yawOffset, this.pitchOffset = tt.pitchOffset, this.oV = tt.oV)
+         this.limits && (this.yawOffset = ZZ.yawOffset, this.pitchOffset = ZZ.pitchOffset, this.jV = ZZ.jV)
```

#### 130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1266-L1268` → after: `L1128-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1128-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1128-L1130) · [Before (L1266-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1266-L1268)

```diff
-         const kt = Number.isFinite(rt.pC) ? rt.pC : 0,
-           St = Number.isFinite(rt.uC) ? rt.uC : 0;
-         if (rt.pointedAt) this.oV = 0, this.pointedAt = {
+         const aZ = Number.isFinite(fZ.Xk) ? fZ.Xk : 0,
+           sZ = Number.isFinite(fZ.Vk) ? fZ.Vk : 0;
+         if (fZ.pointedAt) this.jV = 0, this.pointedAt = {
```

#### 131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1272` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1134) · [Before (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1272)

```diff
-         else if (0 !== kt || 0 !== St) this.oV = 0, this.yawOffset += kt, this.pitchOffset += St;
+         else if (0 !== aZ || 0 !== sZ) this.jV = 0, this.yawOffset += aZ, this.pitchOffset += sZ;
```

#### 132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1274-L1275` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1136-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1136-L1137) · [Before (L1274-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1274-L1275)

```diff
-           const rt = Math.max(0, this.oV + tt - 200) - Math.max(0, this.oV - 200);
-           if (this.oV += tt, void 0 !== Bt.returnMs && rt > 0) {
+           const fZ = Math.max(0, this.jV + ZZ - 200) - Math.max(0, this.jV - 200);
+           if (this.jV += ZZ, void 0 !== QZ.returnMs && fZ > 0) {
```

#### 133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1283` → after: `L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1145) · [Before (L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1283)

```diff
-         if (tt.maxYaw >= 180) this.yawOffset = (0, At.F)(0, this.yawOffset);
+         if (ZZ.maxYaw >= 180) this.yawOffset = (0, VZ.x)(0, this.yawOffset);
```

#### 134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1285` → after: `L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1147) · [Before (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1285)

```diff
-           const rt = (0, Jt.h)(tt.maxYaw);
+           const fZ = (0, kZ.k)(ZZ.maxYaw);
```

#### 135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1288` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1150) · [Before (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1288)

```diff
-         const rt = (0, Jt.h)(tt.maxPitch);
+         const fZ = (0, kZ.k)(ZZ.maxPitch);
```

#### 136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1292-L1294` → after: `L1154-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1154-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1154-L1156) · [Before (L1292-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1292-L1294)

```diff
-         this.pointedAt && this.limits && (this.yawOffset = (0, At.F)(tt.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - tt.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
-         const Bt = (0, At.n)(tt.pitch + this.pitchOffset);
-         this.pitchOffset = Bt - tt.pitch, rt.heading = (0, At.B)(tt.heading + this.yawOffset), rt.pitch = Bt
+         this.pointedAt && this.limits && (this.yawOffset = (0, VZ.x)(ZZ.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ZZ.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
+         const QZ = (0, VZ.i)(ZZ.pitch + this.pitchOffset);
+         this.pitchOffset = QZ - ZZ.pitch, fZ.heading = (0, VZ.u)(ZZ.heading + this.yawOffset), fZ.pitch = QZ
```

#### 137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1297` → after: `L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1159) · [Before (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1297)

```diff
-         rt.heading = (0, At.B)(tt.heading - this.yawOffset), rt.pitch = (0, At.n)(tt.pitch - this.pitchOffset)
+         fZ.heading = (0, VZ.u)(ZZ.heading - this.yawOffset), fZ.pitch = (0, VZ.i)(ZZ.pitch - this.pitchOffset)
```

#### 138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1325` → after: `L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1187) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1325)

```diff
-       for (let gt = 0; gt < 3; gt++) Nt[gt] = St ? tt[gt] * kt : Bt[gt] - rt[gt];
+       for (let pZ = 0; pZ < 3; pZ++) GZ[pZ] = sZ ? ZZ[pZ] * aZ : QZ[pZ] - fZ[pZ];
```

#### 139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1348-L1351` → after: `L1210-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1210-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1210-L1213) · [Before (L1348-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1348-L1351)

```diff
-       const Lt = Nt ? tt : 2 * rt - Bt,
-         Yt = gt ? Bt : 2 * rt - tt,
-         Dt = Nt ? kt : St,
-         dt = gt ? St : kt,
+       const yZ = GZ ? ZZ : 2 * fZ - QZ,
+         rZ = pZ ? QZ : 2 * fZ - ZZ,
+         NZ = GZ ? aZ : sZ,
+         gZ = pZ ? sZ : aZ,
```

#### 140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1370` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1232) · [Before (L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1370)

```diff
-       return Math.abs(tt.pitch) >= At.e
+       return Math.abs(ZZ.pitch) >= VZ.c
```

#### 141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1398` → after: `L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1260) · [Before (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1398)

```diff
-         if (Nt > 0 && "aim" !== Dt && "aim" !== dt && this.liveTangent(tt, Lt)) return Bt.heading = (0, At.B)(Lt.heading), void(Bt.pitch = Lt.pitch);
+         if (GZ > 0 && "aim" !== NZ && "aim" !== gZ && this.liveTangent(ZZ, yZ)) return QZ.heading = (0, VZ.u)(yZ.heading), void(QZ.pitch = yZ.pitch);
```

#### 142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1400` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1262) · [Before (L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1400)

```diff
-         !gt && Nt > 0 && ("tangent" === Dt && this.liveTangent(tt, Lt), "tangent" === dt && this.liveTangent(tt, Yt)), "none" === Dt ? (0, At.r)(Yt, Lt) : "none" === dt && (0, At.r)(Lt, Yt);
+         !pZ && GZ > 0 && ("tangent" === NZ && this.liveTangent(ZZ, yZ), "tangent" === gZ && this.liveTangent(ZZ, rZ)), "none" === NZ ? (0, VZ.k)(rZ, yZ) : "none" === gZ && (0, VZ.k)(yZ, rZ);
```

#### 143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1403-L1405` → after: `L1265-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1265-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1265-L1267) · [Before (L1403-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1403-L1405)

```diff
-           Ut = (0, At.G)(Lt.heading, Yt.heading),
-           Mt = gB(tt, xt ? (0, At.G)(Lt.heading, this.beforeAngles.heading) : 0, Lt.heading, Ut, nt ? (0, At.G)(Ut, this.afterAngles.heading) : 0, xt, nt);
-         Bt.heading = (0, At.B)(Mt), Bt.pitch = (0, At.n)(gB(tt, this.beforeAngles.pitch, Lt.pitch, Yt.pitch, this.afterAngles.pitch, xt, nt))
+           KZ = (0, VZ.A)(yZ.heading, rZ.heading),
+           vZ = yQ(ZZ, IZ ? (0, VZ.A)(yZ.heading, this.beforeAngles.heading) : 0, yZ.heading, KZ, CZ ? (0, VZ.A)(KZ, this.afterAngles.heading) : 0, IZ, CZ);
+         QZ.heading = (0, VZ.u)(vZ), QZ.pitch = (0, VZ.i)(yQ(ZZ, this.beforeAngles.pitch, yZ.pitch, rZ.pitch, this.afterAngles.pitch, IZ, CZ))
```

#### 144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1417` → after: `L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1279) · [Before (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1417)

```diff
-         if (St.lookDirection) return (0, At.t)(St.lookDirection, kt), "aim";
+         if (sZ.lookDirection) return (0, VZ.o)(sZ.lookDirection, aZ), "aim";
```

#### 145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1420` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1282) · [Before (L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1420)

```diff
-           if (tt) return (0, At.x)(rt, tt, kt), "aim"
+           if (ZZ) return (0, VZ.s)(fZ, ZZ, aZ), "aim"
```

#### 146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1423` → after: `L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1285) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1423)

```diff
-         return Nt ? ((0, At.r)(Nt, kt), "tangent") : "none"
+         return GZ ? ((0, VZ.k)(GZ, aZ), "tangent") : "none"
```

#### 147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1430` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1292) · [Before (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1430)

```diff
-         return Rr(St) > 1e-9 ? ((0, At.t)(St, rt), !0) : !(rB(Bt, kt) < Gr) && ((0, At.t)(kB(Bt, kt, tt.u < .5 ? tt.toTangent : tt.fromTangent, St), rt), !0)
+         return Bf(sZ) > 1e-9 ? ((0, VZ.o)(sZ, fZ), !0) : !(QQ(QZ, aZ) < jf) && ((0, VZ.o)(sQ(QZ, aZ, ZZ.u < .5 ? ZZ.toTangent : ZZ.fromTangent, sZ), fZ), !0)
```

#### 148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1435` → after: `L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1297) · [Before (L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1435)

```diff
-         if (Rr(St) > 1e-9) return (0, At.t)(St, {
+         if (Bf(sZ) > 1e-9) return (0, VZ.o)(sZ, {
```

#### 149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1439-L1440` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1301-L1302) · [Before (L1439-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1439-L1440)

```diff
-         const Nt = null !== (kt = this.restDirectionTo(Bt, Bt + 1, tt, rt)) && void 0 !== kt ? kt : this.restDirectionTo(Bt, Bt - 1, tt, rt);
-         return Nt ? (0, At.t)(Nt, {
+         const GZ = null !== (aZ = this.restDirectionTo(QZ, QZ + 1, ZZ, fZ)) && void 0 !== aZ ? aZ : this.restDirectionTo(QZ, QZ - 1, ZZ, fZ);
+         return GZ ? (0, VZ.o)(GZ, {
```

#### 150. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1460` → after: `L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1322) · [Before (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1460)

```diff
-       }(tt.lookDirection, rt.lookDirection) : (kt = tt.lookAt, St = rt.lookAt, "object" !== typeof kt || "object" !== typeof St ? kt === St : rB(kt, St) < Gr);
+       }(ZZ.lookDirection, fZ.lookDirection) : (aZ = ZZ.lookAt, sZ = fZ.lookAt, "object" !== typeof aZ || "object" !== typeof sZ ? aZ === sZ : QQ(aZ, sZ) < jf);
```

#### 151. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1487` → after: `L1349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1349) · [Before (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1487)

```diff
-             easing: (0, ir.m)(null !== (rt = tt.easing) && void 0 !== rt ? rt : "linear")
+             easing: (0, vf.s)(null !== (fZ = ZZ.easing) && void 0 !== fZ ? fZ : "linear")
```

#### 152. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1501-L1504` → after: `L1363-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1363-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1363-L1366) · [Before (L1501-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1501-L1504)

```diff
-             const gt = null !== tt && void 0 !== tt ? tt : SB(null !== Bt && void 0 !== Bt ? Bt : rt, rt),
-               Lt = null !== Bt && void 0 !== Bt ? Bt : SB(null !== tt && void 0 !== tt ? tt : rt, rt),
-               Yt = tt ? kt : St,
-               Dt = Bt ? St : kt,
+             const pZ = null !== ZZ && void 0 !== ZZ ? ZZ : GQ(null !== QZ && void 0 !== QZ ? QZ : fZ, fZ),
+               yZ = null !== QZ && void 0 !== QZ ? QZ : GQ(null !== ZZ && void 0 !== ZZ ? ZZ : fZ, fZ),
+               rZ = ZZ ? aZ : sZ,
+               NZ = QZ ? sZ : aZ,
```

#### 153. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1541` → after: `L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1403) · [Before (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1541)

```diff
-         return Bt.index = kt, Bt.toIndex = St, Bt.segmentMs = Nt, Bt.u = Nt > 0 ? (0, ir.l)((tt - rt[kt].timeMs) / Nt, rt[kt].easing) : 1, Bt.curved = this.smooth && Nt > 0, Bt.beforeIndex = this.prevNodes[kt], Bt.afterIndex = this.nextNodes[St], Bt.beforeMs = this.prevGaps[kt],  … [truncated]
+         return QZ.index = aZ, QZ.toIndex = sZ, QZ.segmentMs = GZ, QZ.u = GZ > 0 ? (0, vf.o)((ZZ - fZ[aZ].timeMs) / GZ, fZ[aZ].easing) : 1, QZ.curved = this.smooth && GZ > 0, QZ.beforeIndex = this.prevNodes[aZ], QZ.afterIndex = this.nextNodes[sZ], QZ.beforeMs = this.prevGaps[aZ],  … [truncated]
```

#### 154. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1555` → after: `L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1417) · [Before (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1555)

```diff
-         return null !== (Bt = this.nodes[tt].keyframe.fov) && void 0 !== Bt ? Bt : rt
+         return null !== (QZ = this.nodes[ZZ].keyframe.fov) && void 0 !== QZ ? QZ : fZ
```

#### 155. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1560` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1422) · [Before (L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1560)

```diff
-         return kt >= 0 && kt <= Bt ? kt : this.loopMs <= 0 || Bt < 2 ? -1 : kt < 0 ? Bt - 1 : 1
+         return aZ >= 0 && aZ <= QZ ? aZ : this.loopMs <= 0 || QZ < 2 ? -1 : aZ < 0 ? QZ - 1 : 1
```

#### 156. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1568` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1430) · [Before (L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1568)

```diff
-         const kt = 0 === tt ? Bt : tt;
+         const aZ = 0 === ZZ ? QZ : ZZ;
```

#### 157. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1578` → after: `L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1440) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1578)

```diff
-         this.Nn = tt, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = rt => tt.getEntityPosition(rt), this.readAimP … [truncated]
+         this.JC = ZZ, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = fZ => ZZ.getEntityPosition(fZ), this.readAimP … [truncated]
```

#### 158. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1581` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1443) · [Before (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1581)

```diff
-         return "string" !== typeof tt ? Qr(tt, 3) ? tt : null : this.resolve(tt, this.readAimPoint, this.lastAimPoints)
+         return "string" !== typeof ZZ ? nf(ZZ, 3) ? ZZ : null : this.resolve(ZZ, this.readAimPoint, this.lastAimPoints)
```

#### 159. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1584-L1585` → after: `L1446-L1447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1446-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1446-L1447) · [Before (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1584-L1585)

```diff
-         const rt = "string" === typeof tt ? this.Nn.getEntityAimPoint(tt) : tt;
-         return rt && Qr(rt, 3) ? rt : null
+         const fZ = "string" === typeof ZZ ? this.JC.getEntityAimPoint(ZZ) : ZZ;
+         return fZ && nf(fZ, 3) ? fZ : null
```

#### 160. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1591-L1592` → after: `L1453-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1453-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1453-L1454) · [Before (L1591-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1591-L1592)

```diff
-         const rt = xB(this.lastHeadings, tt, this.Nn.getEntityHeading(tt));
-         return void 0 !== rt ? rt : tt === this.Nn.localPlayerId ? 0 : this.heading(this.Nn.localPlayerId)
+         const fZ = CQ(this.lastHeadings, ZZ, this.JC.getEntityHeading(ZZ));
+         return void 0 !== fZ ? fZ : ZZ === this.JC.localPlayerId ? 0 : this.heading(this.JC.localPlayerId)
```

#### 161. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1596` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1458) · [Before (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1596)

```diff
-         return null !== (rt = xB(this.lastPitches, tt, this.Nn.getEntityPitch(tt))) && void 0 !== rt ? rt : 0
+         return null !== (fZ = CQ(this.lastPitches, ZZ, this.JC.getEntityPitch(ZZ))) && void 0 !== fZ ? fZ : 0
```

#### 162. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1600` → after: `L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1462) · [Before (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1600)

```diff
-         return null !== (rt = xB(this.lastLookHeadings, tt, this.Nn.getEntityLookHeading(tt))) && void 0 !== rt ? rt : this.heading(tt)
+         return null !== (fZ = CQ(this.lastLookHeadings, ZZ, this.JC.getEntityLookHeading(ZZ))) && void 0 !== fZ ? fZ : this.heading(ZZ)
```

#### 163. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1605` → after: `L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1467) · [Before (L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1605)

```diff
-         return kt && Qr(kt, 3) ? (St || (St = [0, 0, 0], Bt.set(tt, St)), St[0] = kt[0], St[1] = kt[1], St[2] = kt[2], St) : St || (tt === this.Nn.localPlayerId ? null : this.resolve(this.Nn.localPlayerId, rt, Bt))
+         return aZ && nf(aZ, 3) ? (sZ || (sZ = [0, 0, 0], QZ.set(ZZ, sZ)), sZ[0] = aZ[0], sZ[1] = aZ[1], sZ[2] = aZ[2], sZ) : sZ || (ZZ === this.JC.localPlayerId ? null : this.resolve(this.JC.localPlayerId, fZ, QZ))
```

#### 164. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1621` → after: `L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1483) · [Before (L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1621)

```diff
-           Lt = gt < 0 || Nt <= gt ? Nt : Nt + (gt - Nt) * Math.exp(-kt / 150);
+           yZ = pZ < 0 || GZ <= pZ ? GZ : GZ + (pZ - GZ) * Math.exp(-aZ / 150);
```

#### 165. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1627` → after: `L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1489) · [Before (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1627)

```diff
-       Htt(tt) {
+       MZZ(ZZ) {
```

#### 166. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1652` → after: `L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1514) · [Before (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1652)

```diff
-       Number.isFinite(tt.heading) && Number.isFinite(tt.pitch) || (0, At.r)(rt, tt)
+       Number.isFinite(ZZ.heading) && Number.isFinite(ZZ.pitch) || (0, VZ.k)(fZ, ZZ)
```

#### 167. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1656` → after: `L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1518) · [Before (L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1656)

```diff
-       if (rt) return void(0, At.t)(rt, St);
+       if (fZ) return void(0, VZ.o)(fZ, sZ);
```

#### 168. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1658` → after: `L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1520) · [Before (L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1658)

```diff
-       Nt && (0, At.x)(tt, Nt, St)
+       GZ && (0, VZ.s)(ZZ, GZ, sZ)
```

#### 169. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1662` → after: `L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1524) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1662)

```diff
-         this.settings = tt, this.Nn = rt, this.targets = Bt, this.base = void 0, this.base = WB(kt)
+         this.settings = ZZ, this.JC = fZ, this.targets = QZ, this.base = void 0, this.base = zQ(aZ)
```

#### 170. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1667` → after: `L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1529) · [Before (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1667)

```diff
-         Zr(St.position, Bt.position), KB(St.position, St.lookDirection, null !== (kt = St.lookAt) && void 0 !== kt ? kt : this.Nn.localPlayerId, this.targets, this.base), rt.apply(this.base, Bt), Bt.fov = er(St, this.Nn)
+         hf(sZ.position, QZ.position), oQ(sZ.position, sZ.lookDirection, null !== (aZ = sZ.lookAt) && void 0 !== aZ ? aZ : this.JC.localPlayerId, this.targets, this.base), fZ.apply(this.base, QZ), QZ.fov = mf(sZ, this.JC)
```

#### 171. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1670` → after: `L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1532) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1670)

```diff
-         tt instanceof ZB && (0, At.r)(tt.base, this.base)
+         ZZ instanceof nQ && (0, VZ.k)(ZZ.base, this.base)
```

#### 172. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1678` → after: `L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1540) · [Before (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1678)

```diff
-         this.settings = tt, this.Nn = rt, this.targets = Bt, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.mF = [0, 0, 0], this.started = !1, this.pull = new iB, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
+         this.settings = ZZ, this.JC = fZ, this.targets = QZ, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.DH = [0, 0, 0], this.started = !1, this.pull = new qQ, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
```

#### 173. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1686` → after: `L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1548) · [Before (L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1686)

```diff
-           Lt = null !== (St = gt.target) && void 0 !== St ? St : this.Nn.localPlayerId,
+           yZ = null !== (sZ = pZ.target) && void 0 !== sZ ? sZ : this.JC.localPlayerId,
```

#### 174. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1693-L1695` → after: `L1555-L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1555-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1555-L1557) · [Before (L1693-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1693-L1695)

```diff
-         Yt && (xt = this.foundFeet && rB(this.lastFeet, Yt) > 32 + .1 * tt, Zr(Yt, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (nt = Dt ? this.targets.aimPoint(Lt) : null) && void 0 !== nt ? nt : Yt, Lt), dt || this.drag.orbit(this.goal, null !== (Ut = this.targe … [truncated]
-         const Mt = null !== (Nt = gt.smoothMs) && void 0 !== Nt ? Nt : 0;
-         !this.started || Mt < 1 || xt ? (Zr(this.goal, this.smoothed), this.mF.fill(0), this.started = !0) : Hr(this.smoothed, this.mF, this.goal, Mt, tt), xt && this.pull.reset(), Zr(this.smoothed, Bt.position);
+         rZ && (IZ = this.foundFeet && QQ(this.lastFeet, rZ) > 32 + .1 * ZZ, hf(rZ, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (CZ = NZ ? this.targets.aimPoint(yZ) : null) && void 0 !== CZ ? CZ : rZ, yZ), gZ || this.drag.orbit(this.goal, null !== (KZ = this.targe … [truncated]
+         const vZ = null !== (GZ = pZ.smoothMs) && void 0 !== GZ ? GZ : 0;
+         !this.started || vZ < 1 || IZ ? (hf(this.goal, this.smoothed), this.DH.fill(0), this.started = !0) : lf(this.smoothed, this.DH, this.goal, vZ, ZZ), IZ && this.pull.reset(), hf(this.smoothed, QZ.position);
```

#### 175. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1707` → after: `L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1569) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1707)

```diff
-             St = (0, At.B)(this.eyeHeading + (0, At.F)(this.eyeHeading, rt) * kt),
+             sZ = (0, VZ.u)(this.eyeHeading + (0, VZ.x)(this.eyeHeading, fZ) * aZ),
```

#### 176. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1709-L1710` → after: `L1571-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1571-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1571-L1572) · [Before (L1709-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1709-L1710)

```diff
-             gt = Lt !== this.Nn.localPlayerId && Number.isFinite(St) && Number.isFinite(Nt) && !xt;
-           this.eyeHeading = gt ? St : (0, At.B)(rt), this.eyePitch = gt ? Nt : Bt, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
+             pZ = yZ !== this.JC.localPlayerId && Number.isFinite(sZ) && Number.isFinite(GZ) && !IZ;
+           this.eyeHeading = pZ ? sZ : (0, VZ.u)(fZ), this.eyePitch = pZ ? GZ : QZ, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
```

#### 177. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1713` → after: `L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1575) · [Before (L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1713)

```diff
-           this.eyeHeading = NaN, this.eyePitch = NaN, KB(Wt, gt.lookDirection, null !== (ft = gt.lookAt) && void 0 !== ft ? ft : Lt, this.targets, this.base)
+           this.eyeHeading = NaN, this.eyePitch = NaN, oQ(qZ, pZ.lookDirection, null !== (zZ = pZ.lookAt) && void 0 !== zZ ? zZ : yZ, this.targets, this.base)
```

#### 178. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1715` → after: `L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1577) · [Before (L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1715)

```diff
-         rt.apply(dt && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Bt), Bt.fov = er(gt, this.Nn)
+         fZ.apply(gZ && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, QZ), QZ.fov = mf(pZ, this.JC)
```

#### 179. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1718` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1580) · [Before (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1718)

```diff
-         tt instanceof XB && et(tt.settings.target, this.settings.target) && ((0, At.r)(tt.base, this.base), Zr(tt.goal, this.goal), Zr(tt.lastFeet, this.lastFeet), this.foundFeet = tt.foundFeet, Zr(tt.smoothed, this.smoothed), Zr(tt.mF, this.mF), this.started = tt.started, this.e … [truncated]
+         ZZ instanceof JQ && TZ(ZZ.settings.target, this.settings.target) && ((0, VZ.k)(ZZ.base, this.base), hf(ZZ.goal, this.goal), hf(ZZ.lastFeet, this.lastFeet), this.foundFeet = ZZ.foundFeet, hf(ZZ.smoothed, this.smoothed), hf(ZZ.DH, this.DH), this.started = ZZ.started, this.e … [truncated]
```

#### 180. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1721` → after: `L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1583) · [Before (L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1721)

```diff
-         fB(this.base, tt), this.mF.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
+         hQ(this.base, ZZ), this.DH.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
```

#### 181. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1733` → after: `L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1595) · [Before (L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1733)

```diff
-         }(this.Nn, kt, gt, Nt), Nt, gt, rt);
+         }(this.JC, aZ, pZ, GZ), GZ, pZ, fZ);
```

#### 182. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1754` → after: `L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1616) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1754)

```diff
-         this.settings = tt, this.Nn = rt, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = tt.keyframes.length > 0 ? new dB(tt.keyframes, null === (St = tt.smooth) || void 0 === St || St, null !== (Nt = tt.loop) && void 0  … [truncated]
+         this.settings = ZZ, this.JC = fZ, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ZZ.keyframes.length > 0 ? new IQ(ZZ.keyframes, null === (sZ = ZZ.smooth) || void 0 === sZ || sZ, null !== (GZ = ZZ.loop) && void 0  … [truncated]
```

#### 183. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1763` → after: `L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1625) · [Before (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1763)

```diff
-         const kt = er(this.settings, this.Nn);
+         const aZ = mf(this.settings, this.JC);
```

#### 184. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1767` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1629) · [Before (L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1767)

```diff
-         tt instanceof QB && et(tt.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = tt.elapsedMs, Xr(tt.base, this.base))
+         ZZ instanceof cQ && TZ(ZZ.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = ZZ.elapsedMs, of(ZZ.base, this.base))
```

#### 185. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1782` → after: `L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1644) · [Before (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1782)

```diff
-         this.settings = tt, this.Nn = rt, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
+         this.settings = ZZ, this.JC = fZ, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
```

#### 186. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1785` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1647) · [Before (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1785)

```diff
-         this.pose = Xr(Nt, {
+         this.pose = of(GZ, {
```

#### 187. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1790` → after: `L1652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1652) · [Before (L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1790)

```diff
-         }), this.lastGoodPose = Xr(St ? Bt.lastGoodPose : Nt, {
+         }), this.lastGoodPose = of(sZ ? QZ.lastGoodPose : GZ, {
```

#### 188. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1795-L1796` → after: `L1657-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1657-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1657-L1658) · [Before (L1795-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1795-L1796)

```diff
-         }), this.look = new Ir(tt.playerLook), this.targets = null !== (kt = null === Bt || void 0 === Bt ? void 0 : Bt.targets) && void 0 !== kt ? kt : new nB(rt);
-         const gt = Xr(Nt, {
+         }), this.look = new wf(ZZ.playerLook), this.targets = null !== (aZ = null === QZ || void 0 === QZ ? void 0 : QZ.targets) && void 0 !== aZ ? aZ : new KQ(fZ);
+         const pZ = of(GZ, {
```

#### 189. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1816` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1678) · [Before (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1816)

```diff
-         return this.look.update(tt, rt), this.mode.update(tt, this.look, this.pose, rt), wr(this.pose) ? Xr(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), … [truncated]
+         return this.look.update(ZZ, fZ), this.mode.update(ZZ, this.look, this.pose, fZ), Jf(this.pose) ? of(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), … [truncated]
```

#### 190. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1825` → after: `L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1687) · [Before (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1825)

```diff
-         this.Nn = tt, this.settings = {
+         this.JC = ZZ, this.settings = {
```

#### 191. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1861` → after: `L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1723) · [Before (L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1861)

```diff
-             playerFacing: (St = tt.playerFacing, Or.includes(St) ? St : void 0),
+             playerFacing: (sZ = ZZ.playerFacing, Af.includes(sZ) ? sZ : void 0),
```

#### 192. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1872` → after: `L1734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1734) · [Before (L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1872)

```diff
-                 ...tt, ...kt, target: "string" === typeof tt.target ? tt.target : void 0, anchor: (gt = tt.anchor, jr.includes(gt) ? gt : void 0), lookAt: mr(tt.lookAt), offset: (Nt = tt.offset, Array.isArray(Nt) ? [Pr(Nt[0], -Gt, Gt, 0), Pr(Nt[1], -Gt, Gt, 0), Pr(Nt[2], -Gt, Gt, … [truncated]
+                 ...ZZ, ...aZ, target: "string" === typeof ZZ.target ? ZZ.target : void 0, anchor: (pZ = ZZ.anchor, Wf.includes(pZ) ? pZ : void 0), lookAt: Mf(ZZ.lookAt), offset: (GZ = ZZ.offset, Array.isArray(GZ) ? [Sf(GZ[0], -xZ, xZ, 0), Sf(GZ[1], -xZ, xZ, 0), Sf(GZ[2], -xZ, xZ, … [truncated]
```

#### 193. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1890` → after: `L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1752) · [Before (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1890)

```diff
-           shot: "default" === rt.mode ? null : new hB(rt, this.Nn, null)
+           shot: "default" === fZ.mode ? null : new AQ(fZ, this.JC, null)
```

#### 194. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1901` → after: `L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1763) · [Before (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1901)

```diff
-           gt = Xr(this.hasOutput ? this.output : this.Nn.getDefaultPose(), {
+           pZ = of(this.hasOutput ? this.output : this.JC.getDefaultPose(), {
```

#### 195. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1907-L1908` → after: `L1769-L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1769-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1769-L1770) · [Before (L1907-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1907-L1908)

```diff
-         if (this.shot = "default" === tt.mode ? null : new hB(tt, this.Nn, rt ? null : this.shot), St) return;
-         const Lt = rt || !this.shot && !this.hasOutput ? 0 : null !== (Bt = tt.blendInMs) && void 0 !== Bt ? Bt : 0;
+         if (this.shot = "default" === ZZ.mode ? null : new AQ(ZZ, this.JC, fZ ? null : this.shot), sZ) return;
+         const yZ = fZ || !this.shot && !this.hasOutput ? 0 : null !== (QZ = ZZ.blendInMs) && void 0 !== QZ ? QZ : 0;
```

#### 196. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1910` → after: `L1772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1772) · [Before (L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1910)

```diff
-         const Yt = (0, ir.m)(null !== (kt = tt.blendEasing) && void 0 !== kt ? kt : "easeInOut");
+         const rZ = (0, vf.s)(null !== (aZ = ZZ.blendEasing) && void 0 !== aZ ? aZ : "easeInOut");
```

#### 197. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1933` → after: `L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1795) · [Before (L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1933)

```diff
-         const Bt = Number.isFinite(tt) && tt > 0 ? tt : 0;
+         const QZ = Number.isFinite(ZZ) && ZZ > 0 ? ZZ : 0;
```

#### 198. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1947` → after: `L1809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1809) · [Before (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1947)

```diff
-         const St = this.shot ? this.shot.update(Bt, rt) : this.Nn.getDefaultPose();
+         const sZ = this.shot ? this.shot.update(QZ, fZ) : this.JC.getDefaultPose();
```

#### 199. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1953` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1815) · [Before (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1953)

```diff
-         if (Nt.headingDelta = Number.isFinite(Nt.headingDelta) ? (0, At.G)(Nt.headingDelta, St.heading - Nt.from.heading) : (0, At.F)(Nt.from.heading, St.heading), function(tt, rt, Bt, kt, St) {
+         if (GZ.headingDelta = Number.isFinite(GZ.headingDelta) ? (0, VZ.A)(GZ.headingDelta, sZ.heading - GZ.from.heading) : (0, VZ.x)(GZ.from.heading, sZ.heading), function(ZZ, fZ, QZ, aZ, sZ) {
```

#### 200. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1955-L1956` → after: `L1817-L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1817-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1817-L1818) · [Before (L1955-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1955-L1956)

```diff
-             St.heading = (0, At.B)(tt.heading + Bt * kt), St.pitch = tt.pitch + (rt.pitch - tt.pitch) * kt, St.fov = tt.fov + (rt.fov - tt.fov) * kt
-           }(Nt.from, St, Nt.headingDelta, (0, ir.l)(gt, Nt.easing), this.mixed), gt >= 1) {
+             sZ.heading = (0, VZ.u)(ZZ.heading + QZ * aZ), sZ.pitch = ZZ.pitch + (fZ.pitch - ZZ.pitch) * aZ, sZ.fov = ZZ.fov + (fZ.fov - ZZ.fov) * aZ
+           }(GZ.from, sZ, GZ.headingDelta, (0, vf.o)(pZ, GZ.easing), this.mixed), pZ >= 1) {
```

#### 201. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1969-L1970` → after: `L1831-L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1831-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1831-L1832) · [Before (L1969-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1969-L1970)

```diff
-         wr(tt) ? Xr(tt, rt) : this.hasOutput || Xr(this.Nn.getDefaultPose(), rt), rt.pitch = (0, At.n)(rt.pitch);
-         const Bt = this.Nn.getDefaultFov(),
+         Jf(ZZ) ? of(ZZ, fZ) : this.hasOutput || of(this.JC.getDefaultPose(), fZ), fZ.pitch = (0, VZ.i)(fZ.pitch);
+         const QZ = this.JC.getDefaultFov(),
```

#### 202. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1977-L1979` → after: `L1839-L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1839-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1839-L1841) · [Before (L1977-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1977-L1979)

```diff
-     var PB = Bt(44007),
-       cB = Bt(4383),
-       bB = Bt(471);
+     var LQ = QZ(44488),
+       eQ = QZ(4548),
+       MQ = QZ(481);
```

#### 203. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1983` → after: `L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1845) · [Before (L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1983)

```diff
-         case bB.n.next:
+         case MQ.w.next:
```

#### 204. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1985` → after: `L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1847) · [Before (L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1985)

```diff
-         case bB.n.previous:
+         case MQ.w.previous:
```

#### 205. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1987` → after: `L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1849) · [Before (L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1987)

```diff
-         case bB.n.view:
+         case MQ.w.view:
```

#### 206. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1999` → after: `L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1861) · [Before (L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1999)

```diff
-         return null !== (tt = null === (rt = this.predicted) || void 0 === rt ? void 0 : rt.settings) && void 0 !== tt ? tt : null
+         return null !== (ZZ = null === (fZ = this.predicted) || void 0 === fZ ? void 0 : fZ.settings) && void 0 !== ZZ ? ZZ : null
```

#### 207. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2004` → after: `L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1866) · [Before (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2004)

```diff
-         const Bt = "number" === typeof rt && Number.isInteger(rt) && rt >= 0 ? rt : void 0,
+         const QZ = "number" === typeof fZ && Number.isInteger(fZ) && fZ >= 0 ? fZ : void 0,
```

#### 208. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2006` → after: `L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1868) · [Before (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2006)

```diff
-         if (this.serverSeq = Bt, void 0 === Bt || void 0 !== kt && Bt < kt) return this.sent = null !== Bt && void 0 !== Bt ? Bt : 0, this.drop(), !0;
+         if (this.serverSeq = QZ, void 0 === QZ || void 0 !== aZ && QZ < aZ) return this.sent = null !== QZ && void 0 !== QZ ? QZ : 0, this.drop(), !0;
```

#### 209. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2023` → after: `L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1885) · [Before (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2023)

```diff
-             const gt = (0, bB.Nc)(Nt, Bt.target, St);
+             const pZ = (0, MQ.Fc)(GZ, QZ.target, sZ);
```

#### 210. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2027` → after: `L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1889) · [Before (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2027)

```diff
-             const [Yt, Dt, dt] = Lt, xt = Nt.includes(Bt.target) ? kt(Bt.target) : null, nt = null !== xt && Math.hypot(xt[0] - Yt, xt[1] - Dt, xt[2] - dt) <= bB.r;
+             const [rZ, NZ, gZ] = yZ, IZ = GZ.includes(QZ.target) ? aZ(QZ.target) : null, CZ = null !== IZ && Math.hypot(IZ[0] - rZ, IZ[1] - NZ, IZ[2] - gZ) <= MQ.x;
```

#### 211. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2031` → after: `L1893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1893) · [Before (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2031)

```diff
-               blendInMs: nt ? bB.s : 0
+               blendInMs: CZ ? MQ.y : 0
```

#### 212. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2033` → after: `L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1895) · [Before (L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2033)

```diff
-           }(tt, rt, null !== (St = null === (Nt = this.predicted) || void 0 === Nt ? void 0 : Nt.settings) && void 0 !== St ? St : Bt, kt);
+           }(ZZ, fZ, null !== (sZ = null === (GZ = this.predicted) || void 0 === GZ ? void 0 : GZ.settings) && void 0 !== sZ ? sZ : QZ, aZ);
```

#### 213. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2059` → after: `L1921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1921) · [Before (L2059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2059)

```diff
-       return (0 | rt) === rt ? rt : null
+       return (0 | fZ) === fZ ? fZ : null
```

#### 214. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2068` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1930) · [Before (L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2068)

```diff
-         }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Fk = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localI … [truncated]
+         }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.pG = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localI … [truncated]
```

#### 215. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2071-L2073` → after: `L1933-L1935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1933-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1933-L1935) · [Before (L2071-L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2071-L2073)

```diff
-         this.defaultPoseRead = !1, this.Fk = null;
-         const tt = this.api.queries.directorView() >= Kt.zb.BYTES ? this.api.scratchData(Kt.zb.BYTES, "the director's view") : null;
-         null !== tt && (this.defaultFov = (0, Jt.v)(Kt.zb.fov(tt, 0)), this.baseFov = (0, Jt.v)(Kt.zb.baseFov(tt, 0)), this.aspect = Kt.zb.aspect(tt, 0), this.bodyHeading = Kt.zb.bodyHeading(tt, 0))
+         this.defaultPoseRead = !1, this.pG = null;
+         const ZZ = this.api.queries.directorView() >= hZ.yb.BYTES ? this.api.scratchData(hZ.yb.BYTES, "the director's view") : null;
+         null !== ZZ && (this.defaultFov = (0, kZ.u)(hZ.yb.fov(ZZ, 0)), this.baseFov = (0, kZ.u)(hZ.yb.baseFov(ZZ, 0)), this.aspect = hZ.yb.aspect(ZZ, 0), this.bodyHeading = hZ.yb.bodyHeading(ZZ, 0))
```

#### 216. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2082` → after: `L1944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1944) · [Before (L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2082)

```diff
-         const tt = Kt.u.localId(this.api.apiView, 0);
+         const ZZ = hZ.t.localId(this.api.apiView, 0);
```

#### 217. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2094-L2095` → after: `L1956-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1956-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1956-L1957) · [Before (L2094-L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2094-L2095)

```diff
-         const Bt = Kt.u.localId(this.api.apiView, 0);
-         return rt === Bt && Bt !== Kt.ad ? this.viewHeading : this.readEntity(tt) ? this.entityHeading : null
+         const QZ = hZ.t.localId(this.api.apiView, 0);
+         return fZ === QZ && QZ !== hZ.Uc ? this.viewHeading : this.readEntity(ZZ) ? this.entityHeading : null
```

#### 218. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2105` → after: `L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1967) · [Before (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2105)

```diff
-         return kt < Bt - 1e-6 ? kt : null
+         return aZ < QZ - 1e-6 ? aZ : null
```

#### 219. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2112` → after: `L1974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1974) · [Before (L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2112)

```diff
-         const rt = this.api.queries.directorDefaultPose() >= Kt.rb.BYTES ? this.api.scratchData(Kt.rb.BYTES, "the director's default pose") : null;
+         const fZ = this.api.queries.directorDefaultPose() >= hZ.pb.BYTES ? this.api.scratchData(hZ.pb.BYTES, "the director's default pose") : null;
```

#### 220. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2114-L2115` → after: `L1976-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1976-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1976-L1977) · [Before (L2114-L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2114-L2115)

```diff
-         for (let Bt = 0; Bt < 3; Bt++) tt.position[Bt] = Kt.rb.eye(rt, 0, Bt);
-         return tt.heading = Kt.rb.heading(rt, 0), tt.pitch = Kt.rb.pitch(rt, 0), tt
+         for (let QZ = 0; QZ < 3; QZ++) ZZ.position[QZ] = hZ.pb.eye(fZ, 0, QZ);
+         return ZZ.heading = hZ.pb.heading(fZ, 0), ZZ.pitch = hZ.pb.pitch(fZ, 0), ZZ
```

#### 221. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2129-L2130` → after: `L1991-L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1991-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1991-L1992) · [Before (L2129-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2129-L2130)

```diff
-         if (rt === this.Fk) return this.entityLive;
-         this.Fk = rt;
+         if (fZ === this.pG) return this.entityLive;
+         this.pG = fZ;
```

#### 222. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2154-L2156` → after: `L2016-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2016-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2016-L2018) · [Before (L2154-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2154-L2156)

```diff
-         this.options = tt, this.Nn = void 0, this.director = void 0, this.latest = aB, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
-           pC: 0,
-           uC: 0
+         this.options = ZZ, this.JC = void 0, this.director = void 0, this.latest = iQ, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
+           Xk: 0,
+           Vk: 0
```

#### 223. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2165` → after: `L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2027) · [Before (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2165)

```diff
-         }, this.lastAnswer = Kt.nb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Qp = new Int32Array(3 * Kt.Ud), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Kt.Ud), this.switchPrediction = void 0, this.Nn = new pB(tt.api … [truncated]
+         }, this.lastAnswer = hZ.lb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.RP = new Int32Array(3 * hZ.Od), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * hZ.Od), this.switchPrediction = void 0, this.JC = new tQ(ZZ.api … [truncated]
```

#### 224. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2170` → after: `L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2032) · [Before (L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2170)

```diff
-           rt = (0, PB.c)(tt)
+           fZ = (0, LQ.d)(ZZ)
```

#### 225. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2175` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2037) · [Before (L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2175)

```diff
-         const Bt = this.switchPrediction.click(tt, rt, this.latest, (tt => this.Nn.getEntityPosition(tt)));
+         const QZ = this.switchPrediction.click(ZZ, fZ, this.latest, (ZZ => this.JC.getEntityPosition(ZZ)));
```

#### 226. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2187` → after: `L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2049) · [Before (L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2187)

```diff
-           Dt = !this.threw && this.answeredPose && !Yt ? this.sendLastPose() : Kt.nb.None, this.threw = !0
+           NZ = !this.threw && this.answeredPose && !rZ ? this.sendLastPose() : hZ.lb.None, this.threw = !0
```

#### 227. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2189` → after: `L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2051) · [Before (L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2189)

```diff
-         return this.answeredPose = Dt !== Kt.nb.None, this.holding = this.answeredPose && !Yt, null === (gt = (Lt = this.options).showFacing) || void 0 === gt || gt.call(Lt, this.holding ? this.facing : null), Dt
+         return this.answeredPose = NZ !== hZ.lb.None, this.holding = this.answeredPose && !rZ, null === (pZ = (yZ = this.options).showFacing) || void 0 === pZ || pZ.call(yZ, this.holding ? this.facing : null), NZ
```

#### 228. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2197` → after: `L2059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2059) · [Before (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2197)

```diff
-           Nn: gt
+           JC: pZ
```

#### 229. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2200` → after: `L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2062) · [Before (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2200)

```diff
-         if (0 !== (kt & Kt.vb.Held) || gt.setViewHeading((0, At.B)(gt.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
+         if (0 !== (aZ & hZ.vb.Held) || pZ.setViewHeading((0, VZ.u)(pZ.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
```

#### 230. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2204` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2066) · [Before (L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2204)

```diff
-         this.readLook((0, cB.d)(rt), (0, cB.d)(Bt), kt, (0, cB.d)(St), (0, cB.d)(Nt));
+         this.readLook((0, eQ.c)(fZ), (0, eQ.c)(QZ), aZ, (0, eQ.c)(sZ), (0, eQ.c)(GZ));
```

#### 231. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2206` → after: `L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2068) · [Before (L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2206)

```diff
-         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Lt) return Kt.nb.None;
+         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !yZ) return hZ.lb.None;
```

#### 232. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2208` → after: `L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2070) · [Before (L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2208)

```diff
-         return Zr(Lt.position, Yt.position), Yt.heading = (0, At.B)(Lt.heading), Yt.pitch = (0, At.n)(Lt.pitch), Yt.fovRadians = (0, Jt.h)(Lt.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
+         return hf(yZ.position, rZ.position), rZ.heading = (0, VZ.u)(yZ.heading), rZ.pitch = (0, VZ.i)(yZ.pitch), rZ.fovRadians = (0, kZ.k)(yZ.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
```

#### 233. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2211` → after: `L2073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2073) · [Before (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2211)

```diff
-         if ("default" === this.director.getSettings().mode) return Kt.nb.Pose;
+         if ("default" === this.director.getSettings().mode) return hZ.lb.Pose;
```

#### 234. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2214` → after: `L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2076) · [Before (L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2214)

```diff
-             return Kt.nb.FaceCamera;
+             return hZ.lb.FaceCamera;
```

#### 235. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2216` → after: `L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2078) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2216)

```diff
-             return Kt.nb.FaceCursor;
+             return hZ.lb.FaceCursor;
```

#### 236. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2218` → after: `L2080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2080) · [Before (L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2218)

```diff
-             return Kt.nb.FaceMovement
+             return hZ.lb.FaceMovement
```

#### 237. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2228` → after: `L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2090) · [Before (L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2228)

```diff
-         return 0 === this.options.api.queries.directorPose(tt[0], tt[1], tt[2], rt, Bt, kt) ? Kt.nb.None : this.lastAnswer
+         return 0 === this.options.api.queries.directorPose(ZZ[0], ZZ[1], ZZ[2], fZ, QZ, aZ) ? hZ.lb.None : this.lastAnswer
```

#### 238. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2242` → after: `L2104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2104) · [Before (L2242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2242)

```diff
-         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new jB(this.Nn), this.pending = null !== (tt = this.switchPrediction.shown()) && void 0 !== tt ? tt : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseT … [truncated]
+         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new SQ(this.JC), this.pending = null !== (ZZ = this.switchPrediction.shown()) && void 0 !== ZZ ? ZZ : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseT … [truncated]
```

#### 239. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2250` → after: `L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2112) · [Before (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2250)

```diff
-           const Bt = "default" === tt.mode ? "movement" : null !== (rt = tt.playerFacing) && void 0 !== rt ? rt : "movement";
+           const QZ = "default" === ZZ.mode ? "movement" : null !== (fZ = ZZ.playerFacing) && void 0 !== fZ ? fZ : "movement";
```

#### 240. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2263` → after: `L2125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2125) · [Before (L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2263)

```diff
-         (0, zr.l)(Nt);
+         (0, Ff.k)(GZ);
```

#### 241. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2265` → after: `L2127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2127) · [Before (L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2265)

```diff
-         if (null === this.mouseTurns && !gt) return Nt.pC = 0, Nt.uC = 0, void(Nt.pointedAt = void 0);
+         if (null === this.mouseTurns && !pZ) return GZ.Xk = 0, GZ.Vk = 0, void(GZ.pointedAt = void 0);
```

#### 242. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2269` → after: `L2131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2131) · [Before (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2269)

```diff
-           Nn: Yt
+           JC: rZ
```

#### 243. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2272` → after: `L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2134) · [Before (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2272)

```diff
-           return Nt.pC = 0, Nt.uC = 0, Nt.pointedAt = void 0, void 0 !== kt ? St ? (Nt.pointedAt = kt, tt) : (0, At.B)(kt.heading) : St ? (Nt.pC = rt, Nt.uC = Bt, tt) : (0, At.B)(tt + rt)
+           return GZ.Xk = 0, GZ.Vk = 0, GZ.pointedAt = void 0, void 0 !== aZ ? sZ ? (GZ.pointedAt = aZ, ZZ) : (0, VZ.u)(aZ.heading) : sZ ? (GZ.Xk = fZ, GZ.Vk = QZ, ZZ) : (0, VZ.u)(ZZ + fZ)
```

#### 244. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2277` → after: `L2139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2139) · [Before (L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2277)

```diff
-           Bt = Math.min(tt.length, Kt.Ud);
+           QZ = Math.min(ZZ.length, hZ.Od);
```

#### 245. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2279` → after: `L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2141) · [Before (L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2279)

```diff
-           for (let Bt = 0; Bt < 3; Bt++) rt[3 * kt + Bt] = Math.floor(tt[kt][Bt] / Kt.C);
+           for (let QZ = 0; QZ < 3; QZ++) fZ[3 * aZ + QZ] = Math.floor(ZZ[aZ][QZ] / hZ.F);
```

#### 246. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2284` → after: `L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2146) · [Before (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2284)

```diff
-           Qp: rt,
+           RP: fZ,
```

#### 247. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2293` → after: `L2155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2155) · [Before (L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2293)

```diff
-         null !== tt && (0, Kt.Kf)(tt, 0, this.Qp, this.centresLen) && (this.centresUnsent = !1)
+         null !== ZZ && (0, hZ.Nf)(ZZ, 0, this.RP, this.centresLen) && (this.centresUnsent = !1)
```

#### 248. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2297` → after: `L2159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2159) · [Before (L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2297)

```diff
-         return null !== (tt = null === (rt = (Bt = this.options).screen) || void 0 === rt ? void 0 : rt.call(Bt)) && void 0 !== tt ? tt : sB
+         return null !== (ZZ = null === (fZ = (QZ = this.options).screen) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : HQ
```

#### 249. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2301` → after: `L2163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2163) · [Before (L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2301)

```diff
-         return (null !== (tt = this.options.isPageHidden) && void 0 !== tt ? tt : CB)()
+         return (null !== (ZZ = this.options.isPageHidden) && void 0 !== ZZ ? ZZ : PQ)()
```

#### 250. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2305` → after: `L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2167) · [Before (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2305)

```diff
-         return null !== (tt = null === (rt = (Bt = this.options).now) || void 0 === rt ? void 0 : rt.call(Bt)) && void 0 !== tt ? tt : performance.now()
+         return null !== (ZZ = null === (fZ = (QZ = this.options).now) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : performance.now()
```

#### 251. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2308-L2312` → after: `L2170-L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2170-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2170-L2174) · [Before (L2308-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2308-L2312)

```diff
-     var TB = Bt(931);
-     var uB = Bt(41944);
-     const JB = Kt.C * Kt.C * Kt.C,
-       AB = Math.log2(Kt.C),
-       qB = Kt.C - 1,
+     var kQ = QZ(913);
+     var VQ = QZ(42416);
+     const DQ = hZ.F * hZ.F * hZ.F,
+       YQ = Math.log2(hZ.F),
+       OQ = hZ.F - 1,
```

#### 252. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2314` → after: `L2176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2176) · [Before (L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2314)

```diff
-       lB = Kt.P.BYTES / 4,
+       TQ = hZ.M.BYTES / 4,
```

#### 253. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2318` → after: `L2180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2180) · [Before (L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2318)

```diff
-       return tt * Kt.C * Kt.C + rt * Kt.C + Bt
+       return ZZ * hZ.F * hZ.F + fZ * hZ.F + QZ
```

#### 254. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2338` → after: `L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2200) · [Before (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2338)

```diff
-         this.table = tt, this.slot = rt, this.generation = Bt, this.epoch = kt, this.cU = new HB(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = oB, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
+         this.table = ZZ, this.slot = fZ, this.generation = QZ, this.epoch = aZ, this.RK = new lQ(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = RQ, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
```

#### 255. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2340` → after: `L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2202) · [Before (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2340)

```diff
-       get Gtt() {
+       get EZZ() {
```

#### 256. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2343` → after: `L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2205) · [Before (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2343)

```diff
-       get vtt() {
+       get XZZ() {
```

#### 257. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2345` → after: `L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2207) · [Before (L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2345)

```diff
-           rt = this.layers ??= new Uint16Array(Kt.C);
+           fZ = this.layers ??= new Uint16Array(hZ.F);
```

#### 258. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2402-L2403` → after: `L2264-L2265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2264-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2264-L2265) · [Before (L2402-L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2402-L2403)

```diff
-       const Bt = tt[rt * Kt.C];
-       for (let kt = 0; kt < Kt.C; kt++) {
+       const QZ = ZZ[fZ * hZ.F];
+       for (let aZ = 0; aZ < hZ.F; aZ++) {
```

#### 259. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2405` → after: `L2267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2267) · [Before (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2405)

```diff
-         for (let rt = 0; rt < Kt.C; rt++)
+         for (let fZ = 0; fZ < hZ.F; fZ++)
```

#### 260. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2420-L2422` → after: `L2282-L2284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2282-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2282-L2284) · [Before (L2420-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2420-L2422)

```diff
-         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Nt === Kt.R.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
-         if (Nt !== Kt.R.Stored && Nt !== Kt.R.Unloaded) throw new ft.b(`ChunkSlot flags ${Nt}`);
-         const gt = (0, uB.b)(tt, rt, Bt);
+         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, GZ === hZ.P.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
+         if (GZ !== hZ.P.Stored && GZ !== hZ.P.Unloaded) throw new zZ.e(`ChunkSlot flags ${GZ}`);
+         const pZ = (0, VQ.e)(ZZ, fZ, QZ);
```

#### 261. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2424` → after: `L2286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2286) · [Before (L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2424)

```diff
-         if (Nt === Kt.R.Unloaded) return this.chunks.delete(gt), null;
+         if (GZ === hZ.P.Unloaded) return this.chunks.delete(pZ), null;
```

#### 262. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2434-L2435` → after: `L2296-L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2296-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2296-L2297) · [Before (L2434-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2434-L2435)

```diff
-           rt = Kt.u.chunkSlotsPtr(tt, 0),
-           Bt = Kt.u.chunkSlotsLen(tt, 0);
+           fZ = hZ.t.chunkSlotsPtr(ZZ, 0),
+           QZ = hZ.t.chunkSlotsLen(ZZ, 0);
```

#### 263. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2440-L2441` → after: `L2302-L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2302-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2302-L2303) · [Before (L2440-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2440-L2441)

```diff
-           rt = Kt.u.walkThroughPtr(tt, 0),
-           Bt = Kt.u.walkThroughLen(tt, 0);
+           fZ = hZ.t.walkThroughPtr(ZZ, 0),
+           QZ = hZ.t.walkThroughLen(ZZ, 0);
```

#### 264. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2454` → after: `L2316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2316) · [Before (L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2454)

```diff
-         tt !== this.slotsBuffer && (this.slotsBuffer = tt, this.slots = null !== (rt = (0, ft.m)(Uint32Array, tt, this.slotsPtr, this.slotsLen * lB, "the chunk directory")) && void 0 !== rt ? rt : RB);
+         ZZ !== this.slotsBuffer && (this.slotsBuffer = ZZ, this.slots = null !== (fZ = (0, zZ.s)(Uint32Array, ZZ, this.slotsPtr, this.slotsLen * TQ, "the chunk directory")) && void 0 !== fZ ? fZ : BQ);
```

#### 265. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2460` → after: `L2322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2322) · [Before (L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2460)

```diff
-           return null !== (Bt = (0, ft.m)(Uint16Array, tt, rt, JB, "a chunk's voxels")) && void 0 !== Bt ? Bt : oB
+           return null !== (QZ = (0, zZ.s)(Uint16Array, ZZ, fZ, DQ, "a chunk's voxels")) && void 0 !== QZ ? QZ : RQ
```

#### 266. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2462` → after: `L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2324) · [Before (L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2462)

```diff
-           if (!(kt instanceof ft.b)) throw kt;
+           if (!(aZ instanceof zZ.e)) throw aZ;
```

#### 267. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2468` → after: `L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2330) · [Before (L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2468)

```diff
-         return null !== (kt = this.chunks.get((0, uB.b)(tt, rt, Bt))) && void 0 !== kt ? kt : null
+         return null !== (aZ = this.chunks.get((0, VQ.e)(ZZ, fZ, QZ))) && void 0 !== aZ ? aZ : null
```

#### 268. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2481` → after: `L2343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2343) · [Before (L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2481)

```diff
-         return null !== (kt = Lt.written(Yt)) && void 0 !== kt ? kt : Lt.voxelData()[Yt]
+         return null !== (aZ = yZ.written(rZ)) && void 0 !== aZ ? aZ : yZ.voxelData()[rZ]
```

#### 269. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2490` → after: `L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2352) · [Before (L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2490)

```diff
-         return null !== (kt = null === (St = this.chunks.get((0, uB.b)(tt, rt, Bt))) || void 0 === St ? void 0 : St.Gtt) && void 0 !== kt ? kt : null
+         return null !== (aZ = null === (sZ = this.chunks.get((0, VQ.e)(ZZ, fZ, QZ))) || void 0 === sZ ? void 0 : sZ.EZZ) && void 0 !== aZ ? aZ : null
```

#### 270. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2493` → after: `L2355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2355) · [Before (L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2493)

```diff
-         const Yt = Kt.C;
+         const rZ = hZ.F;
```

#### 271. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2502` → after: `L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2364) · [Before (L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2502)

```diff
-               const it = this.chunks.get((0, uB.b)(St, dt, kt));
+               const uZ = this.chunks.get((0, VQ.e)(sZ, gZ, aZ));
```

#### 272. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2507` → after: `L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2369) · [Before (L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2507)

```diff
-                 Zt = it.vtt,
+                 oZ = uZ.XZZ,
```

#### 273. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2529` → after: `L2391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2391) · [Before (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2529)

```diff
-           const xt = TB.h.vx,
+           const IZ = kQ.h.IC,
```

#### 274. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2546-L2547` → after: `L2408-L2409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2408-L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2408-L2409) · [Before (L2546-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2546-L2547)

```diff
-                   Ot = Xt.vtt,
-                   jt = Xt.cU,
+                   AZ = nZ.XZZ,
+                   WZ = nZ.RK,
```

#### 275. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2568` → after: `L2430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2430) · [Before (L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2568)

```diff
-           return null !== (kt = this.chunks.get((0, uB.b)(tt, rt, Bt))) && void 0 !== kt ? kt : null
+           return null !== (aZ = this.chunks.get((0, VQ.e)(ZZ, fZ, QZ))) && void 0 !== aZ ? aZ : null
```

#### 276. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2587` → after: `L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2449) · [Before (L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2587)

```diff
-         tt !== this.walkBuffer && (this.walkBuffer = tt, this.walk = null !== (rt = (0, ft.m)(Uint32Array, tt, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== rt ? rt : RB);
+         ZZ !== this.walkBuffer && (this.walkBuffer = ZZ, this.walk = null !== (fZ = (0, zZ.s)(Uint32Array, ZZ, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== fZ ? fZ : BQ);
```

#### 277. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2592` → after: `L2454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2454) · [Before (L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2592)

```diff
-         const kt = (0, uB.b)(tt >> AB, rt >> AB, Bt >> AB);
+         const aZ = (0, VQ.e)(ZZ >> YQ, fZ >> YQ, QZ >> YQ);
```

#### 278. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2596-L2599` → after: `L2458-L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2458-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2458-L2461) · [Before (L2596-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2596-L2599)

```diff
-     var rk = Bt(45329),
-       Bk = Bt(54154),
-       kk = Bt(9997),
-       Sk = Bt(54158);
+     var Qa = QZ(45861),
+       aa = QZ(54679),
+       sa = QZ(10264),
+       Ga = QZ(54682);
```

#### 279. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2601` → after: `L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2463) · [Before (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2601)

```diff
-         gd: .25,
+         qI: .25,
```

#### 280. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2611` → after: `L2473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2473) · [Before (L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2611)

```diff
-         canAutoStepByBlock: Object.fromEntries(gt.cc.map((tt => [tt, !0]))),
+         canAutoStepByBlock: Object.fromEntries(pZ.kc.map((ZZ => [ZZ, !0]))),
```

#### 281. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2620` → after: `L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2482) · [Before (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2620)

```diff
-         speedMultiplierByBlock: Object.fromEntries(gt.cc.map((tt => [tt, 40]))),
+         speedMultiplierByBlock: Object.fromEntries(pZ.kc.map((ZZ => [ZZ, 40]))),
```

#### 282. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2627-L2628` → after: `L2489-L2490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2489-L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2489-L2490) · [Before (L2627-L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2627-L2628)

```diff
-         [yt.f.WOOD]: {},
-         [yt.f.OBSIDIAN]: {
+         [XZ.g.WOOD]: {},
+         [XZ.g.OBSIDIAN]: {
```

#### 283. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2634` → after: `L2496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2496) · [Before (L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2634)

```diff
-         [yt.f.SPEED]: {
+         [XZ.g.SPEED]: {
```

#### 284. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2660` → after: `L2522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2522) · [Before (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2660)

```diff
-         gd: 2.5,
+         qI: 2.5,
```

#### 285. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2691` → after: `L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2553) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2691)

```diff
-         gd: 3,
+         qI: 3,
```

#### 286. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2733` → after: `L2595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2595) · [Before (L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2733)

```diff
-         gd: 2.75,
+         qI: 2.75,
```

#### 287. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2763` → after: `L2625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2625) · [Before (L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2763)

```diff
-         gd: 4.5,
+         qI: 4.5,
```

#### 288. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2816` → after: `L2678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2678) · [Before (L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2816)

```diff
-           activeMovementType: yt.k.GLIDING,
+           activeMovementType: XZ.n.GLIDING,
```

#### 289. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2823-L2824` → after: `L2685-L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2685-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2685-L2686) · [Before (L2823-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2823-L2824)

```diff
-         [yt.j.WOOD]: {},
-         [yt.j.IRON]: {
+         [XZ.m.WOOD]: {},
+         [XZ.m.IRON]: {
```

#### 290. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2827` → after: `L2689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2689) · [Before (L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2827)

```diff
-         [yt.j.GOLD]: {
+         [XZ.m.GOLD]: {
```

#### 291. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2830` → after: `L2692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2692) · [Before (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2830)

```diff
-         [yt.j.DIAMOND]: {
+         [XZ.m.DIAMOND]: {
```

#### 292. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2839` → after: `L2701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2701) · [Before (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2839)

```diff
-           activeMovementType: yt.k.FLOATING,
+           activeMovementType: XZ.n.FLOATING,
```

#### 293. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2853-L2868` → after: `L2715-L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2715-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2715-L2730) · [Before (L2853-L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2853-L2868)

```diff
-         [yt.d.YELLOW]: Kk("Yellow"),
-         [yt.d.WHITE]: Kk("White"),
-         [yt.d.RED]: Kk("Red"),
-         [yt.d.PURPLE]: Kk("Purple"),
-         [yt.d.PINK]: Kk("Pink"),
-         [yt.d.ORANGE]: Kk("Orange"),
-         [yt.d.MAGENTA]: Kk("Magenta"),
-         [yt.d.LIME]: Kk("Lime"),
-         [yt.d.LIGHT_GRAY]: Kk("Light Gray"),
-         [yt.d.LIGHT_BLUE]: Kk("Light Blue"),
-         [yt.d.GREEN]: Kk("Green"),
-         [yt.d.GRAY]: Kk("Gray"),
-         [yt.d.CYAN]: Kk("Cyan"),
-         [yt.d.BROWN]: Kk("Brown"),
-         [yt.d.BLUE]: Kk("Blue"),
-         [yt.d.BLACK]: Kk("Black")
+         [XZ.e.YELLOW]: oa("Yellow"),
+         [XZ.e.WHITE]: oa("White"),
+         [XZ.e.RED]: oa("Red"),
+         [XZ.e.PURPLE]: oa("Purple"),
+         [XZ.e.PINK]: oa("Pink"),
+         [XZ.e.ORANGE]: oa("Orange"),
+         [XZ.e.MAGENTA]: oa("Magenta"),
+         [XZ.e.LIME]: oa("Lime"),
+         [XZ.e.LIGHT_GRAY]: oa("Light Gray"),
+         [XZ.e.LIGHT_BLUE]: oa("Light Blue"),
+         [XZ.e.GREEN]: oa("Green"),
+         [XZ.e.GRAY]: oa("Gray"),
+         [XZ.e.CYAN]: oa("Cyan"),
+         [XZ.e.BROWN]: oa("Brown"),
+         [XZ.e.BLUE]: oa("Blue"),
+         [XZ.e.BLACK]: oa("Black")
```

#### 294. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2875` → after: `L2737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2737) · [Before (L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2875)

```diff
-           icon: `${tt} Balloon`,
+           icon: `${ZZ} Balloon`,
```

#### 295. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2967` → after: `L2829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2829) · [Before (L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2967)

```diff
-           St[gt] = Lt === Bt ? kt : rt(Lt)
+           sZ[pZ] = yZ === QZ ? aZ : fZ(yZ)
```

#### 296. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2977` → after: `L2839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2839) · [Before (L2977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2977)

```diff
-       return (0, gt.jc)(tt) ? null : (0, gt.M)(kk.q, (rt => {
+       return (0, pZ.oc)(ZZ) ? null : (0, pZ.R)(sa.l, (fZ => {
```

#### 297. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2979` → after: `L2841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2841) · [Before (L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2979)

```diff
-         return null !== (Bt = tt[(0, kk.h)(rt)]) && void 0 !== Bt ? Bt : 1
+         return null !== (QZ = ZZ[(0, sa.g)(fZ)]) && void 0 !== QZ ? QZ : 1
```

#### 298. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2984-L2985` → after: `L2846-L2847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2846-L2847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2846-L2847) · [Before (L2984-L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2984-L2985)

```diff
-       return (0, gt.jc)(tt) ? null : (0, gt.M)(kk.q, (rt => {
-         const Bt = tt[(0, kk.h)(rt)];
+       return (0, pZ.oc)(ZZ) ? null : (0, pZ.R)(sa.l, (fZ => {
+         const QZ = ZZ[(0, sa.g)(fZ)];
```

#### 299. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2990-L2994` → after: `L2852-L2856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2852-L2856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2852-L2856) · [Before (L2990-L2994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2990-L2994)

```diff
-       [yt.n.DEFAULT]: new Qk(Sk.d, {}),
-       [yt.n.BOAT]: new Qk(Nk, gk),
-       [yt.n.GLIDER]: new Qk(Mk, ik),
-       [yt.n.BALLOON]: new Qk(Wk, fk),
-       [yt.n.SLEEPING]: new Qk({
+       [XZ.q.DEFAULT]: new ca(Ga.d, {}),
+       [XZ.q.BOAT]: new ca(pa, ya),
+       [XZ.q.GLIDER]: new ca(ua, qa),
+       [XZ.q.BALLOON]: new ca(za, ha),
+       [XZ.q.SLEEPING]: new ca({
```

#### 300. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3006-L3007` → after: `L2868-L2869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2868-L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2868-L2869) · [Before (L3006-L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3006-L3007)

```diff
-       [yt.n.RIDING_MOB]: new Qk({
-         gd: 1,
+       [XZ.q.RIDING_MOB]: new ca({
+         qI: 1,
```

#### 301. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3022-L3024` → after: `L2884-L2886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2884-L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2884-L2886) · [Before (L3022-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3022-L3024)

```diff
-       [yt.n.CAR]: new Qk(Yk, nk),
-       [yt.n.HOVERCRAFT]: new Qk({
-         gd: .5,
+       [XZ.q.CAR]: new ca(Na, Ka),
+       [XZ.q.HOVERCRAFT]: new ca({
+         qI: .5,
```

#### 302. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3047-L3049` → after: `L2909-L2911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2909-L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2909-L2911) · [Before (L3047-L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3047-L3049)

```diff
-     const jk = (0, kk.o)("Water"),
-       Pk = (0, kk.o)("Lava"),
-       ck = ((0, kk.o)("Air"), (0, kk.o)("River Water"), {
+     const Sa = (0, sa.k)("Water"),
+       La = (0, sa.k)("Lava"),
+       ea = ((0, sa.k)("Air"), (0, sa.k)("River Water"), {
```

#### 303. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3051` → after: `L2913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2913) · [Before (L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3051)

```diff
-           type: yt.n.CAR,
+           type: XZ.q.CAR,
```

#### 304. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3070` → after: `L2932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2932) · [Before (L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3070)

```diff
-         meshItemName: `INTERNAL_MESH_${tt}`,
+         meshItemName: `INTERNAL_MESH_${ZZ}`,
```

#### 305. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3072` → after: `L2934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2934) · [Before (L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3072)

```diff
-           type: yt.n.CAR,
+           type: XZ.q.CAR,
```

#### 306. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3091` → after: `L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2953) · [Before (L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3091)

```diff
-     const yk = (Fk = yt.n.CAR, pk = yt.i.OFF_ROADER, Ok[Fk].getAllSettingsForTier(pk));
+     const da = (Ea = XZ.q.CAR, ta = XZ.i.OFF_ROADER, Wa[Ea].getAllSettingsForTier(ta));
```

#### 307. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3097-L3098` → after: `L2959-L2960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2959-L2960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2959-L2960) · [Before (L3097-L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3097-L3098)

```diff
-           type: yt.n.BOAT,
-           tier: yt.f.WOOD
+           type: XZ.q.BOAT,
+           tier: XZ.g.WOOD
```

#### 308. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3107-L3108` → after: `L2969-L2970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2969-L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2969-L2970) · [Before (L3107-L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3107-L3108)

```diff
-           type: yt.n.BOAT,
-           tier: yt.f.OBSIDIAN
+           type: XZ.q.BOAT,
+           tier: XZ.g.OBSIDIAN
```

#### 309. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3117-L3118` → after: `L2979-L2980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2979-L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2979-L2980) · [Before (L3117-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3117-L3118)

```diff
-           type: yt.n.BOAT,
-           tier: yt.f.SPEED
+           type: XZ.q.BOAT,
+           tier: XZ.g.SPEED
```

#### 310. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3127` → after: `L2989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2989) · [Before (L3127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3127)

```diff
-           type: yt.n.HOVERCRAFT,
+           type: XZ.q.HOVERCRAFT,
```

#### 311. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3201` → after: `L3063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3063) · [Before (L3201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3201)

```diff
-           type: yt.n.CAR,
+           type: XZ.q.CAR,
```

#### 312. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3219` → after: `L3081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3081) · [Before (L3219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3219)

```diff
-           type: yt.n.CAR,
+           type: XZ.q.CAR,
```

#### 313. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3227` → after: `L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3089) · [Before (L3227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3227)

```diff
-           type: yt.n.CAR,
+           type: XZ.q.CAR,
```

#### 314. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3235` → after: `L3097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3097) · [Before (L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3235)

```diff
-           type: yt.n.CAR,
+           type: XZ.q.CAR,
```

#### 315. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3243` → after: `L3105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3105) · [Before (L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3243)

```diff
-           type: yt.n.CAR,
+           type: XZ.q.CAR,
```

#### 316. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3250` → after: `L3112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3112) · [Before (L3250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3250)

```diff
-           type: yt.n.CAR,
+           type: XZ.q.CAR,
```

#### 317. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3267` → after: `L3129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3129) · [Before (L3267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3267)

```diff
-           type: yt.n.CAR,
+           type: XZ.q.CAR,
```

#### 318. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3282-L3283` → after: `L3144-L3145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3144-L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3144-L3145) · [Before (L3282-L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3282-L3283)

```diff
-           gd: .5,
-           jumpMultiplier: .5 * yk.jumpMultiplier / yk.gd,
+           qI: .5,
+           jumpMultiplier: .5 * da.jumpMultiplier / da.qI,
```

#### 319. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3312-L3313` → after: `L3174-L3175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3174-L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3174-L3175) · [Before (L3312-L3313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3312-L3313)

```diff
-             type: yt.n.BALLOON,
-             tier: yt.d.YELLOW
+             type: XZ.q.BALLOON,
+             tier: XZ.e.YELLOW
```

#### 320. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3319-L3320` → after: `L3181-L3182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3181-L3182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3181-L3182) · [Before (L3319-L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3319-L3320)

```diff
-             type: yt.n.BALLOON,
-             tier: yt.d.WHITE
+             type: XZ.q.BALLOON,
+             tier: XZ.e.WHITE
```

#### 321. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3326-L3327` → after: `L3188-L3189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3188-L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3188-L3189) · [Before (L3326-L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3326-L3327)

```diff
-             type: yt.n.BALLOON,
-             tier: yt.d.RED
+             type: XZ.q.BALLOON,
+             tier: XZ.e.RED
```

#### 322. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3333-L3334` → after: `L3195-L3196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3195-L3196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3195-L3196) · [Before (L3333-L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3333-L3334)

```diff
-             type: yt.n.BALLOON,
-             tier: yt.d.PURPLE
+             type: XZ.q.BALLOON,
+             tier: XZ.e.PURPLE
```

#### 323. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3340-L3341` → after: `L3202-L3203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3202-L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3202-L3203) · [Before (L3340-L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3340-L3341)

```diff
-             type: yt.n.BALLOON,
-             tier: yt.d.PINK
+             type: XZ.q.BALLOON,
+             tier: XZ.e.PINK
```

#### 324. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3347-L3348` → after: `L3209-L3210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3209-L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3209-L3210) · [Before (L3347-L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3347-L3348)

```diff
-             type: yt.n.BALLOON,
-             tier: yt.d.ORANGE
+             type: XZ.q.BALLOON,
+             tier: XZ.e.ORANGE
```

#### 325. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3354-L3355` → after: `L3216-L3217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3216-L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3216-L3217) · [Before (L3354-L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3354-L3355)

```diff
-             type: yt.n.BALLOON,
-             tier: yt.d.MAGENTA
+             type: XZ.q.BALLOON,
+             tier: XZ.e.MAGENTA
```

#### 326. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3361-L3362` → after: `L3223-L3224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3223-L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3223-L3224) · [Before (L3361-L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3361-L3362)

```diff
-             type: yt.n.BALLOON,
-             tier: yt.d.LIME
+             type: XZ.q.BALLOON,
+             tier: XZ.e.LIME
```

#### 327. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3368-L3369` → after: `L3230-L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3230-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3230-L3231) · [Before (L3368-L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3368-L3369)

```diff
-             type: yt.n.BALLOON,
-             tier: yt.d.LIGHT_GRAY
+             type: XZ.q.BALLOON,
+             tier: XZ.e.LIGHT_GRAY
```

#### 328. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3375-L3376` → after: `L3237-L3238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3237-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3237-L3238) · [Before (L3375-L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3375-L3376)

```diff
-             type: yt.n.BALLOON,
-             tier: yt.d.LIGHT_BLUE
+             type: XZ.q.BALLOON,
+             tier: XZ.e.LIGHT_BLUE
```

#### 329. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3382-L3383` → after: `L3244-L3245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3244-L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3244-L3245) · [Before (L3382-L3383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3382-L3383)

```diff
-             type: yt.n.BALLOON,
-             tier: yt.d.GREEN
+             type: XZ.q.BALLOON,
+             tier: XZ.e.GREEN
```

#### 330. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3389-L3390` → after: `L3251-L3252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3251-L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3251-L3252) · [Before (L3389-L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3389-L3390)

```diff
-             type: yt.n.BALLOON,
-             tier: yt.d.GRAY
+             type: XZ.q.BALLOON,
+             tier: XZ.e.GRAY
```

#### 331. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3396-L3397` → after: `L3258-L3259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3258-L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3258-L3259) · [Before (L3396-L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3396-L3397)

```diff
-             type: yt.n.BALLOON,
-             tier: yt.d.CYAN
+             type: XZ.q.BALLOON,
+             tier: XZ.e.CYAN
```

#### 332. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3403-L3404` → after: `L3265-L3266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3265-L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3265-L3266) · [Before (L3403-L3404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3403-L3404)

```diff
-             type: yt.n.BALLOON,
-             tier: yt.d.BROWN
+             type: XZ.q.BALLOON,
+             tier: XZ.e.BROWN
```

#### 333. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3410-L3411` → after: `L3272-L3273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3272-L3273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3272-L3273) · [Before (L3410-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3410-L3411)

```diff
-             type: yt.n.BALLOON,
-             tier: yt.d.BLUE
+             type: XZ.q.BALLOON,
+             tier: XZ.e.BLUE
```

#### 334. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3417-L3418` → after: `L3279-L3280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3279-L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3279-L3280) · [Before (L3417-L3418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3417-L3418)

```diff
-             type: yt.n.BALLOON,
-             tier: yt.d.BLACK
+             type: XZ.q.BALLOON,
+             tier: XZ.e.BLACK
```

#### 335. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3433-L3434` → after: `L3295-L3296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3295-L3296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3295-L3296) · [Before (L3433-L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3433-L3434)

```diff
-             type: yt.n.GLIDER,
-             tier: yt.j.WOOD
+             type: XZ.q.GLIDER,
+             tier: XZ.m.WOOD
```

#### 336. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3440-L3441` → after: `L3302-L3303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3302-L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3302-L3303) · [Before (L3440-L3441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3440-L3441)

```diff
-             type: yt.n.GLIDER,
-             tier: yt.j.IRON
+             type: XZ.q.GLIDER,
+             tier: XZ.m.IRON
```

#### 337. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3447-L3448` → after: `L3309-L3310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3309-L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3309-L3310) · [Before (L3447-L3448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3447-L3448)

```diff
-             type: yt.n.GLIDER,
-             tier: yt.j.GOLD
+             type: XZ.q.GLIDER,
+             tier: XZ.m.GOLD
```

#### 338. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3454-L3455` → after: `L3316-L3317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3316-L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3316-L3317) · [Before (L3454-L3455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3454-L3455)

```diff
-             type: yt.n.GLIDER,
-             tier: yt.j.DIAMOND
+             type: XZ.q.GLIDER,
+             tier: XZ.m.DIAMOND
```

#### 339. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3463` → after: `L3325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3325) · [Before (L3463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3463)

```diff
-       return tt === yt.n.DEFAULT || function(tt) {
+       return ZZ === XZ.q.DEFAULT || function(ZZ) {
```

#### 340. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3467-L3471` → after: `L3329-L3333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3329-L3333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3329-L3333) · [Before (L3467-L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3467-L3471)

```diff
-     var qk = Bt(13),
-       zk = Bt(45338),
-       lk = Bt(42466),
-       ek = Bt(39300),
-       Hk = Bt(45343);
+     var Oa = QZ(20),
+       Fa = QZ(45864),
+       Ta = QZ(42913),
+       Ra = QZ(39747),
+       ma = QZ(45866);
```

#### 341. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3481` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3343) · [Before (L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3481)

```diff
-       Ik = Hk.f / Hk.l * 1e3 + 200;
+       xa = ma.h / ma.m * 1e3 + 200;
```

#### 342. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3487-L3488` → after: `L3349-L3350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3349-L3350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3349-L3350) · [Before (L3487-L3488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3487-L3488)

```diff
-         const Bt = (0, Hk.m)(tt, rt);
-         null !== Bt && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(tt)}: 100 are already waiting to be sent`) : (this.held.push({
+         const QZ = (0, ma.o)(ZZ, fZ);
+         null !== QZ && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(ZZ)}: 100 are already waiting to be sent`) : (this.held.push({
```

#### 343. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3497` → after: `L3359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3359) · [Before (L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3497)

```diff
-         return this.sentAt.length < Hk.f || this.clock.now() - this.sentAt[0] >= Ik
+         return this.sentAt.length < ma.h || this.clock.now() - this.sentAt[0] >= xa
```

#### 344. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3500` → after: `L3362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3362) · [Before (L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3500)

```diff
-         this.sentAt.push(this.clock.now()), this.sentAt.length > Hk.f && this.sentAt.shift(), this.send(tt)
+         this.sentAt.push(this.clock.now()), this.sentAt.length > ma.h && this.sentAt.shift(), this.send(ZZ)
```

#### 345. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3503` → after: `L3365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3365) · [Before (L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3503)

```diff
-         if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= Hk.i) return;
+         if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= ma.k) return;
```

#### 346. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3508` → after: `L3370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3370) · [Before (L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3508)

```diff
-           return rt.YD
+           return fZ.Py
```

#### 347. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3510` → after: `L3372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3372) · [Before (L3510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3510)

```diff
-         this.held.length = 0, console.warn(`Dropping ${tt.length} game messages, the oldest held over ${Hk.i} ms: ${JSON.stringify(tt)}`)
+         this.held.length = 0, console.warn(`Dropping ${ZZ.length} game messages, the oldest held over ${ma.k} ms: ${JSON.stringify(ZZ)}`)
```

#### 348. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3524` → after: `L3386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3386) · [Before (L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3524)

```diff
-     var Rk = Bt(4497),
+     var ja = QZ(4656),
```

#### 349. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3534` → after: `L3396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3396) · [Before (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3534)

```diff
-         return console.warn(`Invalid groundArrowPath colour "${tt}":`, rt), [...tS]
+         return console.warn(`Invalid groundArrowPath colour "${ZZ}":`, fZ), [...Zs]
```

#### 350. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3537-L3538` → after: `L3399-L3400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3399-L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3399-L3400) · [Before (L3537-L3538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3537-L3538)

```diff
-     var BS = Bt(8159),
-       kS = Bt(956);
+     var Qs = QZ(8451),
+       as = QZ(944);
```

#### 351. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3591` → after: `L3453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3453) · [Before (L3591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3591)

```diff
-     var DS = Bt(39103);
+     var Ns = QZ(39569);
```

#### 352. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4122-L4125` → after: `L3984-L3987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3984-L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3984-L3987) · [Before (L4122-L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4122-L4125)

```diff
-     var fS = Bt(13665),
-       KS = Bt(39069),
-       ZS = Bt(1652),
-       XS = Bt(42490);
+     var zs = QZ(13962),
+       hs = QZ(39538),
+       os = QZ(2275),
+       ns = QZ(42928);
```

#### 353. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4165` → after: `L4027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4027) · [Before (L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4165)

```diff
-         let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kS.c;
+         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : as.i;
```

#### 354. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4208` → after: `L4070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4070) · [Before (L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4208)

```diff
-     var pS = Bt(44188);
+     var ts = QZ(44672);
```

#### 355. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4230` → after: `L4092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4092) · [Before (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4230)

```diff
-       return 1 === Bt ? rt : rt + Math.floor(kt() * Bt)
+       return 1 === QZ ? fZ : fZ + Math.floor(aZ() * QZ)
```

#### 356. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4263` → after: `L4125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4125) · [Before (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4263)

```diff
-       JS = TB.h.gM * TB.h.playerEyeToHeightRatio,
+       Ys = kQ.h.qv * kQ.h.playerEyeToHeightRatio,
```

#### 357. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4302-L4303` → after: `L4164-L4165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4164-L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4164-L4165) · [Before (L4302-L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4302-L4303)

```diff
-             const Dt = 0 !== (St & Kt.ie.Loop);
-             (0, ZS.p)("audio") && nS[kt].startsWith("water") && (0, ZS.l)("audio", `water: play ${nS[kt]} volume ${gt.toFixed(2)}${Dt?" loop":""}${St&Kt.ie.TwoD?"":" spatial (not the local player's)"}`), St & Kt.ie.TwoD ? this.start(kt, !1, gt, Nt, Lt, Dt, CS(kt)) : this.startSpa … [truncated]
+             const NZ = 0 !== (sZ & hZ.$d.Loop);
+             (0, os.l)("audio") && Cs[aZ].startsWith("water") && (0, os.i)("audio", `water: play ${Cs[aZ]} volume ${pZ.toFixed(2)}${NZ?" loop":""}${sZ&hZ.$d.TwoD?"":" spatial (not the local player's)"}`), sZ & hZ.$d.TwoD ? this.start(aZ, !1, pZ, GZ, yZ, NZ, Us(aZ)) : this.startSpa … [truncated]
```

#### 358. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4319` → after: `L4181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4181) · [Before (L4319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4319)

```diff
-             void 0 !== St && this.fade(St, rt, Bt, 0 !== (kt & Kt.he.StopAfter))
+             void 0 !== sZ && this.fade(sZ, fZ, QZ, 0 !== (aZ & hZ._d.StopAfter))
```

#### 359. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4341` → after: `L4203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4203) · [Before (L4341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4341)

```diff
-           if (KS.b.has(dS[US[tt]])) continue;
+           if (hs.d.has(gs[Ks[ZZ]])) continue;
```

#### 360. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4361` → after: `L4223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4223) · [Before (L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4361)

```diff
-               of rt) this.howls.delete(tt), "loaded" === Bt.state() ? (0, fS.i)(Bt) : Bt.unload()
+               of fZ) this.howls.delete(ZZ), "loaded" === QZ.state() ? (0, zs.g)(QZ) : QZ.unload()
```

#### 361. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4365` → after: `L4227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4227) · [Before (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4365)

```diff
-         if (tt < Kt.r.PlaySound || tt > Kt.r.SoundReset) return !1;
+         if (ZZ < hZ.o.PlaySound || ZZ > hZ.o.SoundReset) return !1;
```

#### 362. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4367` → after: `L4229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4229) · [Before (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4367)

```diff
-           return (0, Kt.se)(tt, rt, Bt, kt, this.handlers)
+           return (0, hZ.le)(ZZ, fZ, QZ, aZ, this.handlers)
```

#### 363. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4373` → after: `L4235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4235) · [Before (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4373)

```diff
-         const rt = 0 !== Kt.w.underwater(tt, 0);
+         const fZ = 0 !== hZ.x.underwater(ZZ, 0);
```

#### 364. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4375` → after: `L4237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4237) · [Before (L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4375)

```diff
-         const Bt = 0 !== Kt.w.waterNear(tt, 0);
+         const QZ = 0 !== hZ.x.waterNear(ZZ, 0);
```

#### 365. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4385` → after: `L4247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4247) · [Before (L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4385)

```diff
-         for (let gt = 0; gt < 3; gt++) kt[2 - gt] = Kt.w.listener(tt, 0, gt), kt[5 - gt] = Kt.w.forward(tt, 0, gt), kt[8 - gt] = Kt.w.up(tt, 0, gt);
+         for (let pZ = 0; pZ < 3; pZ++) aZ[2 - pZ] = hZ.x.listener(ZZ, 0, pZ), aZ[5 - pZ] = hZ.x.forward(ZZ, 0, pZ), aZ[8 - pZ] = hZ.x.up(ZZ, 0, pZ);
```

#### 366. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4399` → after: `L4261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4261) · [Before (L4399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4399)

```diff
-         if (null === Lt) return pS.d;
+         if (null === yZ) return ts.c;
```

#### 367. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4401` → after: `L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4263) · [Before (L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4401)

```diff
-           Dt = Lt[1] > 1 ? Lt : null;
+           NZ = yZ[1] > 1 ? yZ : null;
```

#### 368. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4412` → after: `L4274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4274) · [Before (L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4412)

```diff
-         if (!Number.isFinite(dt) || !Number.isFinite(xt) || !Number.isFinite(nt)) return pS.d;
+         if (!Number.isFinite(gZ) || !Number.isFinite(IZ) || !Number.isFinite(CZ)) return ts.c;
```

#### 369. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4418` → after: `L4280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4280) · [Before (L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4418)

```diff
-           if (Ut = tt * tt + rt * rt + Bt * Bt, Ut > St * St) return pS.d
+           if (KZ = ZZ * ZZ + fZ * fZ + QZ * QZ, KZ > sZ * sZ) return ts.c
```

#### 370. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4421` → after: `L4283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4283) · [Before (L4421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4421)

```diff
-         return Mt ? this.gameSound(Mt.howl, Mt.id, !0) : pS.d
+         return vZ ? this.gameSound(vZ.howl, vZ.id, !0) : ts.c
```

#### 371. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4451` → after: `L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4313) · [Before (L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4451)

```diff
-             const Lt = this.level > 0 ? Bt / this.level : Bt > 0 && null !== (Nt = null === (gt = this.live.get(rt)) || void 0 === gt ? void 0 : gt.rel) && void 0 !== Nt ? Nt : 0;
+             const yZ = this.level > 0 ? QZ / this.level : QZ > 0 && null !== (GZ = null === (pZ = this.live.get(fZ)) || void 0 === pZ ? void 0 : pZ.rel) && void 0 !== GZ ? GZ : 0;
```

#### 372. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4457` → after: `L4319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4319) · [Before (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4457)

```diff
-               return tt > 0 && tt < 1 / 0 ? tt : 1
+               return ZZ > 0 && ZZ < 1 / 0 ? ZZ : 1
```

#### 373. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4462` → after: `L4324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4324) · [Before (L4462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4462)

```diff
-             return (null !== (tt = null === (Bt = this.live.get(rt)) || void 0 === Bt ? void 0 : Bt.rel) && void 0 !== tt ? tt : 0) * this.level
+             return (null !== (ZZ = null === (QZ = this.live.get(fZ)) || void 0 === QZ ? void 0 : QZ.rel) && void 0 !== ZZ ? ZZ : 0) * this.level
```

#### 374. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4466` → after: `L4328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4328) · [Before (L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4466)

```diff
-             return null !== (tt = null === (Bt = this.live.get(rt)) || void 0 === Bt ? void 0 : Bt.rel) && void 0 !== tt ? tt : 0
+             return null !== (ZZ = null === (QZ = this.live.get(fZ)) || void 0 === QZ ? void 0 : QZ.rel) && void 0 !== ZZ ? ZZ : 0
```

#### 375. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4514` → after: `L4376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4376) · [Before (L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4514)

```diff
-         }, Mt.id), xt.pos(Lt, gt, Nt, Mt.id), !St && this.posed && (0, XS.j)() && (0, XS.f)(dS[US[tt]], nS[tt], Nt - this.pose[2], Lt - this.pose[0]), Mt
+         }, vZ.id), IZ.pos(yZ, pZ, GZ, vZ.id), !sZ && this.posed && (0, ns.d)() && (0, ns.c)(gs[Ks[ZZ]], Cs[ZZ], GZ - this.pose[2], yZ - this.pose[0]), vZ
```

#### 376. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4534` → after: `L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4396) · [Before (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4534)

```diff
-         const Dt = Yt.play(fS.e),
+         const NZ = rZ.play(zs.b),
```

#### 377. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4624` → after: `L4486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4486) · [Before (L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4624)

```diff
-     var vS = Bt(43997);
+     var ws = QZ(44472);
```

#### 378. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4631` → after: `L4493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4493) · [Before (L4631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4631)

```diff
-         this.key = tt, this.model = rt, this.host = kt, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.QV = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
+         this.key = ZZ, this.model = fZ, this.host = aZ, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.yV = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
```

#### 379. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4637` → after: `L4499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4499) · [Before (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4637)

```diff
-         !this.nM && tt >= 0 && tt < this.capacity && tt < Kt.uc.Max && this.gC(tt, tt + 1)
+         !this.Jv && ZZ >= 0 && ZZ < this.capacity && ZZ < hZ.lc.Max && this.WU(ZZ, ZZ + 1)
```

#### 380. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4640-L4641` → after: `L4502-L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4502-L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4502-L4503) · [Before (L4640-L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4640-L4641)

```diff
-         if (this.nM) return;
-         (tt = Math.min(Math.max(Math.floor(tt), 0), this.capacity, Kt.uc.Max)) > this.count && this.gC(this.count, tt), this.count = tt;
+         if (this.Jv) return;
+         (ZZ = Math.min(Math.max(Math.floor(ZZ), 0), this.capacity, hZ.lc.Max)) > this.count && this.WU(this.count, ZZ), this.count = ZZ;
```

#### 381. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4646` → after: `L4508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4508) · [Before (L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4646)

```diff
-         } = this, St = this.QV !== tt, Nt = Bt[0] !== rt[0] || Bt[1] !== rt[1] || Bt[2] !== rt[2];
+         } = this, sZ = this.yV !== ZZ, GZ = QZ[0] !== fZ[0] || QZ[1] !== fZ[1] || QZ[2] !== fZ[2];
```

#### 382. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4657-L4659` → after: `L4519-L4521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4519-L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4519-L4521) · [Before (L4657-L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4657-L4659)

```diff
-             rt = tt * rk.e,
-             Bt = dt * Kt.uc.Bytes,
-             St = 0 !== Yt[rt + rk.g] ? Kt.uc.Hidden : 0;
+             fZ = ZZ * Qa.b,
+             QZ = gZ * hZ.lc.Bytes,
+             sZ = 0 !== rZ[fZ + Qa.e] ? hZ.lc.Hidden : 0;
```

#### 383. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4662` → after: `L4524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4524) · [Before (L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4662)

```diff
-         if ((0, Kt.Se)(gt, 0, this.key, tt, rt, Lt, this.tailOf(Lt))) {
+         if ((0, hZ.Re)(pZ, 0, this.key, ZZ, fZ, yZ, this.tailOf(yZ))) {
```

#### 384. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4664` → after: `L4526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4526) · [Before (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4664)

```diff
-           kt.length = 0, this.QV = tt, Bt[0] = rt[0], Bt[1] = rt[1], Bt[2] = rt[2]
+           aZ.length = 0, this.yV = ZZ, QZ[0] = fZ[0], QZ[1] = fZ[1], QZ[2] = fZ[2]
```

#### 385. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4668` → after: `L4530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4530) · [Before (L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4668)

```diff
-         (tt = Math.ceil(tt)) <= this.capacity || this.nM || (this.records = IS(this.records, new Float32Array(tt * rk.e)), this.isDirty = IS(this.isDirty, new Uint8Array(tt)), this.tail = new Uint8Array(tt * Kt.uc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capac … [truncated]
+         (ZZ = Math.ceil(ZZ)) <= this.capacity || this.Jv || (this.records = Bs(this.records, new Float32Array(ZZ * Qa.b)), this.isDirty = Bs(this.isDirty, new Uint8Array(ZZ)), this.tail = new Uint8Array(ZZ * hZ.lc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capac … [truncated]
```

#### 386. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4671` → after: `L4533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4533) · [Before (L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4671)

```diff
-         this.nM || (this.nM = !0, this.host.nM(this, this.made ? this.key : null))
+         this.Jv || (this.Jv = !0, this.host.Jv(this, this.made ? this.key : null))
```

#### 387. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4680` → after: `L4542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4542) · [Before (L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4680)

```diff
-           this.made = (0, Kt.Xe)(tt, 0, this.key, rt, Bt, kt)
+           this.made = (0, hZ.Ve)(ZZ, 0, this.key, fZ, QZ, aZ)
```

#### 388. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4685` → after: `L4547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4547) · [Before (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4685)

```diff
-         const rt = tt * Kt.uc.Bytes;
+         const fZ = ZZ * hZ.lc.Bytes;
```

#### 389. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4696` → after: `L4558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4558) · [Before (L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4696)

```diff
-     var RS = Bt(45350);
+     var fG = QZ(45871);
```

#### 390. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4715` → after: `L4577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4577) · [Before (L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4715)

```diff
-           return Mt.g.includes(tt)
+           return vZ.i.includes(ZZ)
```

#### 391. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4717` → after: `L4579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4579) · [Before (L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4717)

```diff
-           lifeform: nt.g.indexOf(tt)
+           lifeform: CZ.h.indexOf(ZZ)
```

#### 392. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4742` → after: `L4604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4604) · [Before (L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4742)

```diff
-         this.key = tt, this.source = rt, this.scale = Bt, this.host = kt, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = tN, this.perch = null, this.opacity = 1, this.owed = 1, this.nM = !1, this.sync()
+         this.key = ZZ, this.source = fZ, this.scale = QZ, this.host = aZ, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = aG, this.perch = null, this.opacity = 1, this.owed = 1, this.Jv = !1, this.sync()
```

#### 393. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4745` → after: `L4607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4607) · [Before (L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4745)

```diff
-         this.nM || (this.feet[0] = tt[0], this.feet[1] = tt[1], this.feet[2] = tt[2], this.yaw = rt, this.owed |= 2, this.sync())
+         this.Jv || (this.feet[0] = ZZ[0], this.feet[1] = ZZ[1], this.feet[2] = ZZ[2], this.yaw = fZ, this.owed |= 2, this.sync())
```

#### 394. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4748` → after: `L4610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4610) · [Before (L4748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4748)

```diff
-         this.nM || tt === this.visible || (this.visible = tt, this.owed |= 4, this.sync())
+         this.Jv || ZZ === this.visible || (this.visible = ZZ, this.owed |= 4, this.sync())
```

#### 395. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4751` → after: `L4613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4613) · [Before (L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4751)

```diff
-         this.nM || tt === this.clip || (this.clip = tt, this.clipBytes = null === tt ? tN : ES.encode(tt), this.owed |= 16, this.sync())
+         this.Jv || ZZ === this.clip || (this.clip = ZZ, this.clipBytes = null === ZZ ? aG : QG.encode(ZZ), this.owed |= 16, this.sync())
```

#### 396. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4754` → after: `L4616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4616) · [Before (L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4754)

```diff
-         this.nM || (this.perch = tt, this.owed |= 32, this.sync())
+         this.Jv || (this.perch = ZZ, this.owed |= 32, this.sync())
```

#### 397. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4757` → after: `L4619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4619) · [Before (L4757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4757)

```diff
-         !this.nM && tt !== this.opacity && Number.isFinite(tt) && (this.opacity = tt, this.owed |= 64, this.sync())
+         !this.Jv && ZZ !== this.opacity && Number.isFinite(ZZ) && (this.opacity = ZZ, this.owed |= 64, this.sync())
```

#### 398. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4760` → after: `L4622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4622) · [Before (L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4760)

```diff
-         this.nM || (this.nM = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
+         this.Jv || (this.Jv = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
```

#### 399. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4764` → after: `L4626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4626) · [Before (L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4764)

```diff
-         return this.write(tt) ? (this.host.settled(this, this.nM), !0) : (this.host.owes(this), !1)
+         return this.write(ZZ) ? (this.host.settled(this, this.Jv), !0) : (this.host.owes(this), !1)
```

#### 400. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4769` → after: `L4631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4631) · [Before (L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4769)

```diff
-           if (!("lifeform" in this.source ? (0, Kt.$e)(tt, 0, this.key, this.source.lifeform, this.scale) : (0, Kt.ye)(tt, 0, this.key, this.source.attachment, this.scale))) return !1;
+           if (!("lifeform" in this.source ? (0, hZ.bf)(ZZ, 0, this.key, this.source.lifeform, this.scale) : (0, hZ.we)(ZZ, 0, this.key, this.source.attachment, this.scale))) return !1;
```

#### 401. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4775` → after: `L4637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4637) · [Before (L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4775)

```diff
-         } = this, kt = (2 & rt ? Kt.Tc.Pose : 0) | (4 & rt ? Kt.Tc.Visible : 0) | (16 & rt ? Kt.Tc.Clip : 0) | (32 & rt ? Kt.Tc.Perch : 0) | (64 & rt ? Kt.Tc.Opacity : 0);
+         } = this, aZ = (2 & fZ ? hZ.Oc.Pose : 0) | (4 & fZ ? hZ.Oc.Visible : 0) | (16 & fZ ? hZ.Oc.Clip : 0) | (32 & fZ ? hZ.Oc.Perch : 0) | (64 & fZ ? hZ.Oc.Opacity : 0);
```

#### 402. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4778` → after: `L4640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4640) · [Before (L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4778)

```diff
-           if (!(0, Kt.Ze)(tt, 0, this.key, kt, this.visible ? 1 : 0, Bt ? 1 : 0, this.feet, this.yaw, Bt ? this.host.serverId(Bt.Fk) : 0, null !== (St = null === Bt || void 0 === Bt ? void 0 : Bt.offset) && void 0 !== St ? St : rN, null !== (Nt = null === Bt || void 0 === Bt ? vo … [truncated]
+           if (!(0, hZ._e)(ZZ, 0, this.key, aZ, this.visible ? 1 : 0, QZ ? 1 : 0, this.feet, this.yaw, QZ ? this.host.serverId(QZ.pG) : 0, null !== (sZ = null === QZ || void 0 === QZ ? void 0 : QZ.offset) && void 0 !== sZ ? sZ : sG, null !== (GZ = null === QZ || void 0 === QZ ? vo … [truncated]
```

#### 403. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4788` → after: `L4650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4650) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4788)

```diff
-     var SN = Bt(44345);
+     var yG = QZ(44843);
```

#### 404. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4791` → after: `L4653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4653) · [Before (L4791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4791)

```diff
-       return (0, SN.c)(), (0, Kt.Lf)(tt, rt, Bt, kt)
+       return (0, yG.e)(), (0, hZ.Of)(ZZ, fZ, QZ, aZ)
```

#### 405. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4793-L4794` → after: `L4655-L4656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4655-L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4655-L4656) · [Before (L4793-L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4793-L4794)

```diff
-     var gN = Bt(43985),
-       LN = Bt(44349);
+     var NG = QZ(44466),
+       gG = QZ(44857);
```

#### 406. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4807` → after: `L4669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4669) · [Before (L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4807)

```diff
-     const fN = Bk.i;
+     const nG = aa.f;
```

#### 407. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4810-L4811` → after: `L4672-L4673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4672-L4673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4672-L4673) · [Before (L4810-L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4810-L4811)

```diff
-       const rt = Bk.e[tt],
-         Bt = rt && Bk.i[rt.mainMultiblock];
+       const fZ = aa.c[ZZ],
+         QZ = fZ && aa.f[fZ.mainMultiblock];
```

#### 408. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4821` → after: `L4683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4683) · [Before (L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4821)

```diff
-       if (null === tt || void 0 === tt) return Kt.ad;
+       if (null === ZZ || void 0 === ZZ) return hZ.Uc;
```

#### 409. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4823` → after: `L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4685) · [Before (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4823)

```diff
-       return Number.isInteger(rt) && rt >= -2147483648 && rt <= 2147483647 && String(rt) === String(tt) ? rt : Kt.ad
+       return Number.isInteger(fZ) && fZ >= -2147483648 && fZ <= 2147483647 && String(fZ) === String(ZZ) ? fZ : hZ.Uc
```

#### 410. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4827` → after: `L4689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4689) · [Before (L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4827)

```diff
-       return (0, Kt.Qf)(tt, 0, rt, null !== Bt && void 0 !== Bt ? Bt : Number.NaN)
+       return (0, hZ.Yf)(ZZ, 0, fZ, null !== QZ && void 0 !== QZ ? QZ : Number.NaN)
```

#### 411. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4831` → after: `L4693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4693) · [Before (L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4831)

```diff
-         this.deps = tt, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new BN((() => thi … [truncated]
+         this.deps = ZZ, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new GG((() => thi … [truncated]
```

#### 412. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4835` → after: `L4697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4697) · [Before (L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4835)

```diff
-           null !== rt && NN(rt, 0, gN.e.GameCodeMessage, (0, PB.d)((0, gN.w)(tt)))
+           null !== fZ && rG(fZ, 0, NG.b.GameCodeMessage, (0, LQ.h)((0, NG.z)(ZZ)))
```

#### 413. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4838` → after: `L4700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4700) · [Before (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4838)

```diff
-           nM: (tt, rt) => {
+           Jv: (ZZ, fZ) => {
```

#### 414. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4847` → after: `L4709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4709) · [Before (L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4847)

```diff
-         if (!this.isLocal(tt)) throw new Error(`Attempted to ${rt} for a player that is not the local player`)
+         if (!this.isLocal(ZZ)) throw new Error(`Attempted to ${fZ} for a player that is not the local player`)
```

#### 415. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4850-L4851` → after: `L4712-L4713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4712-L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4712-L4713) · [Before (L4850-L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4850-L4851)

```diff
-         const rt = this.api.wZ(tt);
-         if (!rt) throw new Error(`Entity ${tt} has no replicated position`);
+         const fZ = this.api.eW(ZZ);
+         if (!fZ) throw new Error(`Entity ${ZZ} has no replicated position`);
```

#### 416. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4869` → after: `L4731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4731) · [Before (L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4869)

```diff
-         this.assertLocal(tt, "open shop"), Yt.g.Fx("showShopFromServer", {
+         this.assertLocal(ZZ, "open shop"), rZ.l.jI("showShopFromServer", {
```

#### 417. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4871` → after: `L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4733) · [Before (L4871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4871)

```diff
-           CN: Bt
+           rf: QZ
```

#### 418. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4880` → after: `L4742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4742) · [Before (L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4880)

```diff
-         Yt.g.Fx("chat", {
+         rZ.l.jI("chat", {
```

#### 419. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4889` → after: `L4751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4751) · [Before (L4889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4889)

```diff
-         return rt === Kt.ad ? void 0 : (0, vS.k)(this.api, rt)
+         return fZ === hZ.Uc ? void 0 : (0, ws.l)(this.api, fZ)
```

#### 420. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4893` → after: `L4755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4755) · [Before (L4893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4893)

```diff
-         return Bt !== Kt.ad && (0, vS.g)(this.api, Bt, rt)
+         return QZ !== hZ.Uc && (0, ws.i)(this.api, QZ, fZ)
```

#### 421. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4902` → after: `L4764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4764) · [Before (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4902)

```diff
-         if (!this.chunks.dataCleared(tt, rt, Bt)) return (0, vS.d)(this.api, tt, rt, Bt)
+         if (!this.chunks.dataCleared(ZZ, fZ, QZ)) return (0, ws.e)(this.api, ZZ, fZ, QZ)
```

#### 422. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4909-L4910` → after: `L4771-L4772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4771-L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4771-L4772) · [Before (L4909-L4910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4909-L4910)

```diff
-         if (!Object.hasOwn(Kt.kd, Bt)) throw new Error(`Unknown other-entity setting ${Bt}`);
-         const St = Kt.kd[Bt],
+         if (!Object.hasOwn(hZ.dd, QZ)) throw new Error(`Unknown other-entity setting ${QZ}`);
+         const sZ = hZ.dd[QZ],
```

#### 423. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4912-L4914` → after: `L4774-L4776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4774-L4776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4774-L4776) · [Before (L4912-L4914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4912-L4914)

```diff
-         if (Nt === Kt.ad || !this.deps.beforeWrite()) return;
-         const gt = (0, PB.d)(kt);
-         if (gt.length > 16384) throw new Error(`The other-entity setting ${Bt}'s value is over 16384 bytes`);
+         if (GZ === hZ.Uc || !this.deps.beforeWrite()) return;
+         const pZ = (0, LQ.h)(aZ);
+         if (pZ.length > 16384) throw new Error(`The other-entity setting ${QZ}'s value is over 16384 bytes`);
```

#### 424. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4929` → after: `L4791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4791) · [Before (L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4929)

```diff
-         return this.isLocal(tt) && 0 === (Kt.u.playerFlags(Bt, 0) & Kt.Hd.FreeCam) ? Kt.u.heading(Bt, 0) : null
+         return this.isLocal(ZZ) && 0 === (hZ.t.playerFlags(QZ, 0) & hZ.Bd.FreeCam) ? hZ.t.heading(QZ, 0) : null
```

#### 425. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4934` → after: `L4796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4796) · [Before (L4934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4934)

```diff
-         return Bt > 0 ? Bt : null
+         return QZ > 0 ? QZ : null
```

#### 426. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4942` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4804) · [Before (L4942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4942)

```diff
-         return null !== Bt && 0 !== (Kt.sb.armourWorn(Bt, 0) & 1 << nt.c.indexOf(rt))
+         return null !== QZ && 0 !== (hZ.sb.armourWorn(QZ, 0) & 1 << CZ.b.indexOf(fZ))
```

#### 427. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4946` → after: `L4808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4808) · [Before (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4946)

```diff
-         return rt === Kt.ad || this.api.queries.directorEntity(rt) < Kt.sb.BYTES ? null : this.api.scratchData(Kt.sb.BYTES, "the drawn DirectorEntity")
+         return fZ === hZ.Uc || this.api.queries.directorEntity(fZ) < hZ.sb.BYTES ? null : this.api.scratchData(hZ.sb.BYTES, "the drawn DirectorEntity")
```

#### 428. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4950` → after: `L4812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4812) · [Before (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4950)

```diff
-         return rt !== Kt.ad && 1 === this.api.queries.entityDrawn(rt)
+         return fZ !== hZ.Uc && 1 === this.api.queries.entityDrawn(fZ)
```

#### 429. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4953` → after: `L4815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4815) · [Before (L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4953)

```diff
-         return LN.g.ids()
+         return gG.f.ids()
```

#### 430. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4957` → after: `L4819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4819) · [Before (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4957)

```diff
-         return null !== (rt = (0, LN.j)(tt)) && void 0 !== rt ? rt : null
+         return null !== (fZ = (0, gG.g)(ZZ)) && void 0 !== fZ ? fZ : null
```

#### 431. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4960-L4963` → after: `L4822-L4825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4822-L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4822-L4825) · [Before (L4960-L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4960-L4963)

```diff
-         const tt = Kt.u.playerFlags(this.api.apiView, 0);
-         return 0 === (tt & Kt.Hd.Replay) && this.api.readDrawnPosition(this.api.localId, dN) ? {
-           onGround: 0 !== (tt & Kt.Hd.OnGround),
-           jumpHeld: 0 !== (tt & Kt.Hd.JumpHeld)
+         const ZZ = hZ.t.playerFlags(this.api.apiView, 0);
+         return 0 === (ZZ & hZ.Bd.Replay) && this.api.readDrawnPosition(this.api.localId, KG) ? {
+           onGround: 0 !== (ZZ & hZ.Bd.OnGround),
+           jumpHeld: 0 !== (ZZ & hZ.Bd.JumpHeld)
```

#### 432. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4967` → after: `L4829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4829) · [Before (L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4967)

```diff
-         return !Ak(tt = this.deps.localPhysicsType()) && tt !== yt.n.SLEEPING;
+         return !Ya(ZZ = this.deps.localPhysicsType()) && ZZ !== XZ.q.SLEEPING;
```

#### 433. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4985` → after: `L4847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4847) · [Before (L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4985)

```diff
-         const Bt = (0, lk.b)(qk.e.get("crosshairGameView"), qk.e.get("crosshairShownOverride"));
+         const QZ = (0, Ta.c)(Oa.e.get("crosshairGameView"), Oa.e.get("crosshairShownOverride"));
```

#### 434. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4990-L4992` → after: `L4852-L4854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4852-L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4852-L4854) · [Before (L4990-L4992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4990-L4992)

```diff
-           gt = 0 === (Kt.u.playerFlags(this.api.apiView, 0) & Kt.Hd.ZoomFirstPerson),
-           Lt = null !== (rt = this.tables.getClientOption("gunshotOrigin")) && void 0 !== rt ? rt : null;
-         return (0, lk.f)({
+           pZ = 0 === (hZ.t.playerFlags(this.api.apiView, 0) & hZ.Bd.ZoomFirstPerson),
+           yZ = null !== (fZ = this.tables.getClientOption("gunshotOrigin")) && void 0 !== fZ ? fZ : null;
+         return (0, Ta.h)({
```

#### 435. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4995` → after: `L4857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4857) · [Before (L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4995)

```diff
-         }, gt, (0, ek.d)(), Lt)
+         }, pZ, (0, Ra.c)(), yZ)
```

#### 436. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5015` → after: `L4877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4877) · [Before (L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5015)

```diff
-         if (this.isLocal(tt)) return 0 !== (Kt.u.playerFlags(this.api.apiView, 0) & Kt.Hd.Crouching);
+         if (this.isLocal(ZZ)) return 0 !== (hZ.t.playerFlags(this.api.apiView, 0) & hZ.Bd.Crouching);
```

#### 437. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5017` → after: `L4879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4879) · [Before (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5017)

```diff
-         return rt !== Kt.ad && 1 === this.api.queries.entityCrouching(rt)
+         return fZ !== hZ.Uc && 1 === this.api.queries.entityCrouching(fZ)
```

#### 438. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5023` → after: `L4885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4885) · [Before (L5023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5023)

```diff
-         return 0 !== (Kt.u.playerFlags(this.api.apiView, 0) & Kt.Hd.AttemptingBreak)
+         return 0 !== (hZ.t.playerFlags(this.api.apiView, 0) & hZ.Bd.AttemptingBreak)
```

#### 439. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5026` → after: `L4888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4888) · [Before (L5026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5026)

```diff
-         return this.live.iJ()
+         return this.live.RD()
```

#### 440. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5030` → after: `L4892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4892) · [Before (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5030)

```diff
-         for (let rt = 0; rt < 3; rt++) nN.origin[rt] = Kt.u.Rtt(tt, 0, rt), nN.direction[rt] = Kt.u.actionDir(tt, 0, rt);
+         for (let fZ = 0; fZ < 3; fZ++) uG.origin[fZ] = hZ.t.tZZ(ZZ, 0, fZ), uG.direction[fZ] = hZ.t.actionDir(ZZ, 0, fZ);
```

#### 441. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5046-L5047` → after: `L4908-L4909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4908-L4909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4908-L4909) · [Before (L5046-L5047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5046-L5047)

```diff
-       Ett(tt, rt, Bt, kt, St) {
-         return 1 === this.api.queries.terrainBlocked(kt, tt, rt, Bt, ZN(null !== St && void 0 !== St ? St : null))
+       iZZ(ZZ, fZ, QZ, aZ, sZ) {
+         return 1 === this.api.queries.terrainBlocked(aZ, ZZ, fZ, QZ, cG(null !== sZ && void 0 !== sZ ? sZ : null))
```

#### 442. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5065` → after: `L4927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4927) · [Before (L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5065)

```diff
-         return this.chunks.Id(tt, rt, Bt)
+         return this.chunks.ZI(ZZ, fZ, QZ)
```

#### 443. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5071` → after: `L4933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4933) · [Before (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5071)

```diff
-         return 1 === kt ? gt : gt.rate(kt)
+         return 1 === aZ ? pZ : pZ.rate(aZ)
```

#### 444. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5080` → after: `L4942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4942) · [Before (L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5080)

```diff
-             (0, kS.c)((() => {
+             (0, as.i)((() => {
```

#### 445. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5091` → after: `L4953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4953) · [Before (L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5091)

```diff
-         (0, DS.f)(tt)
+         (0, Ns.g)(ZZ)
```

#### 446. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5096-L5099` → after: `L4958-L4961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4958-L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4958-L4961) · [Before (L5096-L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5096-L5099)

```diff
-         if (!gt) return pS.d;
-         const Lt = null === Bt || void 0 === Bt ? void 0 : Bt.ut,
-           Yt = null !== (St = null === Bt || void 0 === Bt ? void 0 : Bt.maxHearDist) && void 0 !== St ? St : 15,
-           Dt = null !== (Nt = null === Bt || void 0 === Bt ? void 0 : Bt.refDistance) && void 0 !== Nt ? Nt : 3;
+         if (!pZ) return ts.c;
+         const yZ = null === QZ || void 0 === QZ ? void 0 : QZ.Hf,
+           rZ = null !== (sZ = null === QZ || void 0 === QZ ? void 0 : QZ.maxHearDist) && void 0 !== sZ ? sZ : 15,
+           NZ = null !== (GZ = null === QZ || void 0 === QZ ? void 0 : QZ.refDistance) && void 0 !== GZ ? GZ : 3;
```

#### 447. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5105` → after: `L4967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4967) · [Before (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5105)

```diff
-             if (!this.api.readPosition(tt, YN)) return pS.d;
+             if (!this.api.readPosition(ZZ, IG)) return ts.c;
```

#### 448. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5115-L5116` → after: `L4977-L4978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4977-L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4977-L4978) · [Before (L5115-L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5115-L5116)

```diff
-           if (0 === Kt.u.viewProj(tt, 0, 3) && 0 === Kt.u.viewProj(tt, 0, 7) && 0 === Kt.u.viewProj(tt, 0, 11)) return null;
-           for (let rt = 0; rt < 3; rt++) DN[rt] = Kt.u.eye(tt, 0, rt)
+           if (0 === hZ.t.viewProj(ZZ, 0, 3) && 0 === hZ.t.viewProj(ZZ, 0, 7) && 0 === hZ.t.viewProj(ZZ, 0, 11)) return null;
+           for (let fZ = 0; fZ < 3; fZ++) CG[fZ] = hZ.t.eye(ZZ, 0, fZ)
```

#### 449. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5118` → after: `L4980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4980) · [Before (L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5118)

```diff
-         return Number.isFinite(DN[0] + DN[1] + DN[2]) ? DN : null
+         return Number.isFinite(CG[0] + CG[1] + CG[2]) ? CG : null
```

#### 450. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5121` → after: `L4983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4983) · [Before (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5121)

```diff
-         if (!Number.isInteger(kt) || kt < 0 || kt > 65535) throw new Error(`Invalid block id ${kt}`);
+         if (!Number.isInteger(aZ) || aZ < 0 || aZ > 65535) throw new Error(`Invalid block id ${aZ}`);
```

#### 451. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5127` → after: `L4989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4989) · [Before (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5127)

```diff
-         if (1 === this.api.queries.wn(St, Nt, gt, kt)) {
+         if (1 === this.api.queries.DC(sZ, GZ, pZ, aZ)) {
```

#### 452. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5136` → after: `L4998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4998) · [Before (L5136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5136)

```diff
-         return (0, zk.d)(qk.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, tt)
+         return (0, Fa.f)(Oa.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, ZZ)
```

#### 453. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5159` → after: `L5021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5021) · [Before (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5159)

```diff
-                 look: Kt.$b.FlatOnTop,
+                 look: hZ.Sb.FlatOnTop,
```

#### 454. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5162` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5024) · [Before (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5162)

```diff
-                 look: Kt.$b.FlatOpaque,
+                 look: hZ.Sb.FlatOpaque,
```

#### 455. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5165` → after: `L5027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5027) · [Before (L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5165)

```diff
-                 look: Kt.$b.Flat,
+                 look: hZ.Sb.Flat,
```

#### 456. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5170` → after: `L5032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5032) · [Before (L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5170)

```diff
-                 look: Kt.$b.Chevrons, colour: [...rS(tt.colour), tt.alpha]
+                 look: hZ.Sb.Chevrons, colour: [...fs(ZZ.colour), ZZ.alpha]
```

#### 457. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5174` → after: `L5036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5036) · [Before (L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5174)

```diff
-                 look: Kt.$b.FurnaceFire, colour: [1, 1, 1, 1]
+                 look: hZ.Sb.FurnaceFire, colour: [1, 1, 1, 1]
```

#### 458. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5186` → after: `L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5048) · [Before (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5186)

```diff
-             const rt = null !== (Lt = tt.uvs) && void 0 !== Lt ? Lt : [];
+             const fZ = null !== (yZ = ZZ.uvs) && void 0 !== yZ ? yZ : [];
```

#### 459. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5189` → after: `L5051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5051) · [Before (L5189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5189)

```diff
-               gt.setFloat32(4 * (3 * Bt + tt), null !== (Yt = rt[tt]) && void 0 !== Yt ? Yt : 0, !0)
+               pZ.setFloat32(4 * (3 * QZ + ZZ), null !== (rZ = fZ[ZZ]) && void 0 !== rZ ? rZ : 0, !0)
```

#### 460. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5194-L5195` → after: `L5056-L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5056-L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5056-L5057) · [Before (L5194-L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5194-L5195)

```diff
-         }(tt, (0, rk.l)(rt));
-         return (0, Kt.Ke)(St, 0, kt, Nt, gt, Bt, Lt, tt.indices.length, Yt) && this.liveMeshes.add(kt), kt
+         }(ZZ, (0, Qa.i)(fZ));
+         return (0, hZ.Ie)(sZ, 0, aZ, GZ, pZ, QZ, yZ, ZZ.indices.length, rZ) && this.liveMeshes.add(aZ), aZ
```

#### 461. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5202-L5204` → after: `L5064-L5066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5064-L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5064-L5066) · [Before (L5202-L5204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5202-L5204)

```diff
-         rt.anchor && (St |= Kt.cc.Anchor, UN[0] = rt.anchor[0], UN[1] = rt.anchor[1], UN[2] = rt.anchor[2]), void 0 !== rt.visible && (St |= Kt.cc.Visible), rt.uvOffset && (St |= Kt.cc.UvOffset, MN[0] = rt.uvOffset[0], MN[1] = rt.uvOffset[1]);
-         const Nt = null !== (Bt = rt.visibility) && void 0 !== Bt ? Bt : 1;
-         void 0 !== rt.visibility && (St |= Kt.cc.Visibility), rt.scale && (St |= Kt.cc.Scale, iN[0] = rt.scale[0], iN[1] = rt.scale[1], iN[2] = rt.scale[2]), 0 !== St && (0, Kt.Ne)(kt, 0, tt, St, rt.visible ? 1 : 0, UN, MN, Nt, iN)
+         fZ.anchor && (sZ |= hZ.Tb.Anchor, qG[0] = fZ.anchor[0], qG[1] = fZ.anchor[1], qG[2] = fZ.anchor[2]), void 0 !== fZ.visible && (sZ |= hZ.Tb.Visible), fZ.uvOffset && (sZ |= hZ.Tb.UvOffset, zG[0] = fZ.uvOffset[0], zG[1] = fZ.uvOffset[1]);
+         const GZ = null !== (QZ = fZ.visibility) && void 0 !== QZ ? QZ : 1;
+         void 0 !== fZ.visibility && (sZ |= hZ.Tb.Visibility), fZ.scale && (sZ |= hZ.Tb.Scale, hG[0] = fZ.scale[0], hG[1] = fZ.scale[1], hG[2] = fZ.scale[2]), 0 !== sZ && (0, hZ.Ne)(aZ, 0, ZZ, sZ, fZ.visible ? 1 : 0, qG, zG, GZ, hG)
```

#### 462. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5263` → after: `L5125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5125) · [Before (L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5263)

```diff
-         const rt = `${tt.colour} ${tt.alpha}`;
+         const fZ = `${ZZ.colour} ${ZZ.alpha}`;
```

#### 463. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5299` → after: `L5161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5161) · [Before (L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5299)

```diff
-         const Bt = 4 * Math.max(0, Math.min(rt, rk.i));
+         const QZ = 4 * Math.max(0, Math.min(fZ, Qa.f));
```

#### 464. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5310` → after: `L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5172) · [Before (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5310)

```diff
-         for (; Bt < tt.length && (0, Kt.We)(rt, 0, tt[Bt]);) Bt++;
+         for (; QZ < ZZ.length && (0, hZ.Se)(fZ, 0, ZZ[QZ]);) QZ++;
```

#### 465. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5314` → after: `L5176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5176) · [Before (L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5314)

```diff
-           (kt ? (0, Kt.Rf)(rt, 0, kt.width, kt.alpha, 1, kt.endAtSolidFace ? 1 : 0) : (0, Kt.Rf)(rt, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
+           (aZ ? (0, hZ.$f)(fZ, 0, aZ.width, aZ.alpha, 1, aZ.endAtSolidFace ? 1 : 0) : (0, hZ.$f)(fZ, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
```

#### 466. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5317` → after: `L5179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5179) · [Before (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5317)

```diff
-         void 0 !== St && (0, Kt.Of)(rt, 0, null !== St && void 0 !== St ? St : 0, null === St ? 1 : 0) && (this.pendingFar = void 0);
+         void 0 !== sZ && (0, hZ.Wf)(fZ, 0, null !== sZ && void 0 !== sZ ? sZ : 0, null === sZ ? 1 : 0) && (this.pendingFar = void 0);
```

#### 467. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5319` → after: `L5181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5181) · [Before (L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5319)

```diff
-         void 0 !== Nt && (0, Kt.ue)(rt, 0, Nt.direction, Nt.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, Kt.Wf)(rt, 0, this.pendingLava) && (this.lavaOwed = !1)
+         void 0 !== GZ && (0, hZ.qe)(fZ, 0, GZ.direction, GZ.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, hZ.fg)(fZ, 0, this.pendingLava) && (this.lavaOwed = !1)
```

#### 468. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5324` → after: `L5186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5186) · [Before (L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5324)

```diff
-         Bt && kt !== Kt.ad && (0, Kt.bg)(Bt, 0, kt, rt)
+         QZ && aZ !== hZ.Uc && (0, hZ.kg)(QZ, 0, aZ, fZ)
```

#### 469. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5329` → after: `L5191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5191) · [Before (L5329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5329)

```diff
-         Bt && kt !== Kt.ad && XN(Bt, kt, rt)
+         QZ && aZ !== hZ.Uc && bG(QZ, aZ, fZ)
```

#### 470. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5345` → after: `L5207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5207) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5345)

```diff
-         return rt !== Kt.ad && 1 === this.api.queries.entityInteractable(rt)
+         return fZ !== hZ.Uc && 1 === this.api.queries.entityInteractable(fZ)
```

#### 471. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5358` → after: `L5220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5220) · [Before (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5358)

```diff
-           return null !== tt && void 0 !== tt ? tt : null
+           return null !== ZZ && void 0 !== ZZ ? ZZ : null
```

#### 472. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5365` → after: `L5227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5227) · [Before (L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5365)

```diff
-         return xN[0] = Kt.u.eye(tt, 0, 0), xN[1] = Kt.u.eye(tt, 0, 1), xN[2] = Kt.u.eye(tt, 0, 2), xN
+         return vG[0] = hZ.t.eye(ZZ, 0, 0), vG[1] = hZ.t.eye(ZZ, 0, 1), vG[2] = hZ.t.eye(ZZ, 0, 2), vG
```

#### 473. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5368` → after: `L5230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5230) · [Before (L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5368)

```diff
-         return Kt.u.cameraFar(this.api.apiView, 0)
+         return hZ.t.cameraFar(this.api.apiView, 0)
```

#### 474. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5381` → after: `L5243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5243) · [Before (L5381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5381)

```diff
-         this.pendingTurn = rt && !(0, Kt.ue)(rt, 0, tt.direction, tt.ms) ? tt : void 0
+         this.pendingTurn = fZ && !(0, hZ.qe)(fZ, 0, ZZ.direction, ZZ.ms) ? ZZ : void 0
```

#### 475. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5386` → after: `L5248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5248) · [Before (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5386)

```diff
-         rt && Bt !== Kt.ad && (0, Kt.ve)(rt, 0, Bt)
+         fZ && QZ !== hZ.Uc && (0, hZ.te)(fZ, 0, QZ)
```

#### 476. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5391-L5393` → after: `L5253-L5255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5253-L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5253-L5255) · [Before (L5391-L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5391-L5393)

```diff
-         return null !== Bt && NN(Bt, 0, gN.e.Chat, (0, PB.d)((0, gN.m)({
-           Lx: tt,
-           Yx: rt
+         return null !== QZ && rG(QZ, 0, NG.b.Chat, (0, LQ.h)((0, NG.m)({
+           hg: ZZ,
+           og: fZ
```

#### 477. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5405` → after: `L5267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5267) · [Before (L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5405)

```diff
-           Lt = St.Id(tt, rt, Bt),
+           yZ = sZ.ZI(ZZ, fZ, QZ),
```

#### 478. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5408-L5409` → after: `L5270-L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5270-L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5270-L5271) · [Before (L5408-L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5408-L5409)

```diff
-           const [kt, Nt, Dt] = [tt - Yt.x, rt - Yt.y, Bt - Yt.z], dt = fN[St.Id(kt, Nt, Dt)], xt = null === dt || void 0 === dt ? void 0 : dt.positions.some((tt => tt.id === Lt && tt.x === Yt.x && tt.y === Yt.y && tt.z === Yt.z));
-           for (const tt of (xt && dt ? dt : Yt.main).positions) St.Id(kt + tt.x, Nt + tt.y, Dt + tt.z) === tt.id && gt(kt + tt.x, Nt + tt.y, Dt + tt.z, 0, tt.id)
+           const [aZ, GZ, NZ] = [ZZ - rZ.x, fZ - rZ.y, QZ - rZ.z], gZ = nG[sZ.ZI(aZ, GZ, NZ)], IZ = null === gZ || void 0 === gZ ? void 0 : gZ.positions.some((ZZ => ZZ.id === yZ && ZZ.x === rZ.x && ZZ.y === rZ.y && ZZ.z === rZ.z));
+           for (const ZZ of (IZ && gZ ? gZ : rZ.main).positions) sZ.ZI(aZ + ZZ.x, GZ + ZZ.y, NZ + ZZ.z) === ZZ.id && pZ(aZ + ZZ.x, GZ + ZZ.y, NZ + ZZ.z, 0, ZZ.id)
```

#### 479. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5415` → after: `L5277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5277) · [Before (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5415)

```diff
-             gt(kt, Nt, Lt, xt.id, St.Id(kt, Nt, Lt))
+             pZ(aZ, GZ, yZ, IZ.id, sZ.ZI(aZ, GZ, yZ))
```

#### 480. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5419` → after: `L5281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5281) · [Before (L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5419)

```diff
-           let Yt = St.Id(tt, rt + 1, Bt);
+           let rZ = sZ.ZI(ZZ, fZ + 1, QZ);
```

#### 481. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5431` → after: `L5293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5293) · [Before (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5431)

```diff
-         return 0 !== St && 0 !== Nt && kt.blockRootId(tt) === kt.blockRootId(rt) ? gt && Bt !== Nt ? Nt : void 0 : 0 === Nt || !gt && 0 !== Bt ? gt ? 0 : void 0 : Nt
+         return 0 !== sZ && 0 !== GZ && aZ.blockRootId(ZZ) === aZ.blockRootId(fZ) ? pZ && QZ !== GZ ? GZ : void 0 : 0 === GZ || !pZ && 0 !== QZ ? pZ ? 0 : void 0 : GZ
```

#### 482. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5434` → after: `L5296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5296) · [Before (L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5434)

```diff
-     const wN = Kt.pc + Kt.rc * Kt.yc.BYTES,
+     const WG = hZ.ec + hZ.hc * hZ.oc.BYTES,
```

#### 483. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5439-L5440` → after: `L5301-L5302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5301-L5302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5301-L5302) · [Before (L5439-L5440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5439-L5440)

```diff
-         yx: 0,
-         mY: null,
+         pI: 0,
+         jN: null,
```

#### 484. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5444` → after: `L5306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5306) · [Before (L5444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5444)

```diff
-         get: () => () => Kt.id
+         get: () => () => hZ.ad
```

#### 485. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5456` → after: `L5318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5318) · [Before (L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5456)

```diff
-         this.deps = tt, this.dk = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Kt.rc), this.ids = new Uint16Array(Kt.rc), this.amounts = new Uint16Array(Kt.rc), this.attrRead = new Float64Array(Kt.rc).fill(-1 … [truncated]
+         this.deps = ZZ, this.Ds = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(hZ.hc), this.ids = new Uint16Array(hZ.hc), this.amounts = new Uint16Array(hZ.hc), this.attrRead = new Float64Array(hZ.hc).fill(-1 … [truncated]
```

#### 486. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5472` → after: `L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5334) · [Before (L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5472)

```diff
-         return Number.isInteger(tt) && tt >= 0 && tt < this.len && 0 !== this.ids[tt] && null !== (rt = this.facades[tt]) && void 0 !== rt ? rt : null
+         return Number.isInteger(ZZ) && ZZ >= 0 && ZZ < this.len && 0 !== this.ids[ZZ] && null !== (fZ = this.facades[ZZ]) && void 0 !== fZ ? fZ : null
```

#### 487. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5479` → after: `L5341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5341) · [Before (L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5479)

```diff
-         for (let rt = 0; rt < Math.min(Kt.qd, this.len); rt++) tt.push(this.slot(rt));
+         for (let fZ = 0; fZ < Math.min(hZ.kd, this.len); fZ++) ZZ.push(this.slot(fZ));
```

#### 488. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5484` → after: `L5346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5346) · [Before (L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5484)

```diff
-         for (let rt = 0; rt < Math.min(Kt.qd - Kt.i, this.len); rt++) 0 === this.ids[rt] && tt++;
+         for (let fZ = 0; fZ < Math.min(hZ.kd - hZ.g, this.len); fZ++) 0 === this.ids[fZ] && ZZ++;
```

#### 489. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5489` → after: `L5351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5351) · [Before (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5489)

```diff
-         for (let kt = 0; kt < Math.min(Kt.qd, this.len); kt++) {
+         for (let aZ = 0; aZ < Math.min(hZ.kd, this.len); aZ++) {
```

#### 490. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5492` → after: `L5354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5354) · [Before (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5492)

```diff
-           if ((null === St || void 0 === St ? void 0 : St.name) === tt) rt += null !== (Bt = St.amount) && void 0 !== Bt ? Bt : 1
+           if ((null === sZ || void 0 === sZ ? void 0 : sZ.name) === ZZ) fZ += null !== (QZ = sZ.amount) && void 0 !== QZ ? QZ : 1
```

#### 491. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5498` → after: `L5360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5360) · [Before (L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5498)

```diff
-         return null !== (rt = this.instances[tt]) && void 0 !== rt ? rt : 0
+         return null !== (fZ = this.instances[ZZ]) && void 0 !== fZ ? fZ : 0
```

#### 492. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5519` → after: `L5381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5381) · [Before (L5519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5519)

```diff
-         this.dk[0] = tt, this.dk[1] = rt, this.dk[2] = Bt, this.version++
+         this.Ds[0] = ZZ, this.Ds[1] = fZ, this.Ds[2] = QZ, this.version++
```

#### 493. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5523-L5525` → after: `L5385-L5387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5385-L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5385-L5387) · [Before (L5523-L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5523-L5525)

```diff
-           rt = Kt.u.inventoryViewPtr(tt, 0),
-           Bt = Kt.u.inventoryVersion(tt, 0),
-           kt = Kt.u.selectedSlot(tt, 0);
+           fZ = hZ.t.inventoryViewPtr(ZZ, 0),
+           QZ = hZ.t.inventoryVersion(ZZ, 0),
+           aZ = hZ.t.selectedSlot(ZZ, 0);
```

#### 494. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5527` → after: `L5389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5389) · [Before (L5527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5527)

```diff
-         const St = Kt.u.slotIcon(tt, 0);
+         const sZ = hZ.t.slotIcon(ZZ, 0);
```

#### 495. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5531` → after: `L5393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5393) · [Before (L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5531)

```diff
-           gt = Nt ? Math.min(Nt.getUint32(0, !0), Kt.rc) : 0;
+           pZ = GZ ? Math.min(GZ.getUint32(0, !0), hZ.hc) : 0;
```

#### 496. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5534-L5536` → after: `L5396-L5398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5396-L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5396-L5398) · [Before (L5534-L5536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5534-L5536)

```diff
-         for (let Yt = 0; Yt < Kt.rc; Yt++) {
-           const tt = Kt.pc + Yt * Kt.yc.BYTES,
-             rt = null !== Nt && Yt < gt ? Kt.yc.item(Nt, tt) : 0;
+         for (let rZ = 0; rZ < hZ.hc; rZ++) {
+           const ZZ = hZ.ec + rZ * hZ.oc.BYTES,
+             fZ = null !== GZ && rZ < pZ ? hZ.oc.item(GZ, ZZ) : 0;
```

#### 497. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5541-L5542` → after: `L5403-L5404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5403-L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5403-L5404) · [Before (L5541-L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5541-L5542)

```diff
-           const Bt = Kt.yc.amount(Nt, tt),
-             kt = Kt.yc.attrVersion(Nt, tt);
+           const QZ = hZ.oc.amount(GZ, ZZ),
+             aZ = hZ.oc.attrVersion(GZ, ZZ);
```

#### 498. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5604` → after: `L5466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5466) · [Before (L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5604)

```diff
-           Lt = gt === Kt.id ? Kt.Lb : null !== (St = null === (Nt = this.extras()) || void 0 === Nt ? void 0 : Nt[1]) && void 0 !== St ? St : Kt.Lb;
+           yZ = pZ === hZ.ad ? hZ.Lb : null !== (sZ = null === (GZ = this.extras()) || void 0 === GZ ? void 0 : GZ[1]) && void 0 !== sZ ? sZ : hZ.Lb;
```

#### 499. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5632` → after: `L5494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5494) · [Before (L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5632)

```diff
-         const Lt = Nt === Kt.id ? null : this.extras();
+         const yZ = GZ === hZ.ad ? null : this.extras();
```

#### 500. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5636-L5637` → after: `L5498-L5499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5498-L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5498-L5499) · [Before (L5636-L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5636-L5637)

```diff
-             yx: tt,
-             mY: rt === Kt.Lb ? null : rt,
+             pI: ZZ,
+             jN: fZ === hZ.Lb ? null : fZ,
```

#### 501. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5660` → after: `L5522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5522) · [Before (L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5660)

```diff
-           if (gt.length > 1024) return Nt(new Error(`The crafting station ${tt}'s name is over 1024 bytes`)), null;
+           if (pZ.length > 1024) return GZ(new Error(`The crafting station ${ZZ}'s name is over 1024 bytes`)), null;
```

#### 502. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5666-L5667` → after: `L5528-L5529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5528-L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5528-L5529) · [Before (L5666-L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5666-L5667)

```diff
-           Yt = St.queries.craftingView(null !== (kt = null === gt || void 0 === gt ? void 0 : gt.length) && void 0 !== kt ? kt : 0, Lt ? rt : 0, Lt ? Bt : 0);
-         return Yt < Kt.kb.BYTES ? (St.reportCorruption(`crafting_view's answer of ${Yt} bytes`), null) : St.memoryData(St.scratch(), Yt, 1, "crafting_view's answer")
+           rZ = sZ.queries.craftingView(null !== (aZ = null === pZ || void 0 === pZ ? void 0 : pZ.length) && void 0 !== aZ ? aZ : 0, yZ ? fZ : 0, yZ ? QZ : 0);
+         return rZ < hZ.ib.BYTES ? (sZ.reportCorruption(`crafting_view's answer of ${rZ} bytes`), null) : sZ.memoryData(sZ.scratch(), rZ, 1, "crafting_view's answer")
```

#### 503. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5680-L5681` → after: `L5542-L5543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5542-L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5542-L5543) · [Before (L5680-L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5680-L5681)

```diff
-         if (tt === Kt.hd)(0, SN.c)();
-         else if (tt !== Kt.id) {
+         if (ZZ === hZ._c)(0, yG.e)();
+         else if (ZZ !== hZ.ad) {
```

#### 504. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5684-L5685` → after: `L5546-L5547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5546-L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5546-L5547) · [Before (L5684-L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5684-L5685)

```diff
-             return (0, SN.c)(), (0, Kt.ng)(tt, rt, Bt)
-           }(rt, 0, tt) || this.deps.onError(new Error(`Sync op ${tt}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
+             return (0, yG.e)(), (0, hZ.vg)(ZZ, fZ, QZ)
+           }(fZ, 0, ZZ) || this.deps.onError(new Error(`Sync op ${ZZ}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
```

#### 505. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5687` → after: `L5549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5549) · [Before (L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5687)

```diff
-         return this.stopped || this.refresh(), tt !== Kt.id
+         return this.stopped || this.refresh(), ZZ !== hZ.ad
```

#### 506. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5694` → after: `L5556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5556) · [Before (L5694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5694)

```diff
-       CN = 1.2 * TB.h.NM,
+       kG = 1.2 * kQ.h.uv,
```

#### 507. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5702` → after: `L5564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5564) · [Before (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5702)

```diff
-       return rt || (JN.size >= 64 && JN.clear(), rt = VN.encode(`{"emitRate":${tt}}`), JN.set(tt, rt)), rt
+       return fZ || (OG.size >= 64 && OG.clear(), fZ = VG.encode(`{"emitRate":${ZZ}}`), OG.set(ZZ, fZ)), fZ
```

#### 508. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5706` → after: `L5568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5568) · [Before (L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5706)

```diff
-       return Number.isFinite(tt) && tt > 0 ? tt : 0
+       return Number.isFinite(ZZ) && ZZ > 0 ? ZZ : 0
```

#### 509. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5722` → after: `L5584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5584) · [Before (L5722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5722)

```diff
-       return tt.length > Kt.Dd.MaxOpts ? (Bt(new Error(`${rt}'s particle opts are over ${Kt.Dd.MaxOpts} bytes of JSON`)), null) : tt
+       return ZZ.length > hZ.yd.MaxOpts ? (QZ(new Error(`${fZ}'s particle opts are over ${hZ.yd.MaxOpts} bytes of JSON`)), null) : ZZ
```

#### 510. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5747-L5748` → after: `L5609-L5610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5609-L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5609-L5610) · [Before (L5747-L5748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5747-L5748)

```diff
-           St = null !== (Bt = rt.half) && void 0 !== Bt ? Bt : aN;
-         if (!kt || this.live >= Kt.Dd.MaxLiveKeys || this.nextKey > Kt.Dd.MaxKey || !zN(rt.pos, St)) return eN;
+           sZ = null !== (QZ = fZ.half) && void 0 !== QZ ? QZ : PG;
+         if (!aZ || this.live >= hZ.yd.MaxLiveKeys || this.nextKey > hZ.yd.MaxKey || !RG(fZ.pos, sZ)) return xG;
```

#### 511. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5762-L5764` → after: `L5624-L5626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5624-L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5624-L5626) · [Before (L5762-L5764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5762-L5764)

```diff
-               gravity: null !== (rt = tt.gravity) && void 0 !== rt ? rt : aN,
-               dir1: null !== (Bt = tt.dir1) && void 0 !== Bt ? Bt : pN,
-               dir2: null !== (kt = tt.dir2) && void 0 !== kt ? kt : pN,
+               gravity: null !== (fZ = ZZ.gravity) && void 0 !== fZ ? fZ : PG,
+               dir1: null !== (QZ = ZZ.dir1) && void 0 !== QZ ? QZ : HG,
+               dir2: null !== (aZ = ZZ.dir2) && void 0 !== aZ ? aZ : HG,
```

#### 512. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5771-L5772` → after: `L5633-L5634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5633-L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5633-L5634) · [Before (L5771-L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5771-L5772)

```diff
-           Lt = tt.isLocal ? Kt.Dd.Local : 0;
-         return gt && (0, Kt.if)(kt, 0, Nt, 0, Kt.Dd.PresetNone, Lt, TN, uN, gt) ? (this.nextKey++, this.live++, this.started = !0, new vN(this, this.session, Nt, tt, St)) : eN
+           yZ = ZZ.isLocal ? hZ.yd.Local : 0;
+         return pZ && (0, hZ.mf)(aZ, 0, GZ, 0, hZ.yd.PresetNone, yZ, DG, YG, pZ) ? (this.nextKey++, this.live++, this.started = !0, new jG(this, this.session, GZ, ZZ, sZ)) : xG
```

#### 513. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5784` → after: `L5646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5646) · [Before (L5784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5784)

```diff
-         St && (0, Kt.ff)(rt, 0, 0, Kt.Dd.PresetNone, Kt.Dd.HasBox, 0, TN, uN, St)
+         sZ && (0, hZ.if)(fZ, 0, 0, hZ.yd.PresetNone, hZ.yd.HasBox, 0, DG, YG, sZ)
```

#### 514. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5788-L5789` → after: `L5650-L5651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5650-L5651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5650-L5651) · [Before (L5788-L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5788-L5789)

```diff
-           St = Math.min(Math.floor(Bt), Kt.Dd.MaxBurst);
-         if (!kt || !Object.hasOwn(Kt.fc, tt) || !(St > 0)) return;
+           sZ = Math.min(Math.floor(QZ), hZ.yd.MaxBurst);
+         if (!aZ || !Object.hasOwn(hZ.Xb, ZZ) || !(sZ > 0)) return;
```

#### 515. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5792` → after: `L5654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5654) · [Before (L5792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5792)

```diff
-         Number.isFinite(TN[0] + TN[1] + TN[2]) && (0, Kt.ff)(kt, 0, 0, Kt.fc[tt], Kt.Dd.HasBox, St, TN, uN, sN)
+         Number.isFinite(DG[0] + DG[1] + DG[2]) && (0, hZ.if)(aZ, 0, 0, hZ.Xb[ZZ], hZ.yd.HasBox, sZ, DG, YG, UG)
```

#### 516. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5797` → after: `L5659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5659) · [Before (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5797)

```diff
-         return this.started = !1, this.nextKey = 1, this.live = 0, !tt || (0, Kt.jf)(tt, 0)
+         return this.started = !1, this.nextKey = 1, this.live = 0, !ZZ || (0, hZ.qf)(ZZ, 0)
```

#### 517. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5807` → after: `L5669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5669) · [Before (L5807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5807)

```diff
-         Bt && (0, Kt.lf)(Bt, 0, rt) && this.live--
+         QZ && (0, hZ.rf)(QZ, 0, fZ) && this.live--
```

#### 518. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5824` → after: `L5686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5686) · [Before (L5824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5824)

```diff
-           zN(tt, this.half) && (0, Kt.mf)(Bt, 0, this.key, Kt.Dd.HasBox, TN, uN, sN)
+           RG(ZZ, this.half) && (0, hZ.sf)(QZ, 0, this.key, hZ.yd.HasBox, DG, YG, UG)
```

#### 519. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5830` → after: `L5692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5692) · [Before (L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5830)

```diff
-         rt && Bt !== this.rate && (0, Kt.mf)(rt, 0, this.key, 0, aN, aN, AN(Bt)) && (this.rate = Bt, this.emitted ||= Bt > 0)
+         fZ && QZ !== this.rate && (0, hZ.sf)(fZ, 0, this.key, 0, PG, PG, FG(QZ)) && (this.rate = QZ, this.emitted ||= QZ > 0)
```

#### 520. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5834-L5835` → after: `L5696-L5697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5696-L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5696-L5697) · [Before (L5834-L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5834-L5835)

```diff
-           Bt = Math.min(Math.floor(tt), Kt.Dd.MaxBurst);
-         rt && Bt > 0 && (0, Kt.ff)(rt, 0, this.key, Kt.Dd.PresetNone, 0, Bt, aN, aN, sN) && (this.emitted = !0)
+           QZ = Math.min(Math.floor(ZZ), hZ.yd.MaxBurst);
+         fZ && QZ > 0 && (0, hZ.if)(fZ, 0, this.key, hZ.yd.PresetNone, 0, QZ, PG, PG, UG) && (this.emitted = !0)
```

#### 521. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5839` → after: `L5701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5701) · [Before (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5839)

```diff
-           St = Math.min(Math.floor(Bt), Kt.Dd.MaxPoints, Math.floor(rt.length / 4));
+           sZ = Math.min(Math.floor(QZ), hZ.yd.MaxPoints, Math.floor(fZ.length / 4));
```

#### 522. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5841-L5842` → after: `L5703-L5704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5703-L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5703-L5704) · [Before (L5841-L5842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5841-L5842)

```diff
-         const Nt = new Uint8Array(rt.buffer, rt.byteOffset, St * Kt.Dd.PointBytes);
-         (0, Kt.hf)(kt, 0, this.key, St, tt, Nt) && (this.emitted = !0)
+         const GZ = new Uint8Array(fZ.buffer, fZ.byteOffset, sZ * hZ.yd.PointBytes);
+         (0, hZ.kf)(aZ, 0, this.key, sZ, ZZ, GZ) && (this.emitted = !0)
```

#### 523. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5851` → after: `L5713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5713) · [Before (L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5851)

```diff
-         (0, Kt.mf)(Bt, 0, this.key, 0, aN, aN, kt)
+         (0, hZ.sf)(QZ, 0, this.key, 0, PG, PG, aZ)
```

#### 524. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5855` → after: `L5717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5717) · [Before (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5855)

```diff
-         this.stopped = !0, tt && (this.emitted ? (this.rate > 0 && (0, Kt.mf)(tt, 0, this.key, 0, aN, aN, AN(0)), setTimeout((() => {
+         this.stopped = !0, ZZ && (this.emitted ? (this.rate > 0 && (0, hZ.sf)(ZZ, 0, this.key, 0, PG, PG, FG(0)), setTimeout((() => {
```

#### 525. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5869` → after: `L5731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5731) · [Before (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5869)

```diff
-     const IN = Mt.h,
+     const BG = vZ.m,
```

#### 526. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5880` → after: `L5742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5742) · [Before (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5880)

```diff
-         if (tt !== Kt.ad && !jt(kt[Nt])) {
+         if (ZZ !== hZ.Uc && !WZ(aZ[GZ])) {
```

#### 527. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5895` → after: `L5757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5757) · [Before (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5895)

```diff
-       return tt.length >= rt ? tt : new Int32Array(Math.max(rt, 2 * tt.length))
+       return ZZ.length >= fZ ? ZZ : new Int32Array(Math.max(fZ, 2 * ZZ.length))
```

#### 528. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5907-L5909` → after: `L5769-L5771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5769-L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5769-L5771) · [Before (L5907-L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5907-L5909)

```diff
-         for (let tt = 0; tt + Kt.Vb.BYTES <= Lt;) {
-           const rt = Kt.Vb.len(Yt, tt);
-           kt(Kt.Vb.serverId(Yt, tt), rg(Yt, tt, rt)), tt += Kt.Vb.BYTES + (0, Wt.Le)(rt)
+         for (let ZZ = 0; ZZ + hZ.Ob.BYTES <= yZ;) {
+           const fZ = hZ.Ob.len(rZ, ZZ);
+           aZ(hZ.Ob.serverId(rZ, ZZ), sp(rZ, ZZ, fZ)), ZZ += hZ.Ob.BYTES + (0, qZ.Le)(fZ)
```

#### 529. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5917` → after: `L5779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5779) · [Before (L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5917)

```diff
-       const gt = Kt.Vb.kind(tt, rt),
+       const pZ = hZ.Ob.kind(ZZ, fZ),
```

#### 530. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5920-L5924` → after: `L5782-L5786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5782-L5786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5782-L5786) · [Before (L5920-L5924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5920-L5924)

```diff
-       const Yt = Kt.Vb.variation(tt, rt),
-         Dt = Kt.Vb.pose(tt, rt),
-         dt = Kt.Vb.meta(tt, rt),
-         xt = Kt.Vb.mesh(tt, rt),
-         nt = 0 !== (Kt.Vb.flags(tt, rt) & Kt.Sb.HasOpts),
+       const rZ = hZ.Ob.variation(ZZ, fZ),
+         NZ = hZ.Ob.pose(ZZ, fZ),
+         gZ = hZ.Ob.meta(ZZ, fZ),
+         IZ = hZ.Ob.mesh(ZZ, fZ),
+         CZ = 0 !== (hZ.Ob.flags(ZZ, fZ) & hZ.Nb.HasOpts),
```

#### 531. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5928-L5932` → after: `L5790-L5794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5790-L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5790-L5794) · [Before (L5928-L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5928-L5932)

```diff
-         variation: Yt === Kt.gd ? void 0 : null !== (kt = null !== (St = null === Ut || void 0 === Ut ? void 0 : Ut[Yt]) && void 0 !== St ? St : null === Ut || void 0 === Ut ? void 0 : Ut[0]) && void 0 !== kt ? kt : "default",
-         pose: Dt === Kt.mc ? void 0 : null !== (Nt = Kt.Hb[Dt]) && void 0 !== Nt ? Nt : Kt.Hb[0],
-         metaInfo: dt === Kt.mc ? void 0 : Kt.Rc[dt],
-         meshKind: xt === Kt.mc ? void 0 : Kt.Pc[xt],
-         meshOpts: nt ? GN.decode(new Uint8Array(tt.buffer, tt.byteOffset + rt + Kt.Vb.BYTES, Bt)) : void 0
+         variation: rZ === hZ.Yc ? void 0 : null !== (aZ = null !== (sZ = null === KZ || void 0 === KZ ? void 0 : KZ[rZ]) && void 0 !== sZ ? sZ : null === KZ || void 0 === KZ ? void 0 : KZ[0]) && void 0 !== aZ ? aZ : "default",
+         pose: NZ === hZ.bc ? void 0 : null !== (GZ = hZ.Eb[NZ]) && void 0 !== GZ ? GZ : hZ.Eb[0],
+         metaInfo: gZ === hZ.bc ? void 0 : hZ.Lc[gZ],
+         meshKind: IZ === hZ.bc ? void 0 : hZ.Ic[IZ],
+         meshOpts: CZ ? Zp.decode(new Uint8Array(ZZ.buffer, ZZ.byteOffset + fZ + hZ.Ob.BYTES, QZ)) : void 0
```

#### 532. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5945` → after: `L5807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5807) · [Before (L5945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5945)

```diff
-         this.wanted = rt ? this.wanted | tt : this.wanted & ~tt;
+         this.wanted = fZ ? this.wanted | ZZ : this.wanted & ~ZZ;
```

#### 533. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5949` → after: `L5811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5811) · [Before (L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5949)

```diff
-         null !== kt ? (0, Kt.rg)(kt, 0, Bt ? 1 : 0) ? (this.held = Bt, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
+         null !== aZ ? (0, hZ.Bg)(aZ, 0, QZ ? 1 : 0) ? (this.held = QZ, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
```

#### 534. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5958` → after: `L5820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5820) · [Before (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5958)

```diff
-         return this.complete || this.fill(), null !== (rt = this.entries.get("string" === typeof tt ? tt : String(tt))) && void 0 !== rt ? rt : null
+         return this.complete || this.fill(), null !== (fZ = this.entries.get("string" === typeof ZZ ? ZZ : String(ZZ))) && void 0 !== fZ ? fZ : null
```

#### 535. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6017` → after: `L5879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5879) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6017)

```diff
-     var gg = Bt(8095);
+     var Np = QZ(8385);
```

#### 536. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6020-L6021` → after: `L5882-L5883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5882-L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5882-L5883) · [Before (L6020-L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6020-L6021)

```diff
-       if ("message" !== tt.type || tt.Lx !== gg.Pc.NewClientOptions || tt.payloadKind !== Wt.oc.Msgpack) return null;
-       const rt = (0, PB.c)(tt.payload);
+       if ("message" !== ZZ.type || ZZ.hg !== Np.Nc.NewClientOptions || ZZ.payloadKind !== qZ.Rc.Msgpack) return null;
+       const fZ = (0, LQ.d)(ZZ.payload);
```
