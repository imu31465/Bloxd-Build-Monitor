# Changed — Bundle Modifications Report (Part 089 / 104)

- **Updated at**: `2027-01-01T00:49 JST`
- **Part**: `89 / 104` (**386** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 088](part-088.md) · [Part 090 →](part-090.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (1335 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226)

#### 744. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7934` → after: `L7899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7899) · [Before (L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7934)

```diff
-         this.deps.replay.setCameraMode(XY.d.indexOf(mm))
+         this.deps.replay.setCameraMode(ws.e.indexOf(UU))
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7938` → after: `L7903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7903) · [Before (L7938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7938)

```diff
-         const xm = Pm.u.replayViewPtr(this.deps.apiView(), 0);
+         const pU = CU.x.replayViewPtr(this.deps.apiView(), 0);
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7940-L7941` → after: `L7905-L7906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7905-L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7905-L7906) · [Before (L7940-L7941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7940-L7941)

```diff
-         const Qm = new DataView(this.deps.buffer(), xm, Pm.Sd.BYTES),
-           am = Pm.Sd.version(Qm, 0),
+         const aU = new DataView(this.deps.buffer(), pU, CU.ee.BYTES),
+           EU = CU.ee.version(aU, 0),
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7944` → after: `L7909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7909) · [Before (L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7944)

```diff
-         const Om = Pm.Sd.markIn(Qm, 0),
+         const XU = CU.ee.markIn(aU, 0),
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7947-L7952` → after: `L7912-L7917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7912-L7917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7912-L7917) · [Before (L7947-L7952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7947-L7952)

```diff
-             state: Pm.Sd.state(Qm, 0),
-             cameraMode: null !== (mm = XY.d[Pm.Sd.cameraMode(Qm, 0)]) && void 0 !== mm ? mm : "recording",
-             Py: Pm.Sd.Py(Qm, 0),
-             totalTicks: Pm.Sd.totalTicks(Qm, 0),
-             speed: Pm.Sd.speed(Qm, 0),
-             mark: Om === Pm.Pd ? null : {
+             state: CU.ee.state(aU, 0),
+             cameraMode: null !== (UU = ws.e[CU.ee.cameraMode(aU, 0)]) && void 0 !== UU ? UU : "recording",
+             rA: CU.ee.rA(aU, 0),
+             totalTicks: CU.ee.totalTicks(aU, 0),
+             speed: CU.ee.speed(aU, 0),
+             mark: XU === CU.ae ? null : {
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7954` → after: `L7919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7919) · [Before (L7954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7954)

```diff
-               outTick: Pm.Sd.markOut(Qm, 0)
+               outTick: CU.ee.markOut(aU, 0)
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7956` → after: `L7921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7921) · [Before (L7956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7956)

```diff
-             editVersion: Pm.Sd.editVersion(Qm, 0)
+             editVersion: CU.ee.editVersion(aU, 0)
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7964` → after: `L7929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7929) · [Before (L7964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7964)

```diff
-         const xm = this.reloadFrom === OY && mm.state !== Dm.sd.Cropping && mm.state !== Dm.sd.None,
+         const pU = this.reloadFrom === Os && UU.state !== VU.Md.Cropping && UU.state !== VU.Md.None,
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7969` → after: `L7934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7934) · [Before (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7969)

```diff
-         } = this.deps, Xm = am.W4(), Om = am.DF(), nm = [];
+         } = this.deps, cU = EU.U_(), XU = EU.zM(), dU = [];
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7971` → after: `L7936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7936) · [Before (L7971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7971)

```diff
-           const mm = new DataView(this.deps.buffer(), Om, Xm * Dm.vc);
+           const UU = new DataView(this.deps.buffer(), XU, cU * VU.Qc);
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7973` → after: `L7938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7938) · [Before (L7973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7973)

```diff
-             const Qm = xm * Dm.vc,
+             const aU = pU * VU.Qc,
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7976-L7979` → after: `L7941-L7944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7941-L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7941-L7944) · [Before (L7976-L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7976-L7979)

```diff
-               Py: mm.getUint32(Qm + Dm.Hc, !0),
-               position: [am(Dm.Dc), am(Dm.Dc + 8), am(Dm.Dc + 16)],
-               direction: [am(Dm.yc), am(Dm.yc + 8), am(Dm.yc + 16)],
-               easing: [am(Dm.Ac), am(Dm.Ac + 8), am(Dm.Ac + 16), am(Dm.Ac + 24)]
+               rA: UU.getUint32(aU + VU.bd, !0),
+               position: [EU(VU._c), EU(VU._c + 8), EU(VU._c + 16)],
+               direction: [EU(VU.Uc), EU(VU.Uc + 8), EU(VU.Uc + 16)],
+               easing: [EU(VU.Xc), EU(VU.Xc + 8), EU(VU.Xc + 16), EU(VU.Xc + 24)]
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7987-L7991` → after: `L7952-L7953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7952-L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7952-L7953) · [Before (L7987-L7991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7987-L7991)

```diff
-           xm = [Pm.u.eye(mm, 0, 0), Pm.u.eye(mm, 0, 1), Pm.u.eye(mm, 0, 2)];
-         return this.deps.replay.addKeyframe(xm, function(mm, xm) {
-           const Qm = Math.cos(xm);
-           return [Qm * Math.sin(mm), -Math.sin(xm), Qm * Math.cos(mm)]
-         }(Pm.u.heading(mm, 0), Pm.u.pitch(mm, 0)))
+           pU = [CU.x.eye(UU, 0, 0), CU.x.eye(UU, 0, 1), CU.x.eye(UU, 0, 2)];
+         return this.deps.replay.addKeyframe(pU, ch(CU.x.heading(UU, 0), CU.x.pitch(UU, 0)))
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7994` → after: `L7956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7956) · [Before (L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7994)

```diff
-         return this.deps.replay.setKeyframe(mm.Py, Float64Array.from([...mm.position, ...mm.direction, ...mm.easing]))
+         return this.deps.replay.setKeyframe(UU.rA, Float64Array.from([...UU.position, ...UU.direction, ...UU.easing]))
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8004` → after: `L7966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7966) · [Before (L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8004)

```diff
-         return this.deps.replay.setMark(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.inTick) && void 0 !== xm ? xm : -1, null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.outTick) && void 0 !== Qm ? Qm : -1)
+         return this.deps.replay.setMark(null !== (pU = null === UU || void 0 === UU ? void 0 : UU.inTick) && void 0 !== pU ? pU : -1, null !== (aU = null === UU || void 0 === UU ? void 0 : UU.outTick) && void 0 !== aU ? aU : -1)
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8021` → after: `L7983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7983) · [Before (L8021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8021)

```diff
-         return null !== Qm && (0, Pm.Tf)(Qm, 0, mm, null === xm ? nY : gY.encode(xm))
+         return null !== aU && (0, CU._f)(aU, 0, UU, null === pU ? Uh : ph.encode(pU))
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8026` → after: `L7988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7988) · [Before (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8026)

```diff
-         return null !== Xm && (0, Pm.Of)(Xm, 0, xm, Qm, Om, gY.encode(mm))
+         return null !== cU && (0, CU.Yf)(cU, 0, pU, aU, XU, ph.encode(UU))
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8030` → after: `L7992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7992) · [Before (L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8030)

```diff
-         return null !== Xm && (0, Pm.Wf)(Xm, 0, mm, xm, Math.max(0, Qm), gY.encode(am))
+         return null !== cU && (0, CU.cg)(cU, 0, UU, pU, Math.max(0, aU), ph.encode(EU))
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8035-L8049` → after: `L7997-L7998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7997-L7998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7997-L7998) · [Before (L8035-L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8035-L8049)

```diff
-           nm = function(mm) {
-             const xm = mm.reduce(((mm, xm) => {
-                 var Qm;
-                 return mm + vn.bc + (null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.byteLength) && void 0 !== Qm ? Qm : 0)
-               }), 0),
-               Qm = new Uint8Array(xm),
-               am = new DataView(Qm.buffer);
-             let Xm = 0;
-             for (const nm of mm) {
-               var Om;
-               am.setUint16(Xm, null !== (Om = null === nm || void 0 === nm ? void 0 : nm.byteLength) && void 0 !== Om ? Om : Dm.Lc, !0), Xm += vn.bc, null !== nm && (Qm.set(nm, Xm), Xm += nm.byteLength)
-             }
-             return Qm
-           }([YY(mm.name), YY(mm.colour), YY(xm.name), YY(xm.colour), YY(Qm)]);
-         return null !== Om && (0, Pm.Rf)(Om, 0, null !== (am = mm.id) && void 0 !== am ? am : Pm.gd, null !== (Xm = xm.id) && void 0 !== Xm ? Xm : Pm.gd, nm)
+           dU = Eh([ah(UU.name), ah(UU.colour), ah(pU.name), ah(pU.colour), ah(aU)]);
+         return null !== XU && (0, CU.Zf)(XU, 0, null !== (EU = UU.id) && void 0 !== EU ? EU : CU.id, null !== (cU = pU.id) && void 0 !== cU ? cU : CU.id, dU)
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8060` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8009) · [Before (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8060)

```diff
-         this.deps.core.O4()
+         this.deps.core.I9()
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8073` → after: `L8179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8179) · [Before (L8073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8073)

```diff
-         this.deps = mm, this.state = un.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (xm = mm.now) && void 0 !== xm ? xm : () => performance.now()
+         this.deps = UU, this.state = EH.e, this.recordingSince = null, this.replayModeOn = !0, this.clipTickPending = !1, this.now = void 0, this.marks = new Ah((() => this.state)), this.chat = new Dh((() => this.state)), this.captures = [this.marks.capture, this.chat.capture], t … [truncated]
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8091` → after: `L8197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8197) · [Before (L8091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8091)

```diff
-         this.live && (this.state.recording || !0 !== (null === (mm = (xm = this.deps).viewerOpen) || void 0 === mm ? void 0 : mm.call(xm))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Dm.$c.ToggleRecording)) : this. … [truncated]
+         this.live && (this.state.recording || !0 !== (null === (UU = (pU = this.deps).viewerOpen) || void 0 === UU ? void 0 : UU.call(pU))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(VU.wd.ToggleRecording)) : this. … [truncated]
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8094` → after: `L8200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8200) · [Before (L8094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8094)

```diff
-         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Dm.$c.SaveClip) : this.deps.notify(Hg.d.appCantSave) : this.deps.notify(Hg.d.clippingNotOn)
+         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(VU.wd.SaveClip) : this.deps.notify(ys.b.appCantSave) : this.deps.notify(ys.b.clippingNotOn)
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8097` → after: `L8203-L8212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8203-L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8203-L8212) · [Before (L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8097)

```diff
-         this.live && this.deps.client.recorderControl(mm ? Dm.$c.ViewerOpened : Dm.$c.ViewerClosed)
+         this.live && this.deps.client.recorderControl(UU ? VU.wd.ViewerOpened : VU.wd.ViewerClosed)
+       }
+       setReplayMode(UU) {
+         UU !== this.replayModeOn && (this.replayModeOn = UU, this.stopWhereOff())
+       }
+       stopWhereOff() {
+         !this.replayModeOn && this.state.recording && this.live && this.deps.client.recorderControl(VU.wd.ToggleRecording)
+       }
+       setIncludeChat(UU) {
+         this.chat.setIncluded(UU)
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8101` → after: `L8217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8217) · [Before (L8101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8101)

```diff
-           const Qm = mm && this.deps.canDownload();
+           const aU = UU && this.replayModeOn && this.deps.canDownload();
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8123` → after: `L8239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8239) · [Before (L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8123)

```diff
-         this.deps.client.recorderOption(mm, void 0 === xm || null === xm ? null : null !== (Qm = JSON.stringify(xm)) && void 0 !== Qm ? Qm : null)
+         this.deps.client.recorderOption(UU, void 0 === pU || null === pU ? null : null !== (aU = JSON.stringify(pU)) && void 0 !== aU ? aU : null)
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8134` → after: `L8250-L8251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8250-L8251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8250-L8251) · [Before (L8134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8134)

```diff
-       Py() {
+       rA(UU) {
+         for (const aU of this.captures) aU.ran(UU);
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8152` → after: `L8269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8269) · [Before (L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8152)

```diff
-         } = this.deps, Xm = Hg.d;
+         } = this.deps, cU = ys.b;
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8154-L8155` → after: `L8271-L8272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8271-L8272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8271-L8272) · [Before (L8154-L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8154-L8155)

```diff
-           case Dm._c.RecordingStarted:
-             this.recordingSince = this.now(), this.set({
+           case VU.vd.RecordingStarted:
+             this.recordingSince = this.now(), this.captureStarted(), this.set({
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8159` → after: `L8276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8276) · [Before (L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8159)

```diff
-             }), am(Xm.recordingStarted);
+             }), EU(cU.recordingStarted), this.stopWhereOff();
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8161-L8162` → after: `L8278-L8279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8278-L8279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8278-L8279) · [Before (L8161-L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8161-L8162)

```diff
-           case Dm._c.RecordingStopped:
-             this.stopRecording(), this.deps.canDownload() && am(Xm.recordingStopped), this.saveState(Dm.hd.Recording, "saving");
+           case VU.vd.RecordingStopped:
+             this.stopRecording(), this.captured(VU.Gd.Recording), this.deps.canDownload() && EU(cU.recordingStopped), this.saveState(VU.Gd.Recording, "saving");
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8164` → after: `L8281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8281) · [Before (L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8164)

```diff
-           case Dm._c.RecordingDiscarded:
+           case VU.vd.RecordingDiscarded:
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8167` → after: `L8284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8284) · [Before (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8167)

```diff
-           case Dm._c.RecordingTurnedOff:
+           case VU.vd.RecordingTurnedOff:
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8170` → after: `L8287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8287) · [Before (L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8170)

```diff
-           case Dm._c.LimitReached:
+           case VU.vd.LimitReached:
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8173-L8174` → after: `L8290-L8291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8290-L8291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8290-L8291) · [Before (L8173-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8173-L8174)

```diff
-           case Dm._c.ClipSaved:
-             this.saveState(Dm.hd.Clip, "saving");
+           case VU.vd.ClipSaved:
+             this.captured(VU.Gd.Clip), this.saveState(VU.Gd.Clip, "saving");
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8176` → after: `L8293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8293) · [Before (L8176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8176)

```diff
-           case Dm._c.ClipEmpty:
+           case VU.vd.ClipEmpty:
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8179` → after: `L8296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8296) · [Before (L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8179)

```diff
-           case Dm._c.ClippingNotOn:
+           case VU.vd.ClippingNotOn:
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8182` → after: `L8299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8299) · [Before (L8182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8182)

```diff
-           case Dm._c.Disallowed:
+           case VU.vd.Disallowed:
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8185-L8186` → after: `L8302-L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8302-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8302-L8303) · [Before (L8185-L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8185-L8186)

```diff
-           case Dm._c.ClippingOn:
-             this.clipTickPending = !0, this.set({
+           case VU.vd.ClippingOn:
+             this.clipTickPending = !0, this.captureStarted(), this.set({
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8192` → after: `L8309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8309) · [Before (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8192)

```diff
-           case Dm._c.ClippingOff:
+           case VU.vd.ClippingOff:
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8199` → after: `L8316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8316) · [Before (L8199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8199)

```diff
-           case Dm._c.ClipSettingsChanged:
+           case VU.vd.ClipSettingsChanged:
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8205` → after: `L8322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8322) · [Before (L8205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8205)

```diff
-           case Dm._c.SaveBusy:
+           case VU.vd.SaveBusy:
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8208` → after: `L8325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8325) · [Before (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8208)

```diff
-           case Dm._c.CloseViewerFirst:
+           case VU.vd.CloseViewerFirst:
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8213-L8214` → after: `L8330-L8332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8330-L8332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8330-L8332) · [Before (L8213-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8213-L8214)

```diff
-         if (!this.deps.canDownload()) return this.saveState(mm, "failed"), void this.deps.notify(Hg.d.appCantSave);
-         this.deps.download(xm), this.saveState(mm, "done"), this.deps.notify(mm === Dm.hd.Clip ? Hg.d.clipSaved : Hg.d.recordingSaved)
+         const aU = this.marks.withMarks(UU, this.chat.withChat(UU, pU));
+         if (!this.deps.canDownload()) return this.saveState(UU, "failed"), void this.deps.notify(ys.b.appCantSave);
+         this.deps.download(aU), this.saveState(UU, "done"), this.deps.notify(UU === VU.Gd.Clip ? ys.b.clipSaved : ys.b.recordingSaved)
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8216-L8217` → after: `L8334-L8339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8334-L8339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8334-L8339) · [Before (L8216-L8217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8216-L8217)

```diff
-       failed(mm) {
-         this.saveState(mm, "failed"), this.deps.notify(mm === Dm.hd.Clip ? Hg.d.clipFailed : Hg.d.recordingFailed)
+       failed(UU, pU) {
+         for (const aU of this.captures) aU.failed(UU, pU);
+         this.saveState(UU, "failed"), this.deps.notify(UU === VU.Gd.Clip ? ys.b.clipFailed : ys.b.recordingFailed)
+       }
+       dispose() {
+         this.marks.dispose(), this.chat.dispose()
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8220` → after: `L8342-L8350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8342-L8350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8342-L8350) · [Before (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8220)

```diff
-         this.recordingSince = null, this.clipTickPending = !1, this.set(un.b)
+         this.recordingSince = null, this.clipTickPending = !1;
+         for (const UU of this.captures) UU.stopped();
+         this.set(EH.e)
+       }
+       captureStarted() {
+         for (const UU of this.captures) UU.started()
+       }
+       captured(UU) {
+         for (const pU of this.captures) pU.took(UU)
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8242` → after: `L8387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8387) · [Before (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8242)

```diff
-         if (xm + vn.bc > Qm) return null;
+         if (pU + ed.gc > aU) return null;
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8244` → after: `L8389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8389) · [Before (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8244)

```diff
-         if (xm += vn.bc, am !== Dm.Lc) {
+         if (pU += ed.gc, EU !== VU.fd) {
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8249` → after: `L8394-L8435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8394-L8435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8394-L8435) · [Before (L8249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8249)

```diff
-       return xm === Qm ? Xm : null
+       return pU === aU ? cU : null
+     }
+ 
+     function Ch(UU, pU, aU, EU, cU, XU, dU) {
+       const HU = XU + dU;
+       switch (pU) {
+         case VU.Ld.FlyingText: {
+           const dU = bh(UU, XU, HU, 1);
+           return null !== dU && null !== dU[0] ? {
+             what: pU,
+             dp: aU,
+             Xp: EU,
+             angle: cU,
+             contentJson: dU[0]
+           } : null
+         }
+ ... (26 more added lines; see GitHub link above)
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8264-L8277` → after: `L8450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8450) · [Before (L8264-L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8264-L8277)

```diff
-           const gm = function(mm, xm, Qm, am) {
-             switch (xm) {
-               case Dm.ld.Cleared:
-                 return 0 === am ? null : void 0;
-               case Dm.ld.Text:
-                 return yY.decode(new Uint8Array(mm.buffer, mm.byteOffset + Qm, am));
-               case Dm.ld.Int:
-                 return am === Int32Array.BYTES_PER_ELEMENT ? mm.getInt32(Qm, !0) : void 0;
-               case Dm.ld.Double:
-                 return am === Float64Array.BYTES_PER_ELEMENT ? mm.getFloat64(Qm, !0) : void 0;
-               default:
-                 return
-             }
-           }(Qm, Xm, Om, nm);
+           const HU = Vh(aU, cU, XU, dU);
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8284-L8323` → after: `L8457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8457) · [Before (L8284-L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8284-L8323)

```diff
-           const cm = function(mm, xm, Qm, am, Xm, Om, nm) {
-             const gm = Om + nm;
-             switch (xm) {
-               case Dm.pd.FlyingText: {
-                 const nm = eY(mm, Om, gm, 1);
-                 return null !== nm && null !== nm[0] ? {
-                   what: xm,
-                   pQ: Qm,
-                   BQ: am,
-                   angle: Xm,
-                   contentJson: nm[0]
-                 } : null
-               }
-               case Dm.pd.PlayerKilled: {
-                 const am = eY(mm, Om, gm, 3);
-                 return am ? {
- ... (24 more removed lines; see GitHub link above)
+           const hU = Ch(aU, pU, cU, XU, dU, HU, sU);
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8349` → after: `L8483-L8489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8483-L8489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8483-L8489) · [Before (L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8349)

```diff
-       return (mm, xm, Om, nm) => !(mm < Dm.cb.ReplayFailed || mm > Dm.cb.RecorderEvent) && (Qm = xm, am = !0, (0, Pm.ve)(mm, xm, Om, nm, Xm) && am)
+       return (UU, pU, XU, dU) => !(UU < VU.nb.ReplayFailed || UU > VU.nb.RecorderEvent) && (aU = pU, EU = !0, (0, CU.Je)(UU, pU, XU, dU, cU) && EU)
+     }
+ 
+     function Th(UU, pU) {
+       return {
+         onReplayEvent: rh(UU, pU)
+       }
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8361-L8373` → after: `L8501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8501) · [Before (L8361-L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8361-L8373)

```diff
-           ! function(mm, xm) {
-             const Qm = mm.slice(),
-               am = new DataView(Qm.buffer);
-             for (let Xm = 0; Xm < Qm.byteLength;) {
-               if (Xm + Dm.ab > Qm.byteLength) throw new Error(`the recorder module's events end mid-head at ${Xm}`);
-               const mm = am.getUint32(Xm, !0),
-                 Om = 65535 & mm,
-                 nm = mm >>> 16,
-                 gm = Xm + Dm.ab;
-               if (gm + nm > Qm.byteLength || !xm(Om, am, gm, nm)) throw new Error(`the recorder module wrote a malformed event ${Om} (${nm} bytes) at ${Xm}`);
-               Xm = gm + (0, Dm.He)(nm)
-             }
-           }(mm, Qm)
+           Wh(UU, aU)
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8389` → after: `L8531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8531) · [Before (L8389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8389)

```diff
-         const Qm = null !== (xm = this.parts.get(mm.save)) && void 0 !== xm ? xm : [];
+         const aU = null !== (pU = this.parts.get(UU.save)) && void 0 !== pU ? pU : [];
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8391-L8404` → after: `L8533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8533) · [Before (L8391-L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8391-L8404)

```diff
-         const am = function(mm, xm, Qm) {
-           if (mm.length !== xm) return null;
-           let am = 0;
-           for (let nm = 0; nm < xm; nm++) {
-             if (void 0 === mm[nm]) return null;
-             am += mm[nm].byteLength
-           }
-           if (am !== Qm) return null;
-           if (1 === xm) return mm[0];
-           const Xm = new Uint8Array(Qm);
-           let Om = 0;
-           for (const nm of mm) Xm.set(nm, Om), Om += nm.byteLength;
-           return Xm
-         }(Qm, mm.parts, mm.bytes);
+         const EU = lh(aU, UU.parts, UU.bytes);
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8413` → after: `L8557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8557) · [Before (L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8413)

```diff
-       return Qm.e(86).then((() => Qm(65713)))
+       return aU.e(86).then((() => aU(66527)))
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8434` → after: `L8578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8578) · [Before (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8434)

```diff
-           canDownload: null !== (xm = mm.canDownload) && void 0 !== xm ? xm : () => !0,
+           canDownload: null !== (pU = UU.canDownload) && void 0 !== pU ? pU : () => !0,
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8440` → after: `L8584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8584) · [Before (L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8440)

```diff
-             xm === Dm.hd.Edited ? null === (am = this.viewer) || void 0 === am || am.saveDone(Qm) : this.recorder.fileReady(xm, Qm)
+             pU === VU.Gd.Edited ? null === (EU = this.viewer) || void 0 === EU || EU.saveDone(aU) : this.recorder.fileReady(pU, aU)
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8443` → after: `L8587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8587) · [Before (L8443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8443)

```diff
-             this.saveFailed(xm)
+             this.saveFailed(pU, !0)
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8472-L8473` → after: `L8617-L8618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8617-L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8617-L8618) · [Before (L8472-L8473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8472-L8473)

```diff
-               case Dm._c.FileDiscarded:
-                 this.parts.onDiscarded(mm.save);
+               case VU.vd.FileDiscarded:
+                 this.parts.onDiscarded(UU.save), EU = !0;
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8475-L8476` → after: `L8620-L8621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8620-L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8620-L8621) · [Before (L8475-L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8475-L8476)

```diff
-               case Dm._c.SaveFailed:
-                 this.saveFailed(mm.kind);
+               case VU.vd.SaveFailed:
+                 this.saveFailed(UU.kind, EU), EU = !1;
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8478` → after: `L8623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8623) · [Before (L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8478)

```diff
-               case Dm._c.SaveBusy:
+               case VU.vd.SaveBusy:
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8490-L8494` → after: `L8635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8635) · [Before (L8490-L8494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8490-L8494)

```diff
-         this.sink = function(mm, xm) {
-           return {
-             onReplayEvent: FY(mm, xm)
-           }
-         }(am, mm.buffer), this.recorderEvents = bY(am)
+         this.sink = Th(cU, UU.buffer), this.recorderEvents = fh(cU)
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8501` → after: `L8642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8642) · [Before (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8501)

```diff
-         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (mm = this.deps.loadViewer) && void 0 !== mm ? mm : DY)().catch((mm => {
+         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (UU = this.deps.loadViewer) && void 0 !== UU ? UU : Rh)().catch((UU => {
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8519` → after: `L8660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8660) · [Before (L8519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8519)

```diff
-           mm > 0 && this.recorder.Py()
+           UU > 0 && this.recorder.rA(UU)
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8527` → after: `L8668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8668) · [Before (L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8527)

```diff
-         null === (mm = this.viewer) || void 0 === mm || mm.end()
+         this.recorder.dispose(), null === (UU = this.viewer) || void 0 === UU || UU.end()
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8529` → after: `L8670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8670) · [Before (L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8529)

```diff
-       saveFailed(mm) {
+       saveFailed(UU, pU) {
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8531` → after: `L8672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8672) · [Before (L8531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8531)

```diff
-         mm === Dm.hd.Edited ? null === (xm = this.viewer) || void 0 === xm || xm.saveFailed(!1) : this.recorder.failed(mm)
+         UU === VU.Gd.Edited ? null === (aU = this.viewer) || void 0 === aU || aU.saveFailed(!1) : this.recorder.failed(UU, pU)
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8534-L8537` → after: `L8675-L8678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8675-L8678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8675-L8678) · [Before (L8534-L8537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8534-L8537)

```diff
-     var PY = Qm(44409),
-       tY = Qm(44428),
-       JY = Qm(8541),
-       AY = Qm(44610);
+     var Ph = aU(44945),
+       Ih = aU(44963),
+       Zh = aU(8678),
+       xh = aU(45183);
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8544` → after: `L8685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8685) · [Before (L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8544)

```diff
-         const Qm = (0, TQ.l)(0, performance.now()),
+         const aU = (0, Sa.r)(0, performance.now()),
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8546-L8547` → after: `L8687-L8688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8687-L8688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8687-L8688) · [Before (L8546-L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8546-L8547)

```diff
-         (0, AY.h)((() => {
-           (0, TQ.q)(Dm.Cb.MouseDown, 0, 0, 0, Qm), (0, TQ.q)(Dm.Cb.MouseMove, 0, mm * am, xm * am, 0), (0, TQ.q)(Dm.Cb.MouseUp, 0, 0, 0, Qm)
+         (0, xh.g)((() => {
+           (0, Sa.v)(VU.Mb.MouseDown, 0, 0, 0, aU), (0, Sa.v)(VU.Mb.MouseMove, 0, UU * EU, pU * EU, 0), (0, Sa.v)(VU.Mb.MouseUp, 0, 0, 0, aU)
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8552` → after: `L8693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8693) · [Before (L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8552)

```diff
-         this.analogue[0] = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.x) && void 0 !== xm ? xm : 0, this.analogue[1] = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.y) && void 0 !== Qm ? Qm : 0, this.send()
+         this.analogue[0] = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.x) && void 0 !== pU ? pU : 0, this.analogue[1] = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.y) && void 0 !== aU ? aU : 0, this.send()
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8555-L8556` → after: `L8696-L8697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8696-L8697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8696-L8697) · [Before (L8555-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8555-L8556)

```diff
-         const Qm = "freeCamUp" === mm ? Pm.$b.Up : Pm.$b.Down;
-         this.keys = xm ? this.keys | Qm : this.keys & ~Qm, this.send()
+         const aU = "freeCamUp" === UU ? CU.ac.Up : CU.ac.Down;
+         this.keys = pU ? this.keys | aU : this.keys & ~aU, this.send()
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8563` → after: `L8704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8704) · [Before (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8563)

```diff
-         this.unsent = null !== mm && !(0, Pm.Oe)(mm, 0, this.analogue, this.keys)
+         this.unsent = null !== UU && !(0, CU.bf)(UU, 0, this.analogue, this.keys)
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8566-L8572` → after: `L8707-L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8707-L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8707-L8713) · [Before (L8566-L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8566-L8572)

```diff
-     var kY = Qm(7196),
-       oY = Qm(1131),
-       SY = Qm(89),
-       TY = Qm(13756),
-       rY = Qm(39644),
-       dY = Qm(13691),
-       sY = Qm(6571);
+     var Bh = aU(7357),
+       uh = aU(1193),
+       Yh = aU(106),
+       Nh = aU(14060),
+       Lh = aU(40243),
+       Gh = aU(13999),
+       Sh = aU(6684);
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8576` → after: `L8717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8717) · [Before (L8576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8576)

```diff
-         xm = (0, oY.t)(mm);
+         pU = (0, uh.u)(UU);
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8578` → after: `L8719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8719) · [Before (L8578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8578)

```diff
-         mouse: (0, SY.isMobile)() ? xm : mm.mouseSensitivity,
+         mouse: (0, Yh.isMobile)() ? pU : UU.mouseSensitivity,
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8580` → after: `L8721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8721) · [Before (L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8580)

```diff
-         fovPercent: (0, oY.p)(mm)
+         fovPercent: (0, uh.o)(UU)
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8585` → after: `L8726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8726) · [Before (L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8585)

```diff
-       const mm = (0, TY.c)(),
+       const UU = (0, Nh.b)(),
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8587` → after: `L8728-L8745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8728-L8745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8728-L8745) · [Before (L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8587)

```diff
-       return xm > 0 ? mm / xm : 1
+       return pU > 0 ? UU / pU : 1
+     }
+ 
+     function eh() {
+       const UU = Hc.e.get("clientEscMenuOptions");
+       return {
+         nametagsHidden: Hc.e.get("areNametagsHidden"),
+         crouchToggle: UU.crouchIsToggle,
+         bhopDisabled: UU.disableBunnyHopping,
+         disableBobbing: UU.disableBobbing,
+         ezTowering: UU.ezTowering,
+         ezBridging: UU.ezBridging,
+         showChunkBorders: UU.showChunkBorders,
+         touchWalk: !(0, Gh.e)(),
+         edgeGuard: UU.touchEdgeGuard,
+         nametagCutDistance: (0, Lh.h)(),
+ ... (2 more added lines; see GitHub link above)
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8606` → after: `L8764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8764) · [Before (L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8606)

```diff
-           cellLight: (0, kY.k)("cellLight") ? (0, kY.k)("cellLightUnlit") ? "all" : "lit" : "off"
+           cellLight: (0, Bh.m)("cellLight") ? (0, Bh.m)("cellLightUnlit") ? "all" : "lit" : "off"
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8608` → after: `L8766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8766) · [Before (L8608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8608)

```diff
-         Qm && (0, Dm.oe)(Qm) === (0, Dm.oe)(nm) && Qm.fogChunks === Xm || (Qm = nm, mm.setEnvPrefs(Qm))
+         aU && (0, VU.Ne)(aU) === (0, VU.Ne)(dU) && aU.fogChunks === cU || (aU = dU, UU.setEnvPrefs(aU))
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8612-L8628` → after: `L8770-L8771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8770-L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8770-L8771) · [Before (L8612-L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8612-L8628)

```diff
-         const xm = function() {
-           const mm = Wa.e.get("clientEscMenuOptions");
-           return {
-             nametagsHidden: Wa.e.get("areNametagsHidden"),
-             crouchToggle: mm.crouchIsToggle,
-             bhopDisabled: mm.disableBunnyHopping,
-             disableBobbing: mm.disableBobbing,
-             ezTowering: mm.ezTowering,
-             ezBridging: mm.ezBridging,
-             showChunkBorders: mm.showChunkBorders,
-             touchWalk: !(0, dY.g)(),
-             edgeGuard: mm.touchEdgeGuard,
-             nametagCutDistance: (0, rY.d)(),
-             plainOthers: (0, sY.l)()
-           }
-         }();
- ... (1 more removed lines; see GitHub link above)
+         const pU = eh();
+         (0, dU.pd)(cU, pU) || (cU = pU, UU.setUiPrefs(pU))
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8633` → after: `L8776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8776) · [Before (L8633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8633)

```diff
-         (0, nm.Xc)(gm, xm) || (gm = xm, mm.setLookPrefs(xm))
+         (0, dU.pd)(HU, pU) || (HU = pU, UU.setLookPrefs(pU))
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8636` → after: `L8779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8779) · [Before (L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8636)

```diff
-       const Km = [(0, Ym.n)("appManagerUpdated|soundVolume", xm), (0, Ym.n)("appManagerUpdated|soundOnFromAd", xm), (0, Ym.n)("appManagerUpdated|clientEscMenuOptions", (() => {
+       const DU = [(0, sU.o)("appManagerUpdated|soundVolume", pU), (0, sU.o)("appManagerUpdated|soundOnFromAd", pU), (0, sU.o)("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8638` → after: `L8781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8781) · [Before (L8638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8638)

```diff
-       })), (0, Ym.n)(dY.d, Om), (0, Ym.n)("appManagerUpdated|enabledDebugFeatures", am), (0, Ym.n)("appManagerUpdated|areNametagsHidden", Om), (0, Ym.n)("appManagerUpdated|showDistantNametags", Om), (0, oY.v)(cm)];
+       })), (0, sU.o)(Gh.b, XU), (0, sU.o)("appManagerUpdated|enabledDebugFeatures", EU), (0, sU.o)("appManagerUpdated|areNametagsHidden", XU), (0, sU.o)("appManagerUpdated|showDistantNametags", XU), (0, uh.v)(hU)];
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8643-L8648` → after: `L8786-L8791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8786-L8791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8786-L8791) · [Before (L8643-L8648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8643-L8648)

```diff
-     var UY = Qm(44579),
-       NY = Qm(44584);
-     var wY = (0, NY.b)("lend"),
-       IY = (0, NY.b)("starting"),
-       EY = (0, NY.b)("generation"),
-       BY = (0, NY.b)("end");
+     var th = aU(45147),
+       Jh = aU(45155);
+     var yh = (0, Jh.c)("lend"),
+       kh = (0, Jh.c)("starting"),
+       oh = (0, Jh.c)("generation"),
+       gh = (0, Jh.c)("end");
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8685` → after: `L8828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8828) · [Before (L8685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8685)

```diff
-           0 !== gm ? (new Uint8Array(xm.buffer, gm, nm.length).set(nm), mm.Tmm(Qm.headLen, am, Xm) && (Om = "sealing")) : Om = "tooLarge"
+           0 !== HU ? (new Uint8Array(pU.buffer, HU, dU.length).set(dU), UU.zUU(aU.headLen, EU, cU) && (XU = "sealing")) : XU = "tooLarge"
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8694` → after: `L8837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8837) · [Before (L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8694)

```diff
-             xm = mm.rmm(), xm > 0 && (Qm = mm.dmm())
+             pU = UU.BUU(), pU > 0 && (aU = UU.uUU())
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8706` → after: `L8849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8849) · [Before (L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8706)

```diff
-           mm.Gmm()
+           UU.YUU()
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8715` → after: `L8858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8858) · [Before (L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8715)

```diff
-           mm.Gmm()
+           UU.YUU()
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8731-L8733` → after: `L8878-L8880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8878-L8880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8878-L8880) · [Before (L8731-L8733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8731-L8733)

```diff
-       return mm > function(mm) {
-         return 16777216 + 314572.8 * Math.max(0, mm)
-       }(xm) + 33554432
+       const aU = new Uint8Array(8),
+         EU = new DataView(aU.buffer);
+       return EU.setUint32(0, UU, !0), EU.setUint32(4, pU, !0), aU
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8738-L8754` → after: `L8884-L8916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8884-L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8884-L8916) · [Before (L8738-L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8738-L8754)

```diff
-       return WY ??= async function(mm) {
-         const xm = mm.loadInFlight();
-         xm && await xm.catch((() => {}));
-         if (mm.trapped()) return "trapped";
-         if (mm.busy() || !iY(mm.memoryBytes(), mm.clipSeconds())) return "RK";
-         mm.unload();
-         let Qm = !1;
-         try {
-           Qm = await mm.load()
-         } catch {
-           Qm = !1
-         }
-         if (!Qm) return mm.trapped() ? "trapped" : mm.UF() ? "UF" : "failed";
-         return "recycled"
-       }(mm).finally((() => {
-         WY = null
- ... (1 more removed lines; see GitHub link above)
+       const pU = new Uint8Array(4);
+       return new DataView(pU.buffer).setUint32(0, UU, !0), pU
+     }
+ 
+     function ED(UU) {
+       const pU = new TextEncoder,
+         aU = pU.encode(UU.game).subarray(0, 65535),
+         EU = pU.encode(UU.lobby).subarray(0, 65535),
+         cU = new Uint8Array(22 + aU.length + 2 + EU.length),
+         XU = new DataView(cU.buffer);
+       XU.setFloat64(0, UU.unixMs, !0), XU.setBigUint64(8, BigInt.asUintN(64, UU.session), !0), XU.setUint8(16, UU.lobbyType);
+       let dU = 20;
+       for (const HU of [aU, EU]) XU.setUint16(dU, HU.length, !0), cU.set(HU, dU + 2), dU += 2 + HU.length;
+       return cU
+     }
+ 
+ ... (17 more added lines; see GitHub link above)
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8758` → after: `L8920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8920) · [Before (L8758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8758)

```diff
-       LY = new Set([Dm.$c.ToggleRecording, Dm.$c.SaveClip]);
+       hD = new Set([VU.wd.ToggleRecording, VU.wd.SaveClip]);
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8761-L8809` → after: `L8923-L8971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8923-L8971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8923-L8971) · [Before (L8761-L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8761-L8809)

```diff
-     var HY = (0, NY.b)("bindings"),
-       mv = (0, NY.b)("module"),
-       xv = (0, NY.b)("memory"),
-       Qv = (0, NY.b)("trapped"),
-       av = (0, NY.b)("busyAtStep"),
-       Xv = (0, NY.b)("UF"),
-       Ov = (0, NY.b)("recycleDue"),
-       nv = (0, NY.b)("loading"),
-       gv = (0, NY.b)("generation"),
-       Yv = (0, NY.b)("viewDrawn"),
-       vv = (0, NY.b)("refusedByGame"),
-       cv = (0, NY.b)("loadedAhead"),
-       Kv = (0, NY.b)("clip"),
-       yv = (0, NY.b)("session"),
-       ev = (0, NY.b)("control"),
-       Fv = (0, NY.b)("deferred"),
- ... (33 more removed lines; see GitHub link above)
+     var AD = (0, Jh.c)("bindings"),
+       nD = (0, Jh.c)("module"),
+       MD = (0, Jh.c)("memory"),
+       KD = (0, Jh.c)("trapped"),
+       VD = (0, Jh.c)("busyAtStep"),
+       bD = (0, Jh.c)("gM"),
+       CD = (0, Jh.c)("recycleDue"),
+       rD = (0, Jh.c)("loading"),
+       TD = (0, Jh.c)("generation"),
+       fD = (0, Jh.c)("viewDrawn"),
+       WD = (0, Jh.c)("refusedByGame"),
+       qD = (0, Jh.c)("loadedAhead"),
+       lD = (0, Jh.c)("clip"),
+       RD = (0, Jh.c)("session"),
+       FD = (0, Jh.c)("control"),
+       PD = (0, Jh.c)("deferred"),
+ ... (33 more added lines; see GitHub link above)
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8969` → after: `L9131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9131) · [Before (L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8969)

```diff
-         }, (0, UY.b)(this, Iv)[Iv](Dm.Zc.Prefs, MY(mm, xm)), mm || (0, UY.b)(this, Tv)[Tv](), (0, UY.b)(this, Zv)[Zv]("clip")
+         }, (0, th.b)(this, wD)[wD](VU.sd.Prefs, Oh(UU, pU)), UU || (0, th.b)(this, jD)[jD](), (0, th.b)(this, LD)[LD]("clip")
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8972-L8974` → after: `L9134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9134) · [Before (L8972-L8974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8972-L8974)

```diff
-         const xm = function(mm) {
-           return new Uint8Array([mm, 0, 0, 0])
-         }(mm);
+         const pU = UD(UU);
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8976` → after: `L9136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9136) · [Before (L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8976)

```diff
-           if (!(0, UY.b)(this, Qv)[Qv]) return (0, UY.b)(this, mv)[mv] ? void(0, UY.b)(this, Iv)[Iv](Dm.Zc.Control, xm) : ((0, UY.b)(this, ev)[ev] = xm, void(0, UY.b)(this, rv)[rv]("press"));
+           if (!(0, th.b)(this, KD)[KD]) return (0, th.b)(this, nD)[nD] ? void(0, th.b)(this, wD)[wD](VU.sd.Control, pU) : ((0, th.b)(this, FD)[FD] = pU, void(0, th.b)(this, eD)[eD]("press"));
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8978` → after: `L9138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9138) · [Before (L8978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8978)

```diff
-         } else(0, UY.b)(this, Xv)[Xv] || this.deps.coreCommand(Dm.Zc.Control, xm)
+         } else(0, th.b)(this, bD)[bD] || this.deps.coreCommand(VU.sd.Control, pU)
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8984-L8988` → after: `L9144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9144) · [Before (L8984-L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8984-L8988)

```diff
-         (0, UY.b)(this, Iv)[Iv](Dm.Zc.FilePartDone, function(mm, xm) {
-           const Qm = new Uint8Array(8),
-             am = new DataView(Qm.buffer);
-           return am.setUint32(0, mm, !0), am.setUint32(4, xm, !0), Qm
-         }(mm, xm))
+         (0, th.b)(this, wD)[wD](VU.sd.FilePartDone, pD(UU, pU))
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8991-L8994` → after: `L9147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9147) · [Before (L8991-L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8991-L8994)

```diff
-         return (0, UY.b)(this, Iv)[Iv](Dm.Zc.FileDone, function(mm) {
-           const xm = new Uint8Array(4);
-           return new DataView(xm.buffer).setUint32(0, mm, !0), xm
-         }(mm)), (0, UY.b)(this, Gv)[Gv]()
+         return (0, th.b)(this, wD)[wD](VU.sd.FileDone, aD(UU)), (0, th.b)(this, JD)[JD]()
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9006` → after: `L9159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9159) · [Before (L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9006)

```diff
-         if (!xm || !Qm) return void(null === mm || void 0 === mm || mm.resolve((0, UY.b)(this, Qv)[Qv] ? "trapped" : "RK"));
+         if (!pU || !aU) return void(null === UU || void 0 === UU || UU.resolve((0, th.b)(this, KD)[KD] ? "trapped" : "pA"));
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9009` → after: `L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9162) · [Before (L9009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9009)

```diff
-         } = this.deps, Xm = am.RH(2);
+         } = this.deps, cU = EU.w6(2);
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9015` → after: `L9168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9168) · [Before (L9015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9015)

```diff
-           cm = null !== (ym = mm[Xm >>> 2]) && void 0 !== ym ? ym : 0, Km = null !== (em = mm[1 + (Xm >>> 2)]) && void 0 !== em ? em : 0
+           hU = null !== (vU = UU[cU >>> 2]) && void 0 !== vU ? vU : 0, DU = null !== (AU = UU[1 + (cU >>> 2)]) && void 0 !== AU ? AU : 0
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9022` → after: `L9175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9175) · [Before (L9022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9022)

```diff
-           Om = xm.step(), nm = xm.Nmm(), gm = xm.wmm(), Ym = xm.Imm()
+           XU = pU.step(), dU = pU.SUU(), HU = pU.iUU(), sU = pU.jUU()
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9024` → after: `L9177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9177) · [Before (L9024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9024)

```diff
-           if (!(0, UY.b)(this, zv)[zv](bm)) throw null === mm || void 0 === mm || mm.resolve("RK"), bm;
+           if (!(0, th.b)(this, sv)[sv](MU)) throw null === UU || void 0 === UU || UU.resolve("pA"), MU;
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9028` → after: `L9181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9181) · [Before (L9028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9028)

```diff
-           const mm = am.WH(2, Om);
+           const UU = EU.I6(2, XU);
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9036` → after: `L9189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9189) · [Before (L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9036)

```diff
-             throw null === mm || void 0 === mm || mm.resolve("RK"), bm
+             throw null === UU || void 0 === UU || UU.resolve("pA"), MU
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9044` → after: `L9197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9197) · [Before (L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9044)

```diff
-         if (!(0, UY.b)(this, Jv)[Jv]() && !Fm) return (0, UY.b)(this, Ev)[Ev](), void(null === mm || void 0 === mm || mm.resolve("RK"));
+         if (!(0, th.b)(this, YD)[YD]() && !nU) return (0, th.b)(this, OD)[OD](), void(null === UU || void 0 === UU || UU.resolve("pA"));
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9053-L9063` → after: `L9206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9206) · [Before (L9053-L9063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9053-L9063)

```diff
-       (0, UY.b)(this, Iv)[Iv](Dm.Zc.Session, function(mm) {
-         const xm = new TextEncoder,
-           Qm = xm.encode(mm.game).subarray(0, 65535),
-           am = xm.encode(mm.lobby).subarray(0, 65535),
-           Xm = new Uint8Array(22 + Qm.length + 2 + am.length),
-           Om = new DataView(Xm.buffer);
-         Om.setFloat64(0, mm.unixMs, !0), Om.setBigUint64(8, BigInt.asUintN(64, mm.session), !0), Om.setUint8(16, mm.lobbyType);
-         let nm = 20;
-         for (const gm of [Qm, am]) Om.setUint16(nm, gm.length, !0), Xm.set(gm, nm + 2), nm += 2 + gm.length;
-         return Xm
-       }({
+       (0, th.b)(this, wD)[wD](VU.sd.Session, ED({
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9108` → after: `L9251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9251) · [Before (L9108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9108)

```diff
-         const Xm = mm.fmm();
+         const cU = UU.NUU();
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9141` → after: `L9284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9284) · [Before (L9141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9141)

```diff
-       if (!(0, UY.b)(this, mv)[mv]) return Promise.resolve((0, UY.b)(this, Qv)[Qv] ? "trapped" : "RK");
+       if (!(0, th.b)(this, nD)[nD]) return Promise.resolve((0, th.b)(this, KD)[KD] ? "trapped" : "pA");
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9173` → after: `L9316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9316) · [Before (L9173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9173)

```diff
-           Ym = (0, UY.b)(this, qv)[qv]((() => gm.K9()));
+           sU = (0, th.b)(this, Hv)[Hv]((() => HU.p_()));
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9175-L9176` → after: `L9318-L9319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9318-L9319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9318-L9319) · [Before (L9175-L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9175-L9176)

```diff
-         const cm = this.deps.core.G9();
-         if (Ym !== cm) return await (0, UY.b)(this, Wv)[Wv](new Error(`recorder port version ${Ym}, the core's ${cm}`)), !1;
+         const hU = this.deps.core.E_();
+         if (sU !== hU) return await (0, th.b)(this, Xv)[Xv](new Error(`recorder port version ${sU}, the core's ${hU}`)), !1;
```

#### 858. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9181` → after: `L9324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9324) · [Before (L9181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9181)

```diff
-         if (!(0, UY.b)(this, qv)[qv]((() => ((0, UY.b)(this, mv)[mv] = new Qm.Umm, (0, UY.b)(this, xv)[xv] = Qm.fmm(), !0)))) return !1;
+         if (!(0, th.b)(this, Hv)[Hv]((() => ((0, th.b)(this, nD)[nD] = new aU.GUU, (0, th.b)(this, MD)[MD] = aU.NUU(), !0)))) return !1;
```

#### 859. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9184` → after: `L9327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9327) · [Before (L9184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9184)

```diff
-         return (0, UY.b)(this, ev)[ev] = null, mm && (0, UY.b)(this, Iv)[Iv](Dm.Zc.Control, mm), (0, UY.b)(this, Uv)[Uv]()
+         return (0, th.b)(this, FD)[FD] = null, UU && (0, th.b)(this, wD)[wD](VU.sd.Control, UU), (0, th.b)(this, oD)[oD]()
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9191` → after: `L9334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9334) · [Before (L9191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9191)

```diff
-       return this.deps.core.jH(0), 1 === this.deps.core.jH(1) || ((0, UY.b)(this, Ev)[Ev](), this.deps.failed(qY), !1)
+       return this.deps.core.u6(0), 1 === this.deps.core.u6(1) || ((0, th.b)(this, OD)[OD](), this.deps.failed(HD), !1)
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9195` → after: `L9338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9338) · [Before (L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9195)

```diff
-       (0, UY.b)(this, Kv)[Kv] && (0, UY.b)(this, Iv)[Iv](Dm.Zc.Prefs, MY((0, UY.b)(this, Kv)[Kv].on, (0, UY.b)(this, Kv)[Kv].seconds)), (0, UY.b)(this, yv)[yv] && (0, UY.b)(this, Pv)[Pv]((0, UY.b)(this, yv)[yv])
+       (0, th.b)(this, lD)[lD] && (0, th.b)(this, wD)[wD](VU.sd.Prefs, Oh((0, th.b)(this, lD)[lD].on, (0, th.b)(this, lD)[lD].seconds)), (0, th.b)(this, RD)[RD] && (0, th.b)(this, BD)[BD]((0, th.b)(this, RD)[RD])
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9199` → after: `L9342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9342) · [Before (L9199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9199)

```diff
-       return jY({
+       return UU = {
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9203` → after: `L9346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9346) · [Before (L9203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9203)

```diff
-           return null !== (mm = null === (xm = (0, UY.b)(this, Kv)[Kv]) || void 0 === xm ? void 0 : xm.seconds) && void 0 !== mm ? mm : 0
+           return null !== (UU = null === (pU = (0, th.b)(this, lD)[lD]) || void 0 === pU ? void 0 : pU.seconds) && void 0 !== UU ? UU : 0
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9208` → after: `L9351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9351) · [Before (L9208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9208)

```diff
-         UF: () => (0, UY.b)(this, Xv)[Xv],
+         gM: () => (0, th.b)(this, bD)[bD],
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9213` → after: `L9356-L9359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9356-L9359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9356-L9359) · [Before (L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9213)

```diff
-       })
+       }, XD ??= dD(UU).finally((() => {
+         XD = null
+       })), XD;
+       var UU
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9218` → after: `L9364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9364) · [Before (L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9218)

```diff
-         const Xm = Qm.hmm(xm.length);
+         const cU = aU.LUU(pU.length);
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9224` → after: `L9370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9370) · [Before (L9224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9224)

```diff
-       (0, UY.b)(this, gv)[gv]++, (0, UY.b)(this, cv)[cv] = !1, (0, UY.b)(this, fv)[fv]("RK"), (0, UY.b)(this, uv)[uv].stop(), this.deps.core.jH(0), (0, UY.b)(this, pv)[pv](), (0, UY.b)(this, Qv)[Qv] || ((0, UY.b)(this, HY)[HY] = null, this.deps.unload()), (0, UY.b)(this, Bv)[Bv]( … [truncated]
+       (0, th.b)(this, TD)[TD]++, (0, th.b)(this, qD)[qD] = !1, (0, th.b)(this, yD)[yD]("pA"), (0, th.b)(this, zD)[zD].stop(), this.deps.core.u6(0), (0, th.b)(this, pv)[pv](), (0, th.b)(this, KD)[KD] || ((0, th.b)(this, AD)[AD] = null, this.deps.unload()), (0, th.b)(this, Uv)[Uv]( … [truncated]
```

#### 868. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9276` → after: `L9422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9422) · [Before (L9276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9276)

```diff
-       return mm instanceof WebAssembly.RuntimeError && ((0, UY.b)(this, Qv)[Qv] = !0, (0, UY.b)(this, mv)[mv] = null, (0, UY.b)(this, xv)[xv] = null, (0, UY.b)(this, Dv)[Dv] = null, (0, UY.b)(this, HY)[HY] = null, (0, UY.b)(this, ev)[ev] = null, (0, UY.b)(this, Bv)[Bv](), (0, UY. … [truncated]
+       return UU instanceof WebAssembly.RuntimeError && ((0, th.b)(this, KD)[KD] = !0, (0, th.b)(this, nD)[nD] = null, (0, th.b)(this, MD)[MD] = null, (0, th.b)(this, xD)[xD] = null, (0, th.b)(this, AD)[AD] = null, (0, th.b)(this, FD)[FD] = null, (0, th.b)(this, Uv)[Uv](), (0, th. … [truncated]
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9278` → after: `L9424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9424) · [Before (L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9278)

```diff
-     var Sc = Qm(54650);
+     var iv = aU(55280);
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9280` → after: `L9426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9426) · [Before (L9280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9280)

```diff
-       ["skyblock", () => Qm.e(70).then((() => Qm(65804)))]
+       ["skyblock", () => aU.e(70).then((() => aU(66641)))]
```

#### 871. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9286-L9287` → after: `L9432-L9433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9432-L9433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9432-L9433) · [Before (L9286-L9287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9286-L9287)

```diff
-         const xm = (0, Sc.c)(mm);
-         if (!xm) throw new Error(`${mm}'s replay hook module registered no hook`);
+         const pU = (0, iv.d)(UU);
+         if (!pU) throw new Error(`${UU}'s replay hook module registered no hook`);
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9367-L9385` → after: `L9513-L9531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9513-L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9513-L9531) · [Before (L9367-L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9367-L9385)

```diff
-     var sc = (0, NY.b)("bindings"),
-       Gc = (0, NY.b)("module"),
-       fc = (0, NY.b)("memory"),
-       hc = (0, NY.b)("trapped"),
-       Uc = (0, NY.b)("generation"),
-       Nc = (0, NY.b)("loading"),
-       wc = (0, NY.b)("lend"),
-       Ic = (0, NY.b)("givenUp"),
-       Ec = (0, NY.b)("afterSave"),
-       Bc = (0, NY.b)("opens"),
-       pc = (0, NY.b)("saveAskedAt"),
-       lc = (0, NY.b)("unload"),
-       Mc = (0, NY.b)("dropModule"),
-       ic = (0, NY.b)("loadFailed"),
-       Wc = (0, NY.b)("saveReadsBody"),
-       jc = (0, NY.b)("command"),
- ... (3 more removed lines; see GitHub link above)
+     var tv = (0, Jh.c)("bindings"),
+       Jv = (0, Jh.c)("module"),
+       yv = (0, Jh.c)("memory"),
+       kv = (0, Jh.c)("trapped"),
+       ov = (0, Jh.c)("generation"),
+       gv = (0, Jh.c)("loading"),
+       mv = (0, Jh.c)("lend"),
+       wv = (0, Jh.c)("givenUp"),
+       Ov = (0, Jh.c)("afterSave"),
+       UA = (0, Jh.c)("opens"),
+       pA = (0, Jh.c)("saveAskedAt"),
+       aA = (0, Jh.c)("unload"),
+       EA = (0, Jh.c)("dropModule"),
+       cA = (0, Jh.c)("loadFailed"),
+       XA = (0, Jh.c)("saveReadsBody"),
+       dA = (0, Jh.c)("command"),
+ ... (3 more added lines; see GitHub link above)
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9445` → after: `L9591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9591) · [Before (L9445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9445)

```diff
-         if ((0, UY.b)(this, hc)[hc]) return Dm.gd.ModuleTrap;
+         if ((0, th.b)(this, kv)[kv]) return VU.Fd.ModuleTrap;
```

#### 874. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9456-L9459` → after: `L9602-L9605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9602-L9605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9602-L9605) · [Before (L9456-L9459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9456-L9459)

```diff
-           if ((0, UY.b)(this, hc)[hc]) return Dm.gd.ModuleTrap;
-           const Qm = am.K9(),
-             Xm = this.deps.core.G9();
-           if (Qm !== Xm) return (0, UY.b)(this, ic)[ic](new Error(`replay port version ${Qm}, the core's ${Xm}`), xm);
+           if ((0, th.b)(this, kv)[kv]) return VU.Fd.ModuleTrap;
+           const aU = EU.p_(),
+             cU = this.deps.core.E_();
+           if (aU !== cU) return (0, th.b)(this, cA)[cA](new Error(`replay port version ${aU}, the core's ${cU}`), pU);
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9465-L9466` → after: `L9611-L9612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9611-L9612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9611-L9612) · [Before (L9465-L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9465-L9466)

```diff
-               (0, UY.b)(this, Gc)[Gc] = new mm.Emm, (0, UY.b)(this, fc)[fc] = mm.Bmm()
-             }))) return Dm.gd.ModuleTrap
+               (0, th.b)(this, Jv)[Jv] = new UU.eUU, (0, th.b)(this, yv)[yv] = UU.QUU()
+             }))) return VU.Fd.ModuleTrap
```

#### 876. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9472-L9473` → after: `L9618-L9619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9618-L9619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9618-L9619) · [Before (L9472-L9473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9472-L9473)

```diff
-           0 !== Om && (new Uint8Array(am.buffer, Om, mm.length).set(mm), xm.open(), null !== Qm && xm.pmm(Qm), (0, UY.b)(this, Ic)[Ic] = (0, UY.b)(this, wc)[wc], (0, UY.b)(this, Ec)[Ec] = null, (0, UY.b)(this, Bc)[Bc]++, Xm = !0)
-         })) ? Xm ? "opening" : Dm.gd.TooLarge : Dm.gd.ModuleTrap
+           0 !== XU && (new Uint8Array(EU.buffer, XU, UU.length).set(UU), pU.open(), null !== aU && pU.tUU(aU), (0, th.b)(this, wv)[wv] = (0, th.b)(this, mv)[mv], (0, th.b)(this, Ov)[Ov] = null, (0, th.b)(this, UA)[UA]++, cU = !0)
+         })) ? cU ? "opening" : VU.Fd.TooLarge : VU.Fd.ModuleTrap
```

#### 877. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9481` → after: `L9627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9627) · [Before (L9481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9481)

```diff
-         } = this.deps, Xm = am.o4(mm);
+         } = this.deps, cU = EU.I3(UU);
```

#### 878. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9486` → after: `L9632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9632) · [Before (L9486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9486)

```diff
-           nm = xm.step(Om, Xm - Om), gm = xm.Nmm()
+           dU = pU.step(XU, cU - XU), HU = pU.SUU()
```

#### 879. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9490` → after: `L9636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9636) · [Before (L9490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9490)

```diff
-         const Ym = am.WH(1, nm);
+         const sU = EU.I6(1, dU);
```

#### 880. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9496` → after: `L9642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9642) · [Before (L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9496)

```diff
-           return (0, UY.b)(this, Wc)[Wc] ? (0, UY.b)(this, Ec)[Ec] = "drop" : (0, UY.b)(this, Mc)[Mc](), void am.u4(Dm.gd.Port)
+           return (0, th.b)(this, XA)[XA] ? (0, th.b)(this, Ov)[Ov] = "drop" : (0, th.b)(this, EA)[EA](), void EU.K3(VU.Fd.Port)
```

#### 881. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9502` → after: `L9648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9648) · [Before (L9502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9502)

```diff
-           xm.pmm(mm)
+           pU.tUU(UU)
```

#### 882. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9523` → after: `L9669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9669) · [Before (L9523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9523)

```diff
-           Qm.lmm(mm, xm)
+           aU.JUU(UU, pU)
```

#### 883. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9528` → after: `L9674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9674) · [Before (L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9528)

```diff
-           Qm.imm(mm[0], mm[1], mm[2], xm[0], xm[1], xm[2])
+           aU.yUU(UU[0], UU[1], UU[2], pU[0], pU[1], pU[2])
```

#### 884. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9533` → after: `L9679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9679) · [Before (L9533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9533)

```diff
-           Qm.Wmm(mm, xm)
+           aU.kUU(UU, pU)
```

#### 885. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9538` → after: `L9684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9684) · [Before (L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9538)

```diff
-           Qm.jmm(mm, xm)
+           aU.oUU(UU, pU)
```

#### 886. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9543` → after: `L9689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9689) · [Before (L9543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9543)

```diff
-           Qm.qmm(mm, xm)
+           aU.gUU(UU, pU)
```

#### 887. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9557` → after: `L9703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9703) · [Before (L9557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9557)

```diff
-             xm = mm.save(), 0 !== xm && (Qm = new Uint8Array(am.buffer, mm.zmm(), mm.Lmm()).slice())
+             pU = UU.save(), 0 !== pU && (aU = new Uint8Array(EU.buffer, UU.mUU(), UU.wUU()).slice())
```

#### 888. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9567-L9568` → after: `L9713-L9714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9713-L9714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9713-L9714) · [Before (L9567-L9568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9567-L9568)

```diff
-               const Om = am.Cmm();
-               0 !== Om && mm >= 0 && xm >= 0 && mm + xm <= Om && (Qm = new Uint8Array(Xm.buffer, am.Rmm() + mm, xm))
+               const XU = EU.OUU();
+               0 !== XU && UU >= 0 && pU >= 0 && UU + pU <= XU && (aU = new Uint8Array(cU.buffer, EU.UpU() + UU, pU))
```

#### 889. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9574` → after: `L9720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9720) · [Before (L9574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9574)

```diff
-               mm.mxm()
+               UU.ppU()
```

#### 890. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9587` → after: `L9733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9733) · [Before (L9587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9587)

```diff
-           xm.xxm(mm)
+           pU.apU(UU)
```

#### 891. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9592` → after: `L9738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9738) · [Before (L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9592)

```diff
-           xm.Qxm(mm)
+           pU.EpU(UU)
```

#### 892. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9619` → after: `L9765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9765) · [Before (L9619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9619)

```diff
-       }) ? "reloading" : Dm.gd.ModuleLoad
+       }) ? "reloading" : VU.Fd.ModuleLoad
```

#### 893. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9649` → after: `L9795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9795) · [Before (L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9649)

```diff
-       (0, UY.b)(this, hc)[hc] = !0, (0, UY.b)(this, Gc)[Gc] = null, (0, UY.b)(this, fc)[fc] = null, (0, UY.b)(this, sc)[sc] = null, this.deps.crash(this.deps.markTrapped(mm)), this.deps.core.u4(Dm.gd.ModuleTrap)
+       (0, th.b)(this, kv)[kv] = !0, (0, th.b)(this, Jv)[Jv] = null, (0, th.b)(this, yv)[yv] = null, (0, th.b)(this, tv)[tv] = null, this.deps.crash(this.deps.markTrapped(UU)), this.deps.core.K3(VU.Fd.ModuleTrap)
```

#### 894. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9651-L9652` → after: `L9797-L9798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9797-L9798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9797-L9798) · [Before (L9651-L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9651-L9652)

```diff
-     var nK = Qm(10187),
-       gK = Qm(44768);
+     var rA = aU(10368),
+       TA = aU(45350);
```

#### 895. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9663` → after: `L9824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9824) · [Before (L9663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9663)

```diff
-         case Dm.pd.FlyingText: {
+         case VU.Ld.FlyingText: {
```

#### 896. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9668` → after: `L9829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9829) · [Before (L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9668)

```diff
-             return void console.warn(`${YK} a replay's flying text isn't JSON`, cm)
+             return void console.warn(`${fA} a replay's flying text isn't JSON`, hU)
```

#### 897. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9670` → after: `L9831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9831) · [Before (L9670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9670)

```diff
-           Ym.k.LK("forceFlyingMiddleMessage", {
+           sU.n.Ov("forceFlyingMiddleMessage", {
```

#### 898. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9672` → after: `L9833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9833) · [Before (L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9672)

```diff
-             BQ: mm.BQ,
+             Xp: UU.Xp,
```

#### 899. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9674` → after: `L9835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9835) · [Before (L9674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9674)

```diff
-             pQ: mm.pQ
+             dp: UU.dp
```

#### 900. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9678-L9679` → after: `L9839-L9840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9839-L9840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9839-L9840) · [Before (L9678-L9679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9678-L9679)

```diff
-         case Dm.pd.PlayerKilled:
-           (0, gK.f)({
+         case VU.Ld.PlayerKilled:
+           (0, TA.e)({
```

#### 901. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9682` → after: `L9843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9843) · [Before (L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9682)

```diff
-               deadEId: null !== (xm = cK(mm.dead)) && void 0 !== xm ? xm : "",
+               deadEId: null !== (pU = lA(UU.dead)) && void 0 !== pU ? pU : "",
```

#### 902. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9684` → after: `L9845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9845) · [Before (L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9684)

```diff
-               withItem: null !== (Qm = mm.withItem) && void 0 !== Qm ? Qm : "",
+               withItem: null !== (aU = UU.withItem) && void 0 !== aU ? aU : "",
```

#### 903. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9689-L9690` → after: `L9850-L9851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9850-L9851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9850-L9851) · [Before (L9689-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9689-L9690)

```diff
-         case Dm.pd.Killfeed:
-           (0, gK.f)({
+         case VU.Ld.Killfeed:
+           (0, TA.e)({
```

#### 904. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9695-L9696` → after: `L9856-L9857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9856-L9857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9856-L9857) · [Before (L9695-L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9695-L9696)

```diff
-                 name: null !== (am = mm.killerName) && void 0 !== am ? am : void 0,
-                 colour: null !== (Xm = mm.killerColour) && void 0 !== Xm ? Xm : void 0
+                 name: null !== (EU = UU.killerName) && void 0 !== EU ? EU : void 0,
+                 colour: null !== (cU = UU.killerColour) && void 0 !== cU ? cU : void 0
```

#### 905. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9700-L9701` → after: `L9861-L9862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9861-L9862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9861-L9862) · [Before (L9700-L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9700-L9701)

```diff
-                 name: null !== (Om = mm.victimName) && void 0 !== Om ? Om : void 0,
-                 colour: null !== (nm = mm.victimColour) && void 0 !== nm ? nm : void 0
+                 name: null !== (XU = UU.victimName) && void 0 !== XU ? XU : void 0,
+                 colour: null !== (dU = UU.victimColour) && void 0 !== dU ? dU : void 0
```

#### 906. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9703` → after: `L9864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9864) · [Before (L9703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9703)

```diff
-               withItem: null !== (gm = mm.withItem) && void 0 !== gm ? gm : ""
+               withItem: null !== (HU = UU.withItem) && void 0 !== HU ? HU : ""
```

#### 907. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9713` → after: `L9874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9874) · [Before (L9713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9713)

```diff
-       return Number.isInteger(xm) && xm > cY && xm <= 2147483647 ? xm : null
+       return Number.isInteger(pU) && pU > nh && pU <= 2147483647 ? pU : null
```

#### 908. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9725` → after: `L9886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9886) · [Before (L9725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9725)

```diff
-       const xm = (0, tY.k)(vn.Wc.PlayerKilled, (xm => {
+       const pU = (0, Ih.p)(ed.Tc.PlayerKilled, (pU => {
```

#### 909. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9727-L9728` → after: `L9888-L9889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9888-L9889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9888-L9889) · [Before (L9727-L9728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9727-L9728)

```diff
-           const Xm = (0, PY.j)(xm);
-           if (!(0, PY.b)(Xm)) return;
+           const cU = (0, Ph.h)(pU);
+           if (!(0, Ph.e)(cU)) return;
```

#### 910. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9735` → after: `L9896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9896) · [Before (L9735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9735)

```diff
-           mm.recordPlayerKilled(null !== (Qm = eK(Om)) && void 0 !== Qm ? Qm : cY, null !== (am = eK(nm)) && void 0 !== am ? am : cY, "number" === typeof Ym ? Ym : 0, "string" === typeof gm ? gm : "")
+           UU.recordPlayerKilled(null !== (aU = PA(XU)) && void 0 !== aU ? aU : nh, null !== (EU = PA(dU)) && void 0 !== EU ? EU : nh, "number" === typeof sU ? sU : 0, "string" === typeof HU ? HU : "")
```

#### 911. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9737-L9739` → after: `L9898-L9900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9898-L9900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9898-L9900) · [Before (L9737-L9739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9737-L9739)

```diff
-         Qm = (0, tY.k)(vn.Wc.CustomKillfeed, (xm => {
-           const Qm = (0, PY.j)(xm);
-           if (!(0, PY.b)(Qm) || !(0, PY.b)(Qm.killer) || !(0, PY.b)(Qm.victim)) return;
+         aU = (0, Ih.p)(ed.Tc.CustomKillfeed, (pU => {
+           const aU = (0, Ph.h)(pU);
+           if (!(0, Ph.e)(aU) || !(0, Ph.e)(aU.killer) || !(0, Ph.e)(aU.victim)) return;
```

#### 912. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9745` → after: `L9906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9906) · [Before (L9745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9745)

```diff
-           mm.recordKillfeed(FK(am), FK(Xm), "string" === typeof Om ? Om : null)
+           UU.recordKillfeed(IA(EU), IA(cU), "string" === typeof XU ? XU : null)
```

#### 913. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9757-L9759` → after: `L9934-L9937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9934-L9937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9934-L9937) · [Before (L9757-L9759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9757-L9759)

```diff
-           clipDurationSeconds: am
-         } = Wa.e.get("clientEscMenuOptions"), Xm = `${Qm}:${am}`;
-         Xm !== xm && (xm = Xm, mm.recorder.setPrefs(Qm, am))
+           clipDurationSeconds: cU,
+           includeReplayChat: XU
+         } = Hc.e.get("clientEscMenuOptions"), dU = `${aU}:${EU}:${cU}`;
+         dU !== pU && (pU = dU, UU.recorder.setReplayMode(aU), UU.recorder.setPrefs(EU, cU)), UU.recorder.setIncludeChat(XU)
```

#### 914. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9761` → after: `L9939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9939) · [Before (L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9761)

```diff
-       return Qm(), (0, Ym.n)("appManagerUpdated|clientEscMenuOptions", Qm)
+       return aU(), (0, sU.o)("appManagerUpdated|clientEscMenuOptions", aU)
```

#### 915. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9777` → after: `L9959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9959) · [Before (L9777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9777)

```diff
-         return mm.isStopped ? Qm : xm(...arguments)
+         return UU.isStopped ? aU : pU(...arguments)
```

#### 916. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9781` → after: `L9963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9963) · [Before (L9781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9781)

```diff
-       open: () => Promise.reject(new Error(Hg.d.coreStopped.text)),
+       open: () => Promise.reject(new Error(ys.b.coreStopped.text)),
```

#### 917. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9789` → after: `L9971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9971) · [Before (L9789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9789)

```diff
-       return Qm.e(92).then((() => Qm(65786)))
+       return aU.e(92).then((() => aU(66617)))
```

#### 918. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9793` → after: `L9975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9975) · [Before (L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9793)

```diff
-       (0, Hg.l)({
+       (0, ys.g)({
```

#### 919. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9805` → after: `L9987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9987) · [Before (L9805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9805)

```diff
-         } = mm, Om = () => mm.memory().buffer, gm = () => xm.isStopped ? null : xm.rings.cmd, Ym = AK(xm, ((mm, xm) => Xm.WH(mm, xm)), 0), cm = () => Xm.G9();
+         } = UU, XU = () => UU.memory().buffer, HU = () => pU.isStopped ? null : pU.rings.cmd, sU = SA(pU, ((UU, pU) => cU.I6(UU, pU)), 0), hU = () => cU.E_();
```

#### 920. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9809-L9813` → after: `L9991-L9995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9991-L9995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9991-L9995) · [Before (L9809-L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9809-L9813)

```diff
-             o4: AK(xm, (mm => Xm.o4(mm)), -1),
-             WH: Ym,
-             G9: cm,
-             u4: AK(xm, (mm => {
-               Xm.u4(mm)
+             I3: SA(pU, (UU => cU.I3(UU)), -1),
+             I6: sU,
+             E_: hU,
+             K3: SA(pU, (UU => {
+               cU.K3(UU)
```

#### 921. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9817` → after: `L9999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9999) · [Before (L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9817)

```diff
-           load: async () => (Km = await Qm.e(93).then((() => Qm(65794))), Km.loadReplayModule()),
+           load: async () => (DU = await aU.e(93).then((() => aU(66629))), DU.loadReplayModule()),
```

#### 922. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9831` → after: `L10013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10013) · [Before (L9831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9831)

```diff
-           return null !== (mm = null === (xm = ym) || void 0 === xm ? void 0 : xm.recorderMemoryBytes()) && void 0 !== mm ? mm : 0
+           return null !== (UU = null === (pU = vU) || void 0 === pU ? void 0 : pU.recorderMemoryBytes()) && void 0 !== UU ? UU : 0
```

#### 923. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9835-L9838` → after: `L10017-L10020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10017-L10020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10017-L10020) · [Before (L9835-L9838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9835-L9838)

```diff
-             jH: AK(xm, (mm => Xm.jH(mm)), 0),
-             RH: AK(xm, (mm => Xm.RH(mm)), 0),
-             WH: Ym,
-             G9: cm
+             u6: SA(pU, (UU => cU.u6(UU)), 0),
+             w6: SA(pU, (UU => cU.w6(UU)), 0),
+             I6: sU,
+             E_: hU
```

#### 924. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9848` → after: `L10030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10030) · [Before (L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9848)

```diff
-               console.warn(`${yK} the recorder module didn't prefetch, so a save loads it:`, mm)
+               console.warn(`${FA} the recorder module didn't prefetch, so a save loads it:`, UU)
```

#### 925. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9862` → after: `L10044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10044) · [Before (L9862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9862)

```diff
-           loadsAhead: () => !uK(mm.options) && (0, QY.c)(),
+           loadsAhead: () => !uA(UU.options) && (0, gs.d)(),
```

#### 926. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9864` → after: `L10046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10046) · [Before (L9864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9864)

```diff
-             (0, Lg.O)({
+             (0, es.U)({
```

#### 927. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9885-L9887` → after: `L10067-L10069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10067-L10069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10067-L10069) · [Before (L9885-L9887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9885-L9887)

```diff
-             Q_: AK(xm, (mm => Xm.Q_(mm)), 0),
-             O4: AK(xm, (() => {
-               Xm.O4()
+             Y_: SA(pU, (UU => cU.Y_(UU)), 0),
+             I9: SA(pU, (() => {
+               cU.I9()
```

#### 928. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9889-L9890` → after: `L10071-L10072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10071-L10072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10071-L10072) · [Before (L9889-L9890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9889-L9890)

```diff
-             DF: AK(xm, (() => Xm.DF()), 0),
-             W4: AK(xm, (() => Xm.W4()), 0)
+             zM: SA(pU, (() => cU.zM()), 0),
+             U_: SA(pU, (() => cU.U_()), 0)
```

#### 929. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9903` → after: `L10085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10085) · [Before (L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9903)

```diff
-             console.warn(`${yK} the recorded game's replay hooks:`, mm)
+             console.warn(`${FA} the recorded game's replay hooks:`, UU)
```

#### 930. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9909-L9911` → after: `L10091-L10093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10091-L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10091-L10093) · [Before (L9909-L9911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9909-L9911)

```diff
-             const xm = (0, aY.g)(Dm.recorder.current, this.recorder.busy, em()),
-               Qm = null !== (mm = null === xm || void 0 === xm ? void 0 : xm.recState) && void 0 !== mm ? mm : null;
-             Qm !== bm && (bm = Qm, (0, xY.Y)())
+             const pU = (0, ms.c)(VU.recorder.current, this.recorder.busy, AU()),
+               aU = null !== (UU = null === pU || void 0 === pU ? void 0 : pU.recState) && void 0 !== UU ? UU : null;
+             aU !== MU && (MU = aU, (0, os.X)())
```

#### 931. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9919` → after: `L10101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10101) · [Before (L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9919)

```diff
-             notify: Hg.l,
+             notify: ys.g,
```

#### 932. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9922` → after: `L10104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10104) · [Before (L9922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9922)

```diff
-               null === (mm = (0, aY.k)()) || void 0 === mm || mm.recorderChanged(), Vm()
+               null === (UU = (0, ms.f)()) || void 0 === UU || UU.recorderChanged(), KU()
```

#### 933. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9926` → after: `L10108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10108) · [Before (L9926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9926)

```diff
-               null === (mm = (0, aY.k)()) || void 0 === mm || mm.viewerChanged()
+               null === (UU = (0, ms.f)()) || void 0 === UU || UU.viewerChanged()
```

#### 934. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9929-L9942` → after: `L10111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10111) · [Before (L9929-L9942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9929-L9942)

```diff
-               ! function(mm, xm) {
-                 var Qm, am;
-                 const Xm = vn.ac[xm.key];
-                 if (void 0 === Xm) return;
-                 let Om = null !== (Qm = xm.value) && void 0 !== Qm ? Qm : JSON.parse(JSON.stringify(null !== (am = nK.b[Xm]) && void 0 !== am ? am : null));
-                 if (null !== xm.value && xm.key < vn.zc.Environment && "string" === typeof Om) try {
-                   Om = JSON.parse(Om)
-                 } catch (nm) {
-                   return void console.warn(`${YK} a replay's ${Xm} isn't JSON`, nm)
-                 }
-                 mm.applyNewClientOptions({
-                   [Xm]: Om
-                 })
-               }(mm.options, xm)
+               WA(UU.options, pU)
```

#### 935. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9946` → after: `L10115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10115) · [Before (L9946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9946)

```diff
-               this.entityHooks.opened((0, nm.qb)(xm)), mm.replayShaderPack(xm)
+               this.entityHooks.opened((0, dU.Mb)(pU)), UU.replayShaderPack(pU)
```

#### 936. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9950` → after: `L10119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10119) · [Before (L9950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9950)

```diff
-               return null !== (mm = null === (Qm = xm.lastHeader) || void 0 === Qm ? void 0 : Qm.renderPending) && void 0 !== mm ? mm : 0
+               return null !== (UU = null === (aU = pU.lastHeader) || void 0 === aU ? void 0 : aU.renderPending) && void 0 !== UU ? UU : 0
```

#### 937. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9952` → after: `L10121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10121) · [Before (L9952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9952)

```diff
-             viewerOpen: mY.b,
+             viewerOpen: ks.d,
```

#### 938. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9954` → after: `L10123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10123) · [Before (L9954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9954)

```diff
-               (0, Cg.n)(mm)
+               (0, Qs.j)(UU)
```

#### 939. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9956` → after: `L10125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10125) · [Before (L9956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9956)

```diff
-             canDownload: Cg.j
+             canDownload: Qs.h
```

#### 940. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9958` → after: `L10127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10127) · [Before (L9958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9958)

```diff
-         this.runtime = Dm, am.replay = Dm.sink, (0, aY.s)(Dm, {
+         this.runtime = VU, EU.replay = VU.sink, (0, ms.x)(VU, {
```

#### 941. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9971-L9984` → after: `L10140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10140) · [Before (L9971-L9984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9971-L9984)

```diff
-         this.freecam = um, (0, aY.r)(um), this.recordedOptions = function(mm, xm) {
-           const Qm = vn.ac,
-             am = Qm.map(((Qm, am) => xm.subscribe(Qm, (xm => {
-               mm.setOption(am, xm)
-             }))));
-           return {
-             sendAll() {
-               mm.setAllOptions(Qm.map((mm => xm.get(mm))))
-             },
-             stop() {
-               for (const mm of am) mm()
-             }
-           }
-         }(Dm.recorder, mm.options), this.stops = [(0, tn.j)((mm => {
+         this.freecam = bU, (0, ms.t)(bU), this.recordedOptions = xA(VU.recorder, UU.options), this.stops = [(0, XH.q)((UU => {
```

#### 942. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9991` → after: `L10147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10147) · [Before (L9991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9991)

```diff
-         })), (0, tn.r)(((mm, xm) => {
+         })), (0, XH.F)(((UU, pU) => {
```

#### 943. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10010` → after: `L10166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10166) · [Before (L10010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10010)

```diff
-         }, bK(Dm.recorder), (0, JY.f)((mm => {
+         }, ZA(VU.recorder), (0, Zh.i)((UU => {
```

#### 944. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10016` → after: `L10172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10172) · [Before (L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10016)

```diff
-           Qm && (null === (am = (0, aY.k)()) || void 0 === am || am.keyDown(xm))
+           aU && (null === (EU = (0, ms.f)()) || void 0 === EU || EU.keyDown(pU))
```

#### 945. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10020` → after: `L10176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10176) · [Before (L10020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10020)

```diff
-           return !0 === (null === mm || void 0 === mm ? void 0 : mm.isOpen) ? mm : null
+           return !0 === (null === UU || void 0 === UU ? void 0 : UU.isOpen) ? UU : null
```

#### 946. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10022` → after: `L10178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10178) · [Before (L10022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10022)

```diff
-         (0, Rg.g)({
+         (0, ts.d)({
```

#### 947. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10026` → after: `L10182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10182) · [Before (L10026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10026)

```diff
-             return null !== (mm = null === (xm = Am()) || void 0 === xm ? void 0 : xm.id) && void 0 !== mm ? mm : null
+             return null !== (UU = null === (pU = fU()) || void 0 === pU ? void 0 : pU.id) && void 0 !== UU ? UU : null
```

#### 948. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10031` → after: `L10187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10187) · [Before (L10031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10031)

```diff
-             return null !== (mm = null === (xm = Am()) || void 0 === xm ? void 0 : xm.saveRefusal) && void 0 !== mm ? mm : null
+             return null !== (UU = null === (pU = fU()) || void 0 === pU ? void 0 : pU.saveRefusal) && void 0 !== UU ? UU : null
```

#### 949. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10035` → after: `L10191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10191) · [Before (L10035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10035)

```diff
-             return null !== (mm = null === (xm = Am()) || void 0 === xm ? void 0 : xm.save()) && void 0 !== mm ? mm : Promise.resolve(null)
+             return null !== (UU = null === (pU = fU()) || void 0 === pU ? void 0 : pU.save()) && void 0 !== UU ? UU : Promise.resolve(null)
```

#### 950. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10039` → after: `L10195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10195) · [Before (L10039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10039)

```diff
-             return null !== (mm = null === (xm = Dm.currentViewer) || void 0 === xm ? void 0 : xm.fileHandle) && void 0 !== mm ? mm : null
+             return null !== (UU = null === (pU = VU.currentViewer) || void 0 === pU ? void 0 : pU.fileHandle) && void 0 !== UU ? UU : null
```

#### 951. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10049` → after: `L10205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10205) · [Before (L10049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10049)

```diff
-           if (mm.phase === Dm.N.Activated) {
+           if (UU.phase === VU.X.Activated) {
```

#### 952. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10053` → after: `L10209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10209) · [Before (L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10053)

```diff
-               lobbyType: (0, fm.i)(xm.lobbyName),
+               lobbyType: (0, zU.k)(pU.lobbyName),
```

#### 953. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10057` → after: `L10213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10213) · [Before (L10057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10057)

```diff
-           } else mm.phase !== Dm.N.Left && mm.phase !== Dm.N.Closed || mm.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
+           } else UU.phase !== VU.X.Left && UU.phase !== VU.X.Closed || UU.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
```

#### 954. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10063` → after: `L10219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10219) · [Before (L10063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10063)

```diff
-           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, aY.o)() === this.runtime && (0, aY.s)(null), (0, aY.l)() === this.freecam && (0, aY.r)(null), (0, Rg.g)(ZK), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
+           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, ms.o)() === this.runtime && (0, ms.x)(null), (0, ms.i)() === this.freecam && (0, ms.t)(null), (0, ts.d)(iA), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
```

#### 955. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10070-L10071` → after: `L10226-L10227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10226-L10227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10226-L10227) · [Before (L10070-L10071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10070-L10071)

```diff
-         if (Qm.isStopped) throw new Error(Hg.d.coreStopped.text);
-         if (mm.byteLength > JK) throw new Error(Hg.d.cantOpen.text);
+         if (aU.isStopped) throw new Error(ys.b.coreStopped.text);
+         if (UU.byteLength > LA) throw new Error(ys.b.cantOpen.text);
```

#### 956. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10075-L10078` → after: `L10231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10231) · [Before (L10075-L10078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10075-L10078)

```diff
-           Xm = await async function(mm) {
-             const xm = await mm.loadViewer();
-             return xm.inPlayback || (0, tn.z)().leaveGame(null), xm
-           }(this.runtime)
+           cU = await GA(this.runtime)
```

#### 957. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10080` → after: `L10233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10233) · [Before (L10080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10080)

```diff
-           throw console.warn(`${yK} the replay viewer didn't load`, Om), new Error(Hg.d.viewerLoadFailed.text)
+           throw console.warn(`${FA} the replay viewer didn't load`, XU), new Error(ys.b.viewerLoadFailed.text)
```

#### 958. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10082-L10083` → after: `L10235-L10236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10235-L10236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10235-L10236) · [Before (L10082-L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10082-L10083)

```diff
-         if (Qm.isStopped) throw new Error(Hg.d.coreStopped.text);
-         await Xm.open(mm, xm), (0, Lg.S)(performance.now() - am)
+         if (aU.isStopped) throw new Error(ys.b.coreStopped.text);
+         await cU.open(UU, pU), (0, es.Y)(performance.now() - EU)
```

#### 959. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10086-L10091` → after: `L10239-L10244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10239-L10244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10239-L10244) · [Before (L10086-L10091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10086-L10091)

```diff
-     var TK = Qm(41997),
-       rK = Qm(42078),
-       dK = Qm(44638),
-       sK = Qm(44734),
-       GK = Qm(4176),
-       fK = Qm(44668);
+     var tA = aU(42588),
+       JA = aU(42668),
+       yA = aU(45206),
+       kA = aU(45311),
+       oA = aU(4233),
+       gA = aU(45241);
```

#### 960. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10099` → after: `L10252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10252) · [Before (L10099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10099)

```diff
-         super(`sky image decode abandoned, unsettled after ${dK.e} ms`), this.name = "SkyDecodeAbandoned"
+         super(`sky image decode abandoned, unsettled after ${yA.d} ms`), this.name = "SkyDecodeAbandoned"
```

#### 961. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10131` → after: `L10284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10284) · [Before (L10131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10131)

```diff
-               Xm = null !== (Om = this.running) && void 0 !== Om ? Om : this.started()
+               cU = null !== (XU = this.running) && void 0 !== XU ? XU : this.started()
```

#### 962. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10161` → after: `L10314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10314) · [Before (L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10161)

```diff
-           const xm = null !== mm && void 0 !== mm ? mm : {},
+           const pU = null !== UU && void 0 !== UU ? UU : {},
```

#### 963. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10181` → after: `L10334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10334) · [Before (L10181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10181)

```diff
-           for (const am of Qm) am.reject(null !== mm && void 0 !== mm ? mm : new Error("the R8 texels worker stopped"));
+           for (const EU of aU) EU.reject(null !== UU && void 0 !== UU ? UU : new Error("the R8 texels worker stopped"));
```

#### 964. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10186` → after: `L10339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10339) · [Before (L10186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10186)

```diff
-         takes: dK.C,
+         takes: yA.H,
```

#### 965. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10194` → after: `L10347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10347) · [Before (L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10194)

```diff
-           return (0, dK.x)(xm, Qm, am)
+           return (0, yA.A)(pU, aU, EU)
```

#### 966. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10201` → after: `L10368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10368) · [Before (L10201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10201)

```diff
-       !EK.has(Qm) && EK.size < 4 && (EK.add(Qm), console.warn(`skyTexels: ${mm} didn't decode to R8 texels; the stars load as bitmaps`, xm))
+       !an.has(aU) && an.size < 4 && (an.add(aU), console.warn(`skyTexels: ${UU} didn't decode to R8 texels; the stars load as bitmaps`, pU))
```

#### 967. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10206` → after: `L10373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10373) · [Before (L10206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10206)

```diff
-         this.host = mm, this.sets = new Map, this.table = [], this.generation = 0, this.UF = !1
+         this.host = UU, this.sets = new Map, this.table = [], this.generation = 0, this.gM = !1
```

#### 968. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10209-L10217` → after: `L10376-L10377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10376-L10377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10376-L10377) · [Before (L10209-L10217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10209-L10217)

```diff
-         const xm = function(mm) {
-           if (mm.byteLength !== Dm.Ad) return null;
-           const xm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
-           return {
-             want: xm.getUint16(0, !0),
-             release: xm.getUint16(2, !0)
-           }
-         }(mm);
-         xm && !this.UF && (xm.release !== Dm.Ed && this.release(xm.release), xm.want !== Dm.Ed && this.want(xm.want))
+         const pU = sn(UU);
+         pU && !this.gM && (pU.release !== VU.Xd && this.release(pU.release), pU.want !== VU.Xd && this.want(pU.want))
```

#### 969. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10220` → after: `L10380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10380) · [Before (L10220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10220)

```diff
-         if (!this.UF) {
+         if (!this.gM) {
```

#### 970. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10226-L10227` → after: `L10386-L10387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10386-L10387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10386-L10387) · [Before (L10226-L10227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10226-L10227)

```diff
-         if (this.UF) return;
-         this.UF = !0, this.generation++, this.table = [];
+         if (this.gM) return;
+         this.gM = !0, this.generation++, this.table = [];
```

#### 971. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10233` → after: `L10393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10393) · [Before (L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10233)

```diff
-             this.host.jW(mm)
+             this.host.mG(UU)
```

#### 972. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10250` → after: `L10410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10410) · [Before (L10250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10250)

```diff
-         if (!Qm || 1 !== Qm.urls.length && Qm.urls.length !== vn.Rc.CubeFaces) return this.host.sendReady(WK(mm)), void this.host.onLoadFailed(mm, "", new Error(`no image set ${mm}`));
+         if (!aU || 1 !== aU.urls.length && aU.urls.length !== ed.Qc.CubeFaces) return this.host.sendReady(Dn(UU)), void this.host.onLoadFailed(UU, "", new Error(`no image set ${UU}`));
```

#### 973. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10268` → after: `L10428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10428) · [Before (L10268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10268)

```diff
-           if (!Ym || !Qm.wanted) return this.UF ? void this.releaseAfterDispose(gm.map(MK)) : (this.releaseAll(gm.map(MK)), void(Ym && this.sets.delete(mm)));
+           if (!sU || !aU.wanted) return this.gM ? void this.releaseAfterDispose(HU.map(Hn)) : (this.releaseAll(HU.map(Hn)), void(sU && this.sets.delete(UU)));
```

#### 974. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10275` → after: `L10435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10435) · [Before (L10275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10275)

```diff
-         const [Xm] = am, Om = [Xm.width, Xm.height], nm = am.every((mm => mm.width === Om[0] && mm.height === Om[1])), gm = xm.urls.length === vn.Rc.CubeFaces;
+         const [cU] = EU, XU = [cU.width, cU.height], dU = EU.every((UU => UU.width === XU[0] && UU.height === XU[1])), HU = pU.urls.length === ed.Qc.CubeFaces;
```

#### 975. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10278-L10279` → after: `L10438-L10439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10438-L10439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10438-L10439) · [Before (L10278-L10279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10278-L10279)

```diff
-           const Qm = am.map((mm => `${mm.width}x${mm.height}`));
-           return void this.host.onLoadFailed(mm, xm.urls[0], new Error(`set ${mm}'s images can't make its texture: ${Qm.join(", ")}`))
+           const aU = EU.map((UU => `${UU.width}x${UU.height}`));
+           return void this.host.onLoadFailed(UU, pU.urls[0], new Error(`set ${UU}'s images can't make its texture: ${aU.join(", ")}`))
```

#### 976. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10295` → after: `L10455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10455) · [Before (L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10295)

```diff
-         for (const xm of mm) this.host.jW(xm)
+         for (const pU of UU) this.host.mG(pU)
```

#### 977. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10299` → after: `L10459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10459) · [Before (L10299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10299)

```diff
-           this.host.jW(xm)
+           this.host.mG(pU)
```

#### 978. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10309` → after: `L10478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10478) · [Before (L10309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10309)

```diff
-       const am = new Uint8Array(vn.Rc.SkyImagesReadyBytes),
+       const EU = new Uint8Array(ed.Qc.SkyImagesReadyBytes),
```

#### 979. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10311` → after: `L10480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10480) · [Before (L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10311)

```diff
-       return Xm.setUint16(0, mm, !0), Xm.setUint16(2, xm.length, !0), Xm.setUint16(4, Qm[0], !0), Xm.setUint16(6, Qm[1], !0), xm.slice(0, vn.Rc.CubeFaces).forEach(((mm, xm) => {
+       return cU.setUint16(0, UU, !0), cU.setUint16(2, pU.length, !0), cU.setUint16(4, aU[0], !0), cU.setUint16(6, aU[1], !0), pU.slice(0, ed.Qc.CubeFaces).forEach(((UU, pU) => {
```

#### 980. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10317` → after: `L10486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10486) · [Before (L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10317)

```diff
-       const xm = new Uint8Array(vn.Rc.SkyImagesReadyBytes),
+       const pU = new Uint8Array(ed.Qc.SkyImagesReadyBytes),
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10319` → after: `L10488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10488) · [Before (L10319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10319)

```diff
-       return Qm.setUint16(0, mm, !0), Qm.setUint16(2, vn.Rc.Failed, !0), xm
+       return aU.setUint16(0, UU, !0), aU.setUint16(2, ed.Qc.Failed, !0), pU
```

#### 982. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10345` → after: `L10514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10514) · [Before (L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10345)

```diff
-               am = Qm && (null !== (gm = this.olderByKey.get(mm)) && void 0 !== gm ? gm : 0) >= 1;
+               EU = aU && (null !== (HU = this.olderByKey.get(UU)) && void 0 !== HU ? HU : 0) >= 1;
```

#### 983. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10368` → after: `L10537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10537) · [Before (L10368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10368)

```diff
-         }), fK.e), mm.abandonTimer = setTimeout((() => {
+         }), gA.c), UU.abandonTimer = setTimeout((() => {
```

#### 984. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10372` → after: `L10541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10541) · [Before (L10372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10372)

```diff
-         }), dK.e);
+         }), yA.d);
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10389` → after: `L10558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10558) · [Before (L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10389)

```diff
-         const am = (null !== (Qm = this.olderByKey.get(mm)) && void 0 !== Qm ? Qm : 0) + xm;
+         const EU = (null !== (aU = this.olderByKey.get(UU)) && void 0 !== aU ? aU : 0) + pU;
```

#### 986. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10421` → after: `L10590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10590) · [Before (L10421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10421)

```diff
-         Xm = await (0, GK.C)(mm)
+         cU = await (0, oA.J)(UU)
```

#### 987. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10423` → after: `L10592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10592) · [Before (L10423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10423)

```diff
-         throw new dK.g("fetch", mm, {
+         throw new yA.h("fetch", UU, {
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10428-L10441` → after: `L10597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10597) · [Before (L10428-L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10428-L10441)

```diff
-         const xm = await async function(mm, xm, Qm, am) {
-           let Xm;
-           try {
-             Xm = await am.decode(mm, Qm)
-           } catch (nm) {
-             return BK(xm, nm), null
-           }
-           const Om = am.register(Xm);
-           return null === Om ? (BK(xm, new Error("the renderer no longer takes R8 texels")), null) : {
-             id: Om,
-             width: Xm.width,
-             height: Xm.height
-           }
-         }(Xm, mm, 1024, Qm);
+         const pU = await En(cU, UU, 1024, aU);
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10447` → after: `L10603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10603) · [Before (L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10447)

```diff
-         throw new dK.g("decode", mm, {
+         throw new yA.h("decode", UU, {
```

#### 990. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10451` → after: `L10607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10607) · [Before (L10451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10451)

```diff
-       const nm = Xm.byteLength <= Om.width * Om.height * 4 ? Xm : null;
+       const dU = cU.byteLength <= XU.width * XU.height * 4 ? cU : null;
```

#### 991. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10453` → after: `L10609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10609) · [Before (L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10453)

```diff
-         id: (0, dK.t)(Om, null !== nm && void 0 !== nm ? nm : new Uint8Array(0), zK(nm, mm, am), mm),
+         id: (0, yA.x)(XU, null !== dU && void 0 !== dU ? dU : new Uint8Array(0), nn(dU, UU, EU), UU),
```

#### 992. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10461` → after: `L10617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10617) · [Before (L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10461)

```diff
-       return () => jK.request(am, (async () => LK(null !== mm && void 0 !== mm ? mm : await (0, GK.C)(xm), Qm)), {
+       return () => vn.request(EU, (async () => Mn(null !== UU && void 0 !== UU ? UU : await (0, oA.J)(pU), aU)), {
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10489-L10491` → after: `L10645-L10647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10645-L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10645-L10647) · [Before (L10489-L10491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10489-L10491)

```diff
-     var CK = Qm(3154),
-       RK = Qm(39356),
-       HK = (Qm(954), Qm(6670));
+     var Kn = aU(3255),
+       Vn = aU(39933),
+       bn = (aU(1007), aU(6806));
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10497-L10498` → after: `L10653-L10654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10653-L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10653-L10654) · [Before (L10497-L10498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10497-L10498)

```diff
-     const Qy = CK.i.length,
-       ay = new Set([...CK.i, "earth"]);
+     const Tn = Kn.f.length,
+       fn = new Set([...Kn.f, "earth"]);
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10507` → after: `L10663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10663) · [Before (L10507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10507)

```diff
-               kind: vn.Rc.KindCustom,
+               kind: ed.Qc.KindCustom,
```

#### 996. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10518` → after: `L10674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10674) · [Before (L10518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10518)

```diff
-             kind: vn.Rc.KindEarth,
+             kind: ed.Qc.KindEarth,
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10523` → after: `L10679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10679) · [Before (L10523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10523)

```diff
-       CK.i.forEach(((xm, Qm) => {
+       Kn.f.forEach(((pU, aU) => {
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10525` → after: `L10681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10681) · [Before (L10525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10525)

```diff
-         am(Qm, null !== (Xm = Oy(mm[xm])) && void 0 !== Xm ? Xm : RK.s[xm])
+         EU(aU, null !== (cU = qn(UU[pU])) && void 0 !== cU ? cU : Vn.n[pU])
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10536` → after: `L10692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10692) · [Before (L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10536)

```diff
-         xm.length > 255 ? gm.push(`Ignoring texture pack skybox ${Fm}, whose name is over 255 bytes`) : nm.length === vn.Rc.MaxAdded ? gm.push(`Ignoring texture pack skybox ${Fm}, past the ${vn.Rc.MaxAdded} skies a pack can add`) : (nm.push(xm), am(vn.Rc.AddedId, mm))
+         pU.length > 255 ? HU.push(`Ignoring texture pack skybox ${nU}, whose name is over 255 bytes`) : dU.length === ed.Qc.MaxAdded ? HU.push(`Ignoring texture pack skybox ${nU}, past the ${ed.Qc.MaxAdded} skies a pack can add`) : (dU.push(pU), EU(ed.Qc.AddedId, UU))
```

#### 1000. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10540` → after: `L10696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10696) · [Before (L10540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10540)

```diff
-         urls: RK.g.map((mm => RK.k + mm)),
+         urls: Vn.f.map((UU => Vn.i + UU)),
```

#### 1001. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10544` → after: `L10700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10700) · [Before (L10544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10544)

```diff
-         urls: [RK.o],
+         urls: [Vn.k],
```

#### 1002. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10547` → after: `L10703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10703) · [Before (L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10547)

```diff
-         urls: [RK.c],
+         urls: [Vn.d],
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10550` → after: `L10706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10706) · [Before (L10550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10550)

```diff
-       const cm = vn.Rc.SkyTableHeaderBytes + Qm.length * vn.Rc.SkyTableEntryBytes,
+       const hU = ed.Qc.SkyTableHeaderBytes + aU.length * ed.Qc.SkyTableEntryBytes,
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10554` → after: `L10710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10710) · [Before (L10554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10554)

```diff
-         const Qm = vn.Rc.SkyTableHeaderBytes + xm * vn.Rc.SkyTableEntryBytes;
+         const aU = ed.Qc.SkyTableHeaderBytes + pU * ed.Qc.SkyTableEntryBytes;
```

#### 1005. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10557-L10581` → after: `L10713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10713) · [Before (L10557-L10581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10557-L10581)

```diff
-         mm.earth ? function(mm, xm, Qm) {
-           const am = mm;
-           let Xm = 0,
-             Om = 0;
-           for (const [nm, gm] of ny) {
-             const mm = am[nm];
-             "number" === typeof mm && Number.isFinite(mm) && (xm.setFloat32(Qm + 4 * gm, mm, !0), Xm |= 1 << gm)
-           }
-           for (const [nm, gm, Ym] of gy) {
-             const mm = am[nm];
-             Array.isArray(mm) && 3 === mm.length && mm.every((mm => "number" === typeof mm && Number.isFinite(mm))) && (mm.forEach(((mm, am) => {
-               xm.setFloat32(Qm + Ym + 4 * am, mm, !0)
-             })), Xm |= gm)
-           }
-           Yy.forEach(((mm, Om) => {
-             let [nm, gm] = mm;
- ... (9 more removed lines; see GitHub link above)
+         UU.earth ? Zn(UU.earth, vU, EU) : vU.setUint16(EU, UU.set, !0)
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10599` → after: `L10731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10731) · [Before (L10599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10599)

```diff
-       })) ? mm : null
+       })) ? UU : null
```

#### 1007. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10602-L10609` → after: `L10734-L10741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10734-L10741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10734-L10741) · [Before (L10602-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10602-L10609)

```diff
-         ["inclination", vn.P.Inclination],
-         ["turbidity", vn.P.Turbidity],
-         ["luminance", vn.P.Luminance],
-         ["rayleigh", vn.P.Rayleigh],
-         ["mieCoefficient", vn.P.MieCoefficient],
-         ["mieDirectionalG", vn.P.MieDirectionalG],
-         ["distance", vn.P.Distance],
-         ["azimuth", vn.P.Azimuth]
+         ["inclination", ed.W.Inclination],
+         ["turbidity", ed.W.Turbidity],
+         ["luminance", ed.W.Luminance],
+         ["rayleigh", ed.W.Rayleigh],
+         ["mieCoefficient", ed.W.MieCoefficient],
+         ["mieDirectionalG", ed.W.MieDirectionalG],
+         ["distance", ed.W.Distance],
+         ["azimuth", ed.W.Azimuth]
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10612-L10614` → after: `L10744-L10746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10744-L10746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10744-L10746) · [Before (L10612-L10614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10612-L10614)

```diff
-         ["sunPosition", vn.P.SunPosition, vn.P.SunPositionAt],
-         ["up", vn.P.Up, vn.P.UpAt],
-         ["vertexTint", vn.P.VertexTint, vn.P.VertexTintAt]
+         ["sunPosition", ed.W.SunPosition, ed.W.SunPositionAt],
+         ["up", ed.W.Up, ed.W.UpAt],
+         ["vertexTint", ed.W.VertexTint, ed.W.VertexTintAt]
```

#### 1009. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10617-L10619` → after: `L10749-L10751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10749-L10751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10749-L10751) · [Before (L10617-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10617-L10619)

```diff
-         ["xCameraOffset", vn.P.CameraOffsetX],
-         ["yCameraOffset", vn.P.CameraOffsetY],
-         ["zCameraOffset", vn.P.CameraOffsetZ]
+         ["xCameraOffset", ed.W.CameraOffsetX],
+         ["yCameraOffset", ed.W.CameraOffsetY],
+         ["zCameraOffset", ed.W.CameraOffsetZ]
```

#### 1010. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10622-L10624` → after: `L10754-L10756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10754-L10756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10754-L10756) · [Before (L10622-L10624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10622-L10624)

```diff
-         ["useSunPosition", vn.P.UseSunPosition],
-         ["dithering", vn.P.Dithering],
-         ["infiniteDistance", vn.P.InfiniteDistance]
+         ["useSunPosition", ed.W.UseSunPosition],
+         ["dithering", ed.W.Dithering],
+         ["infiniteDistance", ed.W.InfiniteDistance]
```

#### 1011. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10641-L10660` → after: `L10799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10799) · [Before (L10641-L10660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10641-L10660)

```diff
-             Qm(function(mm, xm, Qm) {
-               if ("object" !== typeof mm || null === mm) return null;
-               const am = mm.skyBoxes;
-               if ("object" !== typeof am || null === am) return null;
-               if ("player" === xm) return am;
-               return Object.fromEntries(Object.entries(am).filter((mm => {
-                 let [xm, am] = mm;
-                 return !! function(mm) {
-                   if ("object" !== typeof mm || null === mm) return !1;
-                   return "earth" === mm.type || Object.entries(mm).every((mm => {
-                     let [xm, Qm] = mm;
-                     return "type" === xm || ("" === (am = Qm) || null !== function(mm) {
-                       var xm, Qm, am;
-                       return "string" !== typeof mm ? null : null !== (xm = null === (Qm = ey.exec(mm)) || void 0 === Qm || null === (am = Qm.groups) || void 0 === am ? void 0 : am.base64) && void 0 !== xm ? xm : null
-                     }(am));
-                     var am
- ... (4 more removed lines; see GitHub link above)
+             aU(un(UU.pack, null === UU.gameSource ? "player" : "customGame", pU))
```

#### 1012. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10671` → after: `L10810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10810) · [Before (L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10671)

```diff
-         this.host = mm, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.UF = !1, this.wait = null !== (xm = mm.wait) && void 0 !== xm ? xm : (mm, xm) => {
+         this.host = UU, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.gM = !1, this.wait = null !== (pU = UU.wait) && void 0 !== pU ? pU : (UU, pU) => {
```

#### 1013. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10674-L10675` → after: `L10813-L10814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10813-L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10813-L10814) · [Before (L10674-L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10674-L10675)

```diff
-           loadImage: null !== (Qm = mm.loadImage) && void 0 !== Qm ? Qm : qK,
-           jW: null !== (am = mm.jW) && void 0 !== am ? am : dK.A,
+           loadImage: null !== (aU = UU.loadImage) && void 0 !== aU ? aU : An,
+           mG: null !== (EU = UU.mG) && void 0 !== EU ? EU : yA.F,
```

#### 1014. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10678` → after: `L10817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10817) · [Before (L10678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10678)

```diff
-               kind: vn.Rc.SkyImagesReady,
+               kind: ed.Qc.SkyImagesReady,
```

#### 1015. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10683` → after: `L10822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10822) · [Before (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10683)

```diff
-             mm.warn(`sky image set ${xm} (${Qm}) didn't load: the last sky stays`, am)
+             UU.warn(`sky image set ${pU} (${aU}) didn't load: the last sky stays`, EU)
```

#### 1016. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10689` → after: `L10828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10828) · [Before (L10689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10689)

```diff
-         this.wait(sK.d, (() => {
+         this.wait(kA.c, (() => {
```

#### 1017. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10692` → after: `L10831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10831) · [Before (L10692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10692)

```diff
-           this.write(null !== mm && void 0 !== mm ? mm : {})
+           this.write(null !== UU && void 0 !== UU ? UU : {})
```

#### 1018. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10705` → after: `L10844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10844) · [Before (L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10705)

```diff
-         this.UF = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
+         this.gM = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
```

#### 1019. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10708` → after: `L10847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10847) · [Before (L10708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10708)

```diff
-         if (this.UF) return;
+         if (this.gM) return;
```

#### 1020. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10716-L10717` → after: `L10855-L10856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10855-L10856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10855-L10856) · [Before (L10716-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10716-L10717)

```diff
-           this.written = xm, this.loader.reset(xm.sets), this.queue = this.queue.filter((mm => mm.kind !== vn.Rc.SkyImagesReady)), this.queue.push({
-             kind: vn.Rc.SkyTable,
+           this.written = pU, this.loader.reset(pU.sets), this.queue = this.queue.filter((UU => UU.kind !== ed.Qc.SkyImagesReady)), this.queue.push({
+             kind: ed.Qc.SkyTable,
```

#### 1021. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10724` → after: `L10872-L10885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10872-L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10872-L10885) · [Before (L10724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10724)

```diff
-     var Fy = Qm(4772);
+ 
+     function Nn(UU) {
+       var pU, aU, EU;
+       return "string" !== typeof UU ? null : null !== (pU = null === (aU = Yn.exec(UU)) || void 0 === aU || null === (EU = aU.groups) || void 0 === EU ? void 0 : EU.base64) && void 0 !== pU ? pU : null
+     }
+ 
+     function Ln(UU) {
+       return "object" === typeof UU && null !== UU && ("earth" === UU.type || Object.entries(UU).every((UU => {
+         let [pU, aU] = UU;
+         return "type" === pU || ("" === (EU = aU) || null !== Nn(EU));
+         var EU
+       })))
+     }
+     var Gn = aU(4784);
```

#### 1022. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10735` → after: `L10896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10896) · [Before (L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10735)

```diff
-       return 1e3 / (Vy(mm) ? mm : 60)
+       return 1e3 / (jn(UU) ? UU : 60)
```

#### 1023. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10775` → after: `L10936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10936) · [Before (L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10775)

```diff
-       if (Om && Qm > 60 && by(xm, 60)) return null === Xm ? uy.unclear : uy[null !== (gm = Py(Xm, nm)) && void 0 !== gm ? gm : ty(Xm, nm)];
+       if (XU && aU > 60 && Sn(pU, 60)) return null === cU ? Qn.unclear : Qn[null !== (HU = tn(cU, dU)) && void 0 !== HU ? HU : Jn(cU, dU)];
```

#### 1024. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10779` → after: `L10940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10940) · [Before (L10779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10779)

```diff
-       const cm = Om ? null : null !== Qm && void 0 !== Qm ? Qm : am;
+       const hU = XU ? null : null !== aU && void 0 !== aU ? aU : EU;
```

#### 1025. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10782-L10784` → after: `L10943-L10945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10943-L10945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10943-L10945) · [Before (L10782-L10784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10782-L10784)

```diff
-     var Ay = Qm(1595),
-       Zy = Qm(2491),
-       ky = Qm(1670);
+     var kn = aU(1718),
+       gn = aU(2540),
+       mn = aU(1784);
```

#### 1026. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10798` → after: `L10973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10973) · [Before (L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10798)

```diff
-         }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0, this.spanEndMs = -1, this.sumsFromMs = 1 / 0, this.blockedMs = 0, this.scripts = new Zy.g
+         }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0, this.spanEndMs = -1, this.sumsFromMs = 1 / 0, this.blockedMs = 0, this.scripts = new gn.j
```

#### 1027. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10801` → after: `L10976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10976) · [Before (L10801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10801)

```diff
-         this.supported && (this.worst = Ay.thisPageLoadSampled ? new ky.f(mm, (mm => {
+         this.supported && (this.worst = kn.thisPageLoadSampled ? new mn.h(UU, (UU => {
```

#### 1028. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10806` → after: `L10981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R10981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L10981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10981) · [Before (L10806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10806)

```diff
-           (0, Ay.logClientMeasurement)(ky.c, xm, Qm)
+           (0, kn.logClientMeasurement)(mn.d, pU, aU)
```

#### 1029. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10847-L10859` → after: `L11022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11022) · [Before (L10847-L10859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10847-L10859)

```diff
-         const xm = this.supported ? function(mm) {
-           const {
-             count: xm,
-             durationMs: Qm,
-             scriptMs: am,
-             foregroundMs: Xm
-           } = mm;
-           return Xm < 5e3 ? oy : {
-             perMin: 6e4 * xm / Xm,
-             timeShare: Math.min(1, Qm / Xm),
-             scriptShare: Math.min(1, am / Xm)
-           }
-         }(this.totals) : oy;
+         const pU = this.supported ? On(this.totals) : wn;
```

#### 1030. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10876` → after: `L11039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11039) · [Before (L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10876)

```diff
-             this.totals.count++, this.totals.durationMs += Qm.duration, this.totals.scriptMs += (0, ky.p)(Qm), null === (xm = this.worst) || void 0 === xm || xm.onEntry(Qm), Qm.startTime + Qm.duration > this.blockingFromMs && (this.blockingMs += Qm.blockingDuration, this.addToSpa … [truncated]
+             this.totals.count++, this.totals.durationMs += aU.duration, this.totals.scriptMs += (0, mn.s)(aU), null === (pU = this.worst) || void 0 === pU || pU.onEntry(aU), aU.startTime + aU.duration > this.blockingFromMs && (this.blockingMs += aU.blockingDuration, this.addToSpa … [truncated]
```

#### 1031. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10883` → after: `L11046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11046) · [Before (L10883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10883)

```diff
-     var Ty = Qm(2528);
+     var pM = aU(2578);
```

#### 1032. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10896-L10898` → after: `L11063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11063) · [Before (L10896-L10898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10896-L10898)

```diff
-         if (this.probedVisit = null !== mm && function(mm) {
-             return Ty.c.indexOf(mm[mm.length - 1]) % 4 === 0
-           }(mm) && !(0, sY.h)(), this.probedVisit && null === this.stopWorker) this.startWorker();
+         if (this.probedVisit = null !== UU && EM(UU) && !(0, Sh.h)(), this.probedVisit && null === this.stopWorker) this.startWorker();
```

#### 1033. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10993` → after: `L11158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11158) · [Before (L10993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L10993)

```diff
-         am = Qm.length >= 20 ? Qm : mm;
+         EU = aU.length >= 20 ? aU : UU;
```

#### 1034. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11070` → after: `L11235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11235) · [Before (L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11070)

```diff
-     var Ny = Qm(1189);
+     var DM = aU(1274);
```

#### 1035. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11094` → after: `L11269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11269) · [Before (L11094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11094)

```diff
-         this.gpuSource = mm, this.longAnimationFrameTracker.start(xm), this.followVisit((0, Ny.s)()), this.stopFollowingVisits = (0, Ny.o)((mm => {
+         this.gpuSource = UU, this.longAnimationFrameTracker.start(pU), this.followVisit((0, DM.x)()), this.stopFollowingVisits = (0, DM.t)((UU => {
```

#### 1036. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11149-L11150` → after: `L11324-L11325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11324-L11325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11324-L11325) · [Before (L11149-L11150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11149-L11150)

```diff
-             gpuPassMs: null !== (am = null === Km || void 0 === Km ? void 0 : Km.passMs) && void 0 !== am ? am : null,
-             gpuSubmitToDoneMs: null !== (Xm = null === Km || void 0 === Km ? void 0 : Km.submitToDoneMs) && void 0 !== Xm ? Xm : null
+             gpuPassMs: null !== (EU = null === DU || void 0 === DU ? void 0 : DU.passMs) && void 0 !== EU ? EU : null,
+             gpuSubmitToDoneMs: null !== (cU = null === DU || void 0 === DU ? void 0 : DU.submitToDoneMs) && void 0 !== cU ? cU : null
```

#### 1037. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11170` → after: `L11345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11345) · [Before (L11170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11170)

```diff
-         } = this, nm = null === Qm ? null : Qm + .5 * (null !== am && void 0 !== am ? am : 0);
+         } = this, dU = null === aU ? null : aU + .5 * (null !== EU && void 0 !== EU ? EU : 0);
```

#### 1038. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11182` → after: `L11357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11357) · [Before (L11182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11182)

```diff
-       Ym.k.LK("refreshRateChange", mm)
+       sU.n.Ov("refreshRateChange", UU)
```

#### 1039. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11206` → after: `L11381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11381) · [Before (L11206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11206)

```diff
-         if (this.limiterTelemetry.onFrameStart(mm, -1 !== this.prevRenderTickBeginMs && xm <= 400 ? xm : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
+         if (this.limiterTelemetry.onFrameStart(UU, -1 !== this.prevRenderTickBeginMs && pU <= 400 ? pU : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
```

#### 1040. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11222` → after: `L11397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11397) · [Before (L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11222)

```diff
-         this.isSampling() && this.limiterTelemetry.qP(mm)
+         this.isSampling() && this.limiterTelemetry.ZC(UU)
```

#### 1041. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11232-L11254` → after: `L11407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11407) · [Before (L11232-L11254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11232-L11254)

```diff
-         this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (Qm = function(mm) {
-           const xm = Math.max(3, Math.floor(.1 * (mm.length - 1))),
-             Qm = ly(1e3 / mm[xm]),
-             am = function(mm) {
-               const xm = 3,
-                 Qm = 1.1 * mm[xm];
-               let am = xm + 1;
-               for (; am < mm.length && mm[am] <= Qm;) am++;
-               return mm[xm + Math.floor((am - 1 - xm) / 2)]
-             }(mm),
-             Xm = ly(1e3 / am);
-           if (Xm <= Qm) return Qm;
-           const Om = mm.every((mm => Number.isInteger(mm)));
-           return function(mm, xm) {
-             const Qm = Math.max(.1 * xm, 1);
-             let am = 0;
- ... (7 more removed lines; see GitHub link above)
+         this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (aU = bM(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
```

#### 1042. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11263` → after: `L11416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11416) · [Before (L11263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11263)

```diff
-         null !== Qm && this.refreshRateVoteCounts.set(Qm, (null !== (Om = this.refreshRateVoteCounts.get(Qm)) && void 0 !== Om ? Om : 0) + 1);
+         null !== aU && this.refreshRateVoteCounts.set(aU, (null !== (XU = this.refreshRateVoteCounts.get(aU)) && void 0 !== XU ? XU : 0) + 1);
```

#### 1043. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11271` → after: `L11424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11424) · [Before (L11271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11271)

```diff
-         const Ym = this.limiterTelemetry.snapshotAndReset(null !== (mm = this.latchedRefreshHz) && void 0 !== mm ? mm : this.provisionalRefreshHz(), Qm);
+         const sU = this.limiterTelemetry.snapshotAndReset(null !== (UU = this.latchedRefreshHz) && void 0 !== UU ? UU : this.provisionalRefreshHz(), aU);
```

#### 1044. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11311` → after: `L11464-L11490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11464-L11490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11464-L11490) · [Before (L11311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11311)

```diff
-       let xm = Fy.c[0],
+       const pU = TM(1e3 / UU[Math.max(3, Math.floor(.1 * (UU.length - 1)))]),
+         aU = CM(UU),
+         EU = TM(1e3 / aU);
+       if (EU <= pU) return pU;
+       const cU = UU.every((UU => Number.isInteger(UU)));
+       return rM(UU, cU ? 1e3 / EU : aU) >= .9 ? EU : pU
+     }
+ 
+     function CM(UU) {
+       const pU = 1.1 * UU[3];
+       let aU = 4;
+       for (; aU < UU.length && UU[aU] <= pU;) aU++;
+       return UU[3 + Math.floor((aU - 1 - 3) / 2)]
+     }
+ 
+     function rM(UU, pU) {
+ ... (11 more added lines; see GitHub link above)
```

#### 1045. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11313` → after: `L11492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11492) · [Before (L11313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11313)

```diff
-       for (const am of Fy.c) {
+       for (const EU of Gn.d) {
```

#### 1046. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11319-L11320` → after: `L11498-L11499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11498-L11499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11498-L11499) · [Before (L11319-L11320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11319-L11320)

```diff
-     var My = Qm(6434),
-       iy = Qm(6446);
+     var fM = aU(6551),
+       WM = aU(6571);
```

#### 1047. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11323-L11324` → after: `L11502-L11503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11502-L11503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11502-L11503) · [Before (L11323-L11324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11323-L11324)

```diff
-         this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, tY.k)(En.B, (mm => {
-           this.onReply((0, PY.f)(En.B, mm), performance.now())
+         this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, Ih.p)(PH.P, (UU => {
+           this.onReply((0, Ph.f)(PH.P, UU), performance.now())
```

#### 1048. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11328` → after: `L11507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11507) · [Before (L11328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11328)

```diff
-         null === this.id ? this.id = mm : mm !== this.id && (this.id = mm, this.sentMs = document.hidden ? null : xm, document.hidden || (this.inFlight.push({
+         null === this.id ? this.id = UU : UU !== this.id && (this.id = UU, this.sentMs = document.hidden ? null : pU, document.hidden || (this.inFlight.push({
```

#### 1049. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11338` → after: `L11517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11517) · [Before (L11338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11338)

```diff
-         if ("number" === typeof mm && mm > (null !== (Qm = null === (am = this.answered) || void 0 === am ? void 0 : am.id) && void 0 !== Qm ? Qm : 0)) {
+         if ("number" === typeof UU && UU > (null !== (aU = null === (EU = this.answered) || void 0 === EU ? void 0 : EU.id) && void 0 !== aU ? aU : 0)) {
```

#### 1050. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11355` → after: `L11534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11534) · [Before (L11355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11355)

```diff
-         mm === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(xm - this.sentMs), (0, yn.l)(this.roundTripMs, xm), this.sentMs = null)
+         UU === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(pU - this.sentMs), (0, yd.j)(this.roundTripMs, pU), this.sentMs = null)
```

#### 1051. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11368` → after: `L11547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11547) · [Before (L11368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11368)

```diff
-     var jy = Qm(39639);
+     var lM = aU(40229);
```

#### 1052. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11378` → after: `L11557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11557) · [Before (L11378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11378)

```diff
-         return this.sampled = mm, this.timed = xm, this.frameUs = Qm, this.primed = !0, !(!gm || Xm > jy.h || Om > jy.h) && (am && nm <= Om * jy.f && (this.windowTimed += Om, this.windowUs += nm), am && Xm > 0)
+         return this.sampled = UU, this.timed = pU, this.frameUs = aU, this.primed = !0, !(!HU || cU > lM.i || XU > lM.i) && (EU && dU <= XU * lM.e && (this.windowTimed += XU, this.windowUs += dU), EU && cU > 0)
```

#### 1053. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11431` → after: `L11610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11610) · [Before (L11431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11431)

```diff
-           xm = mm >= 60 ? this.held / mm : null;
+           pU = UU >= 60 ? this.held / UU : null;
```

#### 1054. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11440-L11442` → after: `L11619-L11621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11619-L11621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11619-L11621) · [Before (L11440-L11442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11440-L11442)

```diff
-         const am = mm.headerWord(vn.gb.Pacing),
-           Xm = mm.headerWord(vn.gb.PacingLagUs),
-           Om = (am >>> vn.Db.LagsShift) - (this.word >>> vn.Db.LagsShift) & vn.Db.CountMask,
+         const EU = UU.headerWord(ed.mb.Pacing),
+           cU = UU.headerWord(ed.mb.PacingLagUs),
+           XU = (EU >>> ed.Qb.LagsShift) - (this.word >>> ed.Qb.LagsShift) & ed.Qb.CountMask,
```

#### 1055. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11451` → after: `L11630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11630) · [Before (L11451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11451)

```diff
-         return 0 !== (this.word & vn.Db.Defaulted)
+         return 0 !== (this.word & ed.Qb.Defaulted)
```

#### 1056. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11463` → after: `L11642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11642) · [Before (L11463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11463)

```diff
-     var Hy = Qm(54658);
+     var xM = aU(55282);
```

#### 1057. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11475` → after: `L11654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11654) · [Before (L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11475)

```diff
-           RK: 0,
+           pA: 0,
```

#### 1058. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11480` → after: `L11659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11659) · [Before (L11480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11480)

```diff
-           RK: 0,
+           pA: 0,
```

#### 1059. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11492-L11493` → after: `L11671-L11672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11671-L11672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11671-L11672) · [Before (L11492-L11493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11492-L11493)

```diff
-           gm = (0, Hy.c)(Qm.RK, am.RK),
-           Ym = (0, Hy.c)(Qm.replaced, am.replaced),
+           HU = (0, xM.b)(aU.pA, EU.pA),
+           sU = (0, xM.b)(aU.replaced, EU.replaced),
```

#### 1060. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11496-L11497` → after: `L11675-L11676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11675-L11676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11675-L11676) · [Before (L11496-L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11496-L11497)

```diff
-           busyness: Math.min(1, (0, Hy.c)(Qm.workerMs, am.workerMs) / Xm),
-           tasksPerMin: nm((0, Hy.c)(Qm.results, am.results)),
+           busyness: Math.min(1, (0, xM.b)(aU.workerMs, EU.workerMs) / cU),
+           tasksPerMin: dU((0, xM.b)(aU.results, EU.results)),
```

#### 1061. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11503` → after: `L11682-L11750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11682-L11750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11682-L11750) · [Before (L11503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11503)

```diff
-     var Qe = Qm(44573);
+     const uM = Object.freeze({
+       drawsPerFrame: null,
+       drawsMaxFrame: null,
+       glCallsPerFrame: null,
+       bodyItemDrawsPerFrame: null
+     });
+ 
+     function YM(UU, pU) {
+       if (UU.queries.sceneDraws() < CU.me.BYTES) return !1;
+       const aU = UU.memoryData(UU.scratch(), CU.me.BYTES, 4, "the scene draws");
+       return null !== aU && (pU.frames = CU.me.frames(aU, 0), pU.draws = CU.me.draws(aU, 0), pU.drawsMax = CU.me.drawsMax(aU, 0), pU.glCalls = CU.me.glCalls(aU, 0), pU.bodyItemDraws = CU.me.bodyItemDraws(aU, 0), !0)
+     }
+     class NM {
+       constructor(UU, pU) {
+         this.source = UU, this.isOn = pU, this.read = {
+           frames: 0,
+ ... (53 more added lines; see GitHub link above)
```

#### 1062. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11508` → after: `L11755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11755) · [Before (L11508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11508)

```diff
-         this.tracker = mm, this.stalled = xm, this.lastBlockingLinkRead = Qm, this.firstDrawn = am, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new Qe.c
+         this.tracker = UU, this.stalled = pU, this.lastBlockingLinkRead = aU, this.firstDrawn = EU, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new GM.b
```

#### 1063. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11548` → after: `L11795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11795) · [Before (L11548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11548)

```diff
-           Ym = Xm ? (0, Zy.o)(am, this.gap.heldRun) : "",
+           sU = cU ? (0, gn.A)(EU, this.gap.heldRun) : "",
```

#### 1064. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11550` → after: `L11797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11797) · [Before (L11550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11550)

```diff
-           Km = Xm ? (0, Zy.w)(mm - this.firstDrawnMs) : "",
+           DU = cU ? (0, gn.H)(UU - this.firstDrawnMs) : "",
```

#### 1065. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11555-L11557` → after: `L11802-L11804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11802-L11804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11802-L11804) · [Before (L11555-L11557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11555-L11557)

```diff
-             xm = null === mm ? Ym : (0, Zy.l)(am, mm, gm),
-             Xm = `${(0,Zy.s)(am)} ${Km} ${xm}${null===cm?"":` ${cm}`}`;
-           this.stalled(am, Qm.blockingSinceMark(), `${nm} ${Xm}`, ym, mm)
+             pU = null === UU ? sU : (0, gn.s)(EU, UU, HU),
+             cU = `${(0,gn.D)(EU)} ${DU} ${pU}${null===hU?"":` ${hU}`}`;
+           this.stalled(EU, aU.blockingSinceMark(), `${dU} ${cU}`, vU, UU)
```

#### 1066. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11564-L11568` → after: `L11811-L11815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11811-L11815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11811-L11815) · [Before (L11564-L11568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11564-L11568)

```diff
-     var Xe = Qm(54662),
-       Oe = Qm(896),
-       ne = Qm(1977),
-       ge = Qm(44754),
-       Ye = Qm(44528);
+     var iM = aU(55285),
+       jM = aU(945),
+       eM = aU(2042),
+       QM = aU(45330),
+       tM = aU(45091);
```

#### 1067. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11575` → after: `L11822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11822) · [Before (L11575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11575)

```diff
-         this.ms += mm, this.frames++, mm > Oe.gb && this.long++, mm >= Oe.ib && this.stalls++
+         this.ms += UU, this.frames++, UU > jM.db && this.long++, UU >= jM.eb && this.stalls++
```

#### 1068. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11581` → after: `L11828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11828) · [Before (L11581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11581)

```diff
-         this.isLongEnough && xm((0, Oe.Bc)(mm, {
+         this.isLongEnough && pU((0, jM.Fc)(UU, {
```

#### 1069. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11656` → after: `L11903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11903) · [Before (L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11656)

```diff
-         xm && this.firstStartMs < 0 && (this.firstStartMs = mm), xm && this.lastStartMs >= 0 && this.count(this.lastStartMs, mm), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = xm ? mm : -1
+         pU && this.firstStartMs < 0 && (this.firstStartMs = UU), pU && this.lastStartMs >= 0 && this.count(this.lastStartMs, UU), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = pU ? UU : -1
```

#### 1070. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11694-L11743` → after: `L11941-L11976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11941-L11976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11941-L11976) · [Before (L11694-L11743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11694-L11743)

```diff
-     const Fe = Math.random() < .02,
-       be = {
-         begun: 0
-       };
- 
-     function Ve(mm) {
-       return Fe ? function(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : be;
-         const Qm = new ee;
-         let am = null,
-           Xm = null;
-         const Om = xm => {
-             am ??= (0, ne.b)(), Qm[xm](mm.frameNowMs())
-           },
-           nm = (0, Im.m)((() => {
-             Om("hit")
- ... (34 more removed lines; see GitHub link above)
+     const mM = Math.random() < .02,
+       wM = {
+         begun: 0
+       };
+ 
+     function OM(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wM;
+       const aU = new gM;
+       let EU = null,
+         cU = null;
+       const XU = pU => {
+           EU ??= (0, eM.d)(), aU[pU](UU.frameNowMs())
+         },
+         dU = (0, GU.j)((() => {
+           XU("hit")
+         })),
+ ... (20 more added lines; see GitHub link above)
```

#### 1071. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11745-L11746` → after: `L11978-L11979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11978-L11979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11978-L11979) · [Before (L11745-L11746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11745-L11746)

```diff
-               ms: 0,
-               value: Oe.eb,
+               ms: pU,
+               value: UU,
```

#### 1072. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11748-L11760` → after: `L11981-L12005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11981-L12005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11981-L12005) · [Before (L11748-L11760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11748-L11760)

```diff
-             }))
-           },
-           cut: () => {
-             Qm.cut()
-           },
-           newGame: () => {
-             Qm.newGame()
-           },
-           take: Km,
-           gameLeft: ym,
-           stop: () => {
-             ym(), nm(), gm(), Ym(), cm()
-           }
+             })
+           })) && (EU = null, cU = null)
+         },
+         vU = () => {
+           DU(), EU = null
+         };
+       return {
+         drawn: XU => {
+           aU.drawn(XU, UU.inGame() && !(0, GU.b)()), aU.hasFight && null !== EU && null === cU && pU.begun < 8 && (cU = EU, pU.begun++, (0, es._)({
+             milestone: "fight_ms",
+             ms: 0,
+             value: jM.bb,
+             location: EU
+           }))
+         },
+         cut: () => {
+ ... (9 more added lines; see GitHub link above)
```

#### 1073. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11762` → after: `L12007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12007) · [Before (L11762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11762)

```diff
-       }(mm) : null
+       }
```

#### 1074. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11770` → after: `L12015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12015) · [Before (L11770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11770)

```diff
-           for (; this.steps.length > 0 && (mm.timeRemaining() >= 4 || !Qm && xm) && (this.runStep(), Qm = !0, (0, OX.c)()););
+           for (; this.steps.length > 0 && (UU.timeRemaining() >= 4 || !aU && pU) && (this.runStep(), aU = !0, (0, Tc.e)()););
```

#### 1075. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11800` → after: `L12045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12045) · [Before (L11800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11800)

```diff
-             Qm = (0, OX.d)((xm => {
+             aU = (0, Tc.i)((pU => {
```

#### 1076. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11813-L11816` → after: `L12058-L12061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12058-L12061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12058-L12061) · [Before (L11813-L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11813-L11816)

```diff
-     var ue = Qm(43),
-       Pe = Qm(2282),
-       te = Qm(13611),
-       Je = Qm(42728);
+     var pK = aU(65),
+       aK = aU(2351),
+       EK = aU(13921),
+       cK = aU(3971);
```

#### 1077. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11821-L11822` → after: `L12066-L12072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12066-L12072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12066-L12072) · [Before (L11821-L11822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11821-L11822)

```diff
-     var Ze = Qm(1361),
-       ke = Qm(44548);
+     var dK = aU(1436),
+       HK = aU(45120);
+ 
+     function sK(UU, pU) {
+       const aU = (0, dK.M)(pU);
+       return null === aU || UU.includes(aU) ? null : "dialog" === aU.kind ? "open_dialog" : "page" === aU.kind && aU.page === ia.t.SHOP ? "open_shop" : "open_menu"
+     }
```

#### 1078. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11825` → after: `L12075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12075) · [Before (L11825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11825)

```diff
-       let xm = (0, ke.B)(),
+       let pU = (0, HK.z)(),
```

#### 1079. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11827-L11828` → after: `L12077-L12078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12077-L12078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12077-L12078) · [Before (L11827-L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11827-L11828)

```diff
-       const am = (0, ke.L)(((am, Xm) => {
-         xm = am, xm ? mm.opened("open_lock") : ((0, ke.l)() && document.hasFocus() && mm.pressed(Xm), null !== Qm && (mm.opened(Qm), Qm = null))
+       const EU = (0, HK.D)(((EU, cU) => {
+         pU = EU, pU ? UU.opened("open_lock") : ((0, HK.h)() && document.hasFocus() && UU.pressed(cU), null !== aU && (UU.opened(aU), aU = null))
```

#### 1080. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11831-L11836` → after: `L12081-L12083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12081-L12083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12081-L12083) · [Before (L11831-L11836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11831-L11836)

```diff
-       const Om = Ym.k.subscribe("appManagerUpdated|menuStack", (am => {
-         const Om = function(mm, xm) {
-           const Qm = (0, Ze.M)(xm);
-           return null === Qm || mm.includes(Qm) ? null : "dialog" === Qm.kind ? "open_dialog" : "page" === Qm.kind && Qm.page === rQ.r.SHOP ? "open_shop" : "open_menu"
-         }(Xm, am);
-         Xm = am, null !== Om && (!xm || (0, ke.B)() ? mm.opened(Om) : Qm = Om)
+       const XU = sU.n.subscribe("appManagerUpdated|menuStack", (EU => {
+         const XU = sK(cU, EU);
+         cU = EU, null !== XU && (!pU || (0, HK.z)() ? UU.opened(XU) : aU = XU)
```

#### 1081. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11839` → after: `L12086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12086) · [Before (L11839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11839)

```diff
-         am(), Ym.k.unsubscribe(Om)
+         EU(), sU.n.unsubscribe(XU)
```

#### 1082. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11850-L11852` → after: `L12101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12101) · [Before (L11850-L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11850-L11852)

```diff
-         (function(mm) {
-           return Oe.Xb.includes(mm)
-         })(mm) && this.controls.push(this.picked(`${mm}:${xm}`, Qm, 1, am))
+         DK(UU) && this.controls.push(this.picked(`${UU}:${pU}`, aU, 1, EU))
```

#### 1083. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11872` → after: `L12121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12121) · [Before (L11872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11872)

```diff
-           return Xm.firstFrameMs < 0 && (Xm.firstFrameMs = Xm.fromDrawnFrame ? mm - xm : mm), Ae(Xm, mm, xm, Qm) ? (this.deps.report({
+           return cU.firstFrameMs < 0 && (cU.firstFrameMs = cU.fromDrawnFrame ? UU - pU : UU), XK(cU, UU, pU, aU) ? (this.deps.report({
```

#### 1084. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11875` → after: `L12124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12124) · [Before (L11875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11875)

```diff
-             value: `${Xm.value}:${Xm.worstVerdict}`
+             value: `${cU.value}:${cU.worstVerdict}`
```

#### 1085. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11894` → after: `L12143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12143) · [Before (L11894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11894)

```diff
-     var Te = Qm(1203);
+     var AK = aU(1288);
```

#### 1086. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11898` → after: `L12198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12198) · [Before (L11898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11898)

```diff
-       Ge = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((mm => ue.k[mm]))),
+       CK = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((UU => pK.m[UU]))),
```

#### 1087. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11904` → after: `L12204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12204) · [Before (L11904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11904)

```diff
-           if ((0, Pe.u)(mm)) return;
+           if ((0, aK.r)(UU)) return;
```

#### 1088. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11961-L11991` → after: `L12261-L12262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12261-L12262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12261-L12262) · [Before (L11961-L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11961-L11991)

```diff
-           Om = (0, Je.i)((() => {
-             (0, Je.c)() && this.opened("open_chat", performance.now())
-           }));
-         this.emoteWheelAndZoom = function(mm) {
-           let xm = -1 / 0,
-             Qm = -1 / 0,
-             am = !1,
-             Xm = 0;
-           const Om = Qm => {
-               (am || 0 !== (4 & Qm.buttons) || Qm.altKey) && Qm.deltaY > 0 && Qm.target instanceof HTMLCanvasElement && Qm.timeStamp - xm > mm.maxNotchAgeMs && (xm = Qm.timeStamp)
-             },
-             nm = mm => {
-               am = 0 !== (4 & mm.buttons), "mouseup" !== mm.type && am && 1 === mm.button && mm.target instanceof HTMLCanvasElement && (Qm = mm.timeStamp)
-             },
-             gm = (0, Te.e)("pointermove", (mm => {
-               1 === mm.button && nm(mm)
- ... (15 more removed lines; see GitHub link above)
+           XU = (0, cK.m)((() => {
+             (0, cK.d)() && this.opened("open_chat", performance.now())
```

#### 1089. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11993-L12011` → after: `L12264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12264) · [Before (L11993-L12011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11993-L12011)

```diff
-           return (0, te.I)((xm => {
-             mm.emoteWheelOpened(function(mm) {
-               return null === mm ? "open_emote_wheel_undrawn" : mm < 6e4 ? "open_emote_wheel_recent" : "open_emote_wheel_idle"
-             }(xm), Qm)
-           })), {
-             forgetInput: () => {
-               xm = -1 / 0, Qm = -1 / 0, am = !1
-             },
-             stop: () => {
-               gm(), window.removeEventListener("wheel", Om, {
-                 capture: !0
-               }), window.removeEventListener("mousedown", nm, {
-                 capture: !0
-               }), window.removeEventListener("mouseup", nm, {
-                 capture: !0
-               }), Ym.k.unsubscribe(cm), (0, te.I)(null)
- ... (3 more removed lines; see GitHub link above)
+         this.emoteWheelAndZoom = KK({
```

#### 1090. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12046` → after: `L12299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12299) · [Before (L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12046)

```diff
-           value: `${mm.moment}:${mm.turn}:${mm.worstVerdict}`
+           value: `${UU.moment}:${UU.turn}:${UU.worstVerdict}`
```

#### 1091. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12063` → after: `L12316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12316) · [Before (L12063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12063)

```diff
-           value: `${xm.moment}:${xm.turn}`
+           value: `${pU.moment}:${pU.turn}`
```

#### 1092. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12083` → after: `L12336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12336) · [Before (L12083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12083)

```diff
-         } = this, nm = Math.max(null !== (am = null === (Xm = this.press) || void 0 === Xm ? void 0 : Xm.atMs) && void 0 !== am ? am : -1 / 0, xm);
+         } = this, dU = Math.max(null !== (EU = null === (cU = this.press) || void 0 === cU ? void 0 : cU.atMs) && void 0 !== EU ? EU : -1 / 0, pU);
```

#### 1093. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12099` → after: `L12352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12352) · [Before (L12099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12099)

```diff
-         const Qm = null !== (xm = this.page.get(mm)) && void 0 !== xm ? xm : {
+         const aU = null !== (pU = this.page.get(UU)) && void 0 !== pU ? pU : {
```

#### 1094. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12128-L12131` → after: `L12381-L12404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12381-L12404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12381-L12404) · [Before (L12128-L12131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12128-L12131)

```diff
-     var Ue = Qm(2162),
-       Ne = Qm(989),
-       we = Qm(8522),
-       Ie = Qm(44760);
+ 
+     function fK(UU, pU) {
+       if (!VK) return null;
+       const aU = new TK({
+         inGame: () => UU.inGame(),
+         inFrame: () => UU.inFrame(),
+         screenUp: () => Hc.e.get("menuStack").length > 0 || (0, cK.d)() || (0, EK.b)(),
+         random: Math.random,
+         taskBegan: () => {
+           pU.missedFrames.onTask(performance.now())
+         },
+         taskEnded: () => {
+           pU.missedFrames.onTaskEnd(performance.now())
+         },
+         report: es._
+       });
+ ... (8 more added lines; see GitHub link above)
```

#### 1095. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12146` → after: `L12419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12419) · [Before (L12146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12146)

```diff
-           Xm = am ? Ie.f : this.deps.hideCauses.causeAt(this.hiddenAtMs);
+           cU = EU ? RK.g : this.deps.hideCauses.causeAt(this.hiddenAtMs);
```

#### 1096. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12183` → after: `L12456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12456) · [Before (L12183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12183)

```diff
-         null !== Qm && ("skipped" === xm ? Qm.frameSkipped = !0 : (0, we.e)(xm) && Qm.coreRenderUs < 0 && (Qm.coreRenderUs = mm.headerWord(vn.gb.RenderUs)))
+         null !== aU && ("skipped" === pU ? aU.frameSkipped = !0 : (0, lK.e)(pU) && aU.coreRenderUs < 0 && (aU.coreRenderUs = UU.headerWord(ed.mb.RenderUs)))
```

#### 1097. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12240-L12257` → after: `L12513-L12559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12513-L12559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12513-L12559) · [Before (L12240-L12257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12240-L12257)

```diff
-     var le = Qm(39642),
-       Me = Qm(44563);
-     var ie = Qm(6675),
-       We = Qm(4765),
-       je = Qm(811),
-       qe = Qm(892),
-       ze = Qm(936),
-       Le = Qm(941),
-       Ce = Qm(7520),
-       Re = Qm(7492),
-       He = Qm(765),
-       mF = Qm(6529),
-       xF = Qm(7954),
-       QF = Qm(42585),
-       aF = Qm(6444),
-       XF = Qm(42395),
- ... (2 more removed lines; see GitHub link above)
+ 
+     function ZK(UU) {
+       const pU = kn.thisPageLoadSampled;
+       let aU = 0;
+       if (pU && "webgpu" !== UU.backend) {
+         UU.canvas.addEventListener("webglcontextlost", (() => {
+           aU++
+         }))
+       }
+       const EU = new RK.c,
+         cU = new PK({
+           sampled: pU,
+           backend: UU.backend,
+           menuOpen: WK.s,
+           inGame: () => UU.inGame(),
+           renderLosses: () => aU + qK.D.inPage(),
+ ... (31 more added lines; see GitHub link above)
```

#### 1098. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12288` → after: `L12590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12590) · [Before (L12288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12288)

```diff
-         this.update = mm, this.data = {}, this.fields = (vF ??= (0, We.f)(), vF), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, Ce.b)({
+         this.update = UU, this.data = {}, this.fields = OK(), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, SK.d)({
```

#### 1099. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12318` → after: `L12624-L12625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12624-L12625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12624-L12625) · [Before (L12318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12318)

```diff
-         worldgen: Pm
+         worldgen: CU,
+         sceneDraws: rU
```

#### 1100. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12323-L12325` → after: `L12630-L12632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12630-L12632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12630-L12632) · [Before (L12323-L12325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12323-L12325)

```diff
-       if ((0, je.Kb)(mm)) Jm = (0, My.d)(mm);
-       else if ((0, My.k)(mm)) Jm = Vm[mm];
-       else if ((0, Ce.c)(mm)) Jm = Qm[mm];
+       if ((0, YK.gc)(UU)) fU = (0, fM.e)(UU);
+       else if ((0, fM.h)(UU)) fU = KU[UU];
+       else if ((0, SK.e)(UU)) fU = aU[UU];
```

#### 1101. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12330` → after: `L12637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12637) · [Before (L12330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12330)

```diff
-         case "CY":
+         case "uh":
```

#### 1102. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12333-L12334` → after: `L12640-L12641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12640-L12641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12640-L12641) · [Before (L12333-L12334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12333-L12334)

```diff
-         case "Qv":
-           Jm = (0, HK.w)((0, Me.c)().n);
+         case "Sh":
+           fU = (0, bn.E)((0, zK.g)().n);
```

#### 1103. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12336` → after: `L12643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12643) · [Before (L12336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12336)

```diff
-         case "av":
+         case "ih":
```

#### 1104. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12339` → after: `L12646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12646) · [Before (L12339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12339)

```diff
-         case "Xv":
+         case "jh":
```

#### 1105. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12342` → after: `L12649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12649) · [Before (L12342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12342)

```diff
-         case "Ov":
+         case "eh":
```

#### 1106. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12345` → after: `L12652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12652) · [Before (L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12345)

```diff
-         case "nv":
+         case "Qh":
```

#### 1107. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12348` → after: `L12655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12655) · [Before (L12348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12348)

```diff
-         case "gv":
+         case "Jh":
```

#### 1108. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12351` → after: `L12658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12658) · [Before (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12351)

```diff
-         case "Yv":
+         case "yh":
```

#### 1109. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12354` → after: `L12661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12661) · [Before (L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12354)

```diff
-         case "vv":
+         case "kh":
```

#### 1110. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12357` → after: `L12664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12664) · [Before (L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12357)

```diff
-         case "cv":
+         case "gh":
```

#### 1111. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12360` → after: `L12667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12667) · [Before (L12360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12360)

```diff
-         case "Kv":
+         case "mh":
```

#### 1112. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12363` → after: `L12670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12670) · [Before (L12363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12363)

```diff
-         case "yv":
+         case "wh":
```

#### 1113. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12366` → after: `L12673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12673) · [Before (L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12366)

```diff
-         case "ev":
+         case "Oh":
```

#### 1114. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12369` → after: `L12676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12676) · [Before (L12369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12369)

```diff
-         case "Jv":
+         case "sD":
```

#### 1115. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12372` → after: `L12679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12679) · [Before (L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12372)

```diff
-         case "Av":
+         case "hD":
```

#### 1116. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12375` → after: `L12682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12682) · [Before (L12375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12375)

```diff
-         case "Fv":
+         case "UD":
```

#### 1117. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12378` → after: `L12685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12685) · [Before (L12378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12378)

```diff
-         case "bv":
+         case "pD":
```

#### 1118. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12381` → after: `L12688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12688) · [Before (L12381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12381)

```diff
-         case "Vv":
+         case "aD":
```

#### 1119. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12384` → after: `L12691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12691) · [Before (L12384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12384)

```diff
-         case "Dv":
+         case "ED":
```

#### 1120. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12387` → after: `L12694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12694) · [Before (L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12387)

```diff
-         case "uv":
+         case "cD":
```

#### 1121. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12390` → after: `L12697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12697) · [Before (L12390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12390)

```diff
-         case "Pv":
+         case "XD":
```

#### 1122. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12393` → after: `L12700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12700) · [Before (L12393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12393)

```diff
-         case "tv":
+         case "dD":
```

#### 1123. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12396` → after: `L12703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12703) · [Before (L12396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12396)

```diff
-         case "Zv":
+         case "DD":
```

#### 1124. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12399` → after: `L12706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12706) · [Before (L12399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12399)

```diff
-         case "kv":
+         case "vD":
```

#### 1125. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12402` → after: `L12709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12709) · [Before (L12402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12402)

```diff
-         case "ov":
+         case "AD":
```

#### 1126. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12405` → after: `L12712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12712) · [Before (L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12405)

```diff
-         case "Sv":
+         case "nD":
```

#### 1127. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12408` → after: `L12715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12715) · [Before (L12408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12408)

```diff
-         case "Tv":
+         case "MD":
```

#### 1128. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12411-L12412` → after: `L12718-L12719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12718-L12719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12718-L12719) · [Before (L12411-L12412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12411-L12412)

```diff
-         case "Bv":
-           Jm = (0, Fy.g)(Fm);
+         case "PD":
+           fU = (0, Gn.h)(nU);
```

#### 1129. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12414` → after: `L12721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12721) · [Before (L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12414)

```diff
-         case "xv":
+         case "Gh":
```
