# Changed — Bundle Modifications Report (Part 072 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `72 / 85` (**413** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 071](part-071.md) · [Part 073 →](part-073.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1354 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 742. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7929` → after: `L7971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7971) · [Before (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7929)

```diff
-           const mm = new DataView(this.deps.buffer(), Am, xm * lm.Ic);
+           const mm = new DataView(this.deps.buffer(), Om, Xm * Dm.vc);
```

#### 743. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7931` → after: `L7973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7973) · [Before (L7931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7931)

```diff
-             const Um = Hm * lm.Ic,
+             const Qm = xm * Dm.vc,
```

#### 744. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7934-L7937` → after: `L7976-L7979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7976-L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7976-L7979) · [Before (L7934-L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7934-L7937)

```diff
-               Rb: mm.getUint32(Um + lm.Uc, !0),
-               position: [dm(lm.Qc), dm(lm.Qc + 8), dm(lm.Qc + 16)],
-               direction: [dm(lm.Lc), dm(lm.Lc + 8), dm(lm.Lc + 16)],
-               easing: [dm(lm.Pc), dm(lm.Pc + 8), dm(lm.Pc + 16), dm(lm.Pc + 24)]
+               Py: mm.getUint32(Qm + Dm.Hc, !0),
+               position: [am(Dm.Dc), am(Dm.Dc + 8), am(Dm.Dc + 16)],
+               direction: [am(Dm.yc), am(Dm.yc + 8), am(Dm.yc + 16)],
+               easing: [am(Dm.Ac), am(Dm.Ac + 8), am(Dm.Ac + 16), am(Dm.Ac + 24)]
```

#### 745. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7945` → after: `L7987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7987) · [Before (L7945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7945)

```diff
-           Hm = [Nm.x.eye(mm, 0, 0), Nm.x.eye(mm, 0, 1), Nm.x.eye(mm, 0, 2)];
+           xm = [Pm.u.eye(mm, 0, 0), Pm.u.eye(mm, 0, 1), Pm.u.eye(mm, 0, 2)];
```

#### 746. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7949` → after: `L7991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7991) · [Before (L7949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7949)

```diff
-         }(Nm.x.heading(mm, 0), Nm.x.pitch(mm, 0)))
+         }(Pm.u.heading(mm, 0), Pm.u.pitch(mm, 0)))
```

#### 747. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7952` → after: `L7994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7994) · [Before (L7952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7952)

```diff
-         return this.deps.replay.setKeyframe(mm.Rb, Float64Array.from([...mm.position, ...mm.direction, ...mm.easing]))
+         return this.deps.replay.setKeyframe(mm.Py, Float64Array.from([...mm.position, ...mm.direction, ...mm.easing]))
```

#### 748. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7962` → after: `L8004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8004) · [Before (L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7962)

```diff
-         return this.deps.replay.setMark(null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.inTick) && void 0 !== Hm ? Hm : -1, null !== (Um = null === mm || void 0 === mm ? void 0 : mm.outTick) && void 0 !== Um ? Um : -1)
+         return this.deps.replay.setMark(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.inTick) && void 0 !== xm ? xm : -1, null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.outTick) && void 0 !== Qm ? Qm : -1)
```

#### 749. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7979` → after: `L8021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8021) · [Before (L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7979)

```diff
-         return null !== Um && (0, Nm.yf)(Um, 0, mm, null === Hm ? AP : DP.encode(Hm))
+         return null !== Qm && (0, Pm.Tf)(Qm, 0, mm, null === xm ? nY : gY.encode(xm))
```

#### 750. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7984` → after: `L8026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8026) · [Before (L7984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7984)

```diff
-         return null !== xm && (0, Nm.vf)(xm, 0, Hm, Um, Am, DP.encode(mm))
+         return null !== Xm && (0, Pm.Of)(Xm, 0, xm, Qm, Om, gY.encode(mm))
```

#### 751. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7988` → after: `L8030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8030) · [Before (L7988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7988)

```diff
-         return null !== xm && (0, Nm.Cf)(xm, 0, mm, Hm, Math.max(0, Um), DP.encode(dm))
+         return null !== Xm && (0, Pm.Wf)(Xm, 0, mm, xm, Math.max(0, Qm), gY.encode(am))
```

#### 752. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7996` → after: `L8038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8038) · [Before (L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7996)

```diff
-                 return mm + hD.Zb + (null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.byteLength) && void 0 !== Um ? Um : 0)
+                 return mm + vn.bc + (null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.byteLength) && void 0 !== Qm ? Qm : 0)
```

#### 753. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8003` → after: `L8045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8045) · [Before (L8003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8003)

```diff
-               dm.setUint16(xm, null !== (Am = null === Dm || void 0 === Dm ? void 0 : Dm.byteLength) && void 0 !== Am ? Am : lm.Yc, !0), xm += hD.Zb, null !== Dm && (Um.set(Dm, xm), xm += Dm.byteLength)
+               am.setUint16(Xm, null !== (Om = null === nm || void 0 === nm ? void 0 : nm.byteLength) && void 0 !== Om ? Om : Dm.Lc, !0), Xm += vn.bc, null !== nm && (Qm.set(nm, Xm), Xm += nm.byteLength)
```

#### 754. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8007` → after: `L8049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8049) · [Before (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8007)

```diff
-         return null !== Am && (0, Nm.xf)(Am, 0, null !== (dm = mm.id) && void 0 !== dm ? dm : Nm.Rc, null !== (xm = Hm.id) && void 0 !== xm ? xm : Nm.Rc, Dm)
+         return null !== Om && (0, Pm.Rf)(Om, 0, null !== (am = mm.id) && void 0 !== am ? am : Pm.gd, null !== (Xm = xm.id) && void 0 !== Xm ? Xm : Pm.gd, nm)
```

#### 755. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8018` → after: `L8060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8060) · [Before (L8018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8018)

```diff
-         this.deps.core.e_()
+         this.deps.core.O4()
```

#### 756. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8031` → after: `L8073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8073) · [Before (L8031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8031)

```diff
-         this.deps = mm, this.state = pD.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Hm = mm.now) && void 0 !== Hm ? Hm : () => performance.now()
+         this.deps = mm, this.state = un.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (xm = mm.now) && void 0 !== xm ? xm : () => performance.now()
```

#### 757. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8042` → after: `L8084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8084) · [Before (L8042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8042)

```diff
-         this.live && (this.viewerShown(!0 === (null === (Hm = (Um = this.deps).viewerOpen) || void 0 === Hm ? void 0 : Hm.call(Um))), this.deps.client.recorderSession(mm, (0, dP.f)()))
+         this.live && (this.viewerShown(!0 === (null === (xm = (Qm = this.deps).viewerOpen) || void 0 === xm ? void 0 : xm.call(Qm))), this.deps.client.recorderSession(mm, (0, XY.g)()))
```

#### 758. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8049` → after: `L8091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8091) · [Before (L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8049)

```diff
-         this.live && (this.state.recording || !0 !== (null === (mm = (Hm = this.deps).viewerOpen) || void 0 === mm ? void 0 : mm.call(Hm))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(lm.fd.ToggleRecording)) : this. … [truncated]
+         this.live && (this.state.recording || !0 !== (null === (mm = (xm = this.deps).viewerOpen) || void 0 === mm ? void 0 : mm.call(xm))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Dm.$c.ToggleRecording)) : this. … [truncated]
```

#### 759. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8052` → after: `L8094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8094) · [Before (L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8052)

```diff
-         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(lm.fd.SaveClip) : this.deps.notify(YB.c.appCantSave) : this.deps.notify(YB.c.clippingNotOn)
+         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Dm.$c.SaveClip) : this.deps.notify(Hg.d.appCantSave) : this.deps.notify(Hg.d.clippingNotOn)
```

#### 760. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8055` → after: `L8097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8097) · [Before (L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8055)

```diff
-         this.live && this.deps.client.recorderControl(mm ? lm.fd.ViewerOpened : lm.fd.ViewerClosed)
+         this.live && this.deps.client.recorderControl(mm ? Dm.$c.ViewerOpened : Dm.$c.ViewerClosed)
```

#### 761. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8081` → after: `L8123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8123) · [Before (L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8081)

```diff
-         this.deps.client.recorderOption(mm, void 0 === Hm || null === Hm ? null : null !== (Um = JSON.stringify(Hm)) && void 0 !== Um ? Um : null)
+         this.deps.client.recorderOption(mm, void 0 === xm || null === xm ? null : null !== (Qm = JSON.stringify(xm)) && void 0 !== Qm ? Qm : null)
```

#### 762. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8110` → after: `L8152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8152) · [Before (L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8110)

```diff
-         } = this.deps, xm = YB.c;
+         } = this.deps, Xm = Hg.d;
```

#### 763. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8112` → after: `L8154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8154) · [Before (L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8112)

```diff
-           case lm.ed.RecordingStarted:
+           case Dm._c.RecordingStarted:
```

#### 764. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8119-L8120` → after: `L8161-L8162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8161-L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8161-L8162) · [Before (L8119-L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8119-L8120)

```diff
-           case lm.ed.RecordingStopped:
-             this.stopRecording(), this.deps.canDownload() && dm(xm.recordingStopped), this.saveState(lm.qd.Recording, "saving");
+           case Dm._c.RecordingStopped:
+             this.stopRecording(), this.deps.canDownload() && am(Xm.recordingStopped), this.saveState(Dm.hd.Recording, "saving");
```

#### 765. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8122` → after: `L8164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8164) · [Before (L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8122)

```diff
-           case lm.ed.RecordingDiscarded:
+           case Dm._c.RecordingDiscarded:
```

#### 766. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8125` → after: `L8167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8167) · [Before (L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8125)

```diff
-           case lm.ed.RecordingTurnedOff:
+           case Dm._c.RecordingTurnedOff:
```

#### 767. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8128` → after: `L8170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8170) · [Before (L8128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8128)

```diff
-           case lm.ed.LimitReached:
+           case Dm._c.LimitReached:
```

#### 768. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8131-L8132` → after: `L8173-L8174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8173-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8173-L8174) · [Before (L8131-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8131-L8132)

```diff
-           case lm.ed.ClipSaved:
-             this.saveState(lm.qd.Clip, "saving");
+           case Dm._c.ClipSaved:
+             this.saveState(Dm.hd.Clip, "saving");
```

#### 769. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8134` → after: `L8176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8176) · [Before (L8134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8134)

```diff
-           case lm.ed.ClipEmpty:
+           case Dm._c.ClipEmpty:
```

#### 770. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8137` → after: `L8179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8179) · [Before (L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8137)

```diff
-           case lm.ed.ClippingNotOn:
+           case Dm._c.ClippingNotOn:
```

#### 771. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8140` → after: `L8182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8182) · [Before (L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8140)

```diff
-           case lm.ed.Disallowed:
+           case Dm._c.Disallowed:
```

#### 772. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8143` → after: `L8185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8185) · [Before (L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8143)

```diff
-           case lm.ed.ClippingOn:
+           case Dm._c.ClippingOn:
```

#### 773. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8150` → after: `L8192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8192) · [Before (L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8150)

```diff
-           case lm.ed.ClippingOff:
+           case Dm._c.ClippingOff:
```

#### 774. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8157` → after: `L8199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8199) · [Before (L8157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8157)

```diff
-           case lm.ed.ClipSettingsChanged:
+           case Dm._c.ClipSettingsChanged:
```

#### 775. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8163` → after: `L8205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8205) · [Before (L8163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8163)

```diff
-           case lm.ed.SaveBusy:
+           case Dm._c.SaveBusy:
```

#### 776. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8166` → after: `L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8208) · [Before (L8166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8166)

```diff
-           case lm.ed.CloseViewerFirst:
+           case Dm._c.CloseViewerFirst:
```

#### 777. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8171-L8172` → after: `L8213-L8214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8213-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8213-L8214) · [Before (L8171-L8172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8171-L8172)

```diff
-         if (!this.deps.canDownload()) return this.saveState(mm, "failed"), void this.deps.notify(YB.c.appCantSave);
-         this.deps.download(Hm), this.saveState(mm, "done"), this.deps.notify(mm === lm.qd.Clip ? YB.c.clipSaved : YB.c.recordingSaved)
+         if (!this.deps.canDownload()) return this.saveState(mm, "failed"), void this.deps.notify(Hg.d.appCantSave);
+         this.deps.download(xm), this.saveState(mm, "done"), this.deps.notify(mm === Dm.hd.Clip ? Hg.d.clipSaved : Hg.d.recordingSaved)
```

#### 778. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8175` → after: `L8217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8217) · [Before (L8175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8175)

```diff
-         this.saveState(mm, "failed"), this.deps.notify(mm === lm.qd.Clip ? YB.c.clipFailed : YB.c.recordingFailed)
+         this.saveState(mm, "failed"), this.deps.notify(mm === Dm.hd.Clip ? Hg.d.clipFailed : Hg.d.recordingFailed)
```

#### 779. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8178` → after: `L8220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8220) · [Before (L8178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8178)

```diff
-         this.recordingSince = null, this.clipTickPending = !1, this.set(pD.e)
+         this.recordingSince = null, this.clipTickPending = !1, this.set(un.b)
```

#### 780. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8200` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8242) · [Before (L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8200)

```diff
-         if (Hm + hD.Zb > Um) return null;
+         if (xm + vn.bc > Qm) return null;
```

#### 781. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8202` → after: `L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8244) · [Before (L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8202)

```diff
-         if (Hm += hD.Zb, dm !== lm.Yc) {
+         if (xm += vn.bc, am !== Dm.Lc) {
```

#### 782. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8207` → after: `L8249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8249) · [Before (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8207)

```diff
-       return Hm === Um ? xm : null
+       return xm === Qm ? Xm : null
```

#### 783. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8224` → after: `L8266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8266) · [Before (L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8224)

```diff
-               case lm.sd.Cleared:
+               case Dm.ld.Cleared:
```

#### 784. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8226` → after: `L8268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8268) · [Before (L8226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8226)

```diff
-               case lm.sd.Text:
+               case Dm.ld.Text:
```

#### 785. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8228` → after: `L8270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8270) · [Before (L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8228)

```diff
-               case lm.sd.Int:
+               case Dm.ld.Int:
```

#### 786. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8230` → after: `L8272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8272) · [Before (L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8230)

```diff
-               case lm.sd.Double:
+               case Dm.ld.Double:
```

#### 787. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8245` → after: `L8287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8287) · [Before (L8245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8245)

```diff
-               case lm.vd.FlyingText: {
+               case Dm.pd.FlyingText: {
```

#### 788. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8249-L8250` → after: `L8291-L8292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8291-L8292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8291-L8292) · [Before (L8249-L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8249-L8250)

```diff
-                   Ud: Um,
-                   Hd: dm,
+                   pQ: Qm,
+                   BQ: am,
```

#### 789. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8255` → after: `L8297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8297) · [Before (L8255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8255)

```diff
-               case lm.vd.PlayerKilled: {
+               case Dm.pd.PlayerKilled: {
```

#### 790. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8265` → after: `L8307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8307) · [Before (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8265)

```diff
-               case lm.vd.Killfeed: {
+               case Dm.pd.Killfeed: {
```

#### 791. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8307` → after: `L8349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8349) · [Before (L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8307)

```diff
-       return (mm, Hm, Am, Dm) => !(mm < lm.gb.ReplayFailed || mm > lm.gb.RecorderEvent) && (Um = Hm, dm = !0, (0, Nm.Xd)(mm, Hm, Am, Dm, xm) && dm)
+       return (mm, xm, Om, nm) => !(mm < Dm.cb.ReplayFailed || mm > Dm.cb.RecorderEvent) && (Qm = xm, am = !0, (0, Pm.ve)(mm, xm, Om, nm, Xm) && am)
```

#### 792. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8323` → after: `L8365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8365) · [Before (L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8323)

```diff
-               if (xm + lm.cb > Um.byteLength) throw new Error(`the recorder module's events end mid-head at ${xm}`);
+               if (Xm + Dm.ab > Qm.byteLength) throw new Error(`the recorder module's events end mid-head at ${Xm}`);
```

#### 793. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8327-L8329` → after: `L8369-L8371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8369-L8371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8369-L8371) · [Before (L8327-L8329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8327-L8329)

```diff
-                 Bm = xm + lm.cb;
-               if (Bm + Dm > Um.byteLength || !Hm(Am, dm, Bm, Dm)) throw new Error(`the recorder module wrote a malformed event ${Am} (${Dm} bytes) at ${xm}`);
-               xm = Bm + (0, lm.Pe)(Dm)
+                 gm = Xm + Dm.ab;
+               if (gm + nm > Qm.byteLength || !xm(Om, am, gm, nm)) throw new Error(`the recorder module wrote a malformed event ${Om} (${nm} bytes) at ${Xm}`);
+               Xm = gm + (0, Dm.He)(nm)
```

#### 794. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8347` → after: `L8389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8389) · [Before (L8347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8347)

```diff
-         const Um = null !== (Hm = this.parts.get(mm.save)) && void 0 !== Hm ? Hm : [];
+         const Qm = null !== (xm = this.parts.get(mm.save)) && void 0 !== xm ? xm : [];
```

#### 795. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8371` → after: `L8413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8413) · [Before (L8371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8371)

```diff
-       return Um.e(86).then((() => Um(66005)))
+       return Qm.e(86).then((() => Qm(65713)))
```

#### 796. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8392` → after: `L8434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8434) · [Before (L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8392)

```diff
-           canDownload: null !== (Hm = mm.canDownload) && void 0 !== Hm ? Hm : () => !0,
+           canDownload: null !== (xm = mm.canDownload) && void 0 !== xm ? xm : () => !0,
```

#### 797. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8398` → after: `L8440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8440) · [Before (L8398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8398)

```diff
-             Hm === lm.qd.Edited ? null === (dm = this.viewer) || void 0 === dm || dm.saveDone(Um) : this.recorder.fileReady(Hm, Um)
+             xm === Dm.hd.Edited ? null === (am = this.viewer) || void 0 === am || am.saveDone(Qm) : this.recorder.fileReady(xm, Qm)
```

#### 798. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8430` → after: `L8472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8472) · [Before (L8430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8430)

```diff
-               case lm.ed.FileDiscarded:
+               case Dm._c.FileDiscarded:
```

#### 799. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8433` → after: `L8475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8475) · [Before (L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8433)

```diff
-               case lm.ed.SaveFailed:
+               case Dm._c.SaveFailed:
```

#### 800. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8436` → after: `L8478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8478) · [Before (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8436)

```diff
-               case lm.ed.SaveBusy:
+               case Dm._c.SaveBusy:
```

#### 801. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8477` → after: `L8519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8519) · [Before (L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8477)

```diff
-           mm > 0 && this.recorder.Rb()
+           mm > 0 && this.recorder.Py()
```

#### 802. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8489` → after: `L8531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8531) · [Before (L8489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8489)

```diff
-         mm === lm.qd.Edited ? null === (Hm = this.viewer) || void 0 === Hm || Hm.saveFailed(!1) : this.recorder.failed(mm)
+         mm === Dm.hd.Edited ? null === (xm = this.viewer) || void 0 === xm || xm.saveFailed(!1) : this.recorder.failed(mm)
```

#### 803. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8492-L8495` → after: `L8534-L8537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8534-L8537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8534-L8537) · [Before (L8492-L8495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8492-L8495)

```diff
-     var NP = Um(44758),
-       sP = Um(44779),
-       pP = Um(8582),
-       MP = Um(44994);
+     var PY = Qm(44409),
+       tY = Qm(44428),
+       JY = Qm(8541),
+       AY = Qm(44610);
```

#### 804. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8502` → after: `L8544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8544) · [Before (L8502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8502)

```diff
-         const Um = (0, XU.j)(0, performance.now()),
+         const Qm = (0, TQ.l)(0, performance.now()),
```

#### 805. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8505` → after: `L8547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8547) · [Before (L8505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8505)

```diff
-           (0, XU.m)(lm.Db.MouseDown, 0, 0, 0, Um), (0, XU.m)(lm.Db.MouseMove, 0, mm * dm, Hm * dm, 0), (0, XU.m)(lm.Db.MouseUp, 0, 0, 0, Um)
+           (0, TQ.q)(Dm.Cb.MouseDown, 0, 0, 0, Qm), (0, TQ.q)(Dm.Cb.MouseMove, 0, mm * am, xm * am, 0), (0, TQ.q)(Dm.Cb.MouseUp, 0, 0, 0, Qm)
```

#### 806. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8510` → after: `L8552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8552) · [Before (L8510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8510)

```diff
-         this.analogue[0] = null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.x) && void 0 !== Hm ? Hm : 0, this.analogue[1] = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.y) && void 0 !== Um ? Um : 0, this.send()
+         this.analogue[0] = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.x) && void 0 !== xm ? xm : 0, this.analogue[1] = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.y) && void 0 !== Qm ? Qm : 0, this.send()
```

#### 807. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8513-L8514` → after: `L8555-L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8555-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8555-L8556) · [Before (L8513-L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8513-L8514)

```diff
-         const Um = "freeCamUp" === mm ? Nm.Yb.Up : Nm.Yb.Down;
-         this.keys = Hm ? this.keys | Um : this.keys & ~Um, this.send()
+         const Qm = "freeCamUp" === mm ? Pm.$b.Up : Pm.$b.Down;
+         this.keys = xm ? this.keys | Qm : this.keys & ~Qm, this.send()
```

#### 808. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8521` → after: `L8563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8563) · [Before (L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8521)

```diff
-         this.unsent = null !== mm && !(0, Nm.re)(mm, 0, this.analogue, this.keys)
+         this.unsent = null !== mm && !(0, Pm.Oe)(mm, 0, this.analogue, this.keys)
```

#### 809. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8524` → after: `L8566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8566) · [Before (L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8524)

```diff
-     var QP = Um(7173),
+     var kY = Qm(7196),
```

#### 810. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8526-L8530` → after: `L8568-L8572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8568-L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8568-L8572) · [Before (L8526-L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8526-L8530)

```diff
-       cP = Um(92),
-       vP = Um(13878),
-       XP = Um(39938),
-       tP = Um(13795),
-       jP = Um(6484);
+       SY = Qm(89),
+       TY = Qm(13756),
+       rY = Qm(39644),
+       dY = Qm(13691),
+       sY = Qm(6571);
```

#### 811. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8533-L8534` → after: `L8575-L8576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8575-L8576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8575-L8576) · [Before (L8533-L8534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8533-L8534)

```diff
-       const mm = Wd.d.get("clientEscMenuOptions"),
-         Hm = (0, qP.v)(mm);
+       const mm = Wa.e.get("clientEscMenuOptions"),
+         xm = (0, oY.t)(mm);
```

#### 812. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8536` → after: `L8578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8578) · [Before (L8536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8536)

```diff
-         mouse: (0, cP.isMobile)() ? Hm : mm.mouseSensitivity,
+         mouse: (0, SY.isMobile)() ? xm : mm.mouseSensitivity,
```

#### 813. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8538` → after: `L8580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8580) · [Before (L8538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8538)

```diff
-         fovPercent: (0, qP.m)(mm)
+         fovPercent: (0, oY.p)(mm)
```

#### 814. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8543` → after: `L8585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8585) · [Before (L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8543)

```diff
-       const mm = (0, vP.e)(),
+       const mm = (0, TY.c)(),
```

#### 815. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8545` → after: `L8587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8587) · [Before (L8545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8545)

```diff
-       return Hm > 0 ? mm / Hm : 1
+       return xm > 0 ? mm / xm : 1
```

#### 816. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8550` → after: `L8592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8592) · [Before (L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8550)

```diff
-         mm.setSoundPrefs(Wd.d.get("soundVolume"), Wd.d.get("soundOnFromAd"))
+         mm.setSoundPrefs(Wa.e.get("soundVolume"), Wa.e.get("soundOnFromAd"))
```

#### 817. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8559` → after: `L8601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8601) · [Before (L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8559)

```diff
-         } = Wd.d.get("clientEscMenuOptions"), Dm = {
+         } = Wa.e.get("clientEscMenuOptions"), nm = {
```

#### 818. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8566` → after: `L8608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8608) · [Before (L8566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8566)

```diff
-         Um && (0, lm.ye)(Um) === (0, lm.ye)(Dm) && Um.fogChunks === xm || (Um = Dm, mm.setEnvPrefs(Um))
+         Qm && (0, Dm.oe)(Qm) === (0, Dm.oe)(nm) && Qm.fogChunks === Xm || (Qm = nm, mm.setEnvPrefs(Qm))
```

#### 819. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8571` → after: `L8613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8613) · [Before (L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8571)

```diff
-           const mm = Wd.d.get("clientEscMenuOptions");
+           const mm = Wa.e.get("clientEscMenuOptions");
```

#### 820. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8573` → after: `L8615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8615) · [Before (L8573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8573)

```diff
-             nametagsHidden: Wd.d.get("areNametagsHidden"),
+             nametagsHidden: Wa.e.get("areNametagsHidden"),
```

#### 821. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8580` → after: `L8622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8622) · [Before (L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8580)

```diff
-             touchWalk: !(0, tP.d)(),
+             touchWalk: !(0, dY.g)(),
```

#### 822. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8582` → after: `L8624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8624) · [Before (L8582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8582)

```diff
-             nametagCutDistance: (0, XP.f)(),
+             nametagCutDistance: (0, rY.d)(),
```

#### 823. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8586` → after: `L8628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8628) · [Before (L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8586)

```diff
-         (0, Dm.Vc)(xm, Hm) || (xm = Hm, mm.setUiPrefs(Hm))
+         (0, nm.Xc)(Xm, xm) || (Xm = xm, mm.setUiPrefs(xm))
```

#### 824. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8591` → after: `L8633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8633) · [Before (L8591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8591)

```diff
-         (0, Dm.Vc)(Bm, Hm) || (Bm = Hm, mm.setLookPrefs(Hm))
+         (0, nm.Xc)(gm, xm) || (gm = xm, mm.setLookPrefs(xm))
```

#### 825. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8594` → after: `L8636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8636) · [Before (L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8594)

```diff
-       const Fm = [(0, Pm.p)("appManagerUpdated|soundVolume", Hm), (0, Pm.p)("appManagerUpdated|soundOnFromAd", Hm), (0, Pm.p)("appManagerUpdated|clientEscMenuOptions", (() => {
+       const Km = [(0, Ym.n)("appManagerUpdated|soundVolume", xm), (0, Ym.n)("appManagerUpdated|soundOnFromAd", xm), (0, Ym.n)("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 826. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8596` → after: `L8638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8638) · [Before (L8596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8596)

```diff
-       })), (0, Pm.p)(tP.b, Am), (0, Pm.p)("appManagerUpdated|enabledDebugFeatures", dm), (0, Pm.p)("appManagerUpdated|areNametagsHidden", Am), (0, Pm.p)("appManagerUpdated|showDistantNametags", Am), (0, qP.x)(Lm)];
+       })), (0, Ym.n)(dY.d, Om), (0, Ym.n)("appManagerUpdated|enabledDebugFeatures", am), (0, Ym.n)("appManagerUpdated|areNametagsHidden", Om), (0, Ym.n)("appManagerUpdated|showDistantNametags", Om), (0, oY.v)(cm)];
```

#### 827. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8601-L8606` → after: `L8643-L8648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8643-L8648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8643-L8648) · [Before (L8601-L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8601-L8606)

```diff
-     var oP = Um(44949),
-       zP = Um(44955);
-     var JP = (0, zP.e)("lend"),
-       uP = (0, zP.e)("starting"),
-       TP = (0, zP.e)("generation"),
-       eP = (0, zP.e)("end");
+     var UY = Qm(44579),
+       NY = Qm(44584);
+     var wY = (0, NY.b)("lend"),
+       IY = (0, NY.b)("starting"),
+       EY = (0, NY.b)("generation"),
+       BY = (0, NY.b)("end");
```

#### 828. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8623` → after: `L8665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8665) · [Before (L8623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8623)

```diff
-         return null !== (0, oP.c)(this, JP)[JP] || (0, oP.c)(this, uP)[uP]
+         return null !== (0, UY.b)(this, wY)[wY] || (0, UY.b)(this, IY)[IY]
```

#### 829. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8627-L8628` → after: `L8669-L8670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8669-L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8669-L8670) · [Before (L8627-L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8627-L8628)

```diff
-         const Hm = (0, oP.c)(this, TP)[TP];
-         (0, oP.c)(this, uP)[uP] = !0;
+         const xm = (0, UY.b)(this, EY)[EY];
+         (0, UY.b)(this, IY)[IY] = !0;
```

#### 830. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8632` → after: `L8674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8674) · [Before (L8632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8632)

```diff
-           (0, oP.c)(this, uP)[uP] = !1
+           (0, UY.b)(this, IY)[IY] = !1
```

#### 831. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8634` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8676) · [Before (L8634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8634)

```diff
-         if (Hm !== (0, oP.c)(this, TP)[TP]) return "refused";
+         if (xm !== (0, UY.b)(this, EY)[EY]) return "refused";
```

#### 832. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8643-L8644` → after: `L8685-L8686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8685-L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8685-L8686) · [Before (L8643-L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8643-L8644)

```diff
-           0 !== Bm ? (new Uint8Array(Hm.buffer, Bm, Dm.length).set(Dm), mm.NHm(Um.headLen, dm, xm) && (Am = "sealing")) : Am = "tooLarge"
-         }), !0), "sealing" !== Am ? (Um.end(), Am) : ((0, oP.c)(this, JP)[JP] = Um, "sealing")
+           0 !== gm ? (new Uint8Array(xm.buffer, gm, nm.length).set(nm), mm.Tmm(Qm.headLen, am, Xm) && (Om = "sealing")) : Om = "tooLarge"
+         }), !0), "sealing" !== Om ? (Qm.end(), Om) : ((0, UY.b)(this, wY)[wY] = Qm, "sealing")
```

#### 833. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8647` → after: `L8689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8689) · [Before (L8647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8647)

```diff
-         const mm = (0, oP.c)(this, JP)[JP];
+         const mm = (0, UY.b)(this, wY)[wY];
```

#### 834. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8652-L8654` → after: `L8694-L8696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8694-L8696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8694-L8696) · [Before (L8652-L8654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8652-L8654)

```diff
-             Hm = mm.sHm(), Hm > 0 && (Um = mm.pHm())
-           }))) return (0, oP.c)(this, eP)[eP](mm, "stopped");
-         if (Hm < 0) return (0, oP.c)(this, eP)[eP](mm, "read");
+             xm = mm.rmm(), xm > 0 && (Qm = mm.dmm())
+           }))) return (0, UY.b)(this, BY)[BY](mm, "stopped");
+         if (xm < 0) return (0, UY.b)(this, BY)[BY](mm, "read");
```

#### 835. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8664` → after: `L8706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8706) · [Before (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8664)

```diff
-           mm.MHm()
+           mm.Gmm()
```

#### 836. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8666` → after: `L8708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8708) · [Before (L8666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8666)

```diff
-         const Dm = (0, oP.c)(this, eP)[eP](mm, Am ? "givenUp" : "stopped");
+         const nm = (0, UY.b)(this, BY)[BY](mm, Om ? "givenUp" : "stopped");
```

#### 837. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8670-L8671` → after: `L8712-L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8712-L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8712-L8713) · [Before (L8670-L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8670-L8671)

```diff
-         (0, oP.c)(this, TP)[TP]++;
-         const mm = (0, oP.c)(this, JP)[JP];
+         (0, UY.b)(this, EY)[EY]++;
+         const mm = (0, UY.b)(this, wY)[wY];
```

#### 838. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8673-L8674` → after: `L8715-L8716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8715-L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8715-L8716) · [Before (L8673-L8674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8673-L8674)

```diff
-           mm.MHm()
-         })), (0, oP.c)(this, eP)[eP](mm, "stopped"))
+           mm.Gmm()
+         })), (0, UY.b)(this, BY)[BY](mm, "stopped"))
```

#### 839. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8679` → after: `L8721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8721) · [Before (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8679)

```diff
-       return (0, oP.c)(this, JP)[JP] = null, mm.end(), Hm
+       return (0, UY.b)(this, wY)[wY] = null, mm.end(), xm
```

#### 840. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8700` → after: `L8742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8742) · [Before (L8700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8700)

```diff
-         if (mm.busy() || !yP(mm.memoryBytes(), mm.clipSeconds())) return "Gh";
+         if (mm.busy() || !iY(mm.memoryBytes(), mm.clipSeconds())) return "RK";
```

#### 841. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8708` → after: `L8750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8750) · [Before (L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8708)

```diff
-         if (!Um) return mm.trapped() ? "trapped" : mm.pk() ? "pk" : "failed";
+         if (!Qm) return mm.trapped() ? "trapped" : mm.UF() ? "UF" : "failed";
```

#### 842. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8716` → after: `L8758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8758) · [Before (L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8716)

```diff
-       fP = new Set([lm.fd.ToggleRecording, lm.fd.SaveClip]);
+       LY = new Set([Dm.$c.ToggleRecording, Dm.$c.SaveClip]);
```

#### 843. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8719-L8767` → after: `L8761-L8809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8761-L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8761-L8809) · [Before (L8719-L8767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8719-L8767)

```diff
-     var YP = (0, zP.e)("bindings"),
-       iP = (0, zP.e)("module"),
-       mL = (0, zP.e)("memory"),
-       HL = (0, zP.e)("trapped"),
-       UL = (0, zP.e)("busyAtStep"),
-       dL = (0, zP.e)("pk"),
-       xL = (0, zP.e)("recycleDue"),
-       AL = (0, zP.e)("loading"),
-       DL = (0, zP.e)("generation"),
-       BL = (0, zP.e)("viewDrawn"),
-       PL = (0, zP.e)("refusedByGame"),
-       LL = (0, zP.e)("loadedAhead"),
-       FL = (0, zP.e)("clip"),
-       hL = (0, zP.e)("session"),
-       bL = (0, zP.e)("control"),
-       aL = (0, zP.e)("deferred"),
- ... (33 more removed lines; see GitHub link above)
+     var HY = (0, NY.b)("bindings"),
+       mv = (0, NY.b)("module"),
+       xv = (0, NY.b)("memory"),
+       Qv = (0, NY.b)("trapped"),
+       av = (0, NY.b)("busyAtStep"),
+       Xv = (0, NY.b)("UF"),
+       Ov = (0, NY.b)("recycleDue"),
+       nv = (0, NY.b)("loading"),
+       gv = (0, NY.b)("generation"),
+       Yv = (0, NY.b)("viewDrawn"),
+       vv = (0, NY.b)("refusedByGame"),
+       cv = (0, NY.b)("loadedAhead"),
+       Kv = (0, NY.b)("clip"),
+       yv = (0, NY.b)("session"),
+       ev = (0, NY.b)("control"),
+       Fv = (0, NY.b)("deferred"),
+ ... (33 more added lines; see GitHub link above)
```

#### 844. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8888-L8889` → after: `L8930-L8931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8930-L8931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8930-L8931) · [Before (L8888-L8889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8888-L8889)

```diff
-         }), (0, oP.c)(this, IL)[IL] = new SP({
-           ensureLoaded: () => (0, oP.c)(this, tL)[tL]("edited"),
+         }), (0, UY.b)(this, uv)[uv] = new pY({
+           ensureLoaded: () => (0, UY.b)(this, dv)[dv]("edited"),
```

#### 845. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8891-L8892` → after: `L8933-L8934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8933-L8934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8933-L8934) · [Before (L8891-L8892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8891-L8892)

```diff
-             Hm && (0, oP.c)(this, sL)[sL]("an edited save's stage");
-             const Um = (0, oP.c)(this, VL)[VL](((Hm, Um) => (mm(Hm, Um), !0)));
+             xm && (0, UY.b)(this, tv)[tv]("an edited save's stage");
+             const Qm = (0, UY.b)(this, jv)[jv](((xm, Qm) => (mm(xm, Qm), !0)));
```

#### 846. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8900` → after: `L8942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8942) · [Before (L8900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8900)

```diff
-         return null !== (0, oP.c)(this, iP)[iP]
+         return null !== (0, UY.b)(this, mv)[mv]
```

#### 847. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8903` → after: `L8945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8945) · [Before (L8903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8903)

```diff
-         return (0, oP.c)(this, HL)[HL]
+         return (0, UY.b)(this, Qv)[Qv]
```

#### 848. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8906` → after: `L8948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8948) · [Before (L8906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8906)

```diff
-         return (0, oP.c)(this, UL)[UL]
+         return (0, UY.b)(this, av)[av]
```

#### 849. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8909` → after: `L8951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8951) · [Before (L8909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8909)

```diff
-         return null !== (0, oP.c)(this, AL)[AL]
+         return null !== (0, UY.b)(this, nv)[nv]
```

#### 850. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8912` → after: `L8954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8954) · [Before (L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8912)

```diff
-         (0, oP.c)(this, dL)[dL] || (0, oP.c)(this, HL)[HL] || (0, oP.c)(this, iP)[iP] || (0, oP.c)(this, AL)[AL] || this.deps.prefetch()
+         (0, UY.b)(this, Xv)[Xv] || (0, UY.b)(this, Qv)[Qv] || (0, UY.b)(this, mv)[mv] || (0, UY.b)(this, nv)[nv] || this.deps.prefetch()
```

#### 851. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8915` → after: `L8957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8957) · [Before (L8915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8915)

```diff
-         (0, oP.c)(this, BL)[BL] = !0, (0, oP.c)(this, KL)[KL]("clip")
+         (0, UY.b)(this, Yv)[Yv] = !0, (0, UY.b)(this, Zv)[Zv]("clip")
```

#### 852. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8918` → after: `L8960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8960) · [Before (L8918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8918)

```diff
-         (0, oP.c)(this, PL)[PL] && (0, oP.c)(this, KL)[KL]("gate")
+         (0, UY.b)(this, vv)[vv] && (0, UY.b)(this, Zv)[Zv]("gate")
```

#### 853. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8921` → after: `L8963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8963) · [Before (L8921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8921)

```diff
-         (0, oP.c)(this, vL)[vL]()
+         (0, UY.b)(this, Tv)[Tv]()
```

#### 854. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8924` → after: `L8966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8966) · [Before (L8924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8924)

```diff
-         (0, oP.c)(this, FL)[FL] = {
+         (0, UY.b)(this, Kv)[Kv] = {
```

#### 855. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8927` → after: `L8969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8969) · [Before (L8927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8927)

```diff
-         }, (0, oP.c)(this, uL)[uL](lm.dd.Prefs, gP(mm, Hm)), mm || (0, oP.c)(this, vL)[vL](), (0, oP.c)(this, KL)[KL]("clip")
+         }, (0, UY.b)(this, Iv)[Iv](Dm.Zc.Prefs, MY(mm, xm)), mm || (0, UY.b)(this, Tv)[Tv](), (0, UY.b)(this, Zv)[Zv]("clip")
```

#### 856. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8934` → after: `L8976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8976) · [Before (L8934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8934)

```diff
-           if (!(0, oP.c)(this, HL)[HL]) return (0, oP.c)(this, iP)[iP] ? void(0, oP.c)(this, uL)[uL](lm.dd.Control, Hm) : ((0, oP.c)(this, bL)[bL] = Hm, void(0, oP.c)(this, XL)[XL]("press"));
+           if (!(0, UY.b)(this, Qv)[Qv]) return (0, UY.b)(this, mv)[mv] ? void(0, UY.b)(this, Iv)[Iv](Dm.Zc.Control, xm) : ((0, UY.b)(this, ev)[ev] = xm, void(0, UY.b)(this, rv)[rv]("press"));
```

#### 857. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8936` → after: `L8978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8978) · [Before (L8936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8936)

```diff
-         } else(0, oP.c)(this, dL)[dL] || this.deps.coreCommand(lm.dd.Control, Hm)
+         } else(0, UY.b)(this, Xv)[Xv] || this.deps.coreCommand(Dm.Zc.Control, xm)
```

#### 858. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8939` → after: `L8981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8981) · [Before (L8939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8939)

```diff
-         (0, oP.c)(this, hL)[hL] = mm, (0, oP.c)(this, NL)[NL](mm)
+         (0, UY.b)(this, yv)[yv] = mm, (0, UY.b)(this, Pv)[Pv](mm)
```

#### 859. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8942` → after: `L8984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8984) · [Before (L8942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8942)

```diff
-         (0, oP.c)(this, uL)[uL](lm.dd.FilePartDone, function(mm, Hm) {
+         (0, UY.b)(this, Iv)[Iv](Dm.Zc.FilePartDone, function(mm, xm) {
```

#### 860. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8949` → after: `L8991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8991) · [Before (L8949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8949)

```diff
-         return (0, oP.c)(this, uL)[uL](lm.dd.FileDone, function(mm) {
+         return (0, UY.b)(this, Iv)[Iv](Dm.Zc.FileDone, function(mm) {
```

#### 861. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8952` → after: `L8994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8994) · [Before (L8952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8952)

```diff
-         }(mm)), (0, oP.c)(this, ZL)[ZL]()
+         }(mm)), (0, UY.b)(this, Gv)[Gv]()
```

#### 862. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8955` → after: `L8997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8997) · [Before (L8955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8955)

```diff
-         return (0, oP.c)(this, sL)[sL]("saveEdited"), (0, oP.c)(this, IL)[IL].start(mm)
+         return (0, UY.b)(this, tv)[tv]("saveEdited"), (0, UY.b)(this, uv)[uv].start(mm)
```

#### 863. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8958-L8964` → after: `L9000-L9006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9000-L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9000-L9006) · [Before (L8958-L8964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8958-L8964)

```diff
-         if (!(0, oP.c)(this, iP)[iP]) return;
-         "read" === (0, oP.c)(this, IL)[IL].beforeRecorderStep() && (0, oP.c)(this, ZL)[ZL]();
-         const mm = (0, oP.c)(this, xL)[xL];
-         (0, oP.c)(this, xL)[xL] = null;
-         const Hm = (0, oP.c)(this, iP)[iP],
-           Um = (0, oP.c)(this, mL)[mL];
-         if (!Hm || !Um) return void(null === mm || void 0 === mm || mm.resolve((0, oP.c)(this, HL)[HL] ? "trapped" : "Gh"));
+         if (!(0, UY.b)(this, mv)[mv]) return;
+         "read" === (0, UY.b)(this, uv)[uv].beforeRecorderStep() && (0, UY.b)(this, Gv)[Gv]();
+         const mm = (0, UY.b)(this, Ov)[Ov];
+         (0, UY.b)(this, Ov)[Ov] = null;
+         const xm = (0, UY.b)(this, mv)[mv],
+           Qm = (0, UY.b)(this, xv)[xv];
+         if (!xm || !Qm) return void(null === mm || void 0 === mm || mm.resolve((0, UY.b)(this, Qv)[Qv] ? "trapped" : "RK"));
```

#### 864. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8967` → after: `L9009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9009) · [Before (L8967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8967)

```diff
-         } = this.deps, xm = dm.J_(2);
+         } = this.deps, Xm = am.RH(2);
```

#### 865. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8972-L8973` → after: `L9014-L9015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9014-L9015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9014-L9015) · [Before (L8972-L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8972-L8973)

```diff
-           const mm = (0, oP.c)(this, gL)[gL]();
-           Lm = null !== (hm = mm[xm >>> 2]) && void 0 !== hm ? hm : 0, Fm = null !== (bm = mm[1 + (xm >>> 2)]) && void 0 !== bm ? bm : 0
+           const mm = (0, UY.b)(this, Mv)[Mv]();
+           cm = null !== (ym = mm[Xm >>> 2]) && void 0 !== ym ? ym : 0, Km = null !== (em = mm[1 + (Xm >>> 2)]) && void 0 !== em ? em : 0
```

#### 866. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8978` → after: `L9020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9020) · [Before (L8978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8978)

```diff
-             0 !== mm && (0, oP.c)(this, yL)[yL](Um).set((0, oP.c)(this, rL)[rL]().subarray(Lm, Lm + Fm), mm)
+             0 !== mm && (0, UY.b)(this, iv)[iv](Qm).set((0, UY.b)(this, lv)[lv]().subarray(cm, cm + Km), mm)
```

#### 867. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8980` → after: `L9022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9022) · [Before (L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8980)

```diff
-           Am = Hm.step(), Dm = Hm.cHm(), Bm = Hm.vHm(), Pm = Hm.XHm()
+           Om = xm.step(), nm = xm.Nmm(), gm = xm.wmm(), Ym = xm.Imm()
```

#### 868. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8982` → after: `L9024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9024) · [Before (L8982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8982)

```diff
-           if (!(0, oP.c)(this, OL)[OL](km)) throw null === mm || void 0 === mm || mm.resolve("Gh"), km;
+           if (!(0, UY.b)(this, zv)[zv](bm)) throw null === mm || void 0 === mm || mm.resolve("RK"), bm;
```

#### 869. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8986-L8987` → after: `L9028-L9029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9028-L9029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9028-L9029) · [Before (L8986-L8987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8986-L8987)

```diff
-           const mm = dm.n_(2, Am);
-           0 !== mm && (0, oP.c)(this, rL)[rL]().set((0, oP.c)(this, yL)[yL](Um).subarray(Dm, Dm + Am), mm)
+           const mm = am.WH(2, Om);
+           0 !== mm && (0, UY.b)(this, lv)[lv]().set((0, UY.b)(this, iv)[iv](Qm).subarray(nm, nm + Om), mm)
```

#### 870. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8990` → after: `L9032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9032) · [Before (L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8990)

```diff
-           (0, oP.c)(this, aL)[aL] = [];
+           (0, UY.b)(this, Fv)[Fv] = [];
```

#### 871. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8994` → after: `L9036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9036) · [Before (L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8994)

```diff
-             throw null === mm || void 0 === mm || mm.resolve("Gh"), km
+             throw null === mm || void 0 === mm || mm.resolve("RK"), bm
```

#### 872. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8996-L8998` → after: `L9038-L9040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9038-L9040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9038-L9040) · [Before (L8996-L8998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8996-L8998)

```diff
-             const mm = (0, oP.c)(this, aL)[aL];
-             (0, oP.c)(this, aL)[aL] = null;
-             for (const [Hm, Um] of mm)(0, oP.c)(this, uL)[uL](Hm, Um)
+             const mm = (0, UY.b)(this, Fv)[Fv];
+             (0, UY.b)(this, Fv)[Fv] = null;
+             for (const [xm, Qm] of mm)(0, UY.b)(this, Iv)[Iv](xm, Qm)
```

#### 873. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9001-L9003` → after: `L9043-L9045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9043-L9045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9043-L9045) · [Before (L9001-L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9001-L9003)

```diff
-         const am = (0, oP.c)(this, ML)[ML]();
-         if (!(0, oP.c)(this, pL)[pL]() && !am) return (0, oP.c)(this, TL)[TL](), void(null === mm || void 0 === mm || mm.resolve("Gh"));
-         am !== (0, oP.c)(this, UL)[UL] && null !== (0, oP.c)(this, iP)[iP] && ((0, oP.c)(this, UL)[UL] = am, this.deps.busyOrModuleChanged()), null === mm || void 0 === mm || mm.resolve((0, oP.c)(this, JL)[JL]())
+         const Fm = (0, UY.b)(this, Av)[Av]();
+         if (!(0, UY.b)(this, Jv)[Jv]() && !Fm) return (0, UY.b)(this, Ev)[Ev](), void(null === mm || void 0 === mm || mm.resolve("RK"));
+         Fm !== (0, UY.b)(this, av)[av] && null !== (0, UY.b)(this, mv)[mv] && ((0, UY.b)(this, av)[av] = Fm, this.deps.busyOrModuleChanged()), null === mm || void 0 === mm || mm.resolve((0, UY.b)(this, wv)[wv]())
```

#### 874. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9006` → after: `L9048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9048) · [Before (L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9006)

```diff
-         (0, oP.c)(this, dL)[dL] = !0, (0, oP.c)(this, TL)[TL]()
+         (0, UY.b)(this, Xv)[Xv] = !0, (0, UY.b)(this, Ev)[Ev]()
```

#### 875. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9011` → after: `L9053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9053) · [Before (L9011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9011)

```diff
-       (0, oP.c)(this, uL)[uL](lm.dd.Session, function(mm) {
+       (0, UY.b)(this, Iv)[Iv](Dm.Zc.Session, function(mm) {
```

#### 876. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9033` → after: `L9075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9075) · [Before (L9033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9033)

```diff
-       return null !== (mm = null === (Hm = (0, oP.c)(this, FL)[FL]) || void 0 === Hm ? void 0 : Hm.on) && void 0 !== mm && mm
+       return null !== (mm = null === (xm = (0, UY.b)(this, Kv)[Kv]) || void 0 === xm ? void 0 : xm.on) && void 0 !== mm && mm
```

#### 877. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9037` → after: `L9079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9079) · [Before (L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9037)

```diff
-       const mm = (0, oP.c)(this, iP)[iP];
+       const mm = (0, UY.b)(this, mv)[mv];
```

#### 878. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9042` → after: `L9084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9084) · [Before (L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9042)

```diff
-         if (!(0, oP.c)(this, OL)[OL](Um)) throw Um
+         if (!(0, UY.b)(this, zv)[zv](Qm)) throw Qm
```

#### 879. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9044` → after: `L9086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9086) · [Before (L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9044)

```diff
-       return Hm || (0, oP.c)(this, IL)[IL].active
+       return xm || (0, UY.b)(this, uv)[uv].active
```

#### 880. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9048` → after: `L9090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9090) · [Before (L9048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9048)

```diff
-       (0, oP.c)(this, pL)[pL]() && ((0, oP.c)(this, BL)[BL] ? (0, oP.c)(this, XL)[XL](mm) : (0, oP.c)(this, QL)[QL]())
+       (0, UY.b)(this, Jv)[Jv]() && ((0, UY.b)(this, Yv)[Yv] ? (0, UY.b)(this, rv)[rv](mm) : (0, UY.b)(this, kv)[kv]())
```

#### 881. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9052-L9054` → after: `L9094-L9096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9094-L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9094-L9096) · [Before (L9052-L9054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9052-L9054)

```diff
-       if ((0, oP.c)(this, LL)[LL] || (0, oP.c)(this, dL)[dL] || (0, oP.c)(this, HL)[HL] || (0, oP.c)(this, iP)[iP] || (0, oP.c)(this, AL)[AL] || !this.deps.loadsAhead()) return;
-       (0, oP.c)(this, LL)[LL] = !0;
-       const mm = (0, oP.c)(this, DL)[DL],
+       if ((0, UY.b)(this, cv)[cv] || (0, UY.b)(this, Xv)[Xv] || (0, UY.b)(this, Qv)[Qv] || (0, UY.b)(this, mv)[mv] || (0, UY.b)(this, nv)[nv] || !this.deps.loadsAhead()) return;
+       (0, UY.b)(this, cv)[cv] = !0;
+       const mm = (0, UY.b)(this, gv)[gv],
```

#### 882. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9058` → after: `L9100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9100) · [Before (L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9058)

```diff
-         (0, oP.c)(this, qL)[qL](dm, "clip", "loading", Um), mm !== (0, oP.c)(this, DL)[DL] && (0, oP.c)(this, cL)[cL](Hm)
+         (0, UY.b)(this, ov)[ov](am, "clip", "loading", Qm), mm !== (0, UY.b)(this, gv)[gv] && (0, UY.b)(this, Sv)[Sv](xm)
```

#### 883. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9066` → after: `L9108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9108) · [Before (L9066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9066)

```diff
-         const xm = mm.KHm();
+         const Xm = mm.fmm();
```

#### 884. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9079` → after: `L9121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9121) · [Before (L9079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9079)

```diff
-       !(0, oP.c)(this, LL)[LL] || (0, oP.c)(this, iP)[iP] || (0, oP.c)(this, AL)[AL] || (0, oP.c)(this, TL)[TL]()
+       !(0, UY.b)(this, cv)[cv] || (0, UY.b)(this, mv)[mv] || (0, UY.b)(this, nv)[nv] || (0, UY.b)(this, Ev)[Ev]()
```

#### 885. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9082-L9083` → after: `L9124-L9125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9124-L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9124-L9125) · [Before (L9082-L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9082-L9083)

```diff
-       if (!(0, oP.c)(this, dL)[dL]) return this.deps.allowed() ? void await (0, oP.c)(this, tL)[tL](mm) : ((0, oP.c)(this, bL)[bL] = null, void((0, oP.c)(this, PL)[PL] = !0));
-       (0, oP.c)(this, bL)[bL] = null
+       if (!(0, UY.b)(this, Xv)[Xv]) return this.deps.allowed() ? void await (0, UY.b)(this, dv)[dv](mm) : ((0, UY.b)(this, ev)[ev] = null, void((0, UY.b)(this, vv)[vv] = !0));
+       (0, UY.b)(this, ev)[ev] = null
```

#### 886. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9087` → after: `L9129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9129) · [Before (L9087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9087)

```diff
-       return (0, oP.c)(this, HL)[HL] || (0, oP.c)(this, dL)[dL] ? Promise.resolve(!1) : (0, oP.c)(this, iP)[iP] ? Promise.resolve(!0) : ((0, oP.c)(this, PL)[PL] = !1, (0, oP.c)(this, AL)[AL] ??= (0, oP.c)(this, jL)[jL](mm), (0, oP.c)(this, AL)[AL])
+       return (0, UY.b)(this, Qv)[Qv] || (0, UY.b)(this, Xv)[Xv] ? Promise.resolve(!1) : (0, UY.b)(this, mv)[mv] ? Promise.resolve(!0) : ((0, UY.b)(this, vv)[vv] = !1, (0, UY.b)(this, nv)[nv] ??= (0, UY.b)(this, sv)[sv](mm), (0, UY.b)(this, nv)[nv])
```

#### 887. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9092` → after: `L9134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9134) · [Before (L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9092)

```diff
-         return Hm = await (0, oP.c)(this, nL)[nL](mm), Hm
+         return xm = await (0, UY.b)(this, hv)[hv](mm), xm
```

#### 888. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9094` → after: `L9136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9136) · [Before (L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9094)

```diff
-         Hm || ((0, oP.c)(this, bL)[bL] = null), (0, oP.c)(this, AL)[AL] = null
+         xm || ((0, UY.b)(this, ev)[ev] = null), (0, UY.b)(this, nv)[nv] = null
```

#### 889. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9099-L9100` → after: `L9141-L9142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9141-L9142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9141-L9142) · [Before (L9099-L9100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9099-L9100)

```diff
-       if (!(0, oP.c)(this, iP)[iP]) return Promise.resolve((0, oP.c)(this, HL)[HL] ? "trapped" : "Gh");
-       if (!(0, oP.c)(this, xL)[xL]) {
+       if (!(0, UY.b)(this, mv)[mv]) return Promise.resolve((0, UY.b)(this, Qv)[Qv] ? "trapped" : "RK");
+       if (!(0, UY.b)(this, Ov)[Ov]) {
```

#### 890. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9105` → after: `L9147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9147) · [Before (L9105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9105)

```diff
-         (0, oP.c)(this, xL)[xL] = {
+         (0, UY.b)(this, Ov)[Ov] = {
```

#### 891. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9110` → after: `L9152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9152) · [Before (L9110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9110)

```diff
-       return (0, oP.c)(this, xL)[xL].promise
+       return (0, UY.b)(this, Ov)[Ov].promise
```

#### 892. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9114-L9115` → after: `L9156-L9157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9156-L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9156-L9157) · [Before (L9114-L9115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9114-L9115)

```diff
-       const Hm = (0, oP.c)(this, xL)[xL];
-       (0, oP.c)(this, xL)[xL] = null, null === Hm || void 0 === Hm || Hm.resolve(mm)
+       const xm = (0, UY.b)(this, Ov)[Ov];
+       (0, UY.b)(this, Ov)[Ov] = null, null === xm || void 0 === xm || xm.resolve(mm)
```

#### 893. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9118` → after: `L9160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9160) · [Before (L9118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9118)

```diff
-       let Hm = (0, oP.c)(this, YP)[YP];
+       let xm = (0, UY.b)(this, HY)[HY];
```

#### 894. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9120` → after: `L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9162) · [Before (L9120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9120)

```diff
-         const Um = (0, oP.c)(this, DL)[DL],
+         const Qm = (0, UY.b)(this, gv)[gv],
```

#### 895. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9122` → after: `L9164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9164) · [Before (L9122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9122)

```diff
-           Am = (0, oP.c)(this, BL)[BL] ? "in_game" : "loading",
+           Om = (0, UY.b)(this, Yv)[Yv] ? "in_game" : "loading",
```

#### 896. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9127` → after: `L9169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9169) · [Before (L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9127)

```diff
-           return Um === (0, oP.c)(this, DL)[DL] && await (0, oP.c)(this, EL)[EL](dm), !1
+           return Qm === (0, UY.b)(this, gv)[gv] && await (0, UY.b)(this, Wv)[Wv](am), !1
```

#### 897. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9129` → after: `L9171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9171) · [Before (L9129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9129)

```diff
-         if ((0, oP.c)(this, qL)[qL](Hm, mm, Am, Dm), Um !== (0, oP.c)(this, DL)[DL]) return (0, oP.c)(this, cL)[cL](xm), !1;
+         if ((0, UY.b)(this, ov)[ov](xm, mm, Om, nm), Qm !== (0, UY.b)(this, gv)[gv]) return (0, UY.b)(this, Sv)[Sv](Xm), !1;
```

#### 898. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9131` → after: `L9173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9173) · [Before (L9131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9131)

```diff
-           Pm = (0, oP.c)(this, WL)[WL]((() => Bm.f_()));
+           Ym = (0, UY.b)(this, qv)[qv]((() => gm.K9()));
```

#### 899. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9133-L9135` → after: `L9175-L9177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9175-L9177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9175-L9177) · [Before (L9133-L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9133-L9135)

```diff
-         const Lm = this.deps.core.Y_();
-         if (Pm !== Lm) return await (0, oP.c)(this, EL)[EL](new Error(`recorder port version ${Pm}, the core's ${Lm}`)), !1;
-         (0, oP.c)(this, YP)[YP] = Hm
+         const cm = this.deps.core.G9();
+         if (Ym !== cm) return await (0, UY.b)(this, Wv)[Wv](new Error(`recorder port version ${Ym}, the core's ${cm}`)), !1;
+         (0, UY.b)(this, HY)[HY] = xm
```

#### 900. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9139-L9142` → after: `L9181-L9184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9181-L9184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9181-L9184) · [Before (L9139-L9142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9139-L9142)

```diff
-         if (!(0, oP.c)(this, WL)[WL]((() => ((0, oP.c)(this, iP)[iP] = new Um.qHm, (0, oP.c)(this, mL)[mL] = Um.KHm(), !0)))) return !1;
-         (0, oP.c)(this, zL)[zL]();
-         const mm = (0, oP.c)(this, bL)[bL];
-         return (0, oP.c)(this, bL)[bL] = null, mm && (0, oP.c)(this, uL)[uL](lm.dd.Control, mm), (0, oP.c)(this, oL)[oL]()
+         if (!(0, UY.b)(this, qv)[qv]((() => ((0, UY.b)(this, mv)[mv] = new Qm.Umm, (0, UY.b)(this, xv)[xv] = Qm.fmm(), !0)))) return !1;
+         (0, UY.b)(this, Nv)[Nv]();
+         const mm = (0, UY.b)(this, ev)[ev];
+         return (0, UY.b)(this, ev)[ev] = null, mm && (0, UY.b)(this, Iv)[Iv](Dm.Zc.Control, mm), (0, UY.b)(this, Uv)[Uv]()
```

#### 901. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9144` → after: `L9186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9186) · [Before (L9144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9144)

```diff
-         return (0, oP.c)(this, TL)[TL](), await (0, oP.c)(this, EL)[EL](dm), !1
+         return (0, UY.b)(this, Ev)[Ev](), await (0, UY.b)(this, Wv)[Wv](am), !1
```

#### 902. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9149` → after: `L9191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9191) · [Before (L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9149)

```diff
-       return this.deps.core.o_(0), 1 === this.deps.core.o_(1) || ((0, oP.c)(this, TL)[TL](), this.deps.failed(WP), !1)
+       return this.deps.core.jH(0), 1 === this.deps.core.jH(1) || ((0, UY.b)(this, Ev)[Ev](), this.deps.failed(qY), !1)
```

#### 903. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9153` → after: `L9195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9195) · [Before (L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9153)

```diff
-       (0, oP.c)(this, FL)[FL] && (0, oP.c)(this, uL)[uL](lm.dd.Prefs, gP((0, oP.c)(this, FL)[FL].on, (0, oP.c)(this, FL)[FL].seconds)), (0, oP.c)(this, hL)[hL] && (0, oP.c)(this, NL)[NL]((0, oP.c)(this, hL)[hL])
+       (0, UY.b)(this, Kv)[Kv] && (0, UY.b)(this, Iv)[Iv](Dm.Zc.Prefs, MY((0, UY.b)(this, Kv)[Kv].on, (0, UY.b)(this, Kv)[Kv].seconds)), (0, UY.b)(this, yv)[yv] && (0, UY.b)(this, Pv)[Pv]((0, UY.b)(this, yv)[yv])
```

#### 904. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9161` → after: `L9203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9203) · [Before (L9161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9161)

```diff
-           return null !== (mm = null === (Hm = (0, oP.c)(this, FL)[FL]) || void 0 === Hm ? void 0 : Hm.seconds) && void 0 !== mm ? mm : 0
+           return null !== (mm = null === (xm = (0, UY.b)(this, Kv)[Kv]) || void 0 === xm ? void 0 : xm.seconds) && void 0 !== mm ? mm : 0
```

#### 905. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9163-L9166` → after: `L9205-L9208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9205-L9208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9205-L9208) · [Before (L9163-L9166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9163-L9166)

```diff
-         trapped: () => (0, oP.c)(this, HL)[HL],
-         busy: () => (0, oP.c)(this, ML)[ML](),
-         loadInFlight: () => (0, oP.c)(this, AL)[AL],
-         pk: () => (0, oP.c)(this, dL)[dL],
+         trapped: () => (0, UY.b)(this, Qv)[Qv],
+         busy: () => (0, UY.b)(this, Av)[Av](),
+         loadInFlight: () => (0, UY.b)(this, nv)[nv],
+         UF: () => (0, UY.b)(this, Xv)[Xv],
```

#### 906. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9168` → after: `L9210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9210) · [Before (L9168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9168)

```diff
-           (0, oP.c)(this, TL)[TL]()
+           (0, UY.b)(this, Ev)[Ev]()
```

#### 907. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9170` → after: `L9212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9212) · [Before (L9170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9170)

```diff
-         load: () => (0, oP.c)(this, tL)[tL]("recycle")
+         load: () => (0, UY.b)(this, dv)[dv]("recycle")
```

#### 908. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9175-L9176` → after: `L9217-L9218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9217-L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9217-L9218) · [Before (L9175-L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9175-L9176)

```diff
-       (0, oP.c)(this, aL)[aL] ? (0, oP.c)(this, aL)[aL].push([mm, Hm]): (0, oP.c)(this, VL)[VL](((Um, dm) => {
-         const xm = Um.QHm(Hm.length);
+       (0, UY.b)(this, Fv)[Fv] ? (0, UY.b)(this, Fv)[Fv].push([mm, xm]): (0, UY.b)(this, jv)[jv](((Qm, am) => {
+         const Xm = Qm.hmm(xm.length);
```

#### 909. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9182` → after: `L9224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9224) · [Before (L9182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9182)

```diff
-       (0, oP.c)(this, DL)[DL]++, (0, oP.c)(this, LL)[LL] = !1, (0, oP.c)(this, CL)[CL]("Gh"), (0, oP.c)(this, IL)[IL].stop(), this.deps.core.o_(0), (0, oP.c)(this, SL)[SL](), (0, oP.c)(this, HL)[HL] || ((0, oP.c)(this, YP)[YP] = null, this.deps.unload()), (0, oP.c)(this, eL)[eL]( … [truncated]
+       (0, UY.b)(this, gv)[gv]++, (0, UY.b)(this, cv)[cv] = !1, (0, UY.b)(this, fv)[fv]("RK"), (0, UY.b)(this, uv)[uv].stop(), this.deps.core.jH(0), (0, UY.b)(this, pv)[pv](), (0, UY.b)(this, Qv)[Qv] || ((0, UY.b)(this, HY)[HY] = null, this.deps.unload()), (0, UY.b)(this, Bv)[Bv]( … [truncated]
```

#### 910. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9186` → after: `L9228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9228) · [Before (L9186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9186)

```diff
-       (0, oP.c)(this, UL)[UL] = !1, this.deps.busyOrModuleChanged()
+       (0, UY.b)(this, av)[av] = !1, this.deps.busyOrModuleChanged()
```

#### 911. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9190` → after: `L9232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9232) · [Before (L9190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9190)

```diff
-       (0, oP.c)(this, VL)[VL]((mm => {
+       (0, UY.b)(this, jv)[jv]((mm => {
```

#### 912. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9192` → after: `L9234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9234) · [Before (L9192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9192)

```diff
-       })), (0, oP.c)(this, iP)[iP] = null, (0, oP.c)(this, mL)[mL] = null, (0, oP.c)(this, lL)[lL] = null
+       })), (0, UY.b)(this, mv)[mv] = null, (0, UY.b)(this, xv)[xv] = null, (0, UY.b)(this, Dv)[Dv] = null
```

#### 913. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9198` → after: `L9240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9240) · [Before (L9198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9198)

```diff
-       return (null === (mm = (0, oP.c)(this, kL)[kL]) || void 0 === mm ? void 0 : mm.buffer) !== Hm && ((0, oP.c)(this, kL)[kL] = new Uint8Array(Hm)), (0, oP.c)(this, kL)[kL]
+       return (null === (mm = (0, UY.b)(this, bv)[bv]) || void 0 === mm ? void 0 : mm.buffer) !== xm && ((0, UY.b)(this, bv)[bv] = new Uint8Array(xm)), (0, UY.b)(this, bv)[bv]
```

#### 914. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9204` → after: `L9246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9246) · [Before (L9204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9204)

```diff
-       return (null === (mm = (0, oP.c)(this, RL)[RL]) || void 0 === mm ? void 0 : mm.buffer) !== Hm && ((0, oP.c)(this, RL)[RL] = new Uint32Array(Hm, 0, Hm.byteLength >>> 2)), (0, oP.c)(this, RL)[RL]
+       return (null === (mm = (0, UY.b)(this, Vv)[Vv]) || void 0 === mm ? void 0 : mm.buffer) !== xm && ((0, UY.b)(this, Vv)[Vv] = new Uint32Array(xm, 0, xm.byteLength >>> 2)), (0, UY.b)(this, Vv)[Vv]
```

#### 915. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9210` → after: `L9252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9252) · [Before (L9210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9210)

```diff
-       return (null === (Hm = (0, oP.c)(this, lL)[lL]) || void 0 === Hm ? void 0 : Hm.buffer) !== Um && ((0, oP.c)(this, lL)[lL] = new Uint8Array(Um)), (0, oP.c)(this, lL)[lL]
+       return (null === (xm = (0, UY.b)(this, Dv)[Dv]) || void 0 === xm ? void 0 : xm.buffer) !== Qm && ((0, UY.b)(this, Dv)[Dv] = new Uint8Array(Qm)), (0, UY.b)(this, Dv)[Dv]
```

#### 916. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9219-L9221` → after: `L9261-L9263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9261-L9263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9261-L9263) · [Before (L9219-L9221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9219-L9221)

```diff
-       const Hm = (0, oP.c)(this, iP)[iP],
-         Um = (0, oP.c)(this, mL)[mL];
-       if (Hm && Um) return (0, oP.c)(this, WL)[WL]((() => mm(Hm, Um)))
+       const xm = (0, UY.b)(this, mv)[mv],
+         Qm = (0, UY.b)(this, xv)[xv];
+       if (xm && Qm) return (0, UY.b)(this, qv)[qv]((() => mm(xm, Qm)))
```

#### 917. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9225` → after: `L9267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9267) · [Before (L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9225)

```diff
-       if (!(0, oP.c)(this, HL)[HL]) try {
+       if (!(0, UY.b)(this, Qv)[Qv]) try {
```

#### 918. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9228` → after: `L9270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9270) · [Before (L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9228)

```diff
-         if (!(0, oP.c)(this, OL)[OL](Hm)) throw Hm;
+         if (!(0, UY.b)(this, zv)[zv](xm)) throw xm;
```

#### 919. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9234` → after: `L9276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9276) · [Before (L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9234)

```diff
-       return mm instanceof WebAssembly.RuntimeError && ((0, oP.c)(this, HL)[HL] = !0, (0, oP.c)(this, iP)[iP] = null, (0, oP.c)(this, mL)[mL] = null, (0, oP.c)(this, lL)[lL] = null, (0, oP.c)(this, YP)[YP] = null, (0, oP.c)(this, bL)[bL] = null, (0, oP.c)(this, eL)[eL](), (0, oP. … [truncated]
+       return mm instanceof WebAssembly.RuntimeError && ((0, UY.b)(this, Qv)[Qv] = !0, (0, UY.b)(this, mv)[mv] = null, (0, UY.b)(this, xv)[xv] = null, (0, UY.b)(this, Dv)[Dv] = null, (0, UY.b)(this, HY)[HY] = null, (0, UY.b)(this, ev)[ev] = null, (0, UY.b)(this, Bv)[Bv](), (0, UY. … [truncated]
```

#### 920. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9236` → after: `L9278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9278) · [Before (L9236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9236)

```diff
-     var cF = Um(54914);
+     var Sc = Qm(54650);
```

#### 921. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9238` → after: `L9280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9280) · [Before (L9238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9238)

```diff
-       ["skyblock", () => Um.e(70).then((() => Um(66094)))]
+       ["skyblock", () => Qm.e(70).then((() => Qm(65804)))]
```

#### 922. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9244` → after: `L9286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9286) · [Before (L9244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9244)

```diff
-         const Hm = (0, cF.e)(mm);
+         const xm = (0, Sc.c)(mm);
```

#### 923. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9325-L9343` → after: `L9367-L9385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9367-L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9367-L9385) · [Before (L9325-L9343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9325-L9343)

```diff
-     var jF = (0, zP.e)("bindings"),
-       ZF = (0, zP.e)("module"),
-       CF = (0, zP.e)("memory"),
-       nF = (0, zP.e)("trapped"),
-       oF = (0, zP.e)("generation"),
-       zF = (0, zP.e)("loading"),
-       JF = (0, zP.e)("lend"),
-       uF = (0, zP.e)("givenUp"),
-       TF = (0, zP.e)("afterSave"),
-       eF = (0, zP.e)("opens"),
-       SF = (0, zP.e)("saveAskedAt"),
-       rF = (0, zP.e)("unload"),
-       gF = (0, zP.e)("dropModule"),
-       yF = (0, zP.e)("loadFailed"),
-       EF = (0, zP.e)("saveReadsBody"),
-       VF = (0, zP.e)("command"),
- ... (3 more removed lines; see GitHub link above)
+     var sc = (0, NY.b)("bindings"),
+       Gc = (0, NY.b)("module"),
+       fc = (0, NY.b)("memory"),
+       hc = (0, NY.b)("trapped"),
+       Uc = (0, NY.b)("generation"),
+       Nc = (0, NY.b)("loading"),
+       wc = (0, NY.b)("lend"),
+       Ic = (0, NY.b)("givenUp"),
+       Ec = (0, NY.b)("afterSave"),
+       Bc = (0, NY.b)("opens"),
+       pc = (0, NY.b)("saveAskedAt"),
+       lc = (0, NY.b)("unload"),
+       Mc = (0, NY.b)("dropModule"),
+       ic = (0, NY.b)("loadFailed"),
+       Wc = (0, NY.b)("saveReadsBody"),
+       jc = (0, NY.b)("command"),
+ ... (3 more added lines; see GitHub link above)
```

#### 924. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9399` → after: `L9441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9441) · [Before (L9399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9399)

```diff
-         return null !== (0, oP.c)(this, ZF)[ZF] && null === (0, oP.c)(this, TF)[TF]
+         return null !== (0, UY.b)(this, Gc)[Gc] && null === (0, UY.b)(this, Ec)[Ec]
```

#### 925. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9403-L9404` → after: `L9445-L9446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9445-L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9445-L9446) · [Before (L9403-L9404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9403-L9404)

```diff
-         if ((0, oP.c)(this, nF)[nF]) return lm.od.ModuleTrap;
-         let dm = (0, oP.c)(this, jF)[jF];
+         if ((0, UY.b)(this, hc)[hc]) return Dm.gd.ModuleTrap;
+         let am = (0, UY.b)(this, sc)[sc];
```

#### 926. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9406-L9407` → after: `L9448-L9449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9448-L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9448-L9449) · [Before (L9406-L9407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9406-L9407)

```diff
-           const mm = (0, oP.c)(this, oF)[oF];
-           (0, oP.c)(this, zF)[zF]++;
+           const mm = (0, UY.b)(this, Uc)[Uc];
+           (0, UY.b)(this, Nc)[Nc]++;
```

#### 927. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9411` → after: `L9453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9453) · [Before (L9411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9411)

```diff
-             return (0, oP.c)(this, zF)[zF]--, mm !== (0, oP.c)(this, oF)[oF] ? "stopped" : (0, oP.c)(this, yF)[yF](Am, Hm)
+             return (0, UY.b)(this, Nc)[Nc]--, mm !== (0, UY.b)(this, Uc)[Uc] ? "stopped" : (0, UY.b)(this, ic)[ic](Om, xm)
```

#### 928. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9413-L9418` → after: `L9455-L9460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9455-L9460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9455-L9460) · [Before (L9413-L9418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9413-L9418)

```diff
-           if ((0, oP.c)(this, zF)[zF]--, mm !== (0, oP.c)(this, oF)[oF]) return (0, oP.c)(this, jF)[jF] || 0 !== (0, oP.c)(this, zF)[zF] || (0, oP.c)(this, nF)[nF] || this.deps.unload(), "stopped";
-           if ((0, oP.c)(this, nF)[nF]) return lm.od.ModuleTrap;
-           const Um = dm.f_(),
-             xm = this.deps.core.Y_();
-           if (Um !== xm) return (0, oP.c)(this, yF)[yF](new Error(`replay port version ${Um}, the core's ${xm}`), Hm);
-           (0, oP.c)(this, jF)[jF] = dm
+           if ((0, UY.b)(this, Nc)[Nc]--, mm !== (0, UY.b)(this, Uc)[Uc]) return (0, UY.b)(this, sc)[sc] || 0 !== (0, UY.b)(this, Nc)[Nc] || (0, UY.b)(this, hc)[hc] || this.deps.unload(), "stopped";
+           if ((0, UY.b)(this, hc)[hc]) return Dm.gd.ModuleTrap;
+           const Qm = am.K9(),
+             Xm = this.deps.core.G9();
+           if (Qm !== Xm) return (0, UY.b)(this, ic)[ic](new Error(`replay port version ${Qm}, the core's ${Xm}`), xm);
+           (0, UY.b)(this, sc)[sc] = am
```

#### 929. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9420` → after: `L9462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9462) · [Before (L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9420)

```diff
-         if (!(0, oP.c)(this, ZF)[ZF]) {
+         if (!(0, UY.b)(this, Gc)[Gc]) {
```

#### 930. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9422-L9424` → after: `L9464-L9466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9464-L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9464-L9466) · [Before (L9422-L9424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9422-L9424)

```diff
-           if (!(0, oP.c)(this, OF)[OF]((() => {
-               (0, oP.c)(this, ZF)[ZF] = new mm.tHm, (0, oP.c)(this, CF)[CF] = mm.jHm()
-             }))) return lm.od.ModuleTrap
+           if (!(0, UY.b)(this, zc)[zc]((() => {
+               (0, UY.b)(this, Gc)[Gc] = new mm.Emm, (0, UY.b)(this, fc)[fc] = mm.Bmm()
+             }))) return Dm.gd.ModuleTrap
```

#### 931. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9427-L9428` → after: `L9469-L9470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9469-L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9469-L9470) · [Before (L9427-L9428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9427-L9428)

```diff
-         return (0, oP.c)(this, WF)[WF](((Hm, dm) => {
-           null !== (0, oP.c)(this, TF)[TF] && Hm.step(0, 0);
+         return (0, UY.b)(this, qc)[qc](((xm, am) => {
+           null !== (0, UY.b)(this, Ec)[Ec] && xm.step(0, 0);
```

#### 932. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9430-L9431` → after: `L9472-L9473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9472-L9473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9472-L9473) · [Before (L9430-L9431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9430-L9431)

```diff
-           0 !== Am && (new Uint8Array(dm.buffer, Am, mm.length).set(mm), Hm.open(), null !== Um && Hm.ZHm(Um), (0, oP.c)(this, uF)[uF] = (0, oP.c)(this, JF)[JF], (0, oP.c)(this, TF)[TF] = null, (0, oP.c)(this, eF)[eF]++, xm = !0)
-         })) ? xm ? "opening" : lm.od.TooLarge : lm.od.ModuleTrap
+           0 !== Om && (new Uint8Array(am.buffer, Om, mm.length).set(mm), xm.open(), null !== Qm && xm.pmm(Qm), (0, UY.b)(this, Ic)[Ic] = (0, UY.b)(this, wc)[wc], (0, UY.b)(this, Ec)[Ec] = null, (0, UY.b)(this, Bc)[Bc]++, Xm = !0)
+         })) ? Xm ? "opening" : Dm.gd.TooLarge : Dm.gd.ModuleTrap
```

#### 933. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9434-L9436` → after: `L9476-L9478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9476-L9478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9476-L9478) · [Before (L9434-L9436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9434-L9436)

```diff
-         const Hm = (0, oP.c)(this, ZF)[ZF],
-           Um = (0, oP.c)(this, CF)[CF];
-         if (!Hm || !Um || null !== (0, oP.c)(this, TF)[TF]) return;
+         const xm = (0, UY.b)(this, Gc)[Gc],
+           Qm = (0, UY.b)(this, fc)[fc];
+         if (!xm || !Qm || null !== (0, UY.b)(this, Ec)[Ec]) return;
```

#### 934. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9439` → after: `L9481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9481) · [Before (L9439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9439)

```diff
-         } = this.deps, xm = dm.y_(mm);
+         } = this.deps, Xm = am.o4(mm);
```

#### 935. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9444` → after: `L9486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9486) · [Before (L9444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9444)

```diff
-           Dm = Hm.step(Am, xm - Am), Bm = Hm.cHm()
+           nm = xm.step(Om, Xm - Om), gm = xm.Nmm()
```

#### 936. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9446` → after: `L9488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9488) · [Before (L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9446)

```diff
-           return void(0, oP.c)(this, fF)[fF](Lm)
+           return void(0, UY.b)(this, Lc)[Lc](cm)
```

#### 937. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9448` → after: `L9490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9490) · [Before (L9448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9448)

```diff
-         const Pm = dm.n_(1, Dm);
+         const Ym = am.WH(1, nm);
```

#### 938. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9450` → after: `L9492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9492) · [Before (L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9450)

```diff
-           const mm = (0, oP.c)(this, WF)[WF]((mm => {
+           const mm = (0, UY.b)(this, qc)[qc]((mm => {
```

#### 939. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9454` → after: `L9496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9496) · [Before (L9454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9454)

```diff
-           return (0, oP.c)(this, EF)[EF] ? (0, oP.c)(this, TF)[TF] = "drop" : (0, oP.c)(this, gF)[gF](), void dm.r_(lm.od.Port)
+           return (0, UY.b)(this, Wc)[Wc] ? (0, UY.b)(this, Ec)[Ec] = "drop" : (0, UY.b)(this, Mc)[Mc](), void am.u4(Dm.gd.Port)
```

#### 940. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9459-L9460` → after: `L9501-L9502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9501-L9502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9501-L9502) · [Before (L9459-L9460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9459-L9460)

```diff
-         (0, oP.c)(this, VF)[VF]((Hm => {
-           Hm.ZHm(mm)
+         (0, UY.b)(this, jc)[jc]((xm => {
+           xm.pmm(mm)
```

#### 941. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9464` → after: `L9506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9506) · [Before (L9464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9464)

```diff
-         (0, oP.c)(this, VF)[VF]((mm => {
+         (0, UY.b)(this, jc)[jc]((mm => {
```

#### 942. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9469` → after: `L9511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9511) · [Before (L9469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9469)

```diff
-         (0, oP.c)(this, VF)[VF]((mm => {
+         (0, UY.b)(this, jc)[jc]((mm => {
```

#### 943. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9475` → after: `L9517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9517) · [Before (L9475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9475)

```diff
-         (0, oP.c)(this, VF)[VF]((Um => {
+         (0, UY.b)(this, jc)[jc]((Qm => {
```

#### 944. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9480-L9481` → after: `L9522-L9523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9522-L9523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9522-L9523) · [Before (L9480-L9481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9480-L9481)

```diff
-         return (0, oP.c)(this, VF)[VF]((Um => {
-           Um.CHm(mm, Hm)
+         return (0, UY.b)(this, jc)[jc]((Qm => {
+           Qm.lmm(mm, xm)
```

#### 945. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9485-L9486` → after: `L9527-L9528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9527-L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9527-L9528) · [Before (L9485-L9486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9485-L9486)

```diff
-         return (0, oP.c)(this, VF)[VF]((Um => {
-           Um.nHm(mm[0], mm[1], mm[2], Hm[0], Hm[1], Hm[2])
+         return (0, UY.b)(this, jc)[jc]((Qm => {
+           Qm.imm(mm[0], mm[1], mm[2], xm[0], xm[1], xm[2])
```

#### 946. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9490-L9491` → after: `L9532-L9533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9532-L9533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9532-L9533) · [Before (L9490-L9491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9490-L9491)

```diff
-         return (0, oP.c)(this, VF)[VF]((Um => {
-           Um.oHm(mm, Hm)
+         return (0, UY.b)(this, jc)[jc]((Qm => {
+           Qm.Wmm(mm, xm)
```

#### 947. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9495-L9496` → after: `L9537-L9538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9537-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9537-L9538) · [Before (L9495-L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9495-L9496)

```diff
-         return (0, oP.c)(this, VF)[VF]((Um => {
-           Um.zHm(mm, Hm)
+         return (0, UY.b)(this, jc)[jc]((Qm => {
+           Qm.jmm(mm, xm)
```

#### 948. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9500-L9501` → after: `L9542-L9543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9542-L9543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9542-L9543) · [Before (L9500-L9501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9500-L9501)

```diff
-         return (0, oP.c)(this, VF)[VF]((Um => {
-           Um.JHm(mm, Hm)
+         return (0, UY.b)(this, jc)[jc]((Qm => {
+           Qm.qmm(mm, xm)
```

#### 949. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9505` → after: `L9547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9547) · [Before (L9505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9505)

```diff
-         return null === (0, oP.c)(this, JF)[JF] && (0, oP.c)(this, VF)[VF]((Um => {
+         return null === (0, UY.b)(this, wc)[wc] && (0, UY.b)(this, jc)[jc]((Qm => {
```

#### 950. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9510-L9511` → after: `L9552-L9553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9552-L9553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9552-L9553) · [Before (L9510-L9511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9510-L9511)

```diff
-         const mm = (0, oP.c)(this, SF)[SF];
-         if ((0, oP.c)(this, SF)[SF] = null, null !== mm && mm !== (0, oP.c)(this, eF)[eF]) return null;
+         const mm = (0, UY.b)(this, pc)[pc];
+         if ((0, UY.b)(this, pc)[pc] = null, null !== mm && mm !== (0, UY.b)(this, Bc)[Bc]) return null;
```

#### 951. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9514-L9515` → after: `L9556-L9557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9556-L9557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9556-L9557) · [Before (L9514-L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9514-L9515)

```diff
-         if ((0, oP.c)(this, WF)[WF](((mm, dm) => {
-             Hm = mm.save(), 0 !== Hm && (Um = new Uint8Array(dm.buffer, mm.uHm(), mm.THm()).slice())
+         if ((0, UY.b)(this, qc)[qc](((mm, am) => {
+             xm = mm.save(), 0 !== xm && (Qm = new Uint8Array(am.buffer, mm.zmm(), mm.Lmm()).slice())
```

#### 952. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9520` → after: `L9562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9562) · [Before (L9520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9520)

```diff
-           givenUp: () => (0, oP.c)(this, uF)[uF] === dm,
+           givenUp: () => (0, UY.b)(this, Ic)[Ic] === am,
```

#### 953. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9522` → after: `L9564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9564) · [Before (L9522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9522)

```diff
-             if ((0, oP.c)(this, JF)[JF] !== dm || !(0, oP.c)(this, EF)[EF]) return null;
+             if ((0, UY.b)(this, wc)[wc] !== am || !(0, UY.b)(this, Wc)[Wc]) return null;
```

#### 954. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9524-L9526` → after: `L9566-L9568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9566-L9568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9566-L9568) · [Before (L9524-L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9524-L9526)

```diff
-             return (0, oP.c)(this, WF)[WF](((dm, xm) => {
-               const Am = dm.eHm();
-               0 !== Am && mm >= 0 && Hm >= 0 && mm + Hm <= Am && (Um = new Uint8Array(xm.buffer, dm.SHm() + mm, Hm))
+             return (0, UY.b)(this, qc)[qc](((am, Xm) => {
+               const Om = am.Cmm();
+               0 !== Om && mm >= 0 && xm >= 0 && mm + xm <= Om && (Qm = new Uint8Array(Xm.buffer, am.Rmm() + mm, xm))
```

#### 955. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9530-L9532` → after: `L9572-L9574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9572-L9574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9572-L9574) · [Before (L9530-L9532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9530-L9532)

```diff
-             if ((0, oP.c)(this, JF)[JF] !== dm) return;
-             (0, oP.c)(this, JF)[JF] = null, (0, oP.c)(this, uF)[uF] = null, (0, oP.c)(this, WF)[WF]((mm => {
-               mm.rHm()
+             if ((0, UY.b)(this, wc)[wc] !== am) return;
+             (0, UY.b)(this, wc)[wc] = null, (0, UY.b)(this, Ic)[Ic] = null, (0, UY.b)(this, qc)[qc]((mm => {
+               mm.mxm()
```

#### 956. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9534-L9535` → after: `L9576-L9577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9576-L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9576-L9577) · [Before (L9534-L9535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9534-L9535)

```diff
-             const mm = (0, oP.c)(this, TF)[TF];
-             (0, oP.c)(this, TF)[TF] = null, "unload" === mm ? (0, oP.c)(this, rF)[rF]() : "drop" === mm && (0, oP.c)(this, gF)[gF]()
+             const mm = (0, UY.b)(this, Ec)[Ec];
+             (0, UY.b)(this, Ec)[Ec] = null, "unload" === mm ? (0, UY.b)(this, lc)[lc]() : "drop" === mm && (0, UY.b)(this, Mc)[Mc]()
```

#### 957. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9538` → after: `L9580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9580) · [Before (L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9538)

```diff
-         return (0, oP.c)(this, JF)[JF] = dm, dm
+         return (0, UY.b)(this, wc)[wc] = am, am
```

#### 958. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9541` → after: `L9583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9583) · [Before (L9541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9541)

```diff
-         (0, oP.c)(this, SF)[SF] = (0, oP.c)(this, eF)[eF]
+         (0, UY.b)(this, pc)[pc] = (0, UY.b)(this, Bc)[Bc]
```

#### 959. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9544-L9545` → after: `L9586-L9587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9586-L9587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9586-L9587) · [Before (L9544-L9545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9544-L9545)

```diff
-         (0, oP.c)(this, VF)[VF]((Hm => {
-           Hm.gHm(mm)
+         (0, UY.b)(this, jc)[jc]((xm => {
+           xm.xxm(mm)
```

#### 960. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9549-L9550` → after: `L9591-L9592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9591-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9591-L9592) · [Before (L9549-L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9549-L9550)

```diff
-         (0, oP.c)(this, VF)[VF]((Hm => {
-           Hm.yHm(mm)
+         (0, UY.b)(this, jc)[jc]((xm => {
+           xm.Qxm(mm)
```

#### 961. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9554` → after: `L9596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9596) · [Before (L9554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9554)

```diff
-         (0, oP.c)(this, VF)[VF]((mm => {
+         (0, UY.b)(this, jc)[jc]((mm => {
```

#### 962. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9559` → after: `L9601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9601) · [Before (L9559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9559)

```diff
-         (0, oP.c)(this, oF)[oF]++, (0, oP.c)(this, EF)[EF] && ((0, oP.c)(this, WF)[WF]((mm => {
+         (0, UY.b)(this, Uc)[Uc]++, (0, UY.b)(this, Wc)[Wc] && ((0, UY.b)(this, qc)[qc]((mm => {
```

#### 963. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9561` → after: `L9603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9603) · [Before (L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9561)

```diff
-         })), (0, oP.c)(this, ZF)[ZF]) ? (0, oP.c)(this, TF)[TF] = "unload" : (0, oP.c)(this, rF)[rF]()
+         })), (0, UY.b)(this, Gc)[Gc]) ? (0, UY.b)(this, Ec)[Ec] = "unload" : (0, UY.b)(this, lc)[lc]()
```

#### 964. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9566` → after: `L9608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9608) · [Before (L9566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9566)

```diff
-       (0, oP.c)(this, gF)[gF](), (0, oP.c)(this, nF)[nF] || ((0, oP.c)(this, jF)[jF] = null, this.deps.unload())
+       (0, UY.b)(this, Mc)[Mc](), (0, UY.b)(this, hc)[hc] || ((0, UY.b)(this, sc)[sc] = null, this.deps.unload())
```

#### 965. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9570` → after: `L9612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9612) · [Before (L9570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9570)

```diff
-       (0, oP.c)(this, WF)[WF]((mm => {
+       (0, UY.b)(this, qc)[qc]((mm => {
```

#### 966. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9572` → after: `L9614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9614) · [Before (L9572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9572)

```diff
-       })), (0, oP.c)(this, ZF)[ZF] = null, (0, oP.c)(this, CF)[CF] = null
+       })), (0, UY.b)(this, Gc)[Gc] = null, (0, UY.b)(this, fc)[fc] = null
```

#### 967. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9577` → after: `L9619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9619) · [Before (L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9577)

```diff
-       }) ? "reloading" : lm.od.ModuleLoad
+       }) ? "reloading" : Dm.gd.ModuleLoad
```

#### 968. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9581` → after: `L9623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9623) · [Before (L9581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9581)

```diff
-       return null !== (0, oP.c)(this, JF)[JF] && (0, oP.c)(this, uF)[uF] !== (0, oP.c)(this, JF)[JF]
+       return null !== (0, UY.b)(this, wc)[wc] && (0, UY.b)(this, Ic)[Ic] !== (0, UY.b)(this, wc)[wc]
```

#### 969. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9585` → after: `L9627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9627) · [Before (L9585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9585)

```diff
-       return null === (0, oP.c)(this, TF)[TF] && (0, oP.c)(this, WF)[WF](mm)
+       return null === (0, UY.b)(this, Ec)[Ec] && (0, UY.b)(this, qc)[qc](mm)
```

#### 970. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9589-L9591` → after: `L9631-L9633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9631-L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9631-L9633) · [Before (L9589-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9589-L9591)

```diff
-       const Hm = (0, oP.c)(this, ZF)[ZF],
-         Um = (0, oP.c)(this, CF)[CF];
-       return !(!Hm || !Um) && (0, oP.c)(this, OF)[OF]((() => {
+       const xm = (0, UY.b)(this, Gc)[Gc],
+         Qm = (0, UY.b)(this, fc)[fc];
+       return !(!xm || !Qm) && (0, UY.b)(this, zc)[zc]((() => {
```

#### 971. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9597` → after: `L9639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9639) · [Before (L9597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9597)

```diff
-       if ((0, oP.c)(this, nF)[nF]) return !1;
+       if ((0, UY.b)(this, hc)[hc]) return !1;
```

#### 972. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9601` → after: `L9643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9643) · [Before (L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9601)

```diff
-         return (0, oP.c)(this, fF)[fF](Hm), !1
+         return (0, UY.b)(this, Lc)[Lc](xm), !1
```

#### 973. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9607` → after: `L9649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9649) · [Before (L9607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9607)

```diff
-       (0, oP.c)(this, nF)[nF] = !0, (0, oP.c)(this, ZF)[ZF] = null, (0, oP.c)(this, CF)[CF] = null, (0, oP.c)(this, jF)[jF] = null, this.deps.crash(this.deps.markTrapped(mm)), this.deps.core.r_(lm.od.ModuleTrap)
+       (0, UY.b)(this, hc)[hc] = !0, (0, UY.b)(this, Gc)[Gc] = null, (0, UY.b)(this, fc)[fc] = null, (0, UY.b)(this, sc)[sc] = null, this.deps.crash(this.deps.markTrapped(mm)), this.deps.core.u4(Dm.gd.ModuleTrap)
```

#### 974. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9609-L9610` → after: `L9651-L9652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9651-L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9651-L9652) · [Before (L9609-L9610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9609-L9610)

```diff
-     var Ah = Um(10250),
-       Dh = Um(45164);
+     var nK = Qm(10187),
+       gK = Qm(44768);
```

#### 975. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9621` → after: `L9663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9663) · [Before (L9621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9621)

```diff
-         case lm.vd.FlyingText: {
+         case Dm.pd.FlyingText: {
```

#### 976. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9626` → after: `L9668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9668) · [Before (L9626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9626)

```diff
-             return void console.warn(`${Bh} a replay's flying text isn't JSON`, Lm)
+             return void console.warn(`${YK} a replay's flying text isn't JSON`, cm)
```

#### 977. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9628` → after: `L9670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9670) · [Before (L9628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9628)

```diff
-           Pm.l.Oh("forceFlyingMiddleMessage", {
+           Ym.k.LK("forceFlyingMiddleMessage", {
```

#### 978. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9630` → after: `L9672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9672) · [Before (L9630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9630)

```diff
-             Hd: mm.Hd,
+             BQ: mm.BQ,
```

#### 979. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9632` → after: `L9674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9674) · [Before (L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9632)

```diff
-             Ud: mm.Ud
+             pQ: mm.pQ
```

#### 980. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9636` → after: `L9678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9678) · [Before (L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9636)

```diff
-         case lm.vd.PlayerKilled:
+         case Dm.pd.PlayerKilled:
```

#### 981. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9640` → after: `L9682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9682) · [Before (L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9640)

```diff
-               deadEId: null !== (Hm = Lh(mm.dead)) && void 0 !== Hm ? Hm : "",
+               deadEId: null !== (xm = cK(mm.dead)) && void 0 !== xm ? xm : "",
```

#### 982. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9642` → after: `L9684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9684) · [Before (L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9642)

```diff
-               withItem: null !== (Um = mm.withItem) && void 0 !== Um ? Um : "",
+               withItem: null !== (Qm = mm.withItem) && void 0 !== Qm ? Qm : "",
```

#### 983. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9647` → after: `L9689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9689) · [Before (L9647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9647)

```diff
-         case lm.vd.Killfeed:
+         case Dm.pd.Killfeed:
```

#### 984. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9653-L9654` → after: `L9695-L9696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9695-L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9695-L9696) · [Before (L9653-L9654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9653-L9654)

```diff
-                 name: null !== (dm = mm.killerName) && void 0 !== dm ? dm : void 0,
-                 colour: null !== (xm = mm.killerColour) && void 0 !== xm ? xm : void 0
+                 name: null !== (am = mm.killerName) && void 0 !== am ? am : void 0,
+                 colour: null !== (Xm = mm.killerColour) && void 0 !== Xm ? Xm : void 0
```

#### 985. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9658-L9659` → after: `L9700-L9701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9700-L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9700-L9701) · [Before (L9658-L9659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9658-L9659)

```diff
-                 name: null !== (Am = mm.victimName) && void 0 !== Am ? Am : void 0,
-                 colour: null !== (Dm = mm.victimColour) && void 0 !== Dm ? Dm : void 0
+                 name: null !== (Om = mm.victimName) && void 0 !== Om ? Om : void 0,
+                 colour: null !== (nm = mm.victimColour) && void 0 !== nm ? nm : void 0
```

#### 986. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9661` → after: `L9703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9703) · [Before (L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9661)

```diff
-               withItem: null !== (Bm = mm.withItem) && void 0 !== Bm ? Bm : ""
+               withItem: null !== (gm = mm.withItem) && void 0 !== gm ? gm : ""
```

#### 987. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9671` → after: `L9713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9713) · [Before (L9671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9671)

```diff
-       return Number.isInteger(Hm) && Hm > LP && Hm <= 2147483647 ? Hm : null
+       return Number.isInteger(xm) && xm > cY && xm <= 2147483647 ? xm : null
```

#### 988. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9683` → after: `L9725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9725) · [Before (L9683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9683)

```diff
-       const Hm = (0, sP.h)(hD.Nc.PlayerKilled, (Hm => {
+       const xm = (0, tY.k)(vn.Wc.PlayerKilled, (xm => {
```

#### 989. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9685-L9686` → after: `L9727-L9728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9727-L9728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9727-L9728) · [Before (L9685-L9686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9685-L9686)

```diff
-           const xm = (0, NP.m)(Hm);
-           if (!(0, NP.e)(xm)) return;
+           const Xm = (0, PY.j)(xm);
+           if (!(0, PY.b)(Xm)) return;
```

#### 990. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9693` → after: `L9735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9735) · [Before (L9693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9693)

```diff
-           mm.recordPlayerKilled(null !== (Um = bh(Am)) && void 0 !== Um ? Um : LP, null !== (dm = bh(Dm)) && void 0 !== dm ? dm : LP, "number" === typeof Pm ? Pm : 0, "string" === typeof Bm ? Bm : "")
+           mm.recordPlayerKilled(null !== (Qm = eK(Om)) && void 0 !== Qm ? Qm : cY, null !== (am = eK(nm)) && void 0 !== am ? am : cY, "number" === typeof Ym ? Ym : 0, "string" === typeof gm ? gm : "")
```

#### 991. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9695-L9697` → after: `L9737-L9739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9737-L9739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9737-L9739) · [Before (L9695-L9697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9695-L9697)

```diff
-         Um = (0, sP.h)(hD.Nc.CustomKillfeed, (Hm => {
-           const Um = (0, NP.m)(Hm);
-           if (!(0, NP.e)(Um) || !(0, NP.e)(Um.killer) || !(0, NP.e)(Um.victim)) return;
+         Qm = (0, tY.k)(vn.Wc.CustomKillfeed, (xm => {
+           const Qm = (0, PY.j)(xm);
+           if (!(0, PY.b)(Qm) || !(0, PY.b)(Qm.killer) || !(0, PY.b)(Qm.victim)) return;
```

#### 992. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9703` → after: `L9745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9745) · [Before (L9703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9703)

```diff
-           mm.recordKillfeed(ah(dm), ah(xm), "string" === typeof Am ? Am : null)
+           mm.recordKillfeed(FK(am), FK(Xm), "string" === typeof Om ? Om : null)
```

#### 993. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9716` → after: `L9758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9758) · [Before (L9716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9716)

```diff
-         } = Wd.d.get("clientEscMenuOptions"), xm = `${Um}:${dm}`;
+         } = Wa.e.get("clientEscMenuOptions"), Xm = `${Qm}:${am}`;
```

#### 994. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9719` → after: `L9761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9761) · [Before (L9719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9719)

```diff
-       return Um(), (0, Pm.p)("appManagerUpdated|clientEscMenuOptions", Um)
+       return Qm(), (0, Ym.n)("appManagerUpdated|clientEscMenuOptions", Qm)
```

#### 995. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9735` → after: `L9777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9777) · [Before (L9735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9735)

```diff
-         return mm.isStopped ? Um : Hm(...arguments)
+         return mm.isStopped ? Qm : xm(...arguments)
```

#### 996. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9739` → after: `L9781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9781) · [Before (L9739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9739)

```diff
-       open: () => Promise.reject(new Error(YB.c.coreStopped.text)),
+       open: () => Promise.reject(new Error(Hg.d.coreStopped.text)),
```

#### 997. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9747` → after: `L9789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9789) · [Before (L9747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9747)

```diff
-       return Um.e(92).then((() => Um(66077)))
+       return Qm.e(92).then((() => Qm(65786)))
```

#### 998. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9751` → after: `L9793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9793) · [Before (L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9751)

```diff
-       (0, YB.j)({
+       (0, Hg.l)({
```

#### 999. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9763` → after: `L9805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9805) · [Before (L9763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9763)

```diff
-         } = mm, Am = () => mm.memory().buffer, Bm = () => Hm.isStopped ? null : Hm.rings.cmd, Pm = Mh(Hm, ((mm, Hm) => xm.n_(mm, Hm)), 0), Lm = () => xm.Y_();
+         } = mm, Om = () => mm.memory().buffer, gm = () => xm.isStopped ? null : xm.rings.cmd, Ym = AK(xm, ((mm, xm) => Xm.WH(mm, xm)), 0), cm = () => Xm.G9();
```

#### 1000. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9767-L9771` → after: `L9809-L9813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9809-L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9809-L9813) · [Before (L9767-L9771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9767-L9771)

```diff
-             y_: Mh(Hm, (mm => xm.y_(mm)), -1),
-             n_: Pm,
-             Y_: Lm,
-             r_: Mh(Hm, (mm => {
-               xm.r_(mm)
+             o4: AK(xm, (mm => Xm.o4(mm)), -1),
+             WH: Ym,
+             G9: cm,
+             u4: AK(xm, (mm => {
+               Xm.u4(mm)
```

#### 1001. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9775` → after: `L9817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9817) · [Before (L9775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9775)

```diff
-           load: async () => (Fm = await Um.e(93).then((() => Um(66089))), Fm.loadReplayModule()),
+           load: async () => (Km = await Qm.e(93).then((() => Qm(65794))), Km.loadReplayModule()),
```

#### 1002. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9793-L9796` → after: `L9835-L9838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9835-L9838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9835-L9838) · [Before (L9793-L9796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9793-L9796)

```diff
-             o_: Mh(Hm, (mm => xm.o_(mm)), 0),
-             J_: Mh(Hm, (mm => xm.J_(mm)), 0),
-             n_: Pm,
-             Y_: Lm
+             jH: AK(xm, (mm => Xm.jH(mm)), 0),
+             RH: AK(xm, (mm => Xm.RH(mm)), 0),
+             WH: Ym,
+             G9: cm
```

#### 1003. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9806` → after: `L9848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9848) · [Before (L9806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9806)

```diff
-               console.warn(`${hh} the recorder module didn't prefetch, so a save loads it:`, mm)
+               console.warn(`${yK} the recorder module didn't prefetch, so a save loads it:`, mm)
```

#### 1004. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9820` → after: `L9862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9862) · [Before (L9820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9820)

```diff
-           loadsAhead: () => !Ih(mm.options) && (0, HP.b)(),
+           loadsAhead: () => !uK(mm.options) && (0, QY.c)(),
```

#### 1005. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9822` → after: `L9864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9864) · [Before (L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9822)

```diff
-             (0, fB.R)({
+             (0, Lg.O)({
```

#### 1006. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9843-L9845` → after: `L9885-L9887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9885-L9887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9885-L9887) · [Before (L9843-L9845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9843-L9845)

```diff
-             bmm: Mh(Hm, (mm => xm.bmm(mm)), 0),
-             e_: Mh(Hm, (() => {
-               xm.e_()
+             Q_: AK(xm, (mm => Xm.Q_(mm)), 0),
+             O4: AK(xm, (() => {
+               Xm.O4()
```

#### 1007. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9847-L9848` → after: `L9889-L9890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9889-L9890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9889-L9890) · [Before (L9847-L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9847-L9848)

```diff
-             Bk: Mh(Hm, (() => xm.Bk()), 0),
-             E_: Mh(Hm, (() => xm.E_()), 0)
+             DF: AK(xm, (() => Xm.DF()), 0),
+             W4: AK(xm, (() => Xm.W4()), 0)
```

#### 1008. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9861` → after: `L9903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9903) · [Before (L9861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9861)

```diff
-             console.warn(`${hh} the recorded game's replay hooks:`, mm)
+             console.warn(`${yK} the recorded game's replay hooks:`, mm)
```

#### 1009. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9869` → after: `L9911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9911) · [Before (L9869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9869)

```diff
-             Um !== km && (km = Um, (0, mP.$)())
+             Qm !== bm && (bm = Qm, (0, xY.Y)())
```

#### 1010. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9877` → after: `L9919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9919) · [Before (L9877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9877)

```diff
-             notify: YB.j,
+             notify: Hg.l,
```

#### 1011. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9880` → after: `L9922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9922) · [Before (L9880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9880)

```diff
-               null === (mm = (0, UP.j)()) || void 0 === mm || mm.recorderChanged(), Rm()
+               null === (mm = (0, aY.k)()) || void 0 === mm || mm.recorderChanged(), Vm()
```

#### 1012. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9884` → after: `L9926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9926) · [Before (L9884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9884)

```diff
-               null === (mm = (0, UP.j)()) || void 0 === mm || mm.viewerChanged()
+               null === (mm = (0, aY.k)()) || void 0 === mm || mm.viewerChanged()
```

#### 1013. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9889` → after: `L9931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9931) · [Before (L9889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9889)

```diff
-                 const xm = hD.Wb[Hm.key];
+                 const Xm = vn.ac[xm.key];
```

#### 1014. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9891-L9892` → after: `L9933-L9934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9933-L9934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9933-L9934) · [Before (L9891-L9892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9891-L9892)

```diff
-                 let Am = null !== (Um = Hm.value) && void 0 !== Um ? Um : JSON.parse(JSON.stringify(null !== (dm = Ah.c[xm]) && void 0 !== dm ? dm : null));
-                 if (null !== Hm.value && Hm.key < hD.rc.Environment && "string" === typeof Am) try {
+                 let Om = null !== (Qm = xm.value) && void 0 !== Qm ? Qm : JSON.parse(JSON.stringify(null !== (am = nK.b[Xm]) && void 0 !== am ? am : null));
+                 if (null !== xm.value && xm.key < vn.zc.Environment && "string" === typeof Om) try {
```

#### 1015. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9895` → after: `L9937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9937) · [Before (L9895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9895)

```diff
-                   return void console.warn(`${Bh} a replay's ${xm} isn't JSON`, Dm)
+                   return void console.warn(`${YK} a replay's ${Xm} isn't JSON`, nm)
```

#### 1016. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9904` → after: `L9946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9946) · [Before (L9904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9904)

```diff
-               this.entityHooks.opened((0, Dm.Db)(Hm)), mm.replayShaderPack(Hm)
+               this.entityHooks.opened((0, nm.qb)(xm)), mm.replayShaderPack(xm)
```

#### 1017. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9910` → after: `L9952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9952) · [Before (L9910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9910)

```diff
-             viewerOpen: iB.c,
+             viewerOpen: mY.b,
```

#### 1018. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9912` → after: `L9954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9954) · [Before (L9912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9912)

```diff
-               (0, GB.k)(mm)
+               (0, Cg.n)(mm)
```

#### 1019. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9914` → after: `L9956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9956) · [Before (L9914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9914)

```diff
-             canDownload: GB.i
+             canDownload: Cg.j
```

#### 1020. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9916` → after: `L9958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9958) · [Before (L9916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9916)

```diff
-         this.runtime = lm, dm.replay = lm.sink, (0, UP.t)(lm, {
+         this.runtime = Dm, am.replay = Dm.sink, (0, aY.s)(Dm, {
```

#### 1021. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9929-L9930` → after: `L9971-L9972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9971-L9972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9971-L9972) · [Before (L9929-L9930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9929-L9930)

```diff
-         this.freecam = Im, (0, UP.s)(Im), this.recordedOptions = function(mm, Hm) {
-           const Um = hD.Wb,
+         this.freecam = um, (0, aY.r)(um), this.recordedOptions = function(mm, xm) {
+           const Qm = vn.ac,
```

#### 1022. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9942` → after: `L9984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9984) · [Before (L9942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9942)

```diff
-         }(lm.recorder, mm.options), this.stops = [(0, KD.o)((mm => {
+         }(Dm.recorder, mm.options), this.stops = [(0, tn.j)((mm => {
```

#### 1023. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9949` → after: `L9991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9991) · [Before (L9949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9949)

```diff
-         })), (0, KD.A)(((mm, Hm) => {
+         })), (0, tn.r)(((mm, xm) => {
```

#### 1024. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9974` → after: `L10016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10016) · [Before (L9974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9974)

```diff
-           Um && (null === (dm = (0, UP.j)()) || void 0 === dm || dm.keyDown(Hm))
+           Qm && (null === (am = (0, aY.k)()) || void 0 === am || am.keyDown(xm))
```

#### 1025. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9980` → after: `L10022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10022) · [Before (L9980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9980)

```diff
-         (0, wB.d)({
+         (0, Rg.g)({
```

#### 1026. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10007` → after: `L10049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10049) · [Before (L10007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10007)

```diff
-           if (mm.phase === lm.I.Activated) {
+           if (mm.phase === Dm.N.Activated) {
```

#### 1027. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10011` → after: `L10053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10053) · [Before (L10011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10011)

```diff
-               lobbyType: (0, nm.o)(Hm.lobbyName),
+               lobbyType: (0, fm.i)(xm.lobbyName),
```

#### 1028. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10015` → after: `L10057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10057) · [Before (L10015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10015)

```diff
-           } else mm.phase !== lm.I.Left && mm.phase !== lm.I.Closed || mm.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
+           } else mm.phase !== Dm.N.Left && mm.phase !== Dm.N.Closed || mm.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
```

#### 1029. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10021` → after: `L10063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10063) · [Before (L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10021)

```diff
-           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, UP.p)() === this.runtime && (0, UP.t)(null), (0, UP.m)() === this.freecam && (0, UP.s)(null), (0, wB.d)(Kh), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
+           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, aY.o)() === this.runtime && (0, aY.s)(null), (0, aY.l)() === this.freecam && (0, aY.r)(null), (0, Rg.g)(ZK), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
```

#### 1030. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10028-L10029` → after: `L10070-L10071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10070-L10071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10070-L10071) · [Before (L10028-L10029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10028-L10029)

```diff
-         if (Um.isStopped) throw new Error(YB.c.coreStopped.text);
-         if (mm.byteLength > ph) throw new Error(YB.c.cantOpen.text);
+         if (Qm.isStopped) throw new Error(Hg.d.coreStopped.text);
+         if (mm.byteLength > JK) throw new Error(Hg.d.cantOpen.text);
```

#### 1031. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10035` → after: `L10077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10077) · [Before (L10035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10035)

```diff
-             return Hm.inPlayback || (0, KD.K)().leaveGame(null), Hm
+             return xm.inPlayback || (0, tn.z)().leaveGame(null), xm
```

#### 1032. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10038` → after: `L10080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10080) · [Before (L10038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10038)

```diff
-           throw console.warn(`${hh} the replay viewer didn't load`, Am), new Error(YB.c.viewerLoadFailed.text)
+           throw console.warn(`${yK} the replay viewer didn't load`, Om), new Error(Hg.d.viewerLoadFailed.text)
```

#### 1033. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10040-L10041` → after: `L10082-L10083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10082-L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10082-L10083) · [Before (L10040-L10041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10040-L10041)

```diff
-         if (Um.isStopped) throw new Error(YB.c.coreStopped.text);
-         await xm.open(mm, Hm), (0, fB.T)(performance.now() - dm)
+         if (Qm.isStopped) throw new Error(Hg.d.coreStopped.text);
+         await Xm.open(mm, xm), (0, Lg.S)(performance.now() - am)
```

#### 1034. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10044-L10049` → after: `L10086-L10091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10086-L10091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10086-L10091) · [Before (L10044-L10049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10044-L10049)

```diff
-     var vh = Um(42394),
-       Xh = Um(42476),
-       th = Um(45013),
-       jh = Um(45113),
-       Zh = Um(4164),
-       Ch = Um(45044);
+     var TK = Qm(41997),
+       rK = Qm(42078),
+       dK = Qm(44638),
+       sK = Qm(44734),
+       GK = Qm(4176),
+       fK = Qm(44668);
```

#### 1035. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10057` → after: `L10099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10099) · [Before (L10057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10057)

```diff
-         super(`sky image decode abandoned, unsettled after ${th.b} ms`), this.name = "SkyDecodeAbandoned"
+         super(`sky image decode abandoned, unsettled after ${dK.e} ms`), this.name = "SkyDecodeAbandoned"
```

#### 1036. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10089` → after: `L10131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10131) · [Before (L10089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10089)

```diff
-               xm = null !== (Am = this.running) && void 0 !== Am ? Am : this.started()
+               Xm = null !== (Om = this.running) && void 0 !== Om ? Om : this.started()
```

#### 1037. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10144` → after: `L10186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10186) · [Before (L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10144)

```diff
-         takes: th.H,
+         takes: dK.C,
```

#### 1038. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10164` → after: `L10206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10206) · [Before (L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10164)

```diff
-         this.host = mm, this.sets = new Map, this.table = [], this.generation = 0, this.pk = !1
+         this.host = mm, this.sets = new Map, this.table = [], this.generation = 0, this.UF = !1
```

#### 1039. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10168` → after: `L10210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10210) · [Before (L10168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10168)

```diff
-           if (mm.byteLength !== lm.Hd) return null;
+           if (mm.byteLength !== Dm.Ad) return null;
```

#### 1040. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10175` → after: `L10217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10217) · [Before (L10175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10175)

```diff
-         Hm && !this.pk && (Hm.release !== lm.Jd && this.release(Hm.release), Hm.want !== lm.Jd && this.want(Hm.want))
+         xm && !this.UF && (xm.release !== Dm.Ed && this.release(xm.release), xm.want !== Dm.Ed && this.want(xm.want))
```

#### 1041. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10178` → after: `L10220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10220) · [Before (L10178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10178)

```diff
-         if (!this.pk) {
+         if (!this.UF) {
```

#### 1042. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10184-L10185` → after: `L10226-L10227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10226-L10227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10226-L10227) · [Before (L10184-L10185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10184-L10185)

```diff
-         if (this.pk) return;
-         this.pk = !0, this.generation++, this.table = [];
+         if (this.UF) return;
+         this.UF = !0, this.generation++, this.table = [];
```

#### 1043. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10191` → after: `L10233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10233) · [Before (L10191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10191)

```diff
-             this.host.WG(mm)
+             this.host.jW(mm)
```

#### 1044. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10208` → after: `L10250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10250) · [Before (L10208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10208)

```diff
-         if (!Um || 1 !== Um.urls.length && Um.urls.length !== hD.Gc.CubeFaces) return this.host.sendReady(Eh(mm)), void this.host.onLoadFailed(mm, "", new Error(`no image set ${mm}`));
+         if (!Qm || 1 !== Qm.urls.length && Qm.urls.length !== vn.Rc.CubeFaces) return this.host.sendReady(WK(mm)), void this.host.onLoadFailed(mm, "", new Error(`no image set ${mm}`));
```

#### 1045. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10226` → after: `L10268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10268) · [Before (L10226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10226)

```diff
-           if (!Pm || !Um.wanted) return this.pk ? void this.releaseAfterDispose(Bm.map(gh)) : (this.releaseAll(Bm.map(gh)), void(Pm && this.sets.delete(mm)));
+           if (!Ym || !Qm.wanted) return this.UF ? void this.releaseAfterDispose(gm.map(MK)) : (this.releaseAll(gm.map(MK)), void(Ym && this.sets.delete(mm)));
```

#### 1046. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10233` → after: `L10275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10275) · [Before (L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10233)

```diff
-         const [xm] = dm, Am = [xm.width, xm.height], Dm = dm.every((mm => mm.width === Am[0] && mm.height === Am[1])), Bm = Hm.urls.length === hD.Gc.CubeFaces;
+         const [Xm] = am, Om = [Xm.width, Xm.height], nm = am.every((mm => mm.width === Om[0] && mm.height === Om[1])), gm = xm.urls.length === vn.Rc.CubeFaces;
```

#### 1047. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10237` → after: `L10279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10279) · [Before (L10237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10237)

```diff
-           return void this.host.onLoadFailed(mm, Hm.urls[0], new Error(`set ${mm}'s images can't make its texture: ${Um.join(", ")}`))
+           return void this.host.onLoadFailed(mm, xm.urls[0], new Error(`set ${mm}'s images can't make its texture: ${Qm.join(", ")}`))
```

#### 1048. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10253` → after: `L10295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10295) · [Before (L10253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10253)

```diff
-         for (const Hm of mm) this.host.WG(Hm)
+         for (const xm of mm) this.host.jW(xm)
```

#### 1049. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10257` → after: `L10299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10299) · [Before (L10257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10257)

```diff
-           this.host.WG(Hm)
+           this.host.jW(xm)
```

#### 1050. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10267` → after: `L10309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10309) · [Before (L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10267)

```diff
-       const dm = new Uint8Array(hD.Gc.SkyImagesReadyBytes),
+       const am = new Uint8Array(vn.Rc.SkyImagesReadyBytes),
```

#### 1051. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10269` → after: `L10311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10311) · [Before (L10269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10269)

```diff
-       return xm.setUint16(0, mm, !0), xm.setUint16(2, Hm.length, !0), xm.setUint16(4, Um[0], !0), xm.setUint16(6, Um[1], !0), Hm.slice(0, hD.Gc.CubeFaces).forEach(((mm, Hm) => {
+       return Xm.setUint16(0, mm, !0), Xm.setUint16(2, xm.length, !0), Xm.setUint16(4, Qm[0], !0), Xm.setUint16(6, Qm[1], !0), xm.slice(0, vn.Rc.CubeFaces).forEach(((mm, xm) => {
```

#### 1052. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10275` → after: `L10317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10317) · [Before (L10275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10275)

```diff
-       const Hm = new Uint8Array(hD.Gc.SkyImagesReadyBytes),
+       const xm = new Uint8Array(vn.Rc.SkyImagesReadyBytes),
```

#### 1053. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10277` → after: `L10319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10319) · [Before (L10277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10277)

```diff
-       return Um.setUint16(0, mm, !0), Um.setUint16(2, hD.Gc.Failed, !0), Hm
+       return Qm.setUint16(0, mm, !0), Qm.setUint16(2, vn.Rc.Failed, !0), xm
```

#### 1054. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10303` → after: `L10345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10345) · [Before (L10303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10303)

```diff
-               dm = Um && (null !== (Bm = this.olderByKey.get(mm)) && void 0 !== Bm ? Bm : 0) >= 1;
+               am = Qm && (null !== (gm = this.olderByKey.get(mm)) && void 0 !== gm ? gm : 0) >= 1;
```

#### 1055. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10330` → after: `L10372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10372) · [Before (L10330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10330)

```diff
-         }), th.b);
+         }), dK.e);
```

#### 1056. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10347` → after: `L10389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10389) · [Before (L10347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10347)

```diff
-         const dm = (null !== (Um = this.olderByKey.get(mm)) && void 0 !== Um ? Um : 0) + Hm;
+         const am = (null !== (Qm = this.olderByKey.get(mm)) && void 0 !== Qm ? Qm : 0) + xm;
```

#### 1057. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10379` → after: `L10421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10421) · [Before (L10379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10379)

```diff
-         xm = await (0, Zh.J)(mm)
+         Xm = await (0, GK.C)(mm)
```

#### 1058. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10381` → after: `L10423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10423) · [Before (L10381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10381)

```diff
-         throw new th.e("fetch", mm, {
+         throw new dK.g("fetch", mm, {
```

#### 1059. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10405` → after: `L10447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10447) · [Before (L10405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10405)

```diff
-         throw new th.e("decode", mm, {
+         throw new dK.g("decode", mm, {
```

#### 1060. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10409` → after: `L10451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10451) · [Before (L10409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10409)

```diff
-       const Dm = xm.byteLength <= Am.width * Am.height * 4 ? xm : null;
+       const nm = Xm.byteLength <= Om.width * Om.height * 4 ? Xm : null;
```

#### 1061. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10411` → after: `L10453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10453) · [Before (L10411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10411)

```diff
-         id: (0, th.u)(Am, null !== Dm && void 0 !== Dm ? Dm : new Uint8Array(0), Oh(Dm, mm, dm), mm),
+         id: (0, dK.t)(Om, null !== nm && void 0 !== nm ? nm : new Uint8Array(0), zK(nm, mm, am), mm),
```

#### 1062. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10419` → after: `L10461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10461) · [Before (L10419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10419)

```diff
-       return () => Vh.request(dm, (async () => fh(null !== mm && void 0 !== mm ? mm : await (0, Zh.J)(Hm), Um)), {
+       return () => jK.request(am, (async () => LK(null !== mm && void 0 !== mm ? mm : await (0, GK.C)(xm), Qm)), {
```

#### 1063. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10447-L10449` → after: `L10489-L10491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10489-L10491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10489-L10491) · [Before (L10447-L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10447-L10449)

```diff
-     var Gh = Um(3181),
-       wh = Um(39667),
-       Yh = (Um(950), Um(6606));
+     var CK = Qm(3154),
+       RK = Qm(39356),
+       HK = (Qm(954), Qm(6670));
```

#### 1064. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10455-L10456` → after: `L10497-L10498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10497-L10498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10497-L10498) · [Before (L10455-L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10455-L10456)

```diff
-     const Hb = Gh.f.length,
-       Ub = new Set([...Gh.f, "earth"]);
+     const Qy = CK.i.length,
+       ay = new Set([...CK.i, "earth"]);
```

#### 1065. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10465` → after: `L10507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10507) · [Before (L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10465)

```diff
-               kind: hD.Gc.KindCustom,
+               kind: vn.Rc.KindCustom,
```

#### 1066. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10476` → after: `L10518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10518) · [Before (L10476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10476)

```diff
-             kind: hD.Gc.KindEarth,
+             kind: vn.Rc.KindEarth,
```

#### 1067. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10481` → after: `L10523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10523) · [Before (L10481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10481)

```diff
-       Gh.f.forEach(((Hm, Um) => {
+       CK.i.forEach(((xm, Qm) => {
```

#### 1068. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10483` → after: `L10525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10525) · [Before (L10483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10483)

```diff
-         dm(Um, null !== (xm = xb(mm[Hm])) && void 0 !== xm ? xm : wh.p[Hm])
+         am(Qm, null !== (Xm = Oy(mm[xm])) && void 0 !== Xm ? Xm : RK.s[xm])
```

#### 1069. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10494` → after: `L10536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10536) · [Before (L10494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10494)

```diff
-         Hm.length > 255 ? Bm.push(`Ignoring texture pack skybox ${am}, whose name is over 255 bytes`) : Dm.length === hD.Gc.MaxAdded ? Bm.push(`Ignoring texture pack skybox ${am}, past the ${hD.Gc.MaxAdded} skies a pack can add`) : (Dm.push(Hm), dm(hD.Gc.AddedId, mm))
+         xm.length > 255 ? gm.push(`Ignoring texture pack skybox ${Fm}, whose name is over 255 bytes`) : nm.length === vn.Rc.MaxAdded ? gm.push(`Ignoring texture pack skybox ${Fm}, past the ${vn.Rc.MaxAdded} skies a pack can add`) : (nm.push(xm), am(vn.Rc.AddedId, mm))
```

#### 1070. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10498` → after: `L10540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10540) · [Before (L10498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10498)

```diff
-         urls: wh.i.map((mm => wh.m + mm)),
+         urls: RK.g.map((mm => RK.k + mm)),
```

#### 1071. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10505` → after: `L10547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10547) · [Before (L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10505)

```diff
-         urls: [wh.e],
+         urls: [RK.c],
```

#### 1072. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10508` → after: `L10550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10550) · [Before (L10508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10508)

```diff
-       const Lm = hD.Gc.SkyTableHeaderBytes + Um.length * hD.Gc.SkyTableEntryBytes,
+       const cm = vn.Rc.SkyTableHeaderBytes + Qm.length * vn.Rc.SkyTableEntryBytes,
```

#### 1073. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10512` → after: `L10554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10554) · [Before (L10512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10512)

```diff
-         const Um = hD.Gc.SkyTableHeaderBytes + Hm * hD.Gc.SkyTableEntryBytes;
+         const Qm = vn.Rc.SkyTableHeaderBytes + xm * vn.Rc.SkyTableEntryBytes;
```

#### 1074. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10532` → after: `L10574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10574) · [Before (L10532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10532)

```diff
-             "number" === typeof Pm && Number.isFinite(Pm) && (Hm.setFloat32(Um + hD.Q.CameraOffsetAt + 4 * Am, Pm, !0), xm |= Bm)
+             "number" === typeof Ym && Number.isFinite(Ym) && (xm.setFloat32(Qm + vn.P.CameraOffsetAt + 4 * Om, Ym, !0), Xm |= gm)
```

#### 1075. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10538` → after: `L10580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10580) · [Before (L10538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10538)

```diff
-           Hm.setUint32(Um + hD.Q.PresentAt, xm, !0), Hm.setUint8(Um + hD.Q.FlagsAt, Am)
+           xm.setUint32(Qm + vn.P.PresentAt, Xm, !0), xm.setUint8(Qm + vn.P.FlagsAt, Om)
```

#### 1076. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10560-L10567` → after: `L10602-L10609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10602-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10602-L10609) · [Before (L10560-L10567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10560-L10567)

```diff
-         ["inclination", hD.Q.Inclination],
-         ["turbidity", hD.Q.Turbidity],
-         ["luminance", hD.Q.Luminance],
-         ["rayleigh", hD.Q.Rayleigh],
-         ["mieCoefficient", hD.Q.MieCoefficient],
-         ["mieDirectionalG", hD.Q.MieDirectionalG],
-         ["distance", hD.Q.Distance],
-         ["azimuth", hD.Q.Azimuth]
+         ["inclination", vn.P.Inclination],
+         ["turbidity", vn.P.Turbidity],
+         ["luminance", vn.P.Luminance],
+         ["rayleigh", vn.P.Rayleigh],
+         ["mieCoefficient", vn.P.MieCoefficient],
+         ["mieDirectionalG", vn.P.MieDirectionalG],
+         ["distance", vn.P.Distance],
+         ["azimuth", vn.P.Azimuth]
```

#### 1077. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10570-L10572` → after: `L10612-L10614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10612-L10614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10612-L10614) · [Before (L10570-L10572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10570-L10572)

```diff
-         ["sunPosition", hD.Q.SunPosition, hD.Q.SunPositionAt],
-         ["up", hD.Q.Up, hD.Q.UpAt],
-         ["vertexTint", hD.Q.VertexTint, hD.Q.VertexTintAt]
+         ["sunPosition", vn.P.SunPosition, vn.P.SunPositionAt],
+         ["up", vn.P.Up, vn.P.UpAt],
+         ["vertexTint", vn.P.VertexTint, vn.P.VertexTintAt]
```

#### 1078. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10575-L10577` → after: `L10617-L10619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10617-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10617-L10619) · [Before (L10575-L10577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10575-L10577)

```diff
-         ["xCameraOffset", hD.Q.CameraOffsetX],
-         ["yCameraOffset", hD.Q.CameraOffsetY],
-         ["zCameraOffset", hD.Q.CameraOffsetZ]
+         ["xCameraOffset", vn.P.CameraOffsetX],
+         ["yCameraOffset", vn.P.CameraOffsetY],
+         ["zCameraOffset", vn.P.CameraOffsetZ]
```

#### 1079. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10580-L10582` → after: `L10622-L10624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10622-L10624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10622-L10624) · [Before (L10580-L10582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10580-L10582)

```diff
-         ["useSunPosition", hD.Q.UseSunPosition],
-         ["dithering", hD.Q.Dithering],
-         ["infiniteDistance", hD.Q.InfiniteDistance]
+         ["useSunPosition", vn.P.UseSunPosition],
+         ["dithering", vn.P.Dithering],
+         ["infiniteDistance", vn.P.InfiniteDistance]
```

#### 1080. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10612` → after: `L10654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10654) · [Before (L10612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10612)

```diff
-                       return "string" !== typeof mm ? null : null !== (Hm = null === (Um = bb.exec(mm)) || void 0 === Um || null === (dm = Um.groups) || void 0 === dm ? void 0 : dm.base64) && void 0 !== Hm ? Hm : null
+                       return "string" !== typeof mm ? null : null !== (xm = null === (Qm = ey.exec(mm)) || void 0 === Qm || null === (am = Qm.groups) || void 0 === am ? void 0 : am.base64) && void 0 !== xm ? xm : null
```

#### 1081. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10616` → after: `L10658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10658) · [Before (L10616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10616)

```diff
-                 }(dm) || (Um(`Ignoring texture pack skybox ${Hm}, whose faces are not all data URLs`, null), !1)
+                 }(am) || (Qm(`Ignoring texture pack skybox ${xm}, whose faces are not all data URLs`, null), !1)
```

#### 1082. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10629` → after: `L10671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10671) · [Before (L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10629)

```diff
-         this.host = mm, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.pk = !1, this.wait = null !== (Hm = mm.wait) && void 0 !== Hm ? Hm : (mm, Hm) => {
+         this.host = mm, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.UF = !1, this.wait = null !== (xm = mm.wait) && void 0 !== xm ? xm : (mm, xm) => {
```

#### 1083. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10632-L10633` → after: `L10674-L10675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10674-L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10674-L10675) · [Before (L10632-L10633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10632-L10633)

```diff
-           loadImage: null !== (Um = mm.loadImage) && void 0 !== Um ? Um : Wh,
-           WG: null !== (dm = mm.WG) && void 0 !== dm ? dm : th.D,
+           loadImage: null !== (Qm = mm.loadImage) && void 0 !== Qm ? Qm : qK,
+           jW: null !== (am = mm.jW) && void 0 !== am ? am : dK.A,
```

#### 1084. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10636` → after: `L10678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10678) · [Before (L10636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10636)

```diff
-               kind: hD.Gc.SkyImagesReady,
+               kind: vn.Rc.SkyImagesReady,
```

#### 1085. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10641` → after: `L10683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10683) · [Before (L10641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10641)

```diff
-             mm.warn(`sky image set ${Hm} (${Um}) didn't load: the last sky stays`, dm)
+             mm.warn(`sky image set ${xm} (${Qm}) didn't load: the last sky stays`, am)
```

#### 1086. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10647` → after: `L10689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10689) · [Before (L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10647)

```diff
-         this.wait(jh.b, (() => {
+         this.wait(sK.d, (() => {
```

#### 1087. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10663` → after: `L10705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10705) · [Before (L10663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10663)

```diff
-         this.pk = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
+         this.UF = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
```

#### 1088. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10666` → after: `L10708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10708) · [Before (L10666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10666)

```diff
-         if (this.pk) return;
+         if (this.UF) return;
```

#### 1089. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10674-L10675` → after: `L10716-L10717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10716-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10716-L10717) · [Before (L10674-L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10674-L10675)

```diff
-           this.written = Hm, this.loader.reset(Hm.sets), this.queue = this.queue.filter((mm => mm.kind !== hD.Gc.SkyImagesReady)), this.queue.push({
-             kind: hD.Gc.SkyTable,
+           this.written = xm, this.loader.reset(xm.sets), this.queue = this.queue.filter((mm => mm.kind !== vn.Rc.SkyImagesReady)), this.queue.push({
+             kind: vn.Rc.SkyTable,
```

#### 1090. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10682` → after: `L10724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10724) · [Before (L10682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10682)

```diff
-     var ab = Um(4687);
+     var Fy = Qm(4772);
```

#### 1091. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10733` → after: `L10775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10775) · [Before (L10733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10733)

```diff
-       if (Am && Um > 60 && kb(Hm, 60)) return null === xm ? Ib.unclear : Ib[null !== (Bm = Nb(xm, Dm)) && void 0 !== Bm ? Bm : sb(xm, Dm)];
+       if (Om && Qm > 60 && by(xm, 60)) return null === Xm ? uy.unclear : uy[null !== (gm = Py(Xm, nm)) && void 0 !== gm ? gm : ty(Xm, nm)];
```

#### 1092. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10737` → after: `L10779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10779) · [Before (L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10737)

```diff
-       const Lm = Am ? null : null !== Um && void 0 !== Um ? Um : dm;
+       const cm = Om ? null : null !== Qm && void 0 !== Qm ? Qm : am;
```

#### 1093. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10740-L10741` → after: `L10782-L10784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10782-L10784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10782-L10784) · [Before (L10740-L10741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10740-L10741)

```diff
-     var Mb = Um(1607),
-       Kb = Um(1669);
+     var Ay = Qm(1595),
+       Zy = Qm(2491),
+       ky = Qm(1670);
```

#### 1094. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10755` → after: `L10798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10798) · [Before (L10755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10755)

```diff
-         }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0
+         }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0, this.spanEndMs = -1, this.sumsFromMs = 1 / 0, this.blockedMs = 0, this.scripts = new Zy.g
```

#### 1095. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10792` → after: `L10854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10854) · [Before (L10792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10792)

```diff
-           return xm < 5e3 ? Qb : {
+           return Xm < 5e3 ? oy : {
```

#### 1096. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10807` → after: `L10869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10869) · [Before (L10807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10807)

```diff
-         const mm = "inGame" === Wd.d.get("gameState");
+         const mm = "inGame" === Wa.e.get("gameState");
```

#### 1097. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10814` → after: `L10876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10876) · [Before (L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10814)

```diff
-             this.totals.count++, this.totals.durationMs += Um.duration, this.totals.scriptMs += (0, Kb.n)(Um), null === (Hm = this.worst) || void 0 === Hm || Hm.onEntry(Um), Um.startTime + Um.duration > this.blockingFromMs && (this.blockingMs += Um.blockingDuration)
+             this.totals.count++, this.totals.durationMs += Qm.duration, this.totals.scriptMs += (0, ky.p)(Qm), null === (xm = this.worst) || void 0 === xm || xm.onEntry(Qm), Qm.startTime + Qm.duration > this.blockingFromMs && (this.blockingMs += Qm.blockingDuration, this.addToSpa … [truncated]
```

#### 1098. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10835-L10836` → after: `L10897-L10898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10897-L10898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10897-L10898) · [Before (L10835-L10836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10835-L10836)

```diff
-             return cb.b.indexOf(mm[mm.length - 1]) % 4 === 0
-           }(mm) && !(0, jP.k)(), this.probedVisit && null === this.stopWorker) this.startWorker();
+             return Ty.c.indexOf(mm[mm.length - 1]) % 4 === 0
+           }(mm) && !(0, sY.h)(), this.probedVisit && null === this.stopWorker) this.startWorker();
```

#### 1099. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10931` → after: `L10993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10993) · [Before (L10931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10931)

```diff
-         dm = Um.length >= 20 ? Um : mm;
+         am = Qm.length >= 20 ? Qm : mm;
```

#### 1100. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11008` → after: `L11070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11070) · [Before (L11008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11008)

```diff
-     var ob = Um(1197);
+     var Ny = Qm(1189);
```

#### 1101. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11032` → after: `L11094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11094) · [Before (L11032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11032)

```diff
-         this.gpuSource = mm, this.longAnimationFrameTracker.start(Hm), this.followVisit((0, ob.t)()), this.stopFollowingVisits = (0, ob.p)((mm => {
+         this.gpuSource = mm, this.longAnimationFrameTracker.start(xm), this.followVisit((0, Ny.s)()), this.stopFollowingVisits = (0, Ny.o)((mm => {
```

#### 1102. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11087-L11088` → after: `L11149-L11150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11149-L11150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11149-L11150) · [Before (L11087-L11088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11087-L11088)

```diff
-             gpuPassMs: null !== (dm = null === Fm || void 0 === Fm ? void 0 : Fm.passMs) && void 0 !== dm ? dm : null,
-             gpuSubmitToDoneMs: null !== (xm = null === Fm || void 0 === Fm ? void 0 : Fm.submitToDoneMs) && void 0 !== xm ? xm : null
+             gpuPassMs: null !== (am = null === Km || void 0 === Km ? void 0 : Km.passMs) && void 0 !== am ? am : null,
+             gpuSubmitToDoneMs: null !== (Xm = null === Km || void 0 === Km ? void 0 : Km.submitToDoneMs) && void 0 !== Xm ? Xm : null
```

#### 1103. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11108` → after: `L11170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11170) · [Before (L11108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11108)

```diff
-         } = this, Dm = null === Um ? null : Um + .5 * (null !== dm && void 0 !== dm ? dm : 0);
+         } = this, nm = null === Qm ? null : Qm + .5 * (null !== am && void 0 !== am ? am : 0);
```

#### 1104. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11120` → after: `L11182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11182) · [Before (L11120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11120)

```diff
-       Pm.l.Oh("refreshRateChange", mm)
+       Ym.k.LK("refreshRateChange", mm)
```

#### 1105. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11144` → after: `L11206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11206) · [Before (L11144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11144)

```diff
-         if (this.limiterTelemetry.onFrameStart(mm, -1 !== this.prevRenderTickBeginMs && Hm <= 400 ? Hm : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
+         if (this.limiterTelemetry.onFrameStart(mm, -1 !== this.prevRenderTickBeginMs && xm <= 400 ? xm : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
```

#### 1106. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11160` → after: `L11222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11222) · [Before (L11160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11160)

```diff
-         this.isSampling() && this.limiterTelemetry.qN(mm)
+         this.isSampling() && this.limiterTelemetry.qP(mm)
```

#### 1107. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11191` → after: `L11253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11253) · [Before (L11191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11191)

```diff
-           }(mm, Am ? 1e3 / xm : dm) >= .9 ? xm : Um
+           }(mm, Om ? 1e3 / Xm : am) >= .9 ? Xm : Qm
```

#### 1108. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11201` → after: `L11263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11263) · [Before (L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11201)

```diff
-         null !== Um && this.refreshRateVoteCounts.set(Um, (null !== (Am = this.refreshRateVoteCounts.get(Um)) && void 0 !== Am ? Am : 0) + 1);
+         null !== Qm && this.refreshRateVoteCounts.set(Qm, (null !== (Om = this.refreshRateVoteCounts.get(Qm)) && void 0 !== Om ? Om : 0) + 1);
```

#### 1109. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11249` → after: `L11311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11311) · [Before (L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11249)

```diff
-       let Hm = ab.d[0],
+       let xm = Fy.c[0],
```

#### 1110. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11251` → after: `L11313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11313) · [Before (L11251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11251)

```diff
-       for (const dm of ab.d) {
+       for (const am of Fy.c) {
```

#### 1111. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11257-L11258` → after: `L11319-L11320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11319-L11320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11319-L11320) · [Before (L11257-L11258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11257-L11258)

```diff
-     var rb = Um(6350),
-       gb = Um(6368);
+     var My = Qm(6434),
+       iy = Qm(6446);
```

#### 1112. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11261-L11262` → after: `L11323-L11324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11323-L11324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11323-L11324) · [Before (L11261-L11262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11261-L11262)

```diff
-         this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, sP.h)(SD.L, (mm => {
-           this.onReply((0, NP.i)(SD.L, mm), performance.now())
+         this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, tY.k)(En.B, (mm => {
+           this.onReply((0, PY.f)(En.B, mm), performance.now())
```

#### 1113. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11276` → after: `L11338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11338) · [Before (L11276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11276)

```diff
-         if ("number" === typeof mm && mm > (null !== (Um = null === (dm = this.answered) || void 0 === dm ? void 0 : dm.id) && void 0 !== Um ? Um : 0)) {
+         if ("number" === typeof mm && mm > (null !== (Qm = null === (am = this.answered) || void 0 === am ? void 0 : am.id) && void 0 !== Qm ? Qm : 0)) {
```

#### 1114. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11293` → after: `L11355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11355) · [Before (L11293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11293)

```diff
-         mm === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(Hm - this.sentMs), (0, kD.h)(this.roundTripMs, Hm), this.sentMs = null)
+         mm === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(xm - this.sentMs), (0, yn.l)(this.roundTripMs, xm), this.sentMs = null)
```

#### 1115. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11306` → after: `L11368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11368) · [Before (L11306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11306)

```diff
-     var Eb = Um(39929);
+     var jy = Qm(39639);
```

#### 1116. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11316` → after: `L11378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11378) · [Before (L11316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11316)

```diff
-         return this.sampled = mm, this.timed = Hm, this.frameUs = Um, this.primed = !0, !(!Bm || xm > Eb.g || Am > Eb.g) && (dm && Dm <= Am * Eb.f && (this.windowTimed += Am, this.windowUs += Dm), dm && xm > 0)
+         return this.sampled = mm, this.timed = xm, this.frameUs = Qm, this.primed = !0, !(!gm || Xm > jy.h || Om > jy.h) && (am && nm <= Om * jy.f && (this.windowTimed += Om, this.windowUs += nm), am && Xm > 0)
```

#### 1117. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11378-L11380` → after: `L11440-L11442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11440-L11442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11440-L11442) · [Before (L11378-L11380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11378-L11380)

```diff
-         const dm = mm.headerWord(hD.eb.Pacing),
-           xm = mm.headerWord(hD.eb.PacingLagUs),
-           Am = (dm >>> hD.Bb.LagsShift) - (this.word >>> hD.Bb.LagsShift) & hD.Bb.CountMask,
+         const am = mm.headerWord(vn.gb.Pacing),
+           Xm = mm.headerWord(vn.gb.PacingLagUs),
+           Om = (am >>> vn.Db.LagsShift) - (this.word >>> vn.Db.LagsShift) & vn.Db.CountMask,
```

#### 1118. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11389` → after: `L11451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11451) · [Before (L11389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11389)

```diff
-         return 0 !== (this.word & hD.Bb.Defaulted)
+         return 0 !== (this.word & vn.Db.Defaulted)
```

#### 1119. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11401` → after: `L11463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11463) · [Before (L11401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11401)

```diff
-     var wb = Um(54923);
+     var Hy = Qm(54658);
```

#### 1120. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11413` → after: `L11475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11475) · [Before (L11413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11413)

```diff
-           Gh: 0,
+           RK: 0,
```

#### 1121. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11418` → after: `L11480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11480) · [Before (L11418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11418)

```diff
-           Gh: 0,
+           RK: 0,
```

#### 1122. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11430-L11431` → after: `L11492-L11493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11492-L11493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11492-L11493) · [Before (L11430-L11431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11430-L11431)

```diff
-           Bm = (0, wb.b)(Um.Gh, dm.Gh),
-           Pm = (0, wb.b)(Um.replaced, dm.replaced),
+           gm = (0, Hy.c)(Qm.RK, am.RK),
+           Ym = (0, Hy.c)(Qm.replaced, am.replaced),
```

#### 1123. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11434-L11435` → after: `L11496-L11497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11496-L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11496-L11497) · [Before (L11434-L11435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11434-L11435)

```diff
-           busyness: Math.min(1, (0, wb.b)(Um.workerMs, dm.workerMs) / xm),
-           tasksPerMin: Dm((0, wb.b)(Um.results, dm.results)),
+           busyness: Math.min(1, (0, Hy.c)(Qm.workerMs, am.workerMs) / Xm),
+           tasksPerMin: nm((0, Hy.c)(Qm.results, am.results)),
```

#### 1124. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11441` → after: `L11503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11503) · [Before (L11441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11441)

```diff
-     var ma = Um(44945);
+     var Qe = Qm(44573);
```

#### 1125. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11444-L11445` → after: `L11506-L11508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11506-L11508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11506-L11508) · [Before (L11444-L11445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11444-L11445)

```diff
-         let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1;
-         this.tracker = mm, this.stalled = Hm, this.lastBlockingLinkRead = Um, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new ma.d
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1,
+           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
+         this.tracker = mm, this.stalled = xm, this.lastBlockingLinkRead = Qm, this.firstDrawn = am, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new Qe.c
```

#### 1126. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11472` → after: `L11543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11543) · [Before (L11472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11472)

```diff
-         this.lastDrawnMs = mm, Hm && this.firstDrawnMs < 0 && (this.firstDrawnMs = mm);
+         this.lastDrawnMs = mm, xm && this.firstDrawnMs < 0 && (this.firstDrawnMs = mm, this.firstDrawn(mm));
```

#### 1127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11474` → after: `L11545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11545) · [Before (L11474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11474)

```diff
-           Am = this.firstDrawnMs >= 0 && mm - this.firstDrawnMs <= 3e4,
+           Om = this.firstDrawnMs >= 0 && mm - this.firstDrawnMs <= Zy.b,
```

#### 1128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11477-L11478` → after: `L11552-L11557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11552-L11557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11552-L11557) · [Before (L11477-L11478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11477-L11478)

```diff
-         this.gap.restart(mm), this.stallPending || (null !== Bm ? (this.stallPending = !0, setTimeout((() => {
-           this.stallPending = !1, this.stalled(dm, Um.blockingSinceMark(), Dm, Bm)
+         this.gap.restart(mm), this.stallPending || (null !== ym ? (this.stallPending = !0, Qm.endSpan(mm), setTimeout((() => {
+           this.stallPending = !1;
+           const mm = Qm.blockersSinceMark(),
+             xm = null === mm ? Ym : (0, Zy.l)(am, mm, gm),
+             Xm = `${(0,Zy.s)(am)} ${Km} ${xm}${null===cm?"":` ${cm}`}`;
+           this.stalled(am, Qm.blockingSinceMark(), `${nm} ${Xm}`, ym, mm)
```

#### 1129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11485-L11489` → after: `L11564-L11568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11564-L11568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11564-L11568) · [Before (L11485-L11489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11485-L11489)

```diff
-     var Ua = Um(54927),
-       da = Um(906),
-       xa = Um(1974),
-       Aa = Um(45144),
-       Da = Um(44893);
+     var Xe = Qm(54662),
+       Oe = Qm(896),
+       ne = Qm(1977),
+       ge = Qm(44754),
+       Ye = Qm(44528);
```

#### 1130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11496` → after: `L11575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11575) · [Before (L11496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11496)

```diff
-         this.ms += mm, this.frames++, mm > da._ && this.long++, mm >= da.bb && this.stalls++
+         this.ms += mm, this.frames++, mm > Oe.gb && this.long++, mm >= Oe.ib && this.stalls++
```

#### 1131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11502` → after: `L11581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11581) · [Before (L11502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11502)

```diff
-         this.isLongEnough && Hm((0, da.yc)(mm, {
+         this.isLongEnough && xm((0, Oe.Bc)(mm, {
```

#### 1132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11627` → after: `L11706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11706) · [Before (L11627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11627)

```diff
-             dm ??= (0, xa.c)(), Um[Hm](mm.frameNowMs())
+             am ??= (0, ne.b)(), Qm[xm](mm.frameNowMs())
```

#### 1133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11629` → after: `L11708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11708) · [Before (L11629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11629)

```diff
-           Dm = (0, Tm.o)((() => {
+           nm = (0, Im.m)((() => {
```

#### 1134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11632-L11634` → after: `L11711-L11713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11711-L11713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11711-L11713) · [Before (L11632-L11634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11632-L11634)

```diff
-           Bm = (0, sP.h)(hD.Nc.PlayerKilled, (mm => {
-             const Hm = (0, NP.m)(mm);
-             (0, NP.e)(Hm) && (0, Aa.b)(Hm.killerEId) && Am("killed")
+           gm = (0, tY.k)(vn.Wc.PlayerKilled, (mm => {
+             const xm = (0, PY.j)(mm);
+             (0, PY.b)(xm) && (0, ge.e)(xm.killerEId) && Om("killed")
```

#### 1135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11636-L11638` → after: `L11715-L11717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11715-L11717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11715-L11717) · [Before (L11636-L11638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11636-L11638)

```diff
-           Pm = (0, sP.h)(hD.Nc.CustomKillfeed, (mm => {
-             const Hm = (0, NP.m)(mm);
-             if ((0, NP.e)(Hm) && (0, NP.e)(Hm.victim) && (0, NP.e)(Hm.killer)) {
+           Ym = (0, tY.k)(vn.Wc.CustomKillfeed, (mm => {
+             const xm = (0, PY.j)(mm);
+             if ((0, PY.b)(xm) && (0, PY.b)(xm.victim) && (0, PY.b)(xm.killer)) {
```

#### 1136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11643` → after: `L11722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11722) · [Before (L11643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11643)

```diff
-               void 0 !== Um.eId && null !== Um.eId && (0, Aa.b)(mm.eId) && Am("killed")
+               void 0 !== Qm.eId && null !== Qm.eId && (0, ge.e)(mm.eId) && Om("killed")
```

#### 1137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11646` → after: `L11725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11725) · [Before (L11646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11646)

```diff
-           Lm = Da.c.events.localPlayerAliveSet.watch((Hm => {
+           cm = Ye.d.events.localPlayerAliveSet.watch((xm => {
```

#### 1138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11651` → after: `L11730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11730) · [Before (L11651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11651)

```diff
-               null !== xm && (0, fB.X)({
+               null !== Xm && (0, Lg.W)({
```

#### 1139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11664` → after: `L11743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11743) · [Before (L11664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11664)

```diff
-             Um.drawn(Am, mm.inGame() && !(0, Tm.d)()), Um.hasFight && null !== dm && null === xm && Hm.begun < 8 && (xm = dm, Hm.begun++, (0, fB.X)({
+             Qm.drawn(Om, mm.inGame() && !(0, Im.e)()), Qm.hasFight && null !== am && null === Xm && xm.begun < 8 && (Xm = am, xm.begun++, (0, Lg.W)({
```

#### 1140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11667` → after: `L11746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11746) · [Before (L11667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11667)

```diff
-               value: da.Y,
+               value: Oe.eb,
```

#### 1141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11721` → after: `L11800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11800) · [Before (L11721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11721)

```diff
-             Um = (0, Bx.e)((Hm => {
+             Qm = (0, OX.d)((xm => {
```

#### 1142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11734-L11738` → after: `L11813-L11822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11813-L11822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11813-L11822) · [Before (L11734-L11738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11734-L11738)

```diff
-     var la = Um(36),
-       Ia = Um(2297),
-       Na = Um(43124),
-       sa = Um(1336),
-       pa = Um(44914);
+     var ue = Qm(43),
+       Pe = Qm(2282),
+       te = Qm(13611),
+       Je = Qm(42728);
+ 
+     function Ae(mm, xm, Qm, am) {
+       return Qm > mm.worstMs && (mm.worstMs = Qm, mm.worstVerdict = am), xm - mm.firstFrameMs > 500
+     }
+     var Ze = Qm(1361),
+       ke = Qm(44548);
```

#### 1143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11741` → after: `L11825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11825) · [Before (L11741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11741)

```diff
-       let Hm = (0, pa.D)(),
+       let xm = (0, ke.B)(),
```

#### 1144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11743-L11744` → after: `L11827-L11828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11827-L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11827-L11828) · [Before (L11743-L11744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11743-L11744)

```diff
-       const dm = (0, pa.K)(((dm, xm) => {
-         Hm = dm, Hm ? mm.opened("open_lock") : ((0, pa.h)() && document.hasFocus() && mm.pressed(xm), null !== Um && (mm.opened(Um), Um = null))
+       const am = (0, ke.L)(((am, Xm) => {
+         xm = am, xm ? mm.opened("open_lock") : ((0, ke.l)() && document.hasFocus() && mm.pressed(Xm), null !== Qm && (mm.opened(Qm), Qm = null))
```

#### 1145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11746-L11747` → after: `L11830-L11831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11830-L11831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11830-L11831) · [Before (L11746-L11747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11746-L11747)

```diff
-       let xm = Wd.d.get("menuStack");
-       const Am = Pm.l.subscribe("appManagerUpdated|menuStack", (dm => {
+       let Xm = Wa.e.get("menuStack");
+       const Om = Ym.k.subscribe("appManagerUpdated|menuStack", (am => {
```

#### 1146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11749-L11750` → after: `L11833-L11834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11833-L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11833-L11834) · [Before (L11749-L11750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11749-L11750)

```diff
-           const Um = (0, sa.T)(Hm);
-           return null === Um || mm.includes(Um) ? null : "dialog" === Um.kind ? "open_dialog" : "page" === Um.kind && Um.page === tU.q.SHOP ? "open_shop" : "open_menu"
+           const Qm = (0, Ze.M)(xm);
+           return null === Qm || mm.includes(Qm) ? null : "dialog" === Qm.kind ? "open_dialog" : "page" === Qm.kind && Qm.page === rQ.r.SHOP ? "open_shop" : "open_menu"
```

#### 1147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11752` → after: `L11836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11836) · [Before (L11752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11752)

```diff
-         xm = dm, null !== Am && (!Hm || (0, pa.D)() ? mm.opened(Am) : Um = Am)
+         Xm = am, null !== Om && (!xm || (0, ke.B)() ? mm.opened(Om) : Qm = Om)
```

#### 1148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11755` → after: `L11839-L11891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11839-L11891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11839-L11891) · [Before (L11755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11755)

```diff
-         dm(), Pm.l.unsubscribe(Am)
+         am(), Ym.k.unsubscribe(Om)
+       }
+     }
+     class Se {
+       constructor(mm) {
+         this.deps = mm, this.controls = [], this.lastOpenMs = -1 / 0
+       }
+       opened(mm) {
+         this.lastOpenMs = mm
+       }
+       add(mm, xm, Qm, am) {
+         (function(mm) {
+           return Oe.Xb.includes(mm)
+         })(mm) && this.controls.push(this.picked(`${mm}:${xm}`, Qm, 1, am))
+       }
+       drawn(mm, xm, Qm) {
+ ... (37 more added lines; see GitHub link above)
```

#### 1149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11758-L11759` → after: `L11894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11894) · [Before (L11758-L11759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11758-L11759)

```diff
-     var Ka = Um(13708),
-       Qa = Um(1203);
+     var Te = Qm(1203);
```

#### 1150. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11763` → after: `L11898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11898) · [Before (L11763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11763)

```diff
-       Xa = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((mm => la.i[mm]))),
+       Ge = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((mm => ue.k[mm]))),
```

#### 1151. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11768-L11769` → after: `L11903-L11904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11903-L11904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11903-L11904) · [Before (L11768-L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11768-L11769)

```diff
-         this.deps = mm, this.page = Hm, this.press = null, this.open = null, this.ending = null, this.emoteWheelAndZoom = null, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = mm => {
-           if ((0, Ia.r)(mm)) return;
+         this.deps = mm, this.page = xm, this.press = null, this.open = null, this.ending = null, this.emoteWheelAndZoom = null, this.controls = void 0, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = mm => {
+           if ((0, Pe.u)(mm)) return;
```

#### 1152. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11786` → after: `L11921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11921) · [Before (L11786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11786)

```diff
-         }
+         }, this.controls = new Se(mm)
```

#### 1153. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11826-L11827` → after: `L11961-L11962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11961-L11962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11961-L11962) · [Before (L11826-L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11826-L11827)

```diff
-           Am = (0, Na.j)((() => {
-             (0, Na.e)() && this.opened("open_chat", performance.now())
+           Om = (0, Je.i)((() => {
+             (0, Je.c)() && this.opened("open_chat", performance.now())
```

#### 1154. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11840` → after: `L11975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11975) · [Before (L11840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11840)

```diff
-             Bm = (0, Qa.d)("pointermove", (mm => {
+             gm = (0, Te.e)("pointermove", (mm => {
```
