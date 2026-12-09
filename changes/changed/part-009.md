# Changed — Bundle Modifications Report (Part 009 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `9 / 127` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (4896 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 2336. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18344` → after: `L18235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18235) · [Before (L18344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18344)

```diff
-                   return le >= ne ? Re : ae + (le - je) / (ne - je) * (Re - ae)
+                   return Lt >= Ut ? bt : At + (Lt - ht) / (Ut - ht) * (bt - At)
```

#### 2337. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18346` → after: `L18237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18237) · [Before (L18346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18346)

```diff
-                 const oe = ae().distance(re, ne),
+                 const kt = At().LO(et, Ut),
```

#### 2338. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18354-L18358` → after: `L18245-L18249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18245-L18249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18245-L18249) · [Before (L18354-L18358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18354-L18358)

```diff
-               }(this.xi, we, "Player", Se, null !== (Qe = null === (je = ne.knockbackFactor) || void 0 === je ? void 0 : je.terrain) && void 0 !== Qe ? Qe : 1, 2 * ne.power, Ge, ne.ignoreProjectiles);
-               ae().scale(Te, Te, 1 / Re.h.clientTicksPerSecond), Me.k_(le.TE).applyImpulse([Te[0], Te[1], Te[2]]), (0, Ke.sendColyMessage)(ie.Ug, {
-                 VR: this.eId,
-                 Qn: Ye,
-                 jn: Te
+               }(this.FT, rt, "Player", Yt, null !== (pt = null === (ht = Ut.knockbackFactor) || void 0 === ht ? void 0 : ht.terrain) && void 0 !== pt ? pt : 1, 2 * Ut.power, Dt, Ut.ignoreProjectiles);
+               At().scale(dt, dt, 1 / bt.e.clientTicksPerSecond), Rt.btt(Lt.LJ).applyImpulse([dt[0], dt[1], dt[2]]), (0, mt.sendColyMessage)(Tt.kg, {
+                 zG: this.eId,
+                 aG: Gt,
+                 SG: dt
```

#### 2339. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18364` → after: `L18255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18255) · [Before (L18364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18364)

```diff
-           Me.KV(this.eId, "doOnFirstTick", {
+           Rt.Y5(this.eId, "doOnFirstTick", {
```

#### 2340. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18373-L18378` → after: `L18264-L18269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18264-L18269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18264-L18269) · [Before (L18373-L18378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18373-L18378)

```diff
-         this.eId = Me.add(me, ve, Se, null, null, !0, !1).toString(), (0, Ke.sendColyMessage)(ie.Vg, {
-             VR: this.eId,
-             uR: this.type,
-             ZR: ee,
-             UR: this.xi.camera.Zee
-           }), re.e.play((0, oe.f)("bow"), .6 * (null !== (Qe = ze[this.type].volume) && void 0 !== Qe ? Qe : 1)).rate(.6 + .2 * Math.random()), Me.KV(this.eId, "doOnFirstTick", {
+         this.eId = Rt.add(qt, Qt, Yt, null, null, !0, !1).toString(), (0, mt.sendColyMessage)(Tt.lg, {
+             zG: this.eId,
+             wk: this.type,
+             xk: tt,
+             mb: this.FT.camera.Rpt
+           }), et.c.play((0, kt.e)("bow"), .6 * (null !== (pt = Xt[this.type].volume) && void 0 !== pt ? pt : 1)).rate(.6 + .2 * Math.random()), Rt.Y5(this.eId, "doOnFirstTick", {
```

#### 2341. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18380` → after: `L18271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18271) · [Before (L18380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18380)

```diff
-               Me.KV(this.eId, "hidingMeshManager", {
+               Rt.Y5(this.eId, "hidingMeshManager", {
```

#### 2342. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18382` → after: `L18273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18273) · [Before (L18382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18382)

```diff
-                   Me.KV(this.eId, Me.names.mesh, {
+                   Rt.Y5(this.eId, Rt.names.mesh, {
```

#### 2343. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18384` → after: `L18275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18275) · [Before (L18384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18384)

```diff
-                     uoe: !0
+                     imt: !0
```

#### 2344. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18388` → after: `L18279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18279) · [Before (L18388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18388)

```diff
-                   Me.cV(this.eId, Me.names.mesh)
+                   Rt.B5(this.eId, Rt.names.mesh)
```

#### 2345. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18396-L18397` → after: `L18287-L18288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18287-L18288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18287-L18288) · [Before (L18396-L18397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18396-L18397)

```diff
-             ae().sqrDist(Me.nG(this.eId), Me.nG(we)) > 1e4 && ((0, Ke.sendColyMessage)(ie.Xg, {
-               VR: this.eId
+             At().sqrDist(Rt.EY(this.eId), Rt.EY(rt)) > 1e4 && ((0, mt.sendColyMessage)(Tt.pg, {
+               zG: this.eId
```

#### 2346. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18400-L18401` → after: `L18291-L18292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18291-L18292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18291-L18292) · [Before (L18400-L18401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18400-L18401)

```diff
-             (0, Ke.sendColyMessage)(ie.Xg, {
-               VR: this.eId
+             (0, mt.sendColyMessage)(Tt.pg, {
+               zG: this.eId
```

#### 2347. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18403` → after: `L18294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18294) · [Before (L18403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18403)

```diff
-           }), null !== (je = ze[this.type].autoRemoveAfterTime) && void 0 !== je ? je : 6e4, this.eId), Me.KV(this.eId, "collideTerrain", {
+           }), null !== (ht = Xt[this.type].autoRemoveAfterTime) && void 0 !== ht ? ht : 6e4, this.eId), Rt.Y5(this.eId, "collideTerrain", {
```

#### 2348. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18406` → after: `L18297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18297) · [Before (L18406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18406)

```diff
-               (0, Ye.YKe)(Me.getState(this.eId, "physics"), Me.Iee(this.eId)), Me.pKe(this.eId, Me.Iee(this.eId));
+               (0, Gt.Xmt)(Rt.getState(this.eId, "physics"), Rt.Ett(this.eId)), Rt.ymt(this.eId, Rt.Ett(this.eId));
```

#### 2349. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18408-L18409` → after: `L18299-L18300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18299-L18300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18299-L18300) · [Before (L18408-L18409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18408-L18409)

```diff
-                 le = Me.k_(this.eId);
-               ae().length(le.TN) > .1 && je && ((0, ne.g)(this.xi, this.eId), !Me.aMe(this.eId, "collideTerrain")) || (null === (ee = (Qe = pe[this.type]).onHitTerrain) || void 0 === ee || ee.call(Qe), je && ce())
+                 Lt = Rt.btt(this.eId);
+               At().length(Lt.sK) > .1 && ht && ((0, Ut.c)(this.FT, this.eId), !Rt.TRt(this.eId, "collideTerrain")) || (null === (tt = (pt = ot[this.type]).onHitTerrain) || void 0 === tt || tt.call(pt), ht && It())
```

#### 2350. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18411` → after: `L18302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18302) · [Before (L18411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18411)

```diff
-           }), Me.KV(this.eId, "collideEntitiesProjectile", {
+           }), Rt.Y5(this.eId, "collideEntitiesProjectile", {
```

#### 2351. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18418-L18419` → after: `L18309-L18310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18309-L18310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18309-L18310) · [Before (L18418-L18419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18418-L18419)

```diff
-             const oe = ee.qL.k_(Qe),
-               Ke = ae().copy(oe.TN, le),
+             const kt = tt.fC.btt(pt),
+               mt = At().copy(kt.sK, Lt),
```

#### 2352. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18421-L18422` → after: `L18312-L18313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18312-L18313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18312-L18313) · [Before (L18421-L18422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18421-L18422)

```diff
-             ae().normalize(Ke, Ke), ae().scale(Ke, Ke, ie.speed * Ye), oe.gravityMultiplier = (null !== (Me = ie.gravityMult) && void 0 !== Me ? Me : 1) * re, oe.RK = .02, oe.nA = (null !== (Re = ie.nA) && void 0 !== Re ? Re : .1) * oe.RK, oe.fluidDrag = null !== (ne = ie.fluidDr … [truncated]
-           }(this.xi, this.eId, this.type, this.xi.camera.Zee)
+             At().normalize(mt, mt), At().scale(mt, mt, Tt.speed * Gt), kt.gravityMultiplier = (null !== (Rt = Tt.gravityMult) && void 0 !== Rt ? Rt : 1) * et, kt.He = .02, kt.ET = (null !== (bt = Tt.ET) && void 0 !== bt ? bt : .1) * kt.He, kt.fluidDrag = null !== (Ut = Tt.fluidDr … [truncated]
+           }(this.FT, this.eId, this.type, this.FT.camera.Rpt)
```

#### 2353. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18426` → after: `L18317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18317) · [Before (L18426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18426)

```diff
-         if ("torso" === ze[this.type].spawnOffset) Qe = ae().clone(this.xi.qL.nG(ee)), Qe[1] += Re.h.hP / 2;
+         if ("torso" === Xt[this.type].spawnOffset) pt = At().clone(this.FT.fC.EY(tt)), pt[1] += bt.e.Di / 2;
```

#### 2354. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18433-L18434` → after: `L18324-L18325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18324-L18325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18324-L18325) · [Before (L18433-L18434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18433-L18434)

```diff
-           width: null !== (ee = null !== (Qe = null === (je = ze[this.type]) || void 0 === je ? void 0 : je.collisionWidth) && void 0 !== Qe ? Qe : null === (le = ze[this.type]) || void 0 === le ? void 0 : le.collisionHeight) && void 0 !== ee ? ee : .1,
-           height: null !== (Me = null !== (ae = null === (Re = ze[this.type]) || void 0 === Re ? void 0 : Re.collisionHeight) && void 0 !== ae ? ae : null === (ne = ze[this.type]) || void 0 === ne ? void 0 : ne.collisionWidth) && void 0 !== Me ? Me : .1
+           width: null !== (tt = null !== (pt = null === (ht = Xt[this.type]) || void 0 === ht ? void 0 : ht.collisionWidth) && void 0 !== pt ? pt : null === (Lt = Xt[this.type]) || void 0 === Lt ? void 0 : Lt.collisionHeight) && void 0 !== tt ? tt : .1,
+           height: null !== (Rt = null !== (At = null === (bt = Xt[this.type]) || void 0 === bt ? void 0 : bt.collisionHeight) && void 0 !== At ? At : null === (Ut = Xt[this.type]) || void 0 === Ut ? void 0 : Ut.collisionWidth) && void 0 !== Rt ? Rt : .1
```

#### 2355. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18439` → after: `L18330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18330) · [Before (L18439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18439)

```diff
-   41441: (ee, Qe, je) => {
+   41781: (tt, pt, ht) => {
```

#### 2356. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18443-L18444` → after: `L18334-L18335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18334-L18335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18334-L18335) · [Before (L18443-L18444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18443-L18444)

```diff
-       h: () => Me,
-       i: () => ne
+       g: () => Rt,
+       h: () => Ut
```

#### 2357. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18446` → after: `L18337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18337) · [Before (L18446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18446)

```diff
-     var le = je(2981);
+     var Lt = ht(3028);
```

#### 2358. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18450-L18451` → after: `L18341-L18342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18341-L18342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18341-L18342) · [Before (L18450-L18451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18450-L18451)

```diff
-       const Me = (0, le.i)();
-       return null !== (Qe = null === (je = Me.DN[Me.TE][ee]) || void 0 === je ? void 0 : je.canAttack) && void 0 !== Qe && Qe || Re(ee)
+       const Rt = (0, Lt.d)();
+       return null !== (pt = null === (ht = Rt.ti[Rt.LJ][tt]) || void 0 === ht ? void 0 : ht.canAttack) && void 0 !== pt && pt || bt(tt)
```

#### 2359. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18456-L18457` → after: `L18347-L18348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18347-L18348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18347-L18348) · [Before (L18456-L18457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18456-L18457)

```diff
-       const Me = (0, le.i)();
-       return null !== (Qe = null === (je = Me.DN[Me.TE][ee]) || void 0 === je ? void 0 : je.interactionPrompt) && void 0 !== Qe ? Qe : null
+       const Rt = (0, Lt.d)();
+       return null !== (pt = null === (ht = Rt.ti[Rt.LJ][tt]) || void 0 === ht ? void 0 : ht.interactionPrompt) && void 0 !== pt ? pt : null
```

#### 2360. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18463-L18464` → after: `L18354-L18355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18354-L18355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18354-L18355) · [Before (L18463-L18464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18463-L18464)

```diff
-       const Me = (0, le.i)();
-       return null !== (Qe = null === (je = Me.DN[Me.TE][ee]) || void 0 === je ? void 0 : je.interactable) && void 0 !== Qe && Qe
+       const Rt = (0, Lt.d)();
+       return null !== (pt = null === (ht = Rt.ti[Rt.LJ][tt]) || void 0 === ht ? void 0 : ht.interactable) && void 0 !== pt && pt
```

#### 2361. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18470-L18471` → after: `L18361-L18362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18361-L18362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18361-L18362) · [Before (L18470-L18471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18470-L18471)

```diff
-           const ee = (0, le.i)(),
-             Qe = ee.DN[ee.TE];
+           const tt = (0, Lt.d)(),
+             pt = tt.ti[tt.LJ];
```

#### 2362. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18478` → after: `L18369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18369) · [Before (L18478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18478)

```diff
-       const ae = null !== ee && void 0 !== ee ? ee : le.k.localPlayerPickActionHelper;
+       const At = null !== tt && void 0 !== tt ? tt : Lt.h.localPlayerPickActionHelper;
```

#### 2363. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18480-L18482` → after: `L18371-L18373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18371-L18373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18371-L18373) · [Before (L18480-L18482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18480-L18482)

```diff
-       const ne = (0, le.i)(),
-         Ye = null !== (je = ae.getPickEntityResult(null !== (Me = null !== Qe && void 0 !== Qe ? Qe : ne.YMe) && void 0 !== Me ? Me : ne.camera.cQe())) && void 0 !== je ? je : null;
-       return Re(Ye) ? Ye : null
+       const Ut = (0, Lt.d)(),
+         Gt = null !== (ht = At.getPickEntityResult(null !== (Rt = null !== pt && void 0 !== pt ? pt : Ut.fRt) && void 0 !== Rt ? Rt : Ut.camera.jpt())) && void 0 !== ht ? ht : null;
+       return bt(Gt) ? Gt : null
```

#### 2364. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18485` → after: `L18376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18376) · [Before (L18485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18485)

```diff
-   40978: (ee, Qe, je) => {
+   41290: (tt, pt, ht) => {
```

#### 2365. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18487` → after: `L18378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18378) · [Before (L18487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18487)

```diff
-       c: () => oe
+       d: () => kt
```

#### 2366. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18489-L18491` → after: `L18380-L18382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18380-L18382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18380-L18382) · [Before (L18489-L18491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18489-L18491)

```diff
-     var le = je(3600),
-       Me = je(40971),
-       ae = je(40982);
+     var Lt = ht(3658),
+       Rt = ht(40455),
+       At = ht(40442);
```

#### 2367. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18495` → after: `L18386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18386) · [Before (L18495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18495)

```diff
-         this.xi = ee, this.now = Qe, this.animations = new Map, this.warned = new Set
+         this.FT = tt, this.now = pt, this.animations = new Map, this.warned = new Set
```

#### 2368. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18504` → after: `L18395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18395) · [Before (L18504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18504)

```diff
-         "clip" === (null === Ke || void 0 === Ke ? void 0 : Ke.kind) && (null === oe || void 0 === oe || null === (ie = oe.getRigController()) || void 0 === ie || ie.stopClip(Ke.Se));
+         "clip" === (null === mt || void 0 === mt ? void 0 : mt.kind) && (null === kt || void 0 === kt || null === (Tt = kt.getRigController()) || void 0 === Tt || Tt.stopClip(mt.zh));
```

#### 2369. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18506-L18507` → after: `L18397-L18398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18397-L18398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18397-L18398) · [Before (L18506-L18507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18506-L18507)

```diff
-           pe: le,
-           ce: Math.max(ae, 0),
+           Hh: Lt,
+           Vh: Math.max(At, 0),
```

#### 2370. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18515` → after: `L18406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18406) · [Before (L18515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18515)

```diff
-         if (null === oe || void 0 === oe || oe.stopAnimation(Qe), null === Ye || Qe !== Me.f.Custom) return void this.forget(ee, Qe);
+         if (null === kt || void 0 === kt || kt.stopAnimation(pt), null === Gt || pt !== Rt.c.Custom) return void this.forget(tt, pt);
```

#### 2371. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18518-L18519` → after: `L18409-L18410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18409-L18410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18409-L18410) · [Before (L18518-L18519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18518-L18519)

```diff
-           Se: Ye,
-           he: Math.max(re, 0),
+           zh: Gt,
+           ah: Math.max(et, 0),
```

#### 2372. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18523` → after: `L18414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18414) · [Before (L18523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18523)

```diff
-         const fe = null !== (ne = null === oe || void 0 === oe ? void 0 : oe.getRigController()) && void 0 !== ne ? ne : null;
+         const ft = null !== (Ut = null === kt || void 0 === kt ? void 0 : kt.getRigController()) && void 0 !== Ut ? Ut : null;
```

#### 2373. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18534-L18535` → after: `L18425-L18426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18425-L18426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18425-L18426) · [Before (L18534-L18535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18534-L18535)

```diff
-             ce: ne,
-             pe: Ye,
+             Vh: Ut,
+             Hh: Gt,
```

#### 2374. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18537` → after: `L18428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18428) · [Before (L18537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18537)

```diff
-           } = Re, oe = (0, ae.b)(je, Ye, le - re, ne);
+           } = bt, kt = (0, At.c)(ht, Gt, Lt - et, Ut);
```

#### 2375. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18543` → after: `L18434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18434) · [Before (L18543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18543)

```diff
-         const le = null === (je = this.animations.get(ee)) || void 0 === je ? void 0 : je.get(Me.f.Custom);
+         const Lt = null === (ht = this.animations.get(tt)) || void 0 === ht ? void 0 : ht.get(Rt.c.Custom);
```

#### 2376. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18548` → after: `L18439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18439) · [Before (L18548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18548)

```diff
-         return [...null !== (Qe = null === (je = this.animations.get(ee)) || void 0 === je ? void 0 : je.keys()) && void 0 !== Qe ? Qe : []]
+         return [...null !== (pt = null === (ht = this.animations.get(tt)) || void 0 === ht ? void 0 : ht.keys()) && void 0 !== pt ? pt : []]
```

#### 2377. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18552` → after: `L18443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18443) · [Before (L18552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18552)

```diff
-         for (const [le, Me] of null !== (je = this.animations.get(ee)) && void 0 !== je ? je : []) {
+         for (const [Lt, Rt] of null !== (ht = this.animations.get(tt)) && void 0 !== ht ? ht : []) {
```

#### 2378. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18556` → after: `L18447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18447) · [Before (L18556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18556)

```diff
-             ce: Me.ce
+             Vh: Rt.Vh
```

#### 2379. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18558-L18559` → after: `L18449-L18450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18449-L18450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18449-L18450) · [Before (L18558-L18559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18558-L18559)

```diff
-             Se: Me.Se,
-             ce: Me.ce
+             zh: Rt.zh,
+             Vh: Rt.Vh
```

#### 2380. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18572` → after: `L18463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18463) · [Before (L18572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18572)

```diff
-             if (null === le || void 0 === le || le.stopAnimation(Qe), "clip" === Me.kind) null === le || void 0 === le || null === (ee = le.getRigController()) || void 0 === ee || ee.stopClip(Me.Se)
+             if (null === Lt || void 0 === Lt || Lt.stopAnimation(pt), "clip" === Rt.kind) null === Lt || void 0 === Lt || null === (tt = Lt.getRigController()) || void 0 === tt || tt.stopClip(Rt.zh)
```

#### 2381. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18579` → after: `L18470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18470) · [Before (L18579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18579)

```diff
-         return null !== (Qe = this.xi.qL.getState(ee, "animator")) && void 0 !== Qe ? Qe : null
+         return null !== (pt = this.FT.fC.getState(tt, "animator")) && void 0 !== pt ? pt : null
```

#### 2382. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18591-L18594` → after: `L18482-L18485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18482-L18485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18482-L18485) · [Before (L18591-L18594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18591-L18594)

```diff
-           Se: je,
-           pe: le,
-           ce: Me,
-           he: ae,
+           zh: ht,
+           Hh: Lt,
+           Vh: Rt,
+           ah: At,
```

#### 2383. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18597` → after: `L18488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18488) · [Before (L18597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18597)

```diff
-         "noClip" === Ye ? this.warnOnce(`${je}|${re}`, `Can't play "${je}": ${re} has no clip by that name`) : "ambiguous" === Ye && this.warnOnce(`${je}|${re}`, `Can't play "${je}" on ${re}: several clips are called that, so give its full name`)
+         "noClip" === Gt ? this.warnOnce(`${ht}|${et}`, `Can't play "${ht}": ${et} has no clip by that name`) : "ambiguous" === Gt && this.warnOnce(`${ht}|${et}`, `Can't play "${ht}" on ${et}: several clips are called that, so give its full name`)
```

#### 2384. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18608` → after: `L18499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18499) · [Before (L18608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18608)

```diff
-         this.now = Qe, this.animations = void 0, this.attachments = new Map, this.attachmentGenerations = new Map, this.nextAttachmentGeneration = 0, this.meshRevisions = new Map, this.nextMeshRevision = 0, this.particleSystemUpdates = new Map, this.effects = new Map, this.floati … [truncated]
+         this.now = pt, this.animations = void 0, this.attachments = new Map, this.attachmentGenerations = new Map, this.nextAttachmentGeneration = 0, this.meshRevisions = new Map, this.nextMeshRevision = 0, this.particleSystemUpdates = new Map, this.effects = new Map, this.floati … [truncated]
```

#### 2385. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18611` → after: `L18502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18502) · [Before (L18611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18611)

```diff
-         Ke(this.attachments, ee).set(Qe.fj, Qe), this.bumpMeshRevision(ee)
+         mt(this.attachments, tt).set(pt.Gh, pt), this.bumpMeshRevision(tt)
```

#### 2386. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18618` → after: `L18509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18509) · [Before (L18618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18618)

```diff
-         return [...null !== (Qe = null === (je = this.attachments.get(ee)) || void 0 === je ? void 0 : je.values()) && void 0 !== Qe ? Qe : []]
+         return [...null !== (pt = null === (ht = this.attachments.get(tt)) || void 0 === ht ? void 0 : ht.values()) && void 0 !== pt ? pt : []]
```

#### 2387. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18636` → after: `L18527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18527) · [Before (L18636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18636)

```diff
-         Me || (Me = Object.create(null), this.particleSystemUpdates.set(ee, Me)), (0, le.p)(Me[Qe] ??= {}, je), this.bumpMeshRevision(ee)
+         Rt || (Rt = Object.create(null), this.particleSystemUpdates.set(tt, Rt)), (0, Lt.r)(Rt[pt] ??= {}, ht), this.bumpMeshRevision(tt)
```

#### 2388. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18667` → after: `L18558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18558) · [Before (L18667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18667)

```diff
-         return null !== (Qe = this.effects.get(ee)) && void 0 !== Qe ? Qe : ne
+         return null !== (pt = this.effects.get(tt)) && void 0 !== pt ? pt : Ut
```

#### 2389. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18675` → after: `L18566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18566) · [Before (L18675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18675)

```diff
-           GQ: Qe ? je : null
+           Gp: pt ? ht : null
```

#### 2390. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18682` → after: `L18573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18573) · [Before (L18682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18682)

```diff
-         Qe ? this.ij.add(ee) : this.ij.delete(ee)
+         pt ? this.Tt.add(tt) : this.Tt.delete(tt)
```

#### 2391. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18685` → after: `L18576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18576) · [Before (L18685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18685)

```diff
-         return this.ij.has(ee)
+         return this.Tt.has(tt)
```

#### 2392. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18692` → after: `L18583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18583) · [Before (L18692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18692)

```diff
-         return null !== (Qe = this.healthFracs.get(ee)) && void 0 !== Qe ? Qe : null
+         return null !== (pt = this.healthFracs.get(tt)) && void 0 !== pt ? pt : null
```

#### 2393. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18695` → after: `L18586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18586) · [Before (L18695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18695)

```diff
-         this.animations.remove(ee), this.attachments.delete(ee), this.attachmentGenerations.delete(ee), this.particleSystemUpdates.delete(ee), this.meshRevisions.delete(ee), this.effects.delete(ee), this.floating.delete(ee), this.ij.delete(ee), this.healthFracs.delete(ee)
+         this.animations.remove(tt), this.attachments.delete(tt), this.attachmentGenerations.delete(tt), this.particleSystemUpdates.delete(tt), this.meshRevisions.delete(tt), this.effects.delete(tt), this.floating.delete(tt), this.Tt.delete(tt), this.healthFracs.delete(tt)
```

#### 2394. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18698` → after: `L18589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18589) · [Before (L18698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18698)

```diff
-         this.animations.clear(), this.attachments.clear(), this.attachmentGenerations.clear(), this.particleSystemUpdates.clear(), this.meshRevisions.clear(), this.effects.clear(), this.floating.clear(), this.ij.clear(), this.healthFracs.clear()
+         this.animations.clear(), this.attachments.clear(), this.attachmentGenerations.clear(), this.particleSystemUpdates.clear(), this.meshRevisions.clear(), this.effects.clear(), this.floating.clear(), this.Tt.clear(), this.healthFracs.clear()
```

#### 2395. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18711-L18714` → after: `L18602-L18605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18602-L18605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18602-L18605) · [Before (L18711-L18714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18711-L18714)

```diff
-               fj: Qe,
-               Nj: je,
-               Pj: le,
-               mj: Me
+               Gh: pt,
+               eh: ht,
+               kh: Lt,
+               mh: Rt
```

#### 2396. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18717-L18719` → after: `L18608-L18610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18608-L18610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18608-L18610) · [Before (L18717-L18719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18717-L18719)

```diff
-               Nj: je,
-               Pj: le,
-               mj: Me
+               eh: ht,
+               kh: Lt,
+               mh: Rt
```

#### 2397. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18723` → after: `L18614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18614) · [Before (L18723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18723)

```diff
-           pT: JSON.parse(JSON.stringify(null !== (Qe = this.particleSystemUpdates.get(ee)) && void 0 !== Qe ? Qe : {})),
+           eW: JSON.parse(JSON.stringify(null !== (pt = this.particleSystemUpdates.get(tt)) && void 0 !== pt ? pt : {})),
```

#### 2398. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18725-L18727` → after: `L18616-L18618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18616-L18618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18616-L18618) · [Before (L18725-L18727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18725-L18727)

```diff
-           floating: null !== (je = this.floating.get(ee)) && void 0 !== je ? je : null,
-           ij: this.ij.has(ee),
-           Pa: this.getHealthFrac(ee)
+           floating: null !== (ht = this.floating.get(tt)) && void 0 !== ht ? ht : null,
+           Tt: this.Tt.has(tt),
+           Ih: this.getHealthFrac(tt)
```

#### 2399. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18731` → after: `L18622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18622) · [Before (L18731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18731)

```diff
-         return this.animations.retainedTypes(ee).length > 0 || this.attachments.has(ee) || this.attachmentGenerations.has(ee) || this.particleSystemUpdates.has(ee) || this.effects.has(ee) || this.floating.has(ee) || this.ij.has(ee) || this.healthFracs.has(ee)
+         return this.animations.retainedTypes(tt).length > 0 || this.attachments.has(tt) || this.attachmentGenerations.has(tt) || this.particleSystemUpdates.has(tt) || this.effects.has(tt) || this.floating.has(tt) || this.Tt.has(tt) || this.healthFracs.has(tt)
```

#### 2400. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18751` → after: `L18642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18642) · [Before (L18751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18751)

```diff
-   41962: (ee, Qe, je) => {
+   42302: (tt, pt, ht) => {
```

#### 2401. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18758-L18760` → after: `L18648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18648) · [Before (L18758-L18760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18758-L18760)

```diff
-       o: () => vQ,
-       r: () => tQ,
-       s: () => hQ,
+       p: () => gp,
```

#### 2402. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18762` → after: `L18650-L18653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18650-L18653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18650-L18653) · [Before (L18762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18762)

```diff
-       w: () => BQ
+       u: () => lp,
+       w: () => Dp,
+       A: () => np,
+       B: () => Xp
```

#### 2403. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18764-L18783` → after: `L18655-L18674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18655-L18674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18655-L18674) · [Before (L18764-L18783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18764-L18783)

```diff
-     var le = je(41040),
-       Me = je(40907),
-       ae = je(2960),
-       Re = je(39995),
-       ne = je(41970),
-       Ye = je(41976),
-       re = je(40886),
-       oe = je(40978),
-       Ke = je(41589),
-       ie = je(41503),
-       Ae = je(718),
-       we = je(713),
-       fe = je(42005),
-       Ne = je(2913),
-       Pe = je(4140),
-       me = je(2917),
- ... (4 more removed lines; see GitHub link above)
+     var Lt = ht(41327),
+       Rt = ht(41223),
+       At = ht(3006),
+       bt = ht(40324),
+       Ut = ht(42307),
+       Gt = ht(42316),
+       et = ht(41202),
+       kt = ht(41290),
+       mt = ht(41936),
+       Tt = ht(41860),
+       Ot = ht(709),
+       rt = ht(707),
+       ft = ht(42340),
+       Kt = ht(2945),
+       it = ht(4218),
+       qt = ht(2959),
+ ... (4 more added lines; see GitHub link above)
```

#### 2404. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18812` → after: `L18703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18703) · [Before (L18812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18812)

```diff
-             Se = ee => ee === Pe ? !me : !ae(fe, ee, Ne),
+             Yt = tt => tt === it ? !qt : !At(ft, tt, Kt),
```

#### 2405. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18845-L18855` → after: `L18736-L18746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18736-L18746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18736-L18746) · [Before (L18845-L18855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18845-L18855)

```diff
-       return Ye >= 0 && Ye < re && Ye < 1 ? Ye : 1 / 0
-     }
-     var te = je(42342),
-       Be = je(767),
-       ze = je(42356),
-       Le = je(450),
-       Te = je(3600),
-       Ue = je(5345),
-       qe = je(6118),
-       Je = je(409),
-       We = je(458),
+       return Gt >= 0 && Gt < et && Gt < 1 ? Gt : 1 / 0
+     }
+     var jt = ht(42672),
+       lt = ht(752),
+       Xt = ht(42680),
+       st = ht(432),
+       dt = ht(3658),
+       Wt = ht(5584),
+       ut = ht(6395),
+       Pt = ht(396),
+       gt = ht(441),
```

#### 2406. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18857-L18863` → after: `L18748-L18754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18748-L18754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18748-L18754) · [Before (L18857-L18863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18857-L18863)

```diff
-       ye = je(2407);
-     var Ie = je(28),
-       He = je(5312),
-       se = je(735),
-       be = je(5315),
-       de = je(41029),
-       ke = je(5354);
+       nt = ht(2419);
+     var vt = ht(26),
+       Zt = ht(5543),
+       yt = ht(723),
+       Nt = ht(5546),
+       wt = ht(41318),
+       xt = ht(5600);
```

#### 2407. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18865-L18882` → after: `L18756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18756) · [Before (L18865-L18882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18865-L18882)

```diff
-     var Xe = je(2981),
-       xe = je(40895),
-       Ee = je(41449),
-       Ve = je(41984),
-       ue = je(41004),
-       Ze = je(41991),
-       De = je(41996),
-       eQ = je(41177),
-       QQ = je(41183),
-       jQ = je(41874),
-       lQ = je(41725),
-       MQ = je(41170),
-       aQ = je(41080),
-       RQ = je(41137),
-       nQ = je(40997),
-       YQ = je(42014),
- ... (2 more removed lines; see GitHub link above)
+     var Vt = ht(3028),
```

#### 2408. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18884-L18887` → after: `L18758-L18778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18758-L18778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18758-L18778) · [Before (L18884-L18887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18884-L18887)

```diff
-       iQ = je(41099),
-       AQ = je(41087),
-       wQ = je(41344),
-       fQ = je(41474);
+       zt = ht(41788),
+       Et = ht(42320),
+       St = ht(41307),
+       Jt = ht(42322),
+       tp = ht(42326),
+       pp = ht(41465),
+       hp = ht(41470),
+       Lp = ht(42218),
+       Rp = ht(42044),
+       Ap = ht(41455),
+       bp = ht(41362),
+       Up = ht(41422),
+       Gp = ht(41301),
+       ep = ht(42349),
+       kp = ht(42355),
+       mp = ht(41323),
+ ... (5 more added lines; see GitHub link above)
```

#### 2409. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18890` → after: `L18781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18781) · [Before (L18890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18890)

```diff
-         this.xi = ee, this.vehicleEId = null, this.previousHeading = 0
+         this.FT = tt, this.vehicleEId = null, this.previousHeading = 0
```

#### 2410. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18895` → after: `L18786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18786) · [Before (L18895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18895)

```diff
-       RQe() {
+       Tpt() {
```

#### 2411. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18898` → after: `L18789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18789) · [Before (L18898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18898)

```diff
-           qL: Me,
+           fC: Rt,
```

#### 2412. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18900` → after: `L18791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18791) · [Before (L18900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18900)

```diff
-           TE: Re,
+           LJ: bt,
```

#### 2413. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18902-L18904` → after: `L18793-L18795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18793-L18795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18793-L18795) · [Before (L18902-L18904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18902-L18904)

```diff
-         } = this.xi, Ye = null === (ee = Me.dMe(Re)) || void 0 === ee ? void 0 : ee.ridingVehicleEId, re = Ye && (null === (Qe = Me.Bae(Re)) || void 0 === Qe ? void 0 : Qe.Jw) === Ye, oe = (null === (je = Me.Bae(ae.Cee)) || void 0 === je ? void 0 : je.Jw) === Re;
-         if (!re || !oe || null !== ae.aQe || null !== (le = ne.client) && void 0 !== le && le.isReplayMode()) return this.reset(), 0;
-         const Ke = (0, fQ.getCaughtUpMeshRotation)(this.xi, Ye);
+         } = this.FT, Gt = null === (tt = Rt.zRt(bt)) || void 0 === tt ? void 0 : tt.ridingVehicleEId, et = Gt && (null === (pt = Rt.WAt(bt)) || void 0 === pt ? void 0 : pt.Cr) === Gt, kt = (null === (ht = Rt.WAt(At.ctt)) || void 0 === ht ? void 0 : ht.Cr) === bt;
+         if (!et || !kt || null !== At.mpt || null !== (Lt = Ut.client) && void 0 !== Lt && Lt.isReplayMode()) return this.reset(), 0;
+         const mt = (0, Kp.getCaughtUpMeshRotation)(this.FT, Gt);
```

#### 2414. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18907` → after: `L18798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18798) · [Before (L18907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18907)

```diff
-           Ae = this.vehicleEId === Ye ? Le.c.computeShortestRotation(this.previousHeading, ie) : 0;
+           Ot = this.vehicleEId === Gt ? st.d.computeShortestRotation(this.previousHeading, Tt) : 0;
```

#### 2415. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18911-L18913` → after: `L18802-L18804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18802-L18804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18802-L18804) · [Before (L18911-L18913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18911-L18913)

```diff
-     var PQ = je(41441),
-       mQ = je(41939),
-       pQ = je(6355);
+     var qp = ht(41781),
+       op = ht(42283),
+       Ip = ht(6670);
```

#### 2416. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18916-L18917` → after: `L18807-L18808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18807-L18808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18807-L18808) · [Before (L18916-L18917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18916-L18917)

```diff
-       mQ.e.setPlayerRigCheck((ee => Ae.h.includes(ee) && CQ(ee))), (0, RQ.m)(), await He.d.requiredAssetsAreGenerated();
-       const Qe = He.d.getGenerationFailure();
+       op.g.setPlayerRigCheck((tt => Ot.h.includes(tt) && vp(tt))), (0, Up.k)(), await Zt.b.requiredAssetsAreGenerated();
+       const pt = Zt.b.getGenerationFailure();
```

#### 2417. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18919` → after: `L18810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18810) · [Before (L18919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18919)

```diff
-       const je = ee.CK.yE();
+       const ht = tt.Wm.bJ();
```

#### 2418. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18922-L18924` → after: `L18813-L18815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18813-L18815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18813-L18815) · [Before (L18922-L18924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18922-L18924)

```diff
-           const Qe = le.then((() => (0, pQ.s)(`lifeform ${ee}`)));
-           return le = Qe, Qe.then((() => hQ(ee, je))).then((ee => (Ie.i.iK("matchmakeAndPlayStepCompleted", {
-             step: we.p.SETUP_LIFEFORMS,
+           const pt = Lt.then((() => (0, Ip.u)(`lifeform ${tt}`)));
+           return Lt = pt, pt.then((() => Dp(tt, ht))).then((tt => (vt.m.bm("matchmakeAndPlayStepCompleted", {
+             step: rt.k.SETUP_LIFEFORMS,
```

#### 2419. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18932` → after: `L18823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18823) · [Before (L18932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18932)

```diff
-       return cQ = Re, await (0, pQ.s)("local player"),
+       return Qp = bt, await (0, Ip.u)("local player"),
```

#### 2420. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18936-L18937` → after: `L18827-L18828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18827-L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18827-L18828) · [Before (L18936-L18937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18936-L18937)

```diff
-               qL: je,
-               TE: le
+               fC: ht,
+               LJ: Lt
```

#### 2421. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18939-L18942` → after: `L18830-L18833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18830-L18833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18830-L18833) · [Before (L18939-L18942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18939-L18942)

```diff
-           tQ(Qe, ee, le), (0, ue.o)(ee, le), je.KV(le, je.names.movementInputs), je.KV(le, je.names.movement), je.KV(le, je.names.updateServerOfMovement), je.KV(le, je.names.playerCameraAdjustment), je.KV(le, je.names.crouchingHandler), je.KV(le, "stepSoundOnWalk"), je.KV(le, "wa … [truncated]
-           const Me = je.k_(le);
-           Me.alwaysApplyHorizFriction = !0, Me.nA = 0;
-           const Re = je.Bae(ee.camera.Cee),
+           lp(pt, tt, Lt), (0, St.v)(tt, Lt), ht.Y5(Lt, ht.names.movementInputs), ht.Y5(Lt, ht.names.movement), ht.Y5(Lt, ht.names.updateServerOfMovement), ht.Y5(Lt, ht.names.playerCameraAdjustment), ht.Y5(Lt, ht.names.crouchingHandler), ht.Y5(Lt, "stepSoundOnWalk"), ht.Y5(Lt, "wa … [truncated]
+           const Rt = ht.btt(Lt);
+           Rt.alwaysApplyHorizFriction = !0, Rt.ET = 0;
+           const bt = ht.WAt(tt.camera.ctt),
```

#### 2422. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18944` → after: `L18835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18835) · [Before (L18944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18944)

```diff
-           ee.camera.RQe = () => ne.RQe();
+           tt.camera.Tpt = () => Ut.Tpt();
```

#### 2423. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18946-L18947` → after: `L18837-L18838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18837-L18838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18837-L18838) · [Before (L18946-L18947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18946-L18947)

```diff
-             re = (Qe, je, le) => ee.dK.Nee(Qe, je, le);
-           Re.Jae = (Qe, Me, ae) => {
+             et = (pt, ht, Lt) => tt.Zm.dtt(pt, ht, Lt);
+           bt.vAt = (pt, Rt, At) => {
```

#### 2424. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18949-L18954` → after: `L18840-L18845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18840-L18845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18840-L18845) · [Before (L18949-L18954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18949-L18954)

```diff
-             const Re = je.dMe(le).ridingVehicleEId;
-             if (Re && !je.aMe(le, je.names.iL)) {
-               const ae = je.Iee(le),
-                 ne = Me ? ae.oQe : ae.position,
-                 oe = Me ? ee.oA : gQ;
-               Ye[0] = ne[0] + oe[0], Ye[1] = ne[1] + oe[1] + ee.bloxd.getLifeformEyeHeight(le), Ye[2] = ne[2] + oe[2], Fe(Qe, je.dMe(le).meshOffset, ee.bloxd.getEntityHeading(Re, Me), Ye, re)
+             const bt = ht.zRt(Lt).ridingVehicleEId;
+             if (bt && !ht.TRt(Lt, ht.names.eC)) {
+               const At = ht.Ett(Lt),
+                 Ut = Rt ? At.ipt : At.position,
+                 kt = Rt ? tt.tO : jp;
+               Gt[0] = Ut[0] + kt[0], Gt[1] = Ut[1] + kt[1] + tt.bloxd.getLifeformEyeHeight(Lt), Gt[2] = Ut[2] + kt[2], Mt(pt, ht.zRt(Lt).meshOffset, tt.bloxd.getEntityHeading(bt, Rt), Gt, et)
```

#### 2425. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18957` → after: `L18848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18848) · [Before (L18957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18957)

```diff
-             (0, Ke.tickMovementInputsPrePhysics)(ee, Qe), je.aMe(le, je.names.iL) || (0, ie.tickMovementPrePhysics)(ee, Qe)
+             (0, mt.tickMovementInputsPrePhysics)(tt, pt), ht.TRt(Lt, ht.names.eC) || (0, Tt.tickMovementPrePhysics)(tt, pt)
```

#### 2426. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18961` → after: `L18852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18852) · [Before (L18961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18961)

```diff
-           } = (0, rQ.e)(Qe);
+           } = (0, kp.b)(pt);
```

#### 2427. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18963` → after: `L18854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18854) · [Before (L18963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18963)

```diff
-             ne.reset(), Ce().set(Me.TN, 0, 0, 0), Ce().set(Me.p_, 0, 0, 0), Ce().set(Me.v_, 0, 0, 0), ee.bloxd.takeHeldPlayerBodySize(le), je.cKe(le, je.names.movement), je.cKe(le, je.names.moveState);
+             Ut.reset(), Ft().set(Rt.sK, 0, 0, 0), Ft().set(Rt.N_, 0, 0, 0), Ft().set(Rt.x_, 0, 0, 0), tt.bloxd.takeHeldPlayerBodySize(Lt), ht.wmt(Lt, ht.names.movement), ht.wmt(Lt, ht.names.moveState);
```

#### 2428. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18967-L18968` → after: `L18858-L18859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18858-L18859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18858-L18859) · [Before (L18967-L18968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18967-L18968)

```diff
-                   uE: Qe,
-                   QRe: Me,
+                   dJ: pt,
+                   Ubt: Rt,
```

#### 2429. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18975-L18977` → after: `L18866-L18868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18866-L18868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18866-L18868) · [Before (L18975-L18977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18975-L18977)

```diff
-               if (je.cKe(le, ee, {
-                   uE: Qe,
-                   QRe: Me,
+               if (ht.wmt(Lt, tt, {
+                   dJ: pt,
+                   Ubt: Rt,
```

#### 2430. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18980-L18982` → after: `L18871-L18873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18871-L18873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18871-L18873) · [Before (L18980-L18982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18980-L18982)

```diff
-                 }), je.cKe(le, "animator", {
-                   uE: Qe,
-                   QRe: Me,
+                 }), ht.wmt(Lt, "animator", {
+                   dJ: pt,
+                   Ubt: Rt,
```

#### 2431. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18984` → after: `L18875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18875) · [Before (L18984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18984)

```diff
-                 }), je.aMe(le, "rigAnimation")) {
+                 }), ht.TRt(Lt, "rigAnimation")) {
```

#### 2432. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18988` → after: `L18879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18879) · [Before (L18988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18988)

```diff
-                 je.cKe(le, "rigAnimation", {
+                 ht.wmt(Lt, "rigAnimation", {
```

#### 2433. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18990` → after: `L18881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18881) · [Before (L18990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18990)

```diff
-                   uE: Qe
+                   dJ: pt
```

#### 2434. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18994-L18995` → after: `L18885-L18886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18885-L18886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18885-L18886) · [Before (L18994-L18995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18994-L18995)

```diff
-             je.cKe(le, je.names.meshAttachments)
-           })), je.KV(le, je.names.cameraShake), je.KV(le, "forcedCameraTransition"),
+             ht.wmt(Lt, ht.names.meshAttachments)
+           })), ht.Y5(Lt, ht.names.cameraShake), ht.Y5(Lt, "forcedCameraTransition"),
```

#### 2435. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18997-L18999` → after: `L18888-L18890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18888-L18890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18888-L18890) · [Before (L18997-L18999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L18997-L18999)

```diff
-               const Qe = ee.TE;
-               ye.e.subscribe("useInventory", (je => {
-                 if (!0 === je && !ee.qL.xMe(Qe)) {
+               const pt = tt.LJ;
+               nt.d.subscribe("useInventory", (ht => {
+                 if (!0 === ht && !tt.fC.JRt(pt)) {
```

#### 2436. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19001-L19002` → after: `L18892-L18893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18892-L18893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18892-L18893) · [Before (L19001-L19002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19001-L19002)

```diff
-                     const le = ee.qL.OMe(Qe);
-                     Ie.i.iK("updatedInventory", le.getItems())
+                     const Lt = tt.fC.ERt(pt);
+                     vt.m.bm("updatedInventory", Lt.getItems())
```

#### 2437. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19004` → after: `L18895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18895) · [Before (L19004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19004)

```diff
-                   ee.qL.KV(Qe, ee.qL.names.inventory, {
+                   tt.fC.Y5(pt, tt.fC.names.inventory, {
```

#### 2438. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19007-L19012` → after: `L18898-L18903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18898-L18903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18898-L18903) · [Before (L19007-L19012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19007-L19012)

```diff
-                   }), ee.qL.XMe(ee.TE).inCreative = ee.pG.creative, Ie.i.iK("playerInventoryComponentChanged")
-                 }!1 === je && ee.qL.xMe(Qe) && (ee.qL.cV(Qe, ee.qL.names.inventory), Ie.i.iK("playerInventoryComponentChanged"))
-               })), ye.e.subscribe("creative", (je => {
-                 ee.qL.aMe(Qe, "inventory") && (ee.qL.XMe(ee.TE).inCreative = je)
-               })), Ie.i.subscribe("leaveGame", (() => {
-                 ee.qL.xMe(Qe) && ee.qL.cV(Qe, ee.qL.names.inventory)
+                   }), tt.fC.SRt(tt.LJ).inCreative = tt.uB.creative, vt.m.bm("playerInventoryComponentChanged")
+                 }!1 === ht && tt.fC.JRt(pt) && (tt.fC.B5(pt, tt.fC.names.inventory), vt.m.bm("playerInventoryComponentChanged"))
+               })), nt.d.subscribe("creative", (ht => {
+                 tt.fC.TRt(pt, "inventory") && (tt.fC.SRt(tt.LJ).inCreative = ht)
+               })), vt.m.subscribe("leaveGame", (() => {
+                 tt.fC.JRt(pt) && tt.fC.B5(pt, tt.fC.names.inventory)
```

#### 2439. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19020` → after: `L18911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18911) · [Before (L19020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19020)

```diff
-               qL: le
+               fC: Lt
```

#### 2440. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19022` → after: `L18913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18913) · [Before (L19022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19022)

```diff
-           ye.e.subscribe("numClosestPlayersVisible", (je => {
+           nt.d.subscribe("numClosestPlayersVisible", (ht => {
```

#### 2441. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19025-L19026` → after: `L18916-L18917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18916-L18917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18916-L18917) · [Before (L19025-L19026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19025-L19026)

```diff
-               const Qe = ee.qL.rV("genericLifeformState");
-               for (const ee of Qe) ee.meshEnabledCombinator.removeBoolean("closestVisibleX"), le.getState(ee.oV, le.names.sK).enabledCombinator.removeBoolean("closestVisibleX")
+               const pt = tt.fC.o5("genericLifeformState");
+               for (const tt of pt) tt.meshEnabledCombinator.removeBoolean("closestVisibleX"), Lt.getState(tt.I5, Lt.names.Fm).enabledCombinator.removeBoolean("closestVisibleX")
```

#### 2442. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19037` → after: `L18928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18928) · [Before (L19037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19037)

```diff
-             const ne = le.nG(ee.TE);
+             const Ut = Lt.EY(tt.LJ);
```

#### 2443. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19039` → after: `L18930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18930) · [Before (L19039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19039)

```diff
-             const Ye = le.rV("genericLifeformState");
+             const Gt = Lt.o5("genericLifeformState");
```

#### 2444. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19041` → after: `L18932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18932) · [Before (L19041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19041)

```diff
-             je.length = Ye.length, je.sort(((ee, Qe) => Ce().gR(le.nG(ee.oV), ne) - Ce().gR(le.nG(Qe.oV), ne)));
+             ht.length = Gt.length, ht.sort(((tt, pt) => Ft().ub(Lt.EY(tt.I5), Ut) - Ft().ub(Lt.EY(pt.I5), Ut)));
```

#### 2445. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19043` → after: `L18934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18934) · [Before (L19043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19043)

```diff
-             for (const Me of je) Me.oV !== ee.TE && (re < Qe ? (Me.meshEnabledCombinator.setBooleanType("closestVisibleX", !0), le.getState(Me.oV, le.names.sK).enabledCombinator.setBooleanType("closestVisibleX", !0), re++) : (Me.meshEnabledCombinator.setBooleanType("closestVisibl … [truncated]
+             for (const Rt of ht) Rt.I5 !== tt.LJ && (et < pt ? (Rt.meshEnabledCombinator.setBooleanType("closestVisibleX", !0), Lt.getState(Rt.I5, Lt.names.Fm).enabledCombinator.setBooleanType("closestVisibleX", !0), et++) : (Rt.meshEnabledCombinator.setBooleanType("closestVisibl … [truncated]
```

#### 2446. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19045-L19047` → after: `L18936-L18938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18936-L18938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18936-L18938) · [Before (L19045-L19047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19045-L19047)

```diff
-           ee.on("IK", (function(Qe) {
-             const je = le.nG(ee.TE),
-               ne = Ce().gR(je, Me);
+           tt.on("Pm", (function(pt) {
+             const ht = Lt.EY(tt.LJ),
+               Ut = Ft().ub(ht, Rt);
```

#### 2447. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19076-L19077` → after: `L18967-L18968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18967-L18968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18967-L18968) · [Before (L19076-L19077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19076-L19077)

```diff
-       const Re = (0, rQ.e)(ee),
-         ne = null !== (je = Re.meshMetadata.lifeformTypeForModelOverride) && void 0 !== je ? je : ee,
+       const bt = (0, kp.b)(tt),
+         Ut = null !== (ht = bt.meshMetadata.lifeformTypeForModelOverride) && void 0 !== ht ? ht : tt,
```

#### 2448. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19081` → after: `L18972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18972) · [Before (L19081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19081)

```diff
-         for (const ee of fe.c) Ye.push(Ne.g[ee][(0, Pe.d)(ee)].atlasIdx);
+         for (const tt of ft.e) Gt.push(Kt.d[tt][(0, it.d)(tt)].atlasIdx);
```

#### 2449. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19085-L19086` → after: `L18976-L18977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18976-L18977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18976-L18977) · [Before (L19085-L19086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19085-L19086)

```diff
-           je = (0, pe.c)(Qe, "default");
-         for (Ye.push(je.atlasIdx1), Ye.push(je.atlasIdx2), Ye.push(je.atlasIdx3); re * re < ce.t[Qe].length;) re *= 2
+           ht = (0, ot.e)(pt, "default");
+         for (Gt.push(ht.atlasIdx1), Gt.push(ht.atlasIdx2), Gt.push(ht.atlasIdx3); et * et < It.o[pt].length;) et *= 2
```

#### 2450. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19096` → after: `L18987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18987) · [Before (L19096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19096)

```diff
-         } = (0, rQ.e)(ee), le = (0, Je.g)() || !1, Me = null !== (Qe = je.lifeformTypeForModelOverride) && void 0 !== Qe ? Qe : ee, ae = le ? He.d.getModel(`${Me}_Model`, be.h.LIFEFORM) : null, Re = ae && !ae.notFound;
+         } = (0, kp.b)(tt), Lt = (0, Pt.g)() || !1, Rt = null !== (pt = ht.lifeformTypeForModelOverride) && void 0 !== pt ? pt : tt, At = Lt ? Zt.b.getModel(`${Rt}_Model`, Nt.d.LIFEFORM) : null, bt = At && !At.notFound;
```

#### 2451. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19099-L19102` → after: `L18990-L18993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18990-L18993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18990-L18993) · [Before (L19099-L19102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19099-L19102)

```diff
-           const ee = Re ? be.k.LIFEFORM_ATLAS : be.k.PLAYER_ASSET;
-           ne = He.d.getTexture("Player_Atlas", ee).url
-         } else ne = He.d.getTexture(`${ee}_Atlas`, be.k.LIFEFORM_ATLAS).url;
-         let Ye = Re ? ae.url : (0, ue.m)(Me, `${Me}_Model.glb`);
+           const tt = bt ? Nt.g.LIFEFORM_ATLAS : Nt.g.PLAYER_ASSET;
+           Ut = Zt.b.getTexture("Player_Atlas", tt).url
+         } else Ut = Zt.b.getTexture(`${tt}_Atlas`, Nt.g.LIFEFORM_ATLAS).url;
+         let Gt = bt ? At.url : (0, St.r)(Rt, `${Rt}_Model.glb`);
```

#### 2452. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19104` → after: `L18995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18995) · [Before (L19104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19104)

```diff
-         const re = (0, ve.d)(Me),
+         const et = (0, Qt.b)(Rt),
```

#### 2453. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19108` → after: `L18999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L18999) · [Before (L19108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19108)

```diff
-               le = (0, ue.m)(ee, `${ee}${Oe}`)
+               Lt = (0, St.r)(tt, `${tt}${Ht}`)
```

#### 2454. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19112-L19118` → after: `L19003-L19009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19003-L19009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19003-L19009) · [Before (L19112-L19118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19112-L19118)

```diff
-             const Me = (0, ke.h)(le);
-             if (!Me) return console.error(`Pre-reconstructed GLB for ${ee} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
-             const ae = (0, ke.h)(Qe);
-             if (!ae) return console.error(`GLB for ${ee} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
-             const Re = (0, ke.d)(Me.base64),
-               ne = (0, de.l)(je, ae.base64);
-             if ((0, de.y)(Re) !== ne) return console.error(`Stale pre-reconstructed model for ${ee} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
+             const Rt = (0, xt.m)(Lt);
+             if (!Rt) return console.error(`Pre-reconstructed GLB for ${tt} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
+             const At = (0, xt.m)(pt);
+             if (!At) return console.error(`GLB for ${tt} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
+             const bt = (0, xt.e)(Rt.base64),
+               Ut = (0, wt.k)(ht, At.base64);
+             if ((0, wt.H)(bt) !== Ut) return console.error(`Stale pre-reconstructed model for ${tt} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
```

#### 2455. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19127` → after: `L19018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19018) · [Before (L19127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19127)

```diff
-       await (0, pQ.s)(`lifeform ${ee} materials`);
+       await (0, Ip.u)(`lifeform ${tt} materials`);
```

#### 2456. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19138` → after: `L19029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19029) · [Before (L19138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19138)

```diff
-       if (!(0, se.F)(Re.getArmourMetadata)) {
+       if (!(0, yt.I)(bt.getArmourMetadata)) {
```

#### 2457. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19145` → after: `L19036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19036) · [Before (L19145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19145)

```diff
-           return (0, aQ.c)({
+           return (0, bp.e)({
```

#### 2458. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19147` → after: `L19038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19038) · [Before (L19147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19147)

```diff
-             KN: je,
+             bK: ht,
```

#### 2459. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19149` → after: `L19040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19040) · [Before (L19149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19149)

```diff
-               transparencyMode: oQ.e.MATERIAL_OPAQUE,
+               transparencyMode: mp.b.MATERIAL_OPAQUE,
```

#### 2460. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19154` → after: `L19045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19045) · [Before (L19154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19154)

```diff
-                 samplingMode: iQ.h.nearest,
+                 samplingMode: Op.g.nearest,
```

#### 2461. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19164` → after: `L19055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19055) · [Before (L19164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19164)

```diff
-               (0, AQ.p)(ee, jQ.e, {
+               (0, rp.m)(tt, Lp.e, {
```

#### 2462. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19166` → after: `L19057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19057) · [Before (L19166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19166)

```diff
-               }), (0, QQ.b)(ee, (0, Xe.i)().CK), (0, MQ.c)(ee), (0, AQ.p)(ee, lQ.f), (0, AQ.N)(ee)
+               }), (0, hp.c)(tt, (0, Vt.d)().Wm), (0, Ap.d)(tt), (0, rp.m)(tt, Rp.h), (0, rp.H)(tt)
```

#### 2463. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19170` → after: `L19061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19061) · [Before (L19170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19170)

```diff
-         }(`${ee}ArmourMaterial`, je, Qe), ge = je.textureOffsets, te = je.isArmourVisibleByDefault
+         }(`${tt}ArmourMaterial`, ht, pt), Ct = ht.textureOffsets, jt = ht.isArmourVisibleByDefault
```

#### 2464. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19172` → after: `L19063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19063) · [Before (L19172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19172)

```diff
-       const Be = (0, ve.d)(ne);
+       const lt = (0, Qt.b)(Ut);
```

#### 2465. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19174` → after: `L19065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19065) · [Before (L19174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19174)

```diff
-         const Me = await (0, RQ.h)(je, le, {}).catch((ee => (console.error(`Failed to parse pre-reconstructed model for ${Qe} - falling back to runtime reconstruction.`, ee, ...null !== ee && void 0 !== ee && ee.innerError ? [ee.innerError] : []), null)));
+         const Rt = await (0, Up.h)(ht, Lt, {}).catch((tt => (console.error(`Failed to parse pre-reconstructed model for ${pt} - falling back to runtime reconstruction.`, tt, ...null !== tt && void 0 !== tt && tt.innerError ? [tt.innerError] : []), null)));
```

#### 2466. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19176-L19178` → after: `L19067-L19069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19067-L19069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19067-L19069) · [Before (L19176-L19178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19176-L19178)

```diff
-         await (0, pQ.s)(`lifeform ${ee} model`), Me.addAllToScene();
-         const ae = (0, YQ.h)(Me, le);
-         if (!ae) return Me.dispose(), console.error(`Corrupt pre-reconstructed model for ${Qe} (no __root__) - falling back to runtime reconstruction.`), null;
+         await (0, Ip.u)(`lifeform ${tt} model`), Rt.addAllToScene();
+         const At = (0, ep.j)(Rt, Lt);
+         if (!At) return Rt.dispose(), console.error(`Corrupt pre-reconstructed model for ${pt} (no __root__) - falling back to runtime reconstruction.`), null;
```

#### 2467. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19185` → after: `L19076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19076) · [Before (L19185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19185)

```diff
-         await (0, pQ.s)(`lifeform ${ee} model`), ze = Be ? YQ.e.reconstructModel(je, Be.reconstructionSchema, Qe, Ke) : {
+         await (0, Ip.u)(`lifeform ${tt} model`), Xt = lt ? ep.g.reconstructModel(ht, lt.reconstructionSchema, pt, mt) : {
```

#### 2468. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19190-L19191` → after: `L19081-L19082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19081-L19082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19081-L19082) · [Before (L19190-L19191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19190-L19191)

```diff
-       await (0, pQ.s)(`lifeform ${ee} meshes`);
-       const Le = (0, Xe.i)(),
+       await (0, Ip.u)(`lifeform ${tt} meshes`);
+       const st = (0, Vt.d)(),
```

#### 2469. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19193` → after: `L19084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19084) · [Before (L19193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19193)

```diff
-           CK: Te
+           Wm: dt
```

#### 2470. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19195-L19196` → after: `L19086-L19087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19086-L19087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19086-L19087) · [Before (L19195-L19196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19195-L19196)

```diff
-         Ue = Te.XE,
-         qe = ae || !Te.hf;
+         Wt = dt.QJ,
+         ut = At || !dt.ff;
```

#### 2471. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19199-L19200` → after: `L19090-L19091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19090-L19091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19090-L19091) · [Before (L19199-L19200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19199-L19200)

```diff
-         const ee = (0, ue.e)(Me) ? Fe : null !== (We = null !== Ae && void 0 !== Ae && Ae.includes(Me.name) ? Ge : null) && void 0 !== We ? We : he;
-         ee && qe && (ae ? Qe.dRe(Me, !1) : Te.YV(Me)), (0, de.u)(Me) || (0, de.x)(Me, 1 / 512), Me.QV(), Me.material = ee, Me.sideOrientation = oQ.e.CounterClockWiseSideOrientation, (0, KQ.h)(Me) ? null !== we && void 0 !== we && we.includes(Me.name) && (Me.noSunShadowVertices =  … [truncated]
+         const tt = (0, St.j)(Rt) ? Mt : null !== (gt = null !== Ot && void 0 !== Ot && Ot.includes(Rt.name) ? Dt : null) && void 0 !== gt ? gt : Bt;
+         tt && ut && (At ? pt.LUt(Rt, !1) : dt.HJ(Rt)), (0, wt.s)(Rt) || (0, wt.D)(Rt, 1 / 512), Rt.WJ(), Rt.material = tt, Rt.sideOrientation = mp.b.CounterClockWiseSideOrientation, (0, Tp.h)(Rt) ? null !== rt && void 0 !== rt && rt.includes(Rt.name) && (Rt.noSunShadowVertices =  … [truncated]
```

#### 2472. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19203` → after: `L19094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19094) · [Before (L19203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19203)

```diff
-         ((0, KQ.h)(Me) ? !Me.material : !Me.yE().meshes.includes(Me)) && 0 === Me.getChildMeshes().length && Me.sG(!1)
+         ((0, Tp.h)(Rt) ? !Rt.material : !Rt.bJ().meshes.includes(Rt)) && 0 === Rt.getChildMeshes().length && Rt.RD(!1)
```

#### 2473. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19209` → after: `L19100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19100) · [Before (L19209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19209)

```diff
-           "ArmLeftMesh" === fe.name && fe.translate(Me.Qf.LeftReadOnly, ee), "ArmRightMesh" === fe.name && fe.translate(Me.Qf.RightReadOnly, ee), "HeadMesh" === fe.name && fe.translate(Me.Qf.DownReadOnly, ee), "LegLeftMesh" === fe.name && fe.translate(Me.Qf.UpReadOnly, ee), "LegR … [truncated]
+           "ArmLeftMesh" === ft.name && ft.translate(Rt.ar.LeftReadOnly, tt), "ArmRightMesh" === ft.name && ft.translate(Rt.ar.RightReadOnly, tt), "HeadMesh" === ft.name && ft.translate(Rt.ar.DownReadOnly, tt), "LegLeftMesh" === ft.name && ft.translate(Rt.ar.UpReadOnly, tt), "LegR … [truncated]
```

#### 2474. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19216` → after: `L19107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19107) · [Before (L19216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19216)

```diff
-         for (const Me of Ie) Me.material && Te.YV(Me);
+         for (const Rt of vt) Rt.material && dt.HJ(Rt);
```

#### 2475. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19218` → after: `L19109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19109) · [Before (L19218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19218)

```diff
-         const ee = (0, ue.m)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
+         const tt = (0, St.r)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
```

#### 2476. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19225-L19227` → after: `L19116-L19118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19116-L19118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19116-L19118) · [Before (L19225-L19227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19225-L19227)

```diff
-           } = Qe.wZ();
-           if (Me.Qf.DistanceSquared(ee.minimum, ee.maximum)) {
-             (0, de.u)(Qe) || (0, de.x)(Qe, 1 / 128), Qe.name = "Cape", Qe.JK = Qe.JK.scale(.12), Qe.AN = !1, Ce = Qe;
+           } = pt.I6();
+           if (Rt.ar.DistanceSquared(tt.minimum, tt.maximum)) {
+             (0, wt.s)(pt) || (0, wt.D)(pt, 1 / 128), pt.name = "Cape", pt.sm = pt.sm.scale(.12), pt.GK = !1, Ft = pt;
```

#### 2477. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19234` → after: `L19125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19125) · [Before (L19234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19234)

```diff
-           KN: Qe,
+           bK: pt,
```

#### 2478. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19240` → after: `L19131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19131) · [Before (L19240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19240)

```diff
-           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (le = Re.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== le ? le : {}).map((Qe => {
+           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (Lt = bt.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== Lt ? Lt : {}).map((pt => {
```

#### 2479. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19243` → after: `L19134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19134) · [Before (L19243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19243)

```diff
-               numTexturesInAtlas: "default" === le.numTexturesInAtlas ? "Player" === ne ? re : ce.t[ee].length : le.numTexturesInAtlas
+               numTexturesInAtlas: "default" === Lt.numTexturesInAtlas ? "Player" === Ut ? et : It.o[tt].length : Lt.numTexturesInAtlas
```

#### 2480. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19247` → after: `L19138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19138) · [Before (L19247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19247)

```diff
-         Ee = ae ? `${ee}Preview` : ee;
+         zt = At ? `${tt}Preview` : tt;
```

#### 2481. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19273` → after: `L19164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19164) · [Before (L19273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19273)

```diff
-       }), Ue.setPickableForType(Ee, !ae), Ue.setCullableForType(Ee, !ae), (0, nQ.p)(ye), {
+       }), Wt.setPickableForType(zt, !At), Wt.setCullableForType(zt, !At), (0, Gp.o)(nt), {
```

#### 2482. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19281-L19283` → after: `L19172-L19174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19172-L19174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19172-L19174) · [Before (L19281-L19283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19281-L19283)

```diff
-       return (0, aQ.c)({
-         name: `${ee}SpriteSheet${ae?"":"WithVisibleBackFaces"}`,
-         KN: Qe,
+       return (0, bp.e)({
+         name: `${tt}SpriteSheet${At?"":"WithVisibleBackFaces"}`,
+         bK: pt,
```

#### 2483. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19291` → after: `L19182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19182) · [Before (L19291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19291)

```diff
-             samplingMode: iQ.h.nearest
+             samplingMode: Op.g.nearest
```

#### 2484. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19302` → after: `L19193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19193) · [Before (L19302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19302)

```diff
-           (0, De.c)(ee, le, le, Me), (0, AQ.p)(ee, eQ.d), (0, QQ.b)(ee, (0, Xe.i)().CK), (0, MQ.c)(ee), (0, AQ.N)(ee)
+           (0, tp.d)(tt, Lt, Lt, Rt), (0, rp.m)(tt, pp.b), (0, hp.c)(tt, (0, Vt.d)().Wm), (0, Ap.d)(tt), (0, rp.H)(tt)
```

#### 2485. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19312-L19314` → after: `L19203-L19205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19203-L19205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19203-L19205) · [Before (L19312-L19314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19312-L19314)

```diff
-       const ae = (0, Xe.i)().CK.XE,
-         Re = Me ? `${ee}Preview` : ee;
-       if (!ae.hasType(Re)) throw new Error(`Thin instance manager not set up for ${ee}`);
+       const At = (0, Vt.d)().Wm.QJ,
+         bt = Rt ? `${tt}Preview` : tt;
+       if (!At.hasType(bt)) throw new Error(`Thin instance manager not set up for ${tt}`);
```

#### 2486. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19316` → after: `L19207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19207) · [Before (L19316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19316)

```diff
-       je && ae.sG(ne, !0);
+       ht && At.RD(Ut, !0);
```

#### 2487. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19320` → after: `L19211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19211) · [Before (L19320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19320)

```diff
-       return ae.setGroupEnabled(ne, "armour", Ye), Ye && ae.setGroup(ne, "armour", "aArmourTint", 1, 1, 1, 0), cQ[ee].meshApi.updateMeshOverlayColour(ne, new le.e(0, 0, 0, 0)), cQ[ee].meshApi.updateMeshLightLevels(ne, wQ.b), ae.getScale(ne).scaleInPlace(Qe), ae.setDirty(ne, 0), n … [truncated]
+       return At.setGroupEnabled(Ut, "armour", Gt), Gt && At.setGroup(Ut, "armour", "aArmourTint", 1, 1, 1, 0), Qp[tt].meshApi.updateMeshOverlayColour(Ut, new Lt.d(0, 0, 0, 0)), Qp[tt].meshApi.updateMeshLightLevels(Ut, fp.e), At.getScale(Ut).scaleInPlace(pt), At.setDirty(Ut, 0), U … [truncated]
```

#### 2488. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19327` → after: `L19218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19218) · [Before (L19327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19327)

```diff
-         qL: ve
+         fC: Qt
```

#### 2489. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19330` → after: `L19221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19221) · [Before (L19330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19330)

```diff
-       } = (0, rQ.e)(ee), he = Qe.CK.XE, Ge = FQ(ee), Fe = he.wRe(Ge, 0);
+       } = (0, kp.b)(tt), Bt = pt.Wm.QJ, Dt = Cp(tt), Mt = Bt.Bbt(Dt, 0);
```

#### 2490. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19332` → after: `L19223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19223) · [Before (L19332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19332)

```diff
-       "humanoidMesh" === Se.type ? (ge = te.o, Ue = te.m) : (ge = te.i, Ue = te.f), ve.KV(je, ve.names.moveState), ve.KV(je, "genericLifeformState"), ve.KV(je, "genericLifeform", {
+       "humanoidMesh" === Yt.type ? (Ct = jt.t, Wt = jt.p) : (Ct = jt.h, Wt = jt.f), Qt.Y5(ht, Qt.names.moveState), Qt.Y5(ht, "genericLifeformState"), Qt.Y5(ht, "genericLifeform", {
```

#### 2491. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19334-L19336` → after: `L19225-L19227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19225-L19227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19225-L19227) · [Before (L19334-L19336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19334-L19336)

```diff
-           uE: Ge,
-           QRe: Fe
-         }), ve.KV(je, "YL"), ve.KV(je, "meshRotation", {
+           dJ: Dt,
+           Ubt: Mt
+         }), Qt.Y5(ht, "bC"), Qt.Y5(ht, "meshRotation", {
```

#### 2492. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19342` → after: `L19233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19233) · [Before (L19342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19342)

```diff
-           modelYRotationOffset: null !== (Me = Se.modelYRotationOffset) && void 0 !== Me ? Me : 0
+           modelYRotationOffset: null !== (Rt = Yt.modelYRotationOffset) && void 0 !== Rt ? Rt : 0
```

#### 2493. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19345` → after: `L19236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19236) · [Before (L19345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19345)

```diff
-           const je = ee.qL.iae(Qe),
+           const ht = tt.fC.KAt(pt),
```

#### 2494. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19347` → after: `L19238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19238) · [Before (L19347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19347)

```diff
-             Me = ee.pG.showPlayersInUnloadedChunks || !1;
+             Rt = tt.uB.showPlayersInUnloadedChunks || !1;
```

#### 2495. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19351` → after: `L19242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19242) · [Before (L19351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19351)

```diff
-           ee.qL.KV(Qe, "inLoadedChunk", {
+           tt.fC.Y5(pt, "inLoadedChunk", {
```

#### 2496. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19353` → after: `L19244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19244) · [Before (L19353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19353)

```diff
-               ae = Me, Re || (le.setBooleanType("inLoadedChunk", Me), Qe !== ee.TE && (je.isLifeformMeshEnabled = Me))
+               At = Rt, bt || (Lt.setBooleanType("inLoadedChunk", Rt), pt !== tt.LJ && (ht.isLifeformMeshEnabled = Rt))
```

#### 2497. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19356-L19357` → after: `L19247-L19248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19247-L19248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19247-L19248) · [Before (L19356-L19357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19356-L19357)

```diff
-           const ne = ye.e.subscribe("showPlayersInUnloadedChunks", (Me => {
-               Re = Me, Re ? (le.setBooleanType("inLoadedChunk", !0), je.isLifeformMeshEnabled = !0) : (le.setBooleanType("inLoadedChunk", ae), Qe !== ee.TE && (je.isLifeformMeshEnabled = ae))
+           const Ut = nt.d.subscribe("showPlayersInUnloadedChunks", (Rt => {
+               bt = Rt, bt ? (Lt.setBooleanType("inLoadedChunk", !0), ht.isLifeformMeshEnabled = !0) : (Lt.setBooleanType("inLoadedChunk", At), pt !== tt.LJ && (ht.isLifeformMeshEnabled = At))
```

#### 2498. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19359-L19360` → after: `L19250-L19251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19250-L19251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19250-L19251) · [Before (L19359-L19360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19359-L19360)

```diff
-             Ye = Ie.i.subscribe(`lifeformDisposed|${Qe}`, (() => {
-               ne(), Ie.i.unsubscribe(Ye)
+             Gt = vt.m.subscribe(`lifeformDisposed|${pt}`, (() => {
+               Ut(), vt.m.unsubscribe(Gt)
```

#### 2499. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19362-L19364` → after: `L19253-L19255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19253-L19255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19253-L19255) · [Before (L19362-L19364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19362-L19364)

```diff
-         }(Qe, je), ve.KV(je, "updateWalkingState", {
-           uE: Ge,
-           QRe: Fe,
+         }(pt, ht), Qt.Y5(ht, "updateWalkingState", {
+           dJ: Dt,
+           Ubt: Mt,
```

#### 2500. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19366-L19375` → after: `L19257-L19266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19257-L19266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19257-L19266) · [Before (L19366-L19375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19366-L19375)

```diff
-         }), ve.KV(je, ve.names[Se.type], {
-           uE: Ge,
-           QRe: Fe,
-           heldItemPositionParams: null !== (ae = Se.heldItemPositionParams) && void 0 !== ae ? ae : {},
-           maxWalkingAngleOverride: null !== (Ke = Se.walkingLegSwingAngle) && void 0 !== Ke ? Ke : null
-         }), ve.KV(je, "animator", {
-           uE: Ge,
-           QRe: Fe,
-           modelLifeformType: null !== (ie = Se.lifeformTypeForModelOverride) && void 0 !== ie ? ie : ee
-         }), mQ.e.hasAnimation(ee) && ve.KV(je, "rigAnimation", {
+         }), Qt.Y5(ht, Qt.names[Yt.type], {
+           dJ: Dt,
+           Ubt: Mt,
+           heldItemPositionParams: null !== (At = Yt.heldItemPositionParams) && void 0 !== At ? At : {},
+           maxWalkingAngleOverride: null !== (mt = Yt.walkingLegSwingAngle) && void 0 !== mt ? mt : null
+         }), Qt.Y5(ht, "animator", {
+           dJ: Dt,
+           Ubt: Mt,
+           modelLifeformType: null !== (Tt = Yt.lifeformTypeForModelOverride) && void 0 !== Tt ? Tt : tt
+         }), op.g.hasAnimation(tt) && Qt.Y5(ht, "rigAnimation", {
```

#### 2501. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19377` → after: `L19268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19268) · [Before (L19377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19377)

```diff
-           uE: Ge
+           dJ: Dt
```

#### 2502. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19381-L19382` → after: `L19272-L19273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19272-L19273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19272-L19273) · [Before (L19381-L19382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19381-L19382)

```diff
-             qL: le
-           } = Qe, Me = (0, rQ.e)(ee), ae = le.iae(je), Ye = le.getState(je, le.names.sK);
+             fC: Lt
+           } = pt, Rt = (0, kp.b)(tt), At = Lt.KAt(ht), Gt = Lt.getState(ht, Lt.names.Fm);
```

#### 2503. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19385` → after: `L19276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19276) · [Before (L19385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19385)

```diff
-               ae.meshEnabledCombinator.setBooleanType(ee, Qe), le.getState(je, le.names.sK).enabledCombinator.setBooleanType(ee, Qe)
+               At.meshEnabledCombinator.setBooleanType(tt, pt), Lt.getState(ht, Lt.names.Fm).enabledCombinator.setBooleanType(tt, pt)
```

#### 2504. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19388` → after: `L19279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19279) · [Before (L19388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19388)

```diff
-               const ae = le.getState((0, Re.c)(je), Me.meshMetadata.type);
+               const At = Lt.getState((0, bt.b)(ht), Rt.meshMetadata.type);
```

#### 2505. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19390` → after: `L19281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19281) · [Before (L19390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19390)

```diff
-                 Qe.CK.XE.setVisibility(ae.uE, ee)
+                 pt.Wm.QJ.setVisibility(At.dJ, tt)
```

#### 2506. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19392` → after: `L19283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19283) · [Before (L19392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19392)

```diff
-               const ne = (0, Xe.e)().getFollowingEntities(je);
+               const Ut = (0, Vt.b)().getFollowingEntities(ht);
```

#### 2507. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19394` → after: `L19285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19285) · [Before (L19394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19394)

```diff
-                 const Me = le.WMe(je);
+                 const Rt = Lt.NRt(ht);
```

#### 2508. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19397` → after: `L19288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19288) · [Before (L19397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19397)

```diff
-                     uE: je
+                     dJ: ht
```

#### 2509. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19400-L19401` → after: `L19291-L19292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19291-L19292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19291-L19292) · [Before (L19400-L19401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19400-L19401)

```diff
-                     Qe.CK.XE.sG(je, ee)
-                   } else Me.mesh.name !== Te.c.SKYBOX && (Me.mesh.isVisible = ee)
+                     pt.Wm.QJ.RD(ht, tt)
+                   } else Rt.mesh.name !== dt.e.SKYBOX && (Rt.mesh.isVisible = tt)
```

#### 2510. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19404` → after: `L19295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19295) · [Before (L19404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19404)

```diff
-               le.getState(je, le.names.sK).enabledCombinator.setBooleanType("visible", ee)
+               Lt.getState(ht, Lt.names.Fm).enabledCombinator.setBooleanType("visible", tt)
```

#### 2511. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19408` → after: `L19299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19299) · [Before (L19408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19408)

```diff
-                 Ye = Qe.qL.getState((0, Re.c)(je), Me.meshMetadata.type);
+                 Gt = pt.fC.getState((0, bt.b)(ht), Rt.meshMetadata.type);
```

#### 2512. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19410` → after: `L19301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19301) · [Before (L19410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19410)

```diff
-               const re = (0, Xe.i)().CK.XE,
+               const et = (0, Vt.d)().Wm.QJ,
```

#### 2513. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19412` → after: `L19303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19303) · [Before (L19412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19412)

```diff
-                   uE: oe
+                   dJ: kt
```

#### 2514. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19415` → after: `L19306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19306) · [Before (L19415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19415)

```diff
-               const Ke = Qe.qL.getState((0, Re.c)(je), "animator"),
+               const mt = pt.fC.getState((0, bt.b)(ht), "animator"),
```

#### 2515. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19417` → after: `L19308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19308) · [Before (L19417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19417)

```diff
-                 we = ie ? Ae.l : re.getNodeNames(oe);
+                 rt = Tt ? Ot.k : et.getNodeNames(kt);
```

#### 2516. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19422` → after: `L19313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19313) · [Before (L19422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19422)

```diff
-                   je = null !== (fe = ae[ee]) && void 0 !== fe ? fe : [1, 1, 1];
+                   ht = null !== (ft = At[tt]) && void 0 !== ft ? ft : [1, 1, 1];
```

#### 2517. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19426` → after: `L19317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19317) · [Before (L19426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19426)

```diff
-             ie = Qe.DN[Qe.TE][je];
+             Tt = pt.ti[pt.LJ][ht];
```

#### 2518. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19428` → after: `L19319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19319) · [Before (L19428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19428)

```diff
-           const we = Ie.i.subscribe(`otherEntitySettingsClientifiedEId|${je}|_isAlive`, (ee => {
+           const rt = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|_isAlive`, (tt => {
```

#### 2519. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19431` → after: `L19322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19322) · [Before (L19431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19431)

```diff
-             fe = Ie.i.subscribe(`otherEntitySettingsClientifiedEId|${je}|canSee`, (ee => {
+             ft = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|canSee`, (tt => {
```

#### 2520. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19434` → after: `L19325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19325) · [Before (L19434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19434)

```diff
-             Ne = Ie.i.subscribe(`otherEntitySettingsClientifiedEId|${je}|_invisibleEffect`, (ee => {
+             Kt = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|_invisibleEffect`, (tt => {
```

#### 2521. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19437` → after: `L19328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19328) · [Before (L19437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19437)

```diff
-             Pe = Ie.i.subscribe(`otherEntitySettingsClientifiedEId|${je}|meshScaling`, (ee => {
+             it = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|meshScaling`, (tt => {
```

#### 2522. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19441` → after: `L19332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19332) · [Before (L19441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19441)

```diff
-           if (je === Qe.TE) {
+           if (ht === pt.LJ) {
```

#### 2523. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19445-L19446` → after: `L19336-L19337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19336-L19337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19336-L19337) · [Before (L19445-L19446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19445-L19446)

```diff
-             me = Ie.i.subscribe(`otherEntitySettingsClientifiedEId|${Qe.TE}|_isAlive`, (je => {
-               const le = Qe.qL.k_(Qe.TE);
+             qt = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${pt.LJ}|_isAlive`, (ht => {
+               const Lt = pt.fC.btt(pt.LJ);
```

#### 2524. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19450` → after: `L19341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19341) · [Before (L19450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19450)

```diff
-               } else ee.gravityMultiplier = le.gravityMultiplier, le.gravityMultiplier = 0, le.TN[0] = 0, le.TN[1] = 0, le.TN[2] = 0, le.p_[0] = 0, le.p_[1] = 0, le.p_[2] = 0, le.v_[0] = 0, le.v_[1] = 0, le.v_[2] = 0
+               } else tt.gravityMultiplier = Lt.gravityMultiplier, Lt.gravityMultiplier = 0, Lt.sK[0] = 0, Lt.sK[1] = 0, Lt.sK[2] = 0, Lt.N_[0] = 0, Lt.N_[1] = 0, Lt.N_[2] = 0, Lt.x_[0] = 0, Lt.x_[1] = 0, Lt.x_[2] = 0
```

#### 2525. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19453-L19454` → after: `L19344-L19345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19344-L19345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19344-L19345) · [Before (L19453-L19454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19453-L19454)

```diff
-           const pe = Ie.i.subscribe(`lifeformDisposed|${je}`, (() => {
-             Ie.i.unsubscribe(we), Ie.i.unsubscribe(fe), Ie.i.unsubscribe(Ne), Ie.i.unsubscribe(Pe), Ie.i.unsubscribe(me), Ie.i.unsubscribe(pe)
+           const ot = vt.m.subscribe(`lifeformDisposed|${ht}`, (() => {
+             vt.m.unsubscribe(rt), vt.m.unsubscribe(ft), vt.m.unsubscribe(Kt), vt.m.unsubscribe(it), vt.m.unsubscribe(qt), vt.m.unsubscribe(ot)
```

#### 2526. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19456-L19457` → after: `L19347-L19348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19347-L19348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19347-L19348) · [Before (L19456-L19457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19456-L19457)

```diff
-         }(ee, Qe, je), ve.KV(je, ve.names.mesh, {
-           Voe: "humanoidMesh" === Se.type ? ee => {
+         }(tt, pt, ht), Qt.Y5(ht, Qt.names.mesh, {
+           Kmt: "humanoidMesh" === Yt.type ? tt => {
```

#### 2527. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19459` → after: `L19350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19350) · [Before (L19459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19459)

```diff
-             const Me = ve.dMe(je),
+             const Rt = Qt.zRt(ht),
```

#### 2528. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19463` → after: `L19354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19354) · [Before (L19463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19463)

```diff
-               Re = null !== (le = Me.ridingVehicleEId) && void 0 !== le ? le : null;
+               bt = null !== (Lt = Rt.ridingVehicleEId) && void 0 !== Lt ? Lt : null;
```

#### 2529. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19466-L19467` → after: `L19357-L19358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19357-L19358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19357-L19358) · [Before (L19466-L19467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19466-L19467)

```diff
-               const le = Qe.bloxd.getEntityHeading(null !== Re && void 0 !== Re ? Re : je, !0);
-               Ce().GA(ee, ae, Ce().ZERO, le)
+               const Lt = pt.bloxd.getEntityHeading(null !== bt && void 0 !== bt ? bt : ht, !0);
+               Ft().qK(tt, At, Ft().ZERO, Lt)
```

#### 2530. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19471-L19472` → after: `L19362-L19363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19362-L19363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19362-L19363) · [Before (L19471-L19472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19471-L19472)

```diff
-           uE: Ge,
-           QRe: Fe,
+           dJ: Dt,
+           Ubt: Mt,
```

#### 2531. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19474-L19478` → after: `L19365-L19369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19365-L19369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19365-L19369) · [Before (L19474-L19478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19474-L19478)

```diff
-           AN: !1,
-           Zoe: !1
-         }), ve.KV(je, ve.names.cape);
-       const qe = (0, oe.c)(Qe).getFloating((0, Re.c)(je));
-       ve.KV(je, "floating", qe ? {
+           GK: !1,
+           qmt: !1
+         }), Qt.Y5(ht, Qt.names.cape);
+       const ut = (0, kt.d)(pt).getFloating((0, bt.b)(ht));
+       Qt.Y5(ht, "floating", ut ? {
```

#### 2532. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19480` → after: `L19371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19371) · [Before (L19480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19480)

```diff
-         GQ: qe.GQ
+         Gp: ut.Gp
```

#### 2533. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19482-L19484` → after: `L19373-L19375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19373-L19375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19373-L19375) · [Before (L19482-L19484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19482-L19484)

```diff
-       const Je = ve.iae(je).meshEnabledCombinator.getTotalBooleanVal();
-       if (he.sG(Ge, Je), he.setEntityId(Ge, je), he.setPickable(Ge, (0, PQ.h)(je)), CQ(ee)) {
-         ve.KV(je, ve.names.meshAttachments);
+       const Pt = Qt.KAt(ht).meshEnabledCombinator.getTotalBooleanVal();
+       if (Bt.RD(Dt, Pt), Bt.setEntityId(Dt, ht), Bt.setPickable(Dt, (0, qp.g)(ht)), vp(tt)) {
+         Qt.Y5(ht, Qt.names.meshAttachments);
```

#### 2534. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19492` → after: `L19383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19383) · [Before (L19492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19492)

```diff
-       if ((0, re.k)(Qe, (0, Re.c)(je)), "Player" === ee) {
+       if ((0, et.h)(pt, (0, bt.b)(ht)), "Player" === tt) {
```

#### 2535. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19494-L19495` → after: `L19385-L19386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19385-L19386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19385-L19386) · [Before (L19494-L19495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19494-L19495)

```diff
-         if (Ye.c[je]) {
-           const Qe = (0, Re.c)(je),
+         if (Gt.b[ht]) {
+           const pt = (0, bt.b)(ht),
```

#### 2536. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19497` → after: `L19388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19388) · [Before (L19497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19497)

```diff
-           for (const ee of Be.v) Ye.c[je][ee] && le.updatePlayerCosmetic(Qe, Ge, ee, Ye.c[je][ee])
+           for (const tt of lt.y) Gt.b[ht][tt] && Lt.updatePlayerCosmetic(pt, Dt, tt, Gt.b[ht][tt])
```

#### 2537. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19499-L19500` → after: `L19390-L19391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19390-L19391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19390-L19391) · [Before (L19499-L19500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19499-L19500)

```diff
-         je === Qe.TE || null !== (We = (0, Xe.e)().client) && void 0 !== We && We.isReplayMode() || (ve.KV(je, "proximityHide"), Ie.i.iK(`otherPlayerTeleported|${je}`, {
-           pos: Qe.qL.nG(je)
+         ht === pt.LJ || null !== (gt = (0, Vt.b)().client) && void 0 !== gt && gt.isReplayMode() || (Qt.Y5(ht, "proximityHide"), vt.m.bm(`otherPlayerTeleported|${ht}`, {
+           pos: pt.fC.EY(ht)
```

#### 2538. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19503-L19504` → after: `L19394-L19395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19394-L19395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19394-L19395) · [Before (L19503-L19504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19503-L19504)

```diff
-       ve.getState(je, ve.names.sK).size = ze.e, ve.KV(je, "proximityFade", {
-         serverOpacity: null !== (we = null === (fe = Qe.DN[Qe.TE][je]) || void 0 === fe ? void 0 : fe.opacity) && void 0 !== we ? we : 1
+       Qt.getState(ht, Qt.names.Fm).size = Xt.d, Qt.Y5(ht, "proximityFade", {
+         serverOpacity: null !== (rt = null === (ft = pt.ti[pt.LJ][ht]) || void 0 === ft ? void 0 : ft.opacity) && void 0 !== rt ? rt : 1
```

#### 2539. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19507-L19508` → after: `L19398-L19399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19398-L19399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19398-L19399) · [Before (L19507-L19508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19507-L19508)

```diff
-       je === Qe.TE && (He = Qe.Ix, Ie.i.subscribe("initInfoReceived", (() => {
-         He = Qe.Ix
+       ht === pt.LJ && (Zt = pt.fS, vt.m.subscribe("initInfoReceived", (() => {
+         Zt = pt.fS
```

#### 2540. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19510-L19512` → after: `L19401-L19403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19401-L19403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19401-L19403) · [Before (L19510-L19512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19510-L19512)

```diff
-       const se = (0, Xe.e)().iQe(je);
-       LQ[(0, Re.c)(je)] = se, Ze(Qe, je, ee, se);
-       const be = Ie.i.subscribe("otherEntitySettings|opacity", (ee => {
+       const yt = (0, Vt.b)().Ipt(ht);
+       dp[(0, bt.b)(ht)] = yt, Jt(pt, ht, tt, yt);
+       const Nt = vt.m.subscribe("otherEntitySettings|opacity", (tt => {
```

#### 2541. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19518` → after: `L19409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19409) · [Before (L19518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19518)

```diff
-           const ae = Qe.qL.pae(je);
+           const At = pt.fC.BAt(ht);
```

#### 2542. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19521` → after: `L19412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19412) · [Before (L19521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19521)

```diff
-         de = Ie.i.subscribe(`otherEntitySettingsClientifiedEId|${je}|_invincible`, (ee => {
+         wt = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|_invincible`, (tt => {
```

#### 2543. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19526` → after: `L19417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19417) · [Before (L19526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19526)

```diff
-         !ee && ve.aMe(je, "flashingMeshOverlay") && ve.cV(je, "flashingMeshOverlay"), ee && !ve.aMe(je, "flashingMeshOverlay") && ve.KV(je, "flashingMeshOverlay")
+         !tt && Qt.TRt(ht, "flashingMeshOverlay") && Qt.B5(ht, "flashingMeshOverlay"), tt && !Qt.TRt(ht, "flashingMeshOverlay") && Qt.Y5(ht, "flashingMeshOverlay")
```

#### 2544. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19528-L19529` → after: `L19419-L19420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19419-L19420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19419-L19420) · [Before (L19528-L19529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19528-L19529)

```diff
-       ke(null === (Ne = Qe.DN[Qe.TE][je]) || void 0 === Ne ? void 0 : Ne._invincible);
-       const Oe = Ie.i.subscribe(`otherEntitySettingsClientifiedEId|${je}|zIndex`, (ee => {
+       xt(null === (Kt = pt.ti[pt.LJ][ht]) || void 0 === Kt ? void 0 : Kt._invincible);
+       const Ht = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|zIndex`, (tt => {
```

#### 2545. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19532-L19533` → after: `L19423-L19424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19423-L19424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19423-L19424) · [Before (L19532-L19533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19532-L19533)

```diff
-       he.setRenderingGroupId(Ge, null !== (Pe = null === (me = Qe.DN[Qe.TE][je]) || void 0 === me ? void 0 : me.zIndex) && void 0 !== Pe ? Pe : 0);
-       const xe = Ie.i.subscribe(`otherEntitySettingsClientifiedEId|${je}|overlayColour`, (ee => {
+       Bt.setRenderingGroupId(Dt, null !== (it = null === (qt = pt.ti[pt.LJ][ht]) || void 0 === qt ? void 0 : qt.zIndex) && void 0 !== it ? it : 0);
+       const ct = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|overlayColour`, (tt => {
```

#### 2546. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19540-L19541` → after: `L19431-L19432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19431-L19432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19431-L19432) · [Before (L19540-L19541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19540-L19541)

```diff
-           const Qe = (0, Le.W)(ee);
-           Me = new le.e(Qe[0] / 255, Qe[1] / 255, Qe[2] / 255, .5)
+           const pt = (0, st.V)(tt);
+           Rt = new Lt.d(pt[0] / 255, pt[1] / 255, pt[2] / 255, .5)
```

#### 2547. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19543` → after: `L19434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19434) · [Before (L19543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19543)

```diff
-         Qe.qL.nae(je).overlayColourOverride = Me
+         pt.fC.mAt(ht).overlayColourOverride = Rt
```

#### 2548. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19545-L19547` → after: `L19436-L19438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19436-L19438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19436-L19438) · [Before (L19545-L19547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19545-L19547)

```diff
-       Ee(null !== (pe = null === (ce = Qe.DN[Qe.TE][je]) || void 0 === ce ? void 0 : ce.overlayColour) && void 0 !== pe ? pe : null);
-       const ue = Ie.i.subscribe(`entityScale|${je}`, (le => {
-         LQ[(0, Re.c)(je)] = le, Ze(Qe, je, ee, le)
+       zt(null !== (ot = null === (It = pt.ti[pt.LJ][ht]) || void 0 === It ? void 0 : It.overlayColour) && void 0 !== ot ? ot : null);
+       const St = vt.m.subscribe(`entityScale|${ht}`, (Lt => {
+         dp[(0, bt.b)(ht)] = Lt, Jt(pt, ht, tt, Lt)
```

#### 2549. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19552-L19553` → after: `L19443-L19444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19443-L19444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19443-L19444) · [Before (L19552-L19553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19552-L19553)

```diff
-         const ae = (0, rQ.e)(je),
-           ne = ee.qL.getState((0, Re.c)(Qe), ae.meshMetadata.type);
+         const At = (0, kp.b)(ht),
+           Ut = tt.fC.getState((0, bt.b)(pt), At.meshMetadata.type);
```

#### 2550. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19556` → after: `L19447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19447) · [Before (L19556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19556)

```diff
-           uE: Ye
+           dJ: Gt
```

#### 2551. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19561` → after: `L19452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19452) · [Before (L19561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19561)

```diff
-         } = (0, ze.g)(le, je), oe = ee.CK.XE, Ke = (0, Re.c)(Qe);
+         } = (0, Xt.f)(Lt, ht), kt = tt.Wm.QJ, mt = (0, bt.b)(pt);
```

#### 2552. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19564` → after: `L19455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19455) · [Before (L19564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19564)

```diff
-           const ee = oe.wRe(Ye, 0).scale;
+           const tt = kt.Bbt(Gt, 0).scale;
```

#### 2553. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19567-L19569` → after: `L19458-L19460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19458-L19460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19458-L19460) · [Before (L19567-L19569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19567-L19569)

```diff
-         const Ae = le * (null !== (Me = ae.modelScale) && void 0 !== Me ? Me : 1);
-         ee.qL.getState(Ke, "animator").setNodeOwnScale(0, ie[0] * Ae, ie[1] * Ae, ie[2] * Ae);
-         const we = ee.qL.getState(Ke, ee.qL.names.sK);
+         const Ot = Lt * (null !== (Rt = At.modelScale) && void 0 !== Rt ? Rt : 1);
+         tt.fC.getState(mt, "animator").setNodeOwnScale(0, Tt[0] * Ot, Tt[1] * Ot, Tt[2] * Ot);
+         const rt = tt.fC.getState(mt, tt.fC.names.Fm);
```

#### 2554. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19572-L19573` → after: `L19463-L19464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19463-L19464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19463-L19464) · [Before (L19572-L19573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19572-L19573)

```diff
-       const De = Ie.i.subscribe(`lifeformDisposed|${je}`, (() => {
-         Ie.i.unsubscribe(be), Ie.i.unsubscribe(de), Ie.i.unsubscribe(Oe), Ie.i.unsubscribe(xe), Ie.i.unsubscribe(ue), Ie.i.unsubscribe(De), je !== Qe.TE && delete zQ[je]
+       const tp = vt.m.subscribe(`lifeformDisposed|${ht}`, (() => {
+         vt.m.unsubscribe(Nt), vt.m.unsubscribe(wt), vt.m.unsubscribe(Ht), vt.m.unsubscribe(ct), vt.m.unsubscribe(St), vt.m.unsubscribe(tp), ht !== pt.LJ && delete sp[ht]
```

#### 2555. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19575` → after: `L19466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19466) · [Before (L19575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19575)

```diff
-       Ie.i.iK(`lifeformSetupFinished|${je}`)
+       vt.m.bm(`lifeformSetupFinished|${ht}`)
```

#### 2556. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19581-L19583` → after: `L19472-L19474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19472-L19474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19472-L19474) · [Before (L19581-L19583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19581-L19583)

```diff
-         Tl: je,
-         Ul: le,
-         ql: Me
+         xL: ht,
+         HL: Lt,
+         VL: Rt
```

#### 2557. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19585-L19587` → after: `L19476-L19478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19476-L19478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19476-L19478) · [Before (L19585-L19587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19585-L19587)

```diff
-       const ae = (0, Re.c)(je);
-       Ye.c[je] = {
-         ...Ye.c[je],
+       const At = (0, bt.b)(ht);
+       Gt.b[ht] = {
+         ...Gt.b[ht],
```

#### 2558. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19589-L19590` → after: `L19480-L19481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19480-L19481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19480-L19481) · [Before (L19589-L19590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19589-L19590)

```diff
-       }, Ye.c[ae] = {
-         ...Ye.c[ae],
+       }, Gt.b[At] = {
+         ...Gt.b[At],
```

#### 2559. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19593` → after: `L19484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19484) · [Before (L19593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19593)

```diff
-       const ne = (0, Xe.i)().qL.Pae(ae);
+       const Ut = (0, Vt.d)().fC.QAt(At);
```

#### 2560. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19595-L19597` → after: `L19486-L19488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19486-L19488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19486-L19488) · [Before (L19595-L19597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19595-L19597)

```diff
-       const re = null !== (Qe = ne.uE) && void 0 !== Qe ? Qe : null;
-       null !== re && cQ ? cQ.Player.meshApi.updatePlayerCosmetic(ae, ne.uE, le, Me) : console.error(`Error: ${ae} not ready for updateIngamePlayerCustomisation, ${null!==re} ${!!cQ}`)
-     }(0, ae.onGameReset)(Ye.f);
+       const et = null !== (pt = Ut.dJ) && void 0 !== pt ? pt : null;
+       null !== et && Qp ? Qp.Player.meshApi.updatePlayerCosmetic(At, Ut.dJ, Lt, Rt) : console.error(`Error: ${At} not ready for updateIngamePlayerCustomisation, ${null!==et} ${!!Qp}`)
+     }(0, At.onGameReset)(Gt.c);
```

#### 2561. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19603` → after: `L19494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19494) · [Before (L19603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19603)

```diff
-       return null !== (Qe = zQ[(0, Re.c)(ee)]) && void 0 !== Qe ? Qe : {}
+       return null !== (pt = sp[(0, bt.b)(tt)]) && void 0 !== pt ? pt : {}
```

#### 2562. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19608` → after: `L19499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19499) · [Before (L19608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19608)

```diff
-       return null !== (Qe = LQ[(0, Re.c)(ee)]) && void 0 !== Qe ? Qe : 1
+       return null !== (pt = dp[(0, bt.b)(tt)]) && void 0 !== pt ? pt : 1
```

#### 2563. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19613` → after: `L19504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19504) · [Before (L19613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19613)

```diff
-       return null !== (Qe = null === (je = zQ[(0, Re.c)(ee)]) || void 0 === je || null === (le = je.Helmet) || void 0 === le ? void 0 : le.itemName) && void 0 !== Qe ? Qe : null
+       return null !== (pt = null === (ht = sp[(0, bt.b)(tt)]) || void 0 === ht || null === (Lt = ht.Helmet) || void 0 === Lt ? void 0 : Lt.itemName) && void 0 !== pt ? pt : null
```

#### 2564. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19619-L19620` → after: `L19510-L19511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19510-L19511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19510-L19511) · [Before (L19619-L19620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19619-L19620)

```diff
-       const ae = (0, Xe.i)(),
-         ne = (0, Re.c)(ee);
+       const At = (0, Vt.d)(),
+         Ut = (0, bt.b)(tt);
```

#### 2565. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19628-L19630` → after: `L19519-L19521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19519-L19521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19519-L19521) · [Before (L19628-L19630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19628-L19630)

```diff
-       const Ye = ae.qL.Pae(ne);
-       if (null === (null !== (Me = null === Ye || void 0 === Ye ? void 0 : Ye.uE) && void 0 !== Me ? Me : null) || !cQ) return;
-       const re = (0, Xe.e)().getLifeformType(ne),
+       const Gt = At.fC.QAt(Ut);
+       if (null === (null !== (Rt = null === Gt || void 0 === Gt ? void 0 : Gt.dJ) && void 0 !== Rt ? Rt : null) || !Qp) return;
+       const et = (0, Vt.b)().getLifeformType(Ut),
```

#### 2566. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19632-L19633` → after: `L19523-L19524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19523-L19524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19523-L19524) · [Before (L19632-L19633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19632-L19633)

```diff
-       if (!(oe instanceof Ze.c)) return;
-       const Ke = je ? Ue.o[je] : void 0;
+       if (!(kt instanceof Jt.e)) return;
+       const mt = ht ? Wt.m[ht] : void 0;
```

#### 2567. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19637` → after: `L19528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19528) · [Before (L19637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19637)

```diff
-         const ee = je ? (0, Ue.m)(je) : null,
+         const tt = ht ? (0, Wt.k)(ht) : null,
```

#### 2568. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19644` → after: `L19535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19535) · [Before (L19644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19644)

```diff
-       return "Player" === ee || "Player" === (0, rQ.e)(ee).meshMetadata.lifeformTypeForModelOverride
+       return "Player" === tt || "Player" === (0, kp.b)(tt).meshMetadata.lifeformTypeForModelOverride
```

#### 2569. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19647-L19648` → after: `L19538-L19539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19538-L19539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19538-L19539) · [Before (L19647-L19648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19647-L19648)

```diff
-         TE: ee
-       } = (0, Xe.i)();
+         LJ: tt
+       } = (0, Vt.d)();
```

#### 2570. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19653` → after: `L19544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19544) · [Before (L19653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19653)

```diff
-   41994: (ee, Qe, je) => {
+   42324: (tt, pt, ht) => {
```

#### 2571. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19655` → after: `L19546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19546) · [Before (L19655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19655)

```diff
-       c: () => re
+       b: () => et
```

#### 2572. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19657-L19661` → after: `L19548-L19552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19548-L19552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19548-L19552) · [Before (L19657-L19661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19657-L19661)

```diff
-     var le = je(41040),
-       Me = je(2981),
-       ae = je(41344),
-       Re = je(40907),
-       ne = je(41996);
+     var Lt = ht(41327),
+       Rt = ht(3028),
+       At = ht(41659),
+       bt = ht(41223),
+       Ut = ht(42326);
```

#### 2573. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19675` → after: `L19566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19566) · [Before (L19675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19675)

```diff
-           if (void 0 !== je[Ye.name]) Ye.VV("aAtlasIdx1", 1), Ye.VV("aArmourTint", 4), Ye.VV("aEnchantmentColour", 3), Ye.VV("aEnchantmentSpeed", 1), Ye.eZ.aAtlasIdx1 = 0, Ye.eZ.aArmourTint = new le.e(1, 1, 1, 0), Ye.eZ.aEnchantmentColour = new le.Color3(0, 0, 0), Ye.eZ.aEnchantm … [truncated]
+           if (void 0 !== ht[Gt.name]) Gt.I9("aAtlasIdx1", 1), Gt.I9("aArmourTint", 4), Gt.I9("aEnchantmentColour", 3), Gt.I9("aEnchantmentSpeed", 1), Gt.R6.aAtlasIdx1 = 0, Gt.R6.aArmourTint = new Lt.d(1, 1, 1, 0), Gt.R6.aEnchantmentColour = new Lt.Color3(0, 0, 0), Gt.R6.aEnchantm … [truncated]
```

#### 2574. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19677-L19679` → after: `L19568-L19570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19568-L19570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19568-L19570) · [Before (L19677-L19679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19677-L19679)

```diff
-             const ee = (0, ne.g)(Me.length);
-             for (let Qe = 1; Qe <= ee; Qe++) Ye.VV((0, ne.e)(Qe), 4);
-             for (let Qe = 1; Qe <= ee; Qe++) Ye.eZ[(0, ne.e)(Qe)] = Re.Vector4.FromArray(Me, 4 * (Qe - 1))
+             const tt = (0, Ut.j)(Rt.length);
+             for (let pt = 1; pt <= tt; pt++) Gt.I9((0, Ut.e)(pt), 4);
+             for (let pt = 1; pt <= tt; pt++) Gt.R6[(0, Ut.e)(pt)] = bt.Vector4.FromArray(Rt, 4 * (pt - 1))
```

#### 2575. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19681` → after: `L19572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19572) · [Before (L19681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19681)

```diff
-           Ye.VV("aOpacity", 1), Ye.eZ.aOpacity = 1, Ye.VV("aLightLevels", 4), Ye.eZ.aLightLevels = (0, ae.m)()
+           Gt.I9("aOpacity", 1), Gt.R6.aOpacity = 1, Gt.I9("aLightLevels", 4), Gt.R6.aLightLevels = (0, At.r)()
```

#### 2576. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19685` → after: `L19576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19576) · [Before (L19685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19685)

```diff
-         const je = (0, Me.i)().CK.XE;
+         const ht = (0, Rt.d)().Wm.QJ;
```

#### 2577. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19690` → after: `L19581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19581) · [Before (L19690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19690)

```diff
-         (0, Me.i)().CK.XE.setGroupEnabled(ee, Qe, je)
+         (0, Rt.d)().Wm.QJ.setGroupEnabled(tt, pt, ht)
```

#### 2578. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19693-L19694` → after: `L19584-L19585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19584-L19585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19584-L19585) · [Before (L19693-L19694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19693-L19694)

```diff
-         const je = (0, Me.i)().CK.XE;
-         je.set(ee, "aOpacity", Qe), je.sZ(ee, "aOpacity", Qe)
+         const ht = (0, Rt.d)().Wm.QJ;
+         ht.set(tt, "aOpacity", pt), ht.w6(tt, "aOpacity", pt)
```

#### 2579. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19697-L19698` → after: `L19588-L19589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19588-L19589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19588-L19589) · [Before (L19697-L19698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19697-L19698)

```diff
-         const je = (0, Me.i)().CK.XE;
-         je.set(ee, "aLightLevels", Qe), je.sZ(ee, "aLightLevels", Qe)
+         const ht = (0, Rt.d)().Wm.QJ;
+         ht.set(tt, "aLightLevels", pt), ht.w6(tt, "aLightLevels", pt)
```

#### 2580. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19701` → after: `L19592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19592) · [Before (L19701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19701)

```diff
-         const je = (0, Me.i)().CK.XE;
+         const ht = (0, Rt.d)().Wm.QJ;
```

#### 2581. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19707-L19708` → after: `L19598-L19599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19598-L19599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19598-L19599) · [Before (L19707-L19708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19707-L19708)

```diff
-           } = (0, ne.f)(Number(le));
-           this.playerAtlasVec4s[ee][Me - 1][ae] = Qe[le], je.setGroup(ee, "notArmour", `aAtlasIdx${Me}`, this.playerAtlasVec4s[ee][Me - 1])
+           } = (0, Ut.g)(Number(Lt));
+           this.playerAtlasVec4s[tt][Rt - 1][At] = pt[Lt], ht.setGroup(tt, "notArmour", `aAtlasIdx${Rt}`, this.playerAtlasVec4s[tt][Rt - 1])
```

#### 2582. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19713` → after: `L19604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19604) · [Before (L19713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19713)

```diff
-   41991: (ee, Qe, je) => {
+   42322: (tt, pt, ht) => {
```

#### 2583. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19715` → after: `L19606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19606) · [Before (L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19715)

```diff
-       c: () => me
+       e: () => qt
```

#### 2584. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19717` → after: `L19608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19608) · [Before (L19717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19717)

```diff
-     var le = je(458),
+     var Lt = ht(441),
```

#### 2585. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19719-L19730` → after: `L19610-L19621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19610-L19621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19610-L19621) · [Before (L19719-L19730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19719-L19730)

```diff
-       ae = je(5345),
-       Re = je(41745),
-       ne = je(2913),
-       Ye = je(41994),
-       re = je(2981),
-       oe = je(450),
-       Ke = je(42005),
-       ie = je(4140),
-       Ae = je(40895),
-       we = je(41449),
-       fe = je(41736),
-       Ne = je(41998);
+       At = ht(5584),
+       bt = ht(42069),
+       Ut = ht(2945),
+       Gt = ht(42324),
+       et = ht(3028),
+       kt = ht(432),
+       mt = ht(42340),
+       Tt = ht(4218),
+       Ot = ht(41208),
+       rt = ht(41788),
+       ft = ht(42060),
+       Kt = ht(42335);
```

#### 2586. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19732` → after: `L19623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19623) · [Before (L19732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19732)

```diff
-     class me extends Ye.c {
+     class qt extends Gt.b {
```

#### 2587. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19740` → after: `L19631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19631) · [Before (L19740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19740)

```diff
-           const Qe = null === ee || Me ? null : (0, re.i)().qL.Pae(ee);
+           const pt = null === tt || Rt ? null : (0, et.d)().fC.QAt(tt);
```

#### 2588. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19742` → after: `L19633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19633) · [Before (L19742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19742)

```diff
-           if (Qe) Qe.walk = (0, Ne.d)(null !== (ae = le) && void 0 !== ae ? ae : (0, ie.d)("walk"));
+           if (pt) pt.walk = (0, Kt.d)(null !== (At = Lt) && void 0 !== At ? At : (0, Tt.d)("walk"));
```

#### 2589. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19746-L19748` → after: `L19637-L19639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19637-L19639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19637-L19639) · [Before (L19746-L19748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19746-L19748)

```diff
-         const Re = (0, ne.m)(je, le);
-         if (!Re) return void console.error(`Error: ${le} not a valid cosmetic of type ${je}`);
-         const Ye = (0, re.i)();
+         const bt = (0, Ut.j)(ht, Lt);
+         if (!bt) return void console.error(`Error: ${Lt} not a valid cosmetic of type ${ht}`);
+         const Gt = (0, et.d)();
```

#### 2590. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19750` → after: `L19641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19641) · [Before (L19750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19750)

```diff
-         const fe = Ke.c.indexOf(je);
+         const ft = mt.e.indexOf(ht);
```

#### 2591. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19753` → after: `L19644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19644) · [Before (L19753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19753)

```diff
-           const ee = null !== (Pe = Re.atlasIdx) && void 0 !== Pe ? Pe : (0, ne.m)(je, `${je}_none`).atlasIdx;
+           const tt = null !== (it = bt.atlasIdx) && void 0 !== it ? it : (0, Ut.j)(ht, `${ht}_none`).atlasIdx;
```

#### 2592. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19760` → after: `L19651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19651) · [Before (L19760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19760)

```diff
-             qL: Qe
+             fC: pt
```

#### 2593. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19773-L19775` → after: `L19664-L19666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19664-L19666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19664-L19666) · [Before (L19773-L19775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19773-L19775)

```diff
-         const Ye = (0, re.i)(),
-           Ke = Ye.qL.Pae(ee);
-         if (!Ke) return void console.error(`Error: ${ee} not ready for updatePlayerArmour, ${Ke}`);
+         const Gt = (0, et.d)(),
+           mt = Gt.fC.QAt(tt);
+         if (!mt) return void console.error(`Error: ${tt} not ready for updatePlayerArmour, ${mt}`);
```

#### 2594. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19777` → after: `L19668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19668) · [Before (L19777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19777)

```diff
-           Ae = Ye.CK.XE,
+           Ot = Gt.Wm.QJ,
```

#### 2595. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19779` → after: `L19670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19670) · [Before (L19779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19779)

```diff
-             uE: we
+             dJ: rt
```

#### 2596. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19785` → after: `L19676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19676) · [Before (L19785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19785)

```diff
-             Ae.setNode(we, ee, "aAtlasIdx1", ae.h[je]);
+             Ot.setNode(rt, tt, "aAtlasIdx1", At.f[ht]);
```

#### 2597. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19788` → after: `L19679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19679) · [Before (L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19788)

```diff
-             const ne = null !== (Ne = Re.o[Me]) && void 0 !== Ne ? Ne : Re.o.None;
+             const Ut = null !== (Kt = bt.q[Rt]) && void 0 !== Kt ? Kt : bt.q.None;
```

#### 2598. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19790` → after: `L19681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19681) · [Before (L19790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19790)

```diff
-             const Ye = null !== (Pe = oe.tb[Me]) && void 0 !== Pe ? Pe : oe.tb.None;
+             const Gt = null !== (it = kt.qb[Rt]) && void 0 !== it ? it : kt.qb.None;
```

#### 2599. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19797` → after: `L19688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19688) · [Before (L19797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19797)

```diff
-         const je = (0, re.i)(),
+         const ht = (0, et.d)(),
```

#### 2600. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19799` → after: `L19690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19690) · [Before (L19799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19799)

```diff
-             qL: le
+             fC: Lt
```

#### 2601. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19801-L19803` → after: `L19692-L19694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19692-L19694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19692-L19694) · [Before (L19801-L19803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19801-L19803)

```diff
-           ae = ee === je.TE ? le.Iee(ee).oQe : le.nG(ee),
-           Re = ee === je.TE ? Me().ZERO : je.oA,
-           ne = je.CK.XE;
+           At = tt === ht.LJ ? Lt.Ett(tt).ipt : Lt.EY(tt),
+           bt = tt === ht.LJ ? Rt().ZERO : ht.tO,
+           Ut = ht.Wm.QJ;
```

#### 2602. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19808` → after: `L19699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19699) · [Before (L19808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19808)

```diff
-           ae = ee.wRe(Qe, 0);
+           At = tt.Bbt(pt, 0);
```

#### 2603. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19836` → after: `L19727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19727) · [Before (L19836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19836)

```diff
-   42020: (ee, Qe, je) => {
+   42355: (tt, pt, ht) => {
```

#### 2604. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19838` → after: `L19729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19729) · [Before (L19838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19838)

```diff
-       e: () => MQ
+       b: () => Ap
```

#### 2605. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19840-L19847` → after: `L19731-L19738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19731-L19738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19731-L19738) · [Before (L19840-L19847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19840-L19847)

```diff
-     var le = je(42342),
-       Me = je(42347),
-       ae = je(39995),
-       Re = je(41962),
-       ne = je(42022),
-       Ye = je(28),
-       re = je(41004),
-       oe = je(41441);
+     var Lt = ht(42672),
+       Rt = ht(42676),
+       At = ht(40324),
+       bt = ht(42302),
+       Ut = ht(42363),
+       Gt = ht(26),
+       et = ht(41307),
+       kt = ht(41781);
```

#### 2606. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19850` → after: `L19741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19741) · [Before (L19850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19850)

```diff
-         this.bloxd = ee, this.eId = Qe, this.lifeformType = void 0, this.xi = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = je, this.xi = ee.xi
+         this.bloxd = tt, this.eId = pt, this.lifeformType = void 0, this.FT = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = ht, this.FT = tt.FT
```

#### 2607. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19854` → after: `L19745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19745) · [Before (L19854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19854)

```diff
-         !this.bloxd.getEntityName(this.eId) && Qe.defaultName && this.bloxd.setEntityName(this.eId, Qe.defaultName), this.xi.qL.add([ee.x, ee.y, ee.z], Qe.physicsBodyDimensions.width, Qe.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.xi.qL.KV(this.eId, this.xi. … [truncated]
+         !this.bloxd.getEntityName(this.eId) && pt.defaultName && this.bloxd.setEntityName(this.eId, pt.defaultName), this.FT.fC.add([tt.x, tt.y, tt.z], pt.physicsBodyDimensions.width, pt.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.FT.fC.Y5(this.eId, this.FT. … [truncated]
```

#### 2608. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19857-L19860` → after: `L19748-L19751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19748-L19751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19748-L19751) · [Before (L19857-L19860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19857-L19860)

```diff
-           const je = this.xi.CK.XE,
-             le = null !== (ee = null === (Qe = this.xi.qL.WMe(this.eId)) || void 0 === Qe ? void 0 : Qe.uE) && void 0 !== ee ? ee : null,
-             Me = (0, oe.h)(this.eId);
-           null === le && console.error(`Error: ${this.eId} not ready for pickability change to ${Me}`), je.setPickable(le, Me)
+           const ht = this.FT.Wm.QJ,
+             Lt = null !== (tt = null === (pt = this.FT.fC.NRt(this.eId)) || void 0 === pt ? void 0 : pt.dJ) && void 0 !== tt ? tt : null,
+             Rt = (0, kt.g)(this.eId);
+           null === Lt && console.error(`Error: ${this.eId} not ready for pickability change to ${Rt}`), ht.setPickable(Lt, Rt)
```

#### 2609. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19862` → after: `L19753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19753) · [Before (L19862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19862)

```diff
-         this.canAttackSub = Ye.i.subscribe(`otherEntitySettings|${this.eId}|canAttack`, je), this.interactableSub = Ye.i.subscribe(`otherEntitySettings|${this.eId}|interactable`, je), this.multilineTextBoxSub = (0, re.o)(this.xi, this.eId), (0, Re.r)(this.lifeformType, this.xi, t … [truncated]
+         this.canAttackSub = Gt.m.subscribe(`otherEntitySettings|${this.eId}|canAttack`, ht), this.interactableSub = Gt.m.subscribe(`otherEntitySettings|${this.eId}|interactable`, ht), this.multilineTextBoxSub = (0, et.v)(this.FT, this.eId), (0, bt.u)(this.lifeformType, this.FT, t … [truncated]
```

#### 2610. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19865` → after: `L19756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19756) · [Before (L19865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19865)

```diff
-         const je = this.xi.qL.dMe(this.eId);
+         const ht = this.FT.fC.zRt(this.eId);
```

#### 2611. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19869-L19870` → after: `L19760-L19761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19760-L19761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19760-L19761) · [Before (L19869-L19870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19869-L19870)

```diff
-             if ("yRotation" === ee ? je.heading = Qe : void 0 !== je[ee] && (je[ee] = Qe), "armSwinging" === ee && Qe) {
-               const ee = this.xi.qL.Pae(this.eId);
+             if ("yRotation" === tt ? ht.heading = pt : void 0 !== ht[tt] && (ht[tt] = pt), "armSwinging" === tt && pt) {
+               const tt = this.FT.fC.QAt(this.eId);
```

#### 2612. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19872` → after: `L19763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19763) · [Before (L19872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19872)

```diff
-             } else if ("xRotation" === ee || "yRotation" === ee || "zRotation" === ee)(0, re.s)(this.xi, this.eId, ee, Qe);
+             } else if ("xRotation" === tt || "yRotation" === tt || "zRotation" === tt)(0, et.w)(this.FT, this.eId, tt, pt);
```

#### 2613. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19875-L19876` → after: `L19766-L19767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19766-L19767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19766-L19767) · [Before (L19875-L19876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19875-L19876)

```diff
-               const ee = this.xi.qL.Aae(this.eId);
-               ee.networkedHeldItemName = Qe, (0, ne.updateHeldItemState)(this.xi, ee)
+               const tt = this.FT.fC.qAt(this.eId);
+               tt.networkedHeldItemName = pt, (0, Ut.updateHeldItemState)(this.FT, tt)
```

#### 2614. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19878-L19879` → after: `L19769-L19770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19769-L19770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19769-L19770) · [Before (L19878-L19879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19878-L19879)

```diff
-               const ee = this.xi.qL.Aae(this.eId);
-               ee.networkedHeldItemEnchantmentTier = Qe, (0, ne.updateHeldItemState)(this.xi, ee)
+               const tt = this.FT.fC.qAt(this.eId);
+               tt.networkedHeldItemEnchantmentTier = pt, (0, Ut.updateHeldItemState)(this.FT, tt)
```

#### 2615. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19885` → after: `L19776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19776) · [Before (L19885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19885)

```diff
-         this.xi.qL.deleteEntity(this.eId), Ye.i.iK(`lifeformDisposed|${(0,ae.c)(this.eId)}`), "Player" === this.lifeformType && Ye.i.iK("playerNamesUpdated"), Ye.i.unsubscribe(this.canAttackSub), Ye.i.unsubscribe(this.interactableSub), Ye.i.unsubscribe(this.multilineTextBoxSub)
+         this.FT.fC.deleteEntity(this.eId), Gt.m.bm(`lifeformDisposed|${(0,At.b)(this.eId)}`), "Player" === this.lifeformType && Gt.m.bm("playerNamesUpdated"), Gt.m.unsubscribe(this.canAttackSub), Gt.m.unsubscribe(this.interactableSub), Gt.m.unsubscribe(this.multilineTextBoxSub)
```

#### 2616. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19888-L19890` → after: `L19779-L19781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19779-L19781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19779-L19781) · [Before (L19888-L19890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19888-L19890)

```diff
-         this.bloxd.setEntityName(this.eId, ee), this.bloxd.setEntityName((0, ae.c)(this.eId), ee);
-         const Qe = this.xi.qL;
-         if (Qe.Nae(this.eId)) Ye.i.iK(`entityNameChanged|${this.eId}`);
+         this.bloxd.setEntityName(this.eId, tt), this.bloxd.setEntityName((0, At.b)(this.eId), tt);
+         const pt = this.FT.fC;
+         if (pt.IAt(this.eId)) Gt.m.bm(`entityNameChanged|${this.eId}`);
```

#### 2617. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19893` → after: `L19784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19784) · [Before (L19893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19893)

```diff
-           Qe.KV(this.eId, Qe.names.entityName, {
+           pt.Y5(this.eId, pt.names.entityName, {
```

#### 2618. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19897` → after: `L19788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19788) · [Before (L19897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19897)

```diff
-         "Player" === this.lifeformType && Ye.i.iK("playerNamesUpdated")
+         "Player" === this.lifeformType && Gt.m.bm("playerNamesUpdated")
```

#### 2619. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19900-L19906` → after: `L19791-L19797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19791-L19797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19791-L19797) · [Before (L19900-L19906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19900-L19906)

```diff
-     var ie, Ae, we = je(41991),
-       fe = je(726),
-       Ne = je(41396),
-       Pe = je(2981),
-       me = je(2960),
-       pe = je(3077),
-       ce = je(41931);
+     var Tt, Ot, rt = ht(42322),
+       ft = ht(716),
+       Kt = ht(41720),
+       it = ht(3028),
+       qt = ht(3006),
+       ot = ht(3132),
+       It = ht(42279);
```

#### 2620. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19915-L19916` → after: `L19806-L19807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19806-L19807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19806-L19807) · [Before (L19915-L19916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19915-L19916)

```diff
-           (0, ce.setRigAiState)(this.xi, this.eId, null !== (je = fe.n[Qe]) && void 0 !== je ? je : null)
-         } else "armSwinging" === ee && Qe && !this.xi.qL.Pae(this.eId) && (0, ce.playRigAction)(this.xi, this.eId, Ne.m)
+           (0, It.setRigAiState)(this.FT, this.eId, null !== (ht = ft.i[pt]) && void 0 !== ht ? ht : null)
+         } else "armSwinging" === tt && pt && !this.FT.fC.QAt(this.eId) && (0, It.playRigAction)(this.FT, this.eId, Kt.r)
```

#### 2621. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19920` → after: `L19811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19811) · [Before (L19920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19920)

```diff
-         return this.xi.qL.getState(this.eId, ee.meshMetadata.type).uE
+         return this.FT.fC.getState(this.eId, tt.meshMetadata.type).dJ
```

#### 2622. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19923` → after: `L19814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19814) · [Before (L19923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19923)

```diff
-         Re.c[this.mobType].meshApi.updateVariation(this.getThinObjectId(), this.mobType, ee)
+         bt.e[this.mobType].meshApi.updateVariation(this.getThinObjectId(), this.mobType, tt)
```

#### 2623. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19926` → after: `L19817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19817) · [Before (L19926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19926)

```diff
-     const Se = [0, 1, 8, 255, "length", 2, "d", 170, 17, "undefined", 7, void 0, 3, "b", 63, 6, "fromCodePoint", 12, "push", 50, 175, 160, !1, 5, 4, 133, !0, "h", "a", 9, 119, 91, "e", "f", 8191, 88, 13, 14, 128, 208, 76, 57];
+     const Yt = [2, 0, 1, 43, "c", 113, "i", 136, "e", 249, 4, 8, 255, "length", 42, 144, 186, 59, "undefined", void 0, "d", 3, "b", 63, 6, "fromCodePoint", 7, 12, "push", 168, 91, 51, 196, 8191, 88, 13, 14, "h", 9, 21, 39, "f", 65, 161, 98, 151, 5, "a", 82, 233, 175, 10, 228, 165 … [truncated]
```

#### 2624. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19929-L19944` → after: `L19820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19820) · [Before (L19929-L19944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19929-L19944)

```diff
-       return ee[Se[4]] = Se[1], typeof ie[ee[Se[0]]] === Se[9] ? ie[ee[Se[0]]] = function(ee) {
-         var Qe, je, le, Me, ae, Re, ne;
-         for (Fe(Qe = "" + (ee || ""), je = Qe.length, le = [], Me = Se[0], ae = Se[0], Re = -Se[1]), ne = Se[0]; ne < je; ne++) {
-           var Ye = 'mYFwhEk19p.qG]J~SIg{T8"XHD4C>B(;a203^K/O})eU#ZAP7i`vsQnl*%u@yc!fRWN6rxodVM+Ltb[j=:?,z$5_|&<'.indexOf(Qe[ne]);
-           if (Ye !== -Se[1])
-             if (Re < Se[0]) Re = Ye;
-             else {
-               Fe(Re += Ye * Se[31], Me |= Re << ae, ae += (Re & Se[34]) > Se[35] ? Se[36] : Se[37]);
-               do {
-                 Fe(le.push(Me & Se[3]), Me >>= Se[2], ae -= Se[2])
-               } while (ae > Se[10]);
-               Re = -Se[1]
-             }
-         }
-         return Re > -Se[1] && le.push((Me | Re << ae) & Se[3]), Ge(le)
-       }(Ae[ee[Se[0]]]) : ie[ee[Se[0]]]
+       return tt[Yt[13]] = Yt[2], typeof Xt !== Yt[18] && Xt ? (new Xt).decode(new st(tt[Yt[1]])) : typeof dt !== Yt[18] && dt ? dt.from(tt[Yt[1]]).toString("utf-8") : Pt(tt[Yt[1]])
```

#### 2625. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19947-L19949` → after: `L19823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19823) · [Before (L19947-L19949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19947-L19949)

```diff
-     function Ge(...ee) {
-       return ee[Se[4]] = Se[1], typeof ze !== Se[9] && ze ? (new ze).decode(new Le(ee[Se[0]])) : typeof Te !== Se[9] && Te ? Te.from(ee[Se[0]]).toString("utf-8") : Je(ee[Se[0]])
-     }
+     function Dt() {}
```

#### 2626. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19954-L19980` → after: `L19828-L19867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19828-L19867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19828-L19867) · [Before (L19954-L19980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19954-L19980)

```diff
-     Fe(ie = {}, Ae = ["7G8.+7@]`nZJ8S@3", "YnUVcVssa8sx$=hg07z`eifXJNGT2VV;.fw", "BXjp2PKPa~4734(3,D;iBcH(:pBxbh*0&@m[Jxm", "ok}k]7bBAqwVWKm(MeSkjZ.Hg~FLC4tOcJ$d$Z,jgyYn2SG{$m", "zvrdr+8Q4J", "2rz+vbWY", "(y7v%fl)n]VyaCE{ZUT+k^p]h", "6w^BS!oHG@B]FK;I", "8aiCXx?sqWU3?Db{|vbdcOq:1] … [truncated]
-       Fe(ee[Se[4]] = Se[0], ee[Se[7]] = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }], ee[Se[1]] = Se[11], ee[Se[5]] = []);
-       try {
-         Fe(ee[Se[1]] = Object, ee[Se[5]][Se[18]]("".__proto__.constructor.name))
-       } catch (Ae) {}
-       ee: for (ee[Se[6]] = Se[0]; ee[Se[6]] < ee[Se[7]][Se[4]]; ee[Se[6]]++) try {
-         for (ee[Se[1]] = ee[Se[7]][ee[Se[6]]](), ee[-Se[8]] = Se[0]; ee[-Se[8]] < ee[Se[5]][Se[4]]; ee[-Se[8]]++)
-           if (typeof ee[Se[1]][ee[Se[5]][ee[-Se[8]]]] === Se[9]) continue ee;
- ... (11 more removed lines; see GitHub link above)
+     Mt(Tt = {}, Ot = ["6}NXg@+5mB5+:s,{gLV9x[F*qB=d9;i*TO4L]wr", '>cF!bN~#9D"!n*1,A9l0<&OimDo]7EA', "C|%L#q(]K`Y%}j", "th.Xh&QL0<xsya0,oN_Rf%Bh9", "!u[kqT,Vv=V#^q|", ':vu&i&b*P|oT>&K{%|i{k.3]"~WfFzx35+1TZn`/+}(U{i', "o)^Aanj4%|y3r;e?()O05Qr", "()xm`2$#gw>U$My,q~.Xh&<?5=^@~z=#cLW" … [truncated]
+         Mt(tt[Yt[13]] = Yt[1], tt[-Yt[16]] = [function() {
+           return globalThis
+         }, function() {
+           return global
+         }, function() {
+           return window
+         }, function() {
+           return new Function("return this")()
+         }], tt[Yt[2]] = Yt[19], tt[-Yt[14]] = []);
+         try {
+           Mt(tt[Yt[2]] = Object, tt[-Yt[14]][Yt[28]]("".__proto__.constructor.name))
+         } catch (Ot) {}
+         tt: for (tt[Yt[15]] = Yt[1]; tt[Yt[15]] < tt[-Yt[16]][Yt[13]]; tt[Yt[15]]++) try {
+           for (tt[Yt[2]] = tt[-Yt[16]][tt[Yt[15]]](), tt[Yt[17]] = Yt[1]; tt[Yt[17]] < tt[-Yt[14]][Yt[13]]; tt[Yt[17]]++)
+             if (typeof tt[Yt[2]][tt[-Yt[14]][tt[Yt[17]]]] === Yt[18]) continue tt;
+ ... (24 more added lines; see GitHub link above)
```

#### 2627. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19982-L19984` → after: `L19869-L19871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19869-L19871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19869-L19871) · [Before (L19982-L19984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19982-L19984)

```diff
-           for (Fe(ee[Se[4]] = Se[1], ee[Se[28]] = '}VnCBgjoScIm({`Ra4E[.py$K,#W<1LJQ/sbH_Mk&@l5Pxq8~zTf=X76NDh+G?^9Z|]>OF)!d%*wYevur03Ui;"A2:t', ee[Se[5]] = "" + (ee[Se[0]] || ""), ee[Se[12]] = ee[Se[5]].length, ee[-Se[5]] = [], ee[Se[32]] = Se[0], ee[Se[33]] = Se[0], ee[-Se[30]] … [truncated]
-             if (ee[Se[29]] = ee[Se[28]].indexOf(ee[Se[5]][ee[Se[27]]]), ee[Se[29]] !== -Se[1])
-               if (ee[-Se[30]] < Se[0]) ee[-Se[30]] = ee[Se[29]];
+           for (Mt(tt[Yt[13]] = Yt[2], tt[Yt[2]] = ')CDqR1=9mtA:xI,Faj<64gWMf&|kNGuPYX}`2rEoyn%UQlV(~!LKzSJ*{eH.v>/s@pT^b;+h5]#i"$O8_cwB?3Z[0d7', tt[Yt[22]] = "" + (tt[Yt[1]] || ""), tt[Yt[4]] = tt[Yt[22]].length, tt[Yt[20]] = [], tt[Yt[31]] = Yt[1], tt[-Yt[32]] = Yt[1], tt[Yt[26] … [truncated]
+             if (tt[Yt[6]] = tt[Yt[2]].indexOf(tt[Yt[22]][tt[Yt[11]]]), tt[Yt[6]] !== -Yt[2])
+               if (tt[Yt[26]] < Yt[1]) tt[Yt[26]] = tt[Yt[6]];
```

#### 2628. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19986` → after: `L19873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19873) · [Before (L19986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19986)

```diff
-                 Fe(ee[-Se[30]] += ee[Se[29]] * Se[31], ee[Se[32]] |= ee[-Se[30]] << ee[Se[33]], ee[Se[33]] += (ee[-Se[30]] & Se[34]) > Se[35] ? Se[36] : Se[37]);
+                 Mt(tt[Yt[26]] += tt[Yt[6]] * Yt[30], tt[Yt[31]] |= tt[Yt[26]] << tt[-Yt[32]], tt[-Yt[32]] += (tt[Yt[26]] & Yt[33]) > Yt[34] ? Yt[35] : Yt[36]);
```

#### 2629. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19988-L19991` → after: `L19875-L19878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19875-L19878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19875-L19878) · [Before (L19988-L19991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19988-L19991)

```diff
-                   Fe(ee[-Se[5]].push(ee[Se[32]] & Se[3]), ee[Se[32]] >>= Se[2], ee[Se[33]] -= Se[2])
-                 } while (ee[Se[33]] > Se[10]);
-                 ee[-Se[30]] = -Se[1]
-               } return ee[-Se[30]] > -Se[1] && ee[-Se[5]].push((ee[Se[32]] | ee[-Se[30]] << ee[Se[33]]) & Se[3]), Ge(ee[-Se[5]])
+                   Mt(tt[Yt[20]].push(tt[Yt[31]] & Yt[12]), tt[Yt[31]] >>= Yt[11], tt[-Yt[32]] -= Yt[11])
+                 } while (tt[-Yt[32]] > Yt[26]);
+                 tt[Yt[26]] = -Yt[2]
+               } return tt[Yt[26]] > -Yt[2] && tt[Yt[20]].push((tt[Yt[31]] | tt[Yt[26]] << tt[-Yt[32]]) & Yt[12]), Bt(tt[Yt[20]])
```

#### 2630. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19995` → after: `L19882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19882) · [Before (L19995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19995)

```diff
-           return Qe[Se[4]] = Se[1], typeof ie[Qe[Se[0]]] === Se[9] ? ie[Qe[Se[0]]] = ee(Ae[Qe[Se[0]]]) : ie[Qe[Se[0]]]
+           return tt[Yt[13]] = Yt[2], typeof Tt[tt[Yt[1]]] === Yt[18] ? Tt[tt[Yt[1]]] = pt(Ot[tt[Yt[1]]]) : Tt[tt[Yt[1]]]
```

#### 2631. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19997-L20003` → after: `L19884-L19952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19884-L19952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19884-L19952) · [Before (L19997-L20003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L19997-L20003)

```diff
-         let je = Se[22];
-         Fe(setInterval((() => {
-           if (!je && (0, Pe.i)()) {
-             function ee(...ee) {
-               for (Fe(ee[Se[4]] = Se[1], ee[Se[28]] = 'Cc4IQ~,NpJB.[g?5<6THDA$/0f!_"hO{F1yis82]m&EaZjR;=w9qxXoSkM%Pv(#*Yt+lu`:z@e|W}^K>7)nrbGdULV3', ee[Se[38]] = "" + (ee[Se[0]] || ""), ee[Se[12]] = ee[Se[38]].length, ee[Se[41]] = [], ee[Se[32]] = Se[0], ee[Se[15]] = Se[0], ee[Se … [truncated]
-                 if (ee[Se[39]] = ee[Se[28]].indexOf(ee[Se[38]][ee[Se[27]]]), ee[Se[39]] !== -Se[1])
-                   if (ee[Se[40]] < Se[0]) ee[Se[40]] = ee[Se[39]];
+         tt[Yt[13]] = Yt[1];
+         const Lt = require("path"),
+           {
+             version: Rt
+           } = require("../../package"),
+           {
+             version: At
+           } = require("@redacted/enterprise-plugin/package"),
+           {
+             version: bt
+           } = require("@redacted/components/package"),
+           {
+             sdkVersion: Ut
+           } = require("@redacted/enterprise-plugin");
+         require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Lt.resolve(__dirname, ht(Yt[34]) + ht(89) + "js")
+       }(), (() => {
+ ... (53 more added lines; see GitHub link above)
```

#### 2632. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20005-L20011` → after: `L19954-L19972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19954-L19972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19954-L19972) · [Before (L20005-L20011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20005-L20011)

```diff
-                     Fe(ee[Se[40]] += ee[Se[39]] * Se[31], ee[Se[32]] |= ee[Se[40]] << ee[Se[15]], ee[Se[15]] += (ee[Se[40]] & Se[34]) > Se[35] ? Se[36] : Se[37]);
-                     do {
-                       Fe(ee[Se[41]].push(ee[Se[32]] & Se[3]), ee[Se[32]] >>= Se[2], ee[Se[15]] -= Se[2])
-                     } while (ee[Se[15]] > Se[10]);
-                     ee[Se[40]] = -Se[1]
-                   } return ee[Se[40]] > -Se[1] && ee[Se[41]].push((ee[Se[32]] | ee[Se[40]] << ee[Se[15]]) & Se[3]), Ge(ee[Se[41]])
-             }
+                     for (tt[Yt[0]].push([tt[Yt[1]][tt[Yt[46]]], tt[Yt[1]][tt[Yt[21]]], tt[Yt[1]][tt[Yt[10]]]]); tt[Yt[21]] < tt[Yt[10]] && tt[Yt[1]][tt[Yt[21]]] === tt[Yt[1]][tt[Yt[21]] + Yt[2]];) tt[Yt[21]]++;
+                     for (; tt[Yt[21]] < tt[Yt[10]] && tt[Yt[1]][tt[Yt[10]]] === tt[Yt[1]][tt[Yt[10]] - Yt[2]];) tt[Yt[10]]--;
+                     Mt(tt[Yt[21]]++, tt[Yt[10]]--)
+                   }
+                   return tt[Yt[0]]
+                 }, console.log(tt[-Yt[53]]))
+               }(), !Rt && (0, it[Yt[20]])()) {
+               function ht(...tt) {
+                 for (Mt(tt[Yt[13]] = Yt[2], tt[-Yt[55]] = '1p/&j7HDR]^;E`w4n<3=fxhb"M.{?#Z,~FC_$T:(l0ig}BotOzW*rNA9aU!V[cqys)L2%6XSmYGI|kJdQuKv58>@Pe+', tt[Yt[0]] = "" + (tt[Yt[1]] || ""), tt[Yt[21]] = tt[Yt[0]].length, tt[Yt[10]] = [], tt[-Yt[11]] = Yt[1], tt[Yt[24]] = Yt[1], tt … [truncated]
+                   if (tt[Yt[38]] = tt[-Yt[55]].indexOf(tt[Yt[0]][tt[-Yt[54]]]), tt[Yt[38]] !== -Yt[2])
+                     if (tt[Yt[56]] < Yt[1]) tt[Yt[56]] = tt[Yt[38]];
+                     else {
+                       Mt(tt[Yt[56]] += tt[Yt[38]] * Yt[30], tt[-Yt[11]] |= tt[Yt[56]] << tt[Yt[24]], tt[Yt[24]] += (tt[Yt[56]] & Yt[33]) > Yt[34] ? Yt[35] : Yt[36]);
+                       do {
+                         Mt(tt[Yt[10]].push(tt[-Yt[11]] & Yt[12]), tt[-Yt[11]] >>= Yt[11], tt[Yt[24]] -= Yt[11])
+                       } while (tt[Yt[24]] > Yt[26]);
+ ... (3 more added lines; see GitHub link above)
```

#### 2633. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20013-L20014` → after: `L19974-L19983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19974-L19983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19974-L19983) · [Before (L20013-L20014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20013-L20014)

```diff
-             function Qe(...Qe) {
-               return Qe[Se[4]] = Se[1], typeof ie[Qe[Se[0]]] === Se[9] ? ie[Qe[Se[0]]] = ee(Ae[Qe[Se[0]]]) : ie[Qe[Se[0]]]
+               function Lt(...tt) {
+                 return tt[Yt[13]] = Yt[2], typeof Tt[tt[Yt[1]]] === Yt[18] ? Tt[tt[Yt[1]]] = ht(Ot[tt[Yt[1]]]) : Tt[tt[Yt[1]]]
+               }
+ 
+               function At(...tt) {
+                 tt[Yt[13]] = Yt[1]
+               }
+               Lt(94) in Dt && At();
+               let bt = Yt[19];
+               Mt(Rt = Yt[59], (0, qt[Lt(95)])(ot.Ei, bt))
```

#### 2634. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20016-L20038` → after: `L19985-L20002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19985-L20002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L19985-L20002) · [Before (L20016-L20038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20016-L20038)

```diff
-             let le = {
-               [Qe(93) + "m2"]: Qe(94)
-             };
-             Fe(je = Se[26], (0, me[Qe(95)])(pe.ej, le))
-           }
-         }), 16963), (0, me[he(96) + Qe(97)])((() => {
-           je = Se[22]
-         })))
-       }
-     })();
-     var ge, te, Be, ze, Le, Te, Ue, qe, Je, We = je(41994),
-       Ce = je(41996),
-       ye = je(41177),
-       Ie = je(41183),
-       He = je(41170),
-       se = je(42338),
- ... (7 more removed lines; see GitHub link above)
+           }), 8562), (0, qt[ht(96) + ht(97)])((() => {
+             Rt = Yt[57]
+           })))
+         }
+       })();
+     var Ct, jt, lt, Xt, st, dt, Wt, ut, Pt, gt = ht(42324),
+       Ft = ht(42326),
+       nt = ht(41465),
+       vt = ht(41470),
+       Zt = ht(41455),
+       yt = ht(42670),
+       Nt = ht(5543),
+       wt = ht(5546),
+       xt = ht(41362),
+       Ht = ht(41323),
+       Vt = ht(41388),
+ ... (2 more added lines; see GitHub link above)
```

#### 2635. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20043` → after: `L20007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20007) · [Before (L20043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20043)

```diff
-           KN: je,
+           bK: ht,
```

#### 2636. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20050` → after: `L20014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20014) · [Before (L20050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20050)

```diff
-           } = Me[ae], Re = be.d.getTexture(`${Qe}${ae}_Atlas`, de.k.LIFEFORM_ATLAS).url, {
+           } = Rt[At], bt = Nt.b.getTexture(`${pt}${At}_Atlas`, wt.g.LIFEFORM_ATLAS).url, {
```

#### 2637. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20052-L20054` → after: `L20016-L20018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20016-L20018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20016-L20018) · [Before (L20052-L20054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20052-L20054)

```diff
-           } = (0, ke.c)({
-             name: `${Qe}${ae}SpriteSheet`,
-             KN: je,
+           } = (0, xt.e)({
+             name: `${pt}${At}SpriteSheet`,
+             bK: ht,
```

#### 2638. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20056` → after: `L20020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20020) · [Before (L20056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20056)

```diff
-               transparencyMode: Oe.e.MATERIAL_ALPHATEST,
+               transparencyMode: Ht.b.MATERIAL_ALPHATEST,
```

#### 2639. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20062` → after: `L20026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20026) · [Before (L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20062)

```diff
-                 samplingMode: Xe.h.nearestNearestMipLinear,
+                 samplingMode: Vt.g.nearestNearestMipLinear,
```

#### 2640. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20071` → after: `L20035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20035) · [Before (L20071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20071)

```diff
-               (0, Ce.c)(Qe, ee, 1, 1), (0, xe.p)(Qe, ye.d), (0, Ie.b)(Qe, (0, Pe.i)().CK), (0, He.c)(Qe), (0, xe.N)(Qe)
+               (0, Ft.d)(pt, tt, 1, 1), (0, ct.m)(pt, nt.b), (0, vt.c)(pt, (0, it.d)().Wm), (0, Zt.d)(pt), (0, ct.H)(pt)
```

#### 2641. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20079-L20080` → after: `L20043-L20044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20043-L20044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20043-L20044) · [Before (L20079-L20080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20079-L20080)

```diff
-         const le = (0, se.c)(Qe, je);
-         if (!le) return void console.error(`No texture metadata found for variation "${je}" of mob type "${Qe}"`);
+         const Lt = (0, yt.e)(pt, ht);
+         if (!Lt) return void console.error(`No texture metadata found for variation "${ht}" of mob type "${pt}"`);
```

#### 2642. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20096` → after: `L20060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20060) · [Before (L20096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20096)

```diff
-     const Ve = [2, 0, 1, "h", 51, "a", "i", 111, 117, 221, "d", 8, 255, "length", "undefined", void 0, 4, 3, 126, 63, 6, "fromCodePoint", 7, 12, "push", 74, 53, 89, 91, "e", 185, 8191, 88, 13, 14, 241, !0, 127, 128, !1];
+     const Et = [0, 1, 8, 255, "length", 172, 2, "d", 231, 4, "undefined", void 0, 243, 163, 3, "a", 63, 6, "fromCodePoint", 7, 12, "push", 148, 20, 249, "c", 26, 27, 233, "b", 89, 133, 100, !1, 91, 8191, 88, 13, 14, 125, "h", 9, 138, 5, "f", "e", 1023, 124, 65536, 10, 55296, 5632 … [truncated]
```

#### 2643. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20098-L20110` → after: `L20062-L20063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20062-L20063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20062-L20063) · [Before (L20098-L20110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20098-L20110)

```diff
-     function ue(...ee) {
-       return ee[Ve[13]] = Ve[2], typeof ge[ee[Ve[1]]] === Ve[14] ? ge[ee[Ve[1]]] = function(...ee) {
-         for (De(ee[Ve[13]] = Ve[2], ee[Ve[5]] = '3/Rn[oK)M9Ndp_E6YSC"^bcxGj7WB;&LywZr0$f?HvOUF>D84~X{<te%Q5J]P|sVhT1=#.mI}i!,2kq*(gA`+@:uzal', ee[Ve[0]] = "" + (ee[Ve[1]] || ""), ee[-Ve[4]] = ee[Ve[0]].length, ee[Ve[10]] = [], ee[-Ve[8]] = Ve[1], ee[-Ve[9]] = Ve[1], ee[-Ve[7]] =  … [truncated]
-           if (ee[Ve[6]] = ee[Ve[5]].indexOf(ee[Ve[0]][ee[Ve[3]]]), ee[Ve[6]] !== -Ve[2])
-             if (ee[-Ve[7]] < Ve[1]) ee[-Ve[7]] = ee[Ve[6]];
-             else {
-               De(ee[-Ve[7]] += ee[Ve[6]] * Ve[28], ee[-Ve[8]] |= ee[-Ve[7]] << ee[-Ve[9]], ee[-Ve[9]] += (ee[-Ve[7]] & Ve[31]) > Ve[32] ? Ve[33] : Ve[34]);
-               do {
-                 De(ee[Ve[10]].push(ee[-Ve[8]] & Ve[12]), ee[-Ve[8]] >>= Ve[11], ee[-Ve[9]] -= Ve[11])
-               } while (ee[-Ve[9]] > Ve[22]);
-               ee[-Ve[7]] = -Ve[2]
-             } return ee[-Ve[7]] > -Ve[2] && ee[Ve[10]].push((ee[-Ve[8]] | ee[-Ve[7]] << ee[-Ve[9]]) & Ve[12]), Ze(ee[Ve[10]])
-       }(te[ee[Ve[1]]]) : ge[ee[Ve[1]]]
+     function St(tt) {
+       return typeof Xt !== Et[10] && Xt ? (new Xt).decode(new st(tt)) : typeof dt !== Et[10] && dt ? dt.from(tt).toString("utf-8") : Pt(tt)
```

#### 2644. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20113-L20115` → after: `L20066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20066) · [Before (L20113-L20115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20113-L20115)

```diff
-     function Ze(...ee) {
-       return ee[Ve[13]] = Ve[2], typeof ze !== Ve[14] && ze ? (new ze).decode(new Le(ee[Ve[1]])) : typeof Te !== Ve[14] && Te ? Te.from(ee[Ve[1]]).toString("utf-8") : Je(ee[Ve[1]])
-     }
+     function Jt() {}
```

#### 2645. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20120-L20156` → after: `L20071-L20138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20071-L20138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20071-L20138) · [Before (L20120-L20156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20120-L20156)

```diff
-     De(ge = {}, te = ['T#+I7`{,r"hQ<`sS?n|NY0CR', "c^+75};83bT(D_@Bi>2t;Il:]S3qu`Ij", "JH9e?AwrO]5)1_}C:SZyq2L5:J`km_3&a]c9", 'X9w&T0Wg="STt}ff9VMe%mm#S6{G~YKG,St)', 'hB"}6`.xLbL*_o', "G;l{Y0E0oh_&|0_WYHh9ds5/TC", "2TpLy<pM<e=M[`nUcIA;mg3", 'W#Y{$@b.r"Ji+(aBE69K|ZL"2TGWj}hGv#.L2s … [truncated]
-       var ee, Qe, je, le = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }];
-       De(ee = void 0, Qe = []);
-       try {
-         De(ee = Object, Qe[Ve[24]]("".__proto__.constructor.name))
-       } catch (Le) {}
-       ee: for (je = Ve[1]; je < le[Ve[13]]; je++) try {
-         var Me;
- ... (21 more removed lines; see GitHub link above)
+     tp(Ct = {}, jt = ["M/*:J+FUR1z~=3=n}i[UGXd", '7O}1mI7)KazuwV.&zXFU(/rn6XZ#W&;j9xmf|bfj`%"Wx)@[qx}>{Svp', '}%O>Lu!W>vw/?.s,fr29NFMc!i4}K9`fC1kf$/x]c3g|v|"nO7/{G.hz%w', "EhC~m$]Voi=G3<en_/QT}c:`@1@rci}j^7L1h/v8Qe.ajC/fQ*.Ej?OW{11&p", '~~Tfo_2n>55v@g:*$6AS~SRU9z!ZzC*oRF;95I}"v+[ … [truncated]
+         tp(tt[Et[4]] = Et[0], tt[-Et[8]] = [function() {
+           return globalThis
+         }, function() {
+           return global
+         }, function() {
+           return window
+         }, function() {
+           return new Function("return this")()
+         }], tt[Et[5]] = Et[11], tt[Et[6]] = []);
+         try {
+           tp(tt[Et[5]] = Object, tt[Et[6]][Et[21]]("".__proto__.constructor.name))
+         } catch (jt) {}
+         tt: for (tt[Et[7]] = Et[0]; tt[Et[7]] < tt[-Et[8]][Et[4]]; tt[Et[7]]++) try {
+           for (tt[Et[5]] = tt[-Et[8]][tt[Et[7]]](), tt[Et[9]] = Et[0]; tt[Et[9]] < tt[Et[6]][Et[4]]; tt[Et[9]]++)
+             if (typeof tt[Et[5]][tt[Et[6]][tt[Et[9]]]] === Et[10]) continue tt;
+ ... (52 more added lines; see GitHub link above)
```

#### 2646. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20158` → after: `L20140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20140) · [Before (L20158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20158)

```diff
-                     De(ee[-Ve[27]] += ee[-Ve[26]] * Ve[28], ee[Ve[29]] |= ee[-Ve[27]] << ee[Ve[30]], ee[Ve[30]] += (ee[-Ve[27]] & Ve[31]) > Ve[32] ? Ve[33] : Ve[34]);
+                     tp(tt[Et[19]] += tt[Et[41]] * Et[34], tt[Et[43]] |= tt[Et[19]] << tt[-Et[79]], tt[-Et[79]] += (tt[Et[19]] & Et[35]) > Et[36] ? Et[37] : Et[38]);
```

#### 2647. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20160-L20164` → after: `L20142-L20184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20142-L20184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20142-L20184) · [Before (L20160-L20164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20160-L20164)

```diff
-                       De(ee[-Ve[35]].push(ee[Ve[29]] & Ve[12]), ee[Ve[29]] >>= Ve[11], ee[Ve[30]] -= Ve[11])
-                     } while (ee[Ve[30]] > Ve[22]);
-                     ee[-Ve[27]] = -Ve[2]
-                   } return ee[-Ve[27]] > -Ve[2] && ee[-Ve[35]].push((ee[Ve[29]] | ee[-Ve[27]] << ee[Ve[30]]) & Ve[12]), Ze(ee[-Ve[35]])
-             }
+                       tp(tt[Et[7]].push(tt[Et[43]] & Et[3]), tt[Et[43]] >>= Et[2], tt[-Et[79]] -= Et[2])
+                     } while (tt[-Et[79]] > Et[19]);
+                     tt[Et[19]] = -Et[1]
+                   } return tt[Et[19]] > -Et[1] && tt[Et[7]].push((tt[Et[43]] | tt[Et[19]] << tt[-Et[79]]) & Et[3]), St(tt[Et[7]])
+             }(jt[tt[Et[0]]]) : Ct[tt[Et[0]]]
+           }(134) in Jt && function(...tt) {
+             tp(tt[Et[4]] = Et[0], tt[Et[15]] = function(...pt) {
+               return tp(pt[Et[4]] = Et[1], pt[Et[15]] = []), (pt[Et[0]] === Et[1] || pt[Et[0]] >= Et[9]) && tt[Et[29]](pt[Et[15]], [], pt[Et[0]], Et[0]), pt[Et[15]]
+             }, tt[Et[29]] = function(pt, ht, Lt, Rt) {
+               var At;
+               for (At = Rt; At < Lt; At++) {
+                 var bt;
+                 if (ht.length !== At) return;
+                 for (bt = Et[0]; bt < Lt; bt++) tt[Et[25]](ht, [At, bt]) && (tp(ht.push([At, bt]), tt[Et[29]](pt, ht, Lt, At + Et[1])), ht.length === Lt && pt.push(tt[Et[80]](ht)), ht.pop())
+               }
+             }, tt[Et[80]] = function(...tt) {
+ ... (27 more added lines; see GitHub link above)
```

#### 2648. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20167` → after: `L20188-L20203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20188-L20203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20188-L20203) · [Before (L20167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20167)

```diff
-               return ee[Ve[13]] = Ve[2], typeof ge[ee[Ve[1]]] === Ve[14] ? ge[ee[Ve[1]]] = Qe(te[ee[Ve[1]]]) : ge[ee[Ve[1]]]
+               return tt[Et[4]] = Et[1], typeof Ct[tt[Et[0]]] === Et[10] ? Ct[tt[Et[0]]] = function(tt) {
+                 var pt, ht, Lt, Rt, At, bt, Ut;
+                 for (tp(pt = "" + (tt || ""), ht = pt.length, Lt = [], Rt = Et[0], At = Et[0], bt = -Et[1]), Ut = Et[0]; Ut < ht; Ut++) {
+                   var Gt = 'W1b%i!4mM|kqxe28+#=tHwj)zB6A@DGYFEs/"_g3cd}OnhU9f&:S>,;5]*.op`PZ^VuTILNay?0rJ{l7[C<KQRv~($X'.indexOf(pt[Ut]);
+                   if (Gt !== -Et[1])
+                     if (bt < Et[0]) bt = Gt;
+                     else {
+                       tp(bt += Gt * Et[34], Rt |= bt << At, At += (bt & Et[35]) > Et[36] ? Et[37] : Et[38]);
+                       do {
+                         tp(Lt.push(Rt & Et[3]), Rt >>= Et[2], At -= Et[2])
+                       } while (At > Et[19]);
+                       bt = -Et[1]
+                     }
+                 }
+                 return bt > -Et[1] && Lt.push((Rt | bt << At) & Et[3]), St(Lt)
+               }(jt[tt[Et[0]]]) : Ct[tt[Et[0]]]
```

#### 2649. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20169-L20186` → after: `L20205-L20275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20205-L20275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20205-L20275) · [Before (L20169-L20186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20169-L20186)

```diff
-             let le = {
-               [je(110)]: je(Ve[7]),
-               [je(112)]: je(113) + "p",
-               [je(114) + "o"]: je(115) + "f",
-               [je(116)]: je(Ve[8]),
-               [je(118)]: je(119) + "1",
-               rb: je(120) + je(121),
-               [je(122)]: "2e",
-               [je(123)]: je(124) + je(125)
-             };
-             De(ee = Ve[36], (0, me[je(Ve[18])])(pe.jj, le))
-           }
-         }), 8344), (0, me[ue(Ve[37]) + ue(Ve[38])])((() => {
-           ee = Ve[39]
-         })))
-       }
- ... (2 more removed lines; see GitHub link above)
+             tt[Et[4]] = Et[0];
+             const ht = require("path"),
+               {
+                 version: Lt
+               } = require("../../package"),
+               {
+                 version: Rt
+               } = require("@redacted/enterprise-plugin/package"),
+               {
+                 version: At
+               } = require("@redacted/components/package"),
+               {
+                 sdkVersion: bt
+               } = require("@redacted/enterprise-plugin");
+             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), ht.resolve(__dirname, pt(136) + pt(137) + "js")
+           }
+ ... (55 more added lines; see GitHub link above)
```

#### 2650. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20309` → after: `L20398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20398) · [Before (L20309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20309)

```diff
-     class jQ extends we.c {
+     class Lp extends rt.e {
```

#### 2651. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20311` → after: `L20400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20400) · [Before (L20311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20311)

```diff
-         if (super(ee), ee.lifeformType !== lQ) throw new Error(`NPC Meshes are not supported for lifeform type "${ee.lifeformType}"`)
+         if (super(tt), tt.lifeformType !== Rp) throw new Error(`NPC Meshes are not supported for lifeform type "${tt.lifeformType}"`)
```

#### 2652. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20314` → after: `L20403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20403) · [Before (L20314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20314)

```diff
-         const le = (0, Pe.i)().CK.XE.getEntityId(ee),
+         const Lt = (0, it.d)().Wm.QJ.getEntityId(tt),
```

#### 2653. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20335` → after: `L20424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20424) · [Before (L20335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20335)

```diff
-               Re.c[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "wool", ee)
+               bt.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "wool", tt)
```

#### 2654. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20343` → after: `L20432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20432) · [Before (L20343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20343)

```diff
-               Re.c[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "saddle", ee)
+               bt.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "saddle", tt)
```

#### 2655. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20351` → after: `L20440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20440) · [Before (L20351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20351)

```diff
-               Re.c[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "antlers", ee)
+               bt.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "antlers", tt)
```

#### 2656. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20360` → after: `L20449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20449) · [Before (L20360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20360)

```diff
-             super.onChangeClient(ee, Qe), "ownerDbId" === ee && this.setCollarVisible(!(0, eQ.F)(Qe))
+             super.onChangeClient(tt, pt), "ownerDbId" === tt && this.setCollarVisible(!(0, pp.I)(pt))
```

#### 2657. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20363` → after: `L20452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20452) · [Before (L20363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20363)

```diff
-             Re.c[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "collar", ee)
+             bt.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "collar", tt)
```

#### 2658. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20368` → after: `L20457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20457) · [Before (L20368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20368)

```diff
-         Player: we.c,
+         Player: rt.e,
```

#### 2659. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20371` → after: `L20460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20460) · [Before (L20371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20371)

```diff
-       nQ = Object.fromEntries(Object.entries(le.d).map((ee => {
+       Gp = Object.fromEntries(Object.entries(Lt.e).map((tt => {
```

#### 2660. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20375` → after: `L20464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20464) · [Before (L20375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20375)

```diff
-           Re = null !== (Qe = RQ[je]) && void 0 !== Qe ? Qe : Ee,
+           bt = null !== (pt = Up[ht]) && void 0 !== pt ? pt : zt,
```

#### 2661. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20389` → after: `L20478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20478) · [Before (L20389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20389)

```diff
-                 atlas: null === ee.atlasTexture ? be.d.getArmourAtlas() : be.d.getTexture(ee.atlasTexture, de.k.LIFEFORM_ATLAS).url,
+                 atlas: null === tt.atlasTexture ? Nt.b.getArmourAtlas() : Nt.b.getTexture(tt.atlasTexture, wt.g.LIFEFORM_ATLAS).url,
```

#### 2662. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20398` → after: `L20487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20487) · [Before (L20398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20398)

```diff
-           uR: aQ[le.handler],
+           wk: bp[Lt.handler],
```

#### 2663. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20404` → after: `L20493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20493) · [Before (L20404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20404)

```diff
-   41970: (ee, Qe, je) => {
+   42307: (tt, pt, ht) => {
```

#### 2664. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20408` → after: `L20497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20497) · [Before (L20408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20408)

```diff
-     var le = je(41021);
+     var Lt = ht(41316);
```

#### 2665. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20411` → after: `L20500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20500) · [Before (L20411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20411)

```diff
-       return null !== Qe && void 0 !== Qe ? Qe : le.e[ee]
+       return null !== pt && void 0 !== pt ? pt : Lt.c[tt]
```

#### 2666. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20414` → after: `L20503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20503) · [Before (L20414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20414)

```diff
-   41976: (ee, Qe, je) => {
+   42316: (tt, pt, ht) => {
```

#### 2667. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20416-L20417` → after: `L20505-L20506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20505-L20506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20505-L20506) · [Before (L20416-L20417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20416-L20417)

```diff
-       c: () => le,
-       f: () => Me
+       b: () => Lt,
+       c: () => Rt
```

#### 2668. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20425` → after: `L20514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20514) · [Before (L20425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20425)

```diff
-   41162: (ee, Qe, je) => {
+   41448: (tt, pt, ht) => {
```

#### 2669. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20427` → after: `L20516-L20517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20516-L20517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20516-L20517) · [Before (L20427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20427)

```diff
-       e: () => Pe,
+       d: () => it,
+       g: () => Ot,
```

#### 2670. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20429-L20430` → after: `L20519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20519) · [Before (L20429-L20430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20429-L20430)

```diff
-       j: () => pe,
-       m: () => Ne
+       l: () => Kt
```

#### 2671. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20432-L20441` → after: `L20521-L20530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20521-L20530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20521-L20530) · [Before (L20432-L20441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20432-L20441)

```diff
-     var le = je(41087),
-       Me = je(41208),
-       ae = je(41183),
-       Re = je(2913),
-       ne = je(41170),
-       Ye = je(41177),
-       re = je(40997),
-       oe = je(37339),
-       Ke = je(2166),
-       ie = je(4386);
+     var Lt = ht(41376),
+       Rt = ht(41501),
+       At = ht(41470),
+       bt = ht(2945),
+       Ut = ht(41455),
+       Gt = ht(41465),
+       et = ht(41301),
+       kt = ht(37652),
+       mt = ht(2213),
+       Tt = ht(4455);
```

#### 2672. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20446` → after: `L20535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20535) · [Before (L20446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20446)

```diff
-         keepTransforms: (0, Re.v)(ee),
+         keepTransforms: (0, bt.s)(tt),
```

#### 2673. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20454` → after: `L20543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20543) · [Before (L20454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20454)

```diff
-       return we.get((0, re.j)(ee, Qe))
+       return rt.get((0, et.h)(tt, pt))
```

#### 2674. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20458` → after: `L20547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20547) · [Before (L20458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20458)

```diff
-       return fe.has((0, re.j)(ee, Qe))
+       return ft.has((0, et.h)(tt, pt))
```

#### 2675. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20463` → after: `L20552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20552) · [Before (L20463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20463)

```diff
-       const Ae = (0, re.j)(Qe, je),
+       const Ot = (0, et.h)(pt, ht),
```

#### 2676. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20467` → after: `L20556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20556) · [Before (L20467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20467)

```diff
-         const Ne = await (0, re.k)(Qe, ee.CK.KN).catch((ee => {
+         const Kt = await (0, et.i)(pt, tt.Wm.bK).catch((tt => {
```

#### 2677. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20469` → after: `L20558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20558) · [Before (L20469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20469)

```diff
-               return ee instanceof oe.n ? 0 === ee.status || ee.status >= 500 || me.includes(ee.status) : (0, Ke.d)(ee) || (0, ie.e)(ee)
+               return tt instanceof kt.r ? 0 === tt.status || tt.status >= 500 || qt.includes(tt.status) : (0, mt.d)(tt) || (0, Tt.f)(tt)
```

#### 2678. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20472-L20473` → after: `L20561-L20562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20561-L20562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20561-L20562) · [Before (L20472-L20473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20472-L20473)

```diff
-           Pe = (0, re.f)(null !== je && void 0 !== je ? je : Qe, ee.CK.KN, (Qe => {
-             (0, le.p)(Qe, Ye.d), (0, ae.b)(Qe, ee.CK), (0, ne.c)(Qe), (0, le.N)(Qe)
+           it = (0, et.f)(null !== ht && void 0 !== ht ? ht : pt, tt.Wm.bK, (pt => {
+             (0, Lt.m)(pt, Gt.b), (0, At.c)(pt, tt.Wm), (0, Ut.d)(pt), (0, Lt.H)(pt)
```

#### 2679. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20475` → after: `L20564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20564) · [Before (L20475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20475)

```diff
-         (0, re.l)(Ne, Pe, {
+         (0, et.k)(Kt, it, {
```

#### 2680. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20479` → after: `L20568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20568) · [Before (L20479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20479)

```diff
-             (0, Me.h)(ee) || ee.yE().RV(ee)
+             (0, Rt.h)(tt) || tt.bJ().xJ(tt)
```

#### 2681. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20488` → after: `L20577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20577) · [Before (L20488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20488)

```diff
-   40997: (ee, Qe, je) => {
+   41301: (tt, pt, ht) => {
```

#### 2682. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20490` → after: `L20579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20579) · [Before (L20490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20490)

```diff
-       e: () => Se,
+       b: () => Yt,
```

#### 2683. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20492` → after: `L20581-L20582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20581-L20582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20581-L20582) · [Before (L20492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20492)

```diff
-       j: () => fe,
+       h: () => ft,
+       i: () => Kt,
```

#### 2684. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20494-L20495` → after: `L20584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20584) · [Before (L20494-L20495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20494-L20495)

```diff
-       l: () => ce,
-       p: () => me,
+       o: () => qt,
```

#### 2685. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20498-L20509` → after: `L20587-L20598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20587-L20598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20587-L20598) · [Before (L20498-L20509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20498-L20509)

```diff
-     var le = je(41004),
-       Me = je(41029),
-       ae = je(41040),
-       Re = je(41032),
-       ne = je(41099),
-       Ye = je(41087),
-       re = je(41149),
-       oe = je(40609),
-       Ke = je(40907),
-       ie = je(41055),
-       Ae = je(41080);
-     je(41135);
+     var Lt = ht(41307),
+       Rt = ht(41318),
+       At = ht(41327),
+       bt = ht(41323),
+       Ut = ht(41388),
+       Gt = ht(41376),
+       et = ht(41430),
+       kt = ht(40945),
+       mt = ht(41223),
+       Tt = ht(41332),
+       Ot = ht(41362);
+     ht(41419);
```

#### 2686. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20511` → after: `L20600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20600) · [Before (L20511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20511)

```diff
-     var we = je(41137);
+     var rt = ht(41422);
```

#### 2687. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20514` → after: `L20603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20603) · [Before (L20514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20514)

```diff
-       return Qe ? `${ee}|${Qe}` : ee
+       return pt ? `${tt}|${pt}` : tt
```

#### 2688. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20518` → after: `L20607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20607) · [Before (L20518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20518)

```diff
-       const je = (0, le.m)("Player", `${ee}.glb`).replace("model/gltf-binary;", "");
+       const ht = (0, Lt.r)("Player", `${tt}.glb`).replace("model/gltf-binary;", "");
```

#### 2689. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20525` → after: `L20614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20614) · [Before (L20525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20525)

```diff
-       ee.position.yje(0), ee.rotation = Ke.Qf.Zero(), ee.JK.yje(1), ee.QV();
+       tt.position.Eht(0), tt.rotation = mt.ar.Zero(), tt.sm.Eht(1), tt.WJ();
```

#### 2690. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20532` → after: `L20621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20621) · [Before (L20532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20532)

```diff
-         ee.position.yje(0), ee.rotationQuaternion ? ee.rotationQuaternion.set(0, 0, 0, 1) : ee.rotation.yje(0), ee.JK.yje(1), ee.QV();
+         tt.position.Eht(0), tt.rotationQuaternion ? tt.rotationQuaternion.set(0, 0, 0, 1) : tt.rotation.Eht(0), tt.sm.Eht(1), tt.WJ();
```

#### 2691. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20540-L20542` → after: `L20629-L20631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20629-L20631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20629-L20631) · [Before (L20540-L20542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20540-L20542)

```diff
-       return (0, Ae.c)({
-         name: `${ee}Attachment`,
-         KN: Qe,
+       return (0, Ot.e)({
+         name: `${tt}Attachment`,
+         bK: pt,
```

#### 2692. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20545` → after: `L20634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20634) · [Before (L20545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20545)

```diff
-           transparencyMode: Re.e.MATERIAL_ALPHATEST,
+           transparencyMode: bt.b.MATERIAL_ALPHATEST,
```

#### 2693. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20548` → after: `L20637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20637) · [Before (L20548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20548)

```diff
-             url: (0, le.m)("Player", `${ee}.png`),
+             url: (0, Lt.r)("Player", `${tt}.png`),
```

#### 2694. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20551` → after: `L20640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20640) · [Before (L20551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20551)

```diff
-             samplingMode: ne.h.nearestNearestMipLinear,
+             samplingMode: Ut.g.nearestNearestMipLinear,
```

#### 2695. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20560-L20561` → after: `L20649-L20650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20649-L20650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20649-L20650) · [Before (L20560-L20561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20560-L20561)

```diff
-           (0, Ye.p)(Qe, ie.e);
-           const le = (0, oe.d)(ee);
+           (0, Gt.m)(pt, Tt.b);
+           const Lt = (0, kt.c)(tt);
```

#### 2696. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20563-L20564` → after: `L20652-L20653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20652-L20653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20652-L20653) · [Before (L20563-L20564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20563-L20564)

```diff
-             const ee = (0, re.c)(le);
-             0, (0, Ye.p)(Qe, re.b, ee)
+             const tt = (0, et.d)(Lt);
+             0, (0, Gt.m)(pt, et.c, tt)
```

#### 2697. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20578` → after: `L20667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20667) · [Before (L20578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20578)

```diff
-         if (ne.getVerticesData("uv")) ne.material = Qe, (0, Me.u)(ne) || (0, Me.x)(ne, 1 / 512), ve(ne), ne.sideOrientation = null !== je && void 0 !== je && je.backFaceCulling ? Re.e.ClockWiseSideOrientation : Re.e.CounterClockWiseSideOrientation, null === je || void 0 === je || … [truncated]
+         if (Ut.getVerticesData("uv")) Ut.material = pt, (0, Rt.s)(Ut) || (0, Rt.D)(Ut, 1 / 512), Qt(Ut), Ut.sideOrientation = null !== ht && void 0 !== ht && ht.backFaceCulling ? bt.b.ClockWiseSideOrientation : bt.b.CounterClockWiseSideOrientation, null === ht || void 0 === ht || … [truncated]
```

#### 2698. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20584` → after: `L20673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20673) · [Before (L20584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20584)

```diff
-       ee.VV("aHueColour", 4), ee.eZ.aHueColour = new ae.e(0, 0, 0, 0)
+       tt.I9("aHueColour", 4), tt.R6.aHueColour = new At.d(0, 0, 0, 0)
```

#### 2699. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20595-L20596` → after: `L20684-L20685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20684-L20685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20684-L20685) · [Before (L20595-L20596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20595-L20596)

```diff
-       const je = Qe ? new ae.e(Qe[0] / 255, Qe[1] / 255, Qe[2] / 255, 1) : new ae.e(0, 0, 0, 0);
-       for (const le of [ee, ...ee.getChildMeshes()]) le.eZ && (le.eZ.aHueColour = je)
+       const ht = pt ? new At.d(pt[0] / 255, pt[1] / 255, pt[2] / 255, 1) : new At.d(0, 0, 0, 0);
+       for (const Lt of [tt, ...tt.getChildMeshes()]) Lt.R6 && (Lt.R6.aHueColour = ht)
```

#### 2700. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20599` → after: `L20688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20688) · [Before (L20599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20599)

```diff
-   41004: (ee, Qe, je) => {
+   41307: (tt, pt, ht) => {
```

#### 2701. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20601-L20605` → after: `L20690-L20692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20690-L20692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20690-L20692) · [Before (L20601-L20605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20601-L20605)

```diff
-       c: () => Ae,
-       d: () => ie,
-       e: () => Ye,
-       i: () => we,
-       m: () => ne,
+       b: () => Ot,
+       f: () => Tt,
+       j: () => Gt,
```

#### 2702. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20607-L20608` → after: `L20694-L20697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20694-L20697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20694-L20697) · [Before (L20607-L20608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20607-L20608)

```diff
-       o: () => re,
-       s: () => Ke
+       r: () => Ut,
+       s: () => ft,
+       v: () => et,
+       w: () => mt
```

#### 2703. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20610-L20613` → after: `L20699-L20702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20699-L20702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20699-L20702) · [Before (L20610-L20613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20610-L20613)

```diff
-     var le = je(28),
-       Me = je(41021),
-       ae = je(39995),
-       Re = je(2981);
+     var Lt = ht(26),
+       Rt = ht(41316),
+       At = ht(40324),
+       bt = ht(3028);
```

#### 2704. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20616` → after: `L20705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20705) · [Before (L20616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20616)

```diff
-       return je(41013)(`./${ee}/${Qe}`)
+       return ht(41311)(`./${tt}/${pt}`)
```

#### 2705. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20625` → after: `L20714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20714) · [Before (L20625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20625)

```diff
-       const ae = le.i.subscribe(`otherEntitySettingsClientifiedEId|${Qe}|multilineTextBox`, (je => {
+       const At = Lt.m.subscribe(`otherEntitySettingsClientifiedEId|${pt}|multilineTextBox`, (ht => {
```

#### 2706. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20628` → after: `L20717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20717) · [Before (L20628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20628)

```diff
-       return oe(ee, Qe, null === (je = ee.DN[ee.TE]) || void 0 === je || null === (Me = je[Qe]) || void 0 === Me ? void 0 : Me.multilineTextBox), ae
+       return kt(tt, pt, null === (ht = tt.ti[tt.LJ]) || void 0 === ht || null === (Rt = ht[pt]) || void 0 === Rt ? void 0 : Rt.multilineTextBox), At
```

#### 2707. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20632-L20633` → after: `L20721-L20722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20721-L20722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20721-L20722) · [Before (L20632-L20633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20632-L20633)

```diff
-       const le = ee.qL.aMe(Qe, "entityMultilineTextBox");
-       null === je || void 0 === je ? le && ee.qL.cV(Qe, "entityMultilineTextBox") : le || ee.qL.KV(Qe, "entityMultilineTextBox")
+       const Lt = tt.fC.TRt(pt, "entityMultilineTextBox");
+       null === ht || void 0 === ht ? Lt && tt.fC.B5(pt, "entityMultilineTextBox") : Lt || tt.fC.Y5(pt, "entityMultilineTextBox")
```

#### 2708. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20638` → after: `L20727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20727) · [Before (L20638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20638)

```diff
-         ae = ee.qL.getState(Qe, "meshRotation");
+         At = tt.fC.getState(pt, "meshRotation");
```

#### 2709. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20643-L20646` → after: `L20732-L20735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20732-L20735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20732-L20735) · [Before (L20643-L20646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20643-L20646)

```diff
-       const Qe = (0, Re.i)();
-       if (Qe.DN[Qe.TE][ee]) return;
-       const je = (0, ae.c)(ee);
-       Qe.DN[Qe.TE][ee] = {}, Qe.DN[Qe.TE][je] = {}, Qe.DN[Qe.Ix][ee] = {}, Qe.DN[Qe.Ix][je] = {}
+       const pt = (0, bt.d)();
+       if (pt.ti[pt.LJ][tt]) return;
+       const ht = (0, At.b)(tt);
+       pt.ti[pt.LJ][tt] = {}, pt.ti[pt.LJ][ht] = {}, pt.ti[pt.fS][tt] = {}, pt.ti[pt.fS][ht] = {}
```

#### 2710. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20650-L20652` → after: `L20739-L20741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20739-L20741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20739-L20741) · [Before (L20650-L20652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20650-L20652)

```diff
-       const le = (0, Re.i)(),
-         Me = (0, ae.c)(ee);
-       le.DN[le.TE][ee][Qe] = je, le.DN[le.TE][Me][Qe] = je, le.DN[le.Ix][ee][Qe] = je, le.DN[le.Ix][Me][Qe] = je, we(ee, Qe, je)
+       const Lt = (0, bt.d)(),
+         Rt = (0, At.b)(tt);
+       Lt.ti[Lt.LJ][tt][pt] = ht, Lt.ti[Lt.LJ][Rt][pt] = ht, Lt.ti[Lt.fS][tt][pt] = ht, Lt.ti[Lt.fS][Rt][pt] = ht, rt(tt, pt, ht)
```

#### 2711. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20656-L20658` → after: `L20745-L20747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20745-L20747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20745-L20747) · [Before (L20656-L20658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20656-L20658)

```diff
-       const Re = void 0 === je ? Me.e[Qe] : je,
-         ne = (0, ae.c)(ee);
-       le.i.iK(`otherEntitySettings|${Qe}`, {
+       const bt = void 0 === ht ? Rt.c[pt] : ht,
+         Ut = (0, At.b)(tt);
+       Lt.m.bm(`otherEntitySettings|${pt}`, {
```

#### 2712. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20661` → after: `L20750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20750) · [Before (L20661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20661)

```diff
-       }), le.i.iK(`otherEntitySettings|${ee}|${Qe}`, Re), le.i.iK(`otherEntitySettingsClientifiedEId|${ne}|${Qe}`, Re)
+       }), Lt.m.bm(`otherEntitySettings|${tt}|${pt}`, bt), Lt.m.bm(`otherEntitySettingsClientifiedEId|${Ut}|${pt}`, bt)
```

#### 2713. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20665-L20666` → after: `L20754-L20755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20754-L20755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20754-L20755) · [Before (L20665-L20666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20665-L20666)

```diff
-       const le = ee.qL.WMe(Qe);
-       le && (null !== le.uE ? ee.CK.XE.sG(le.uE, je) : ee.CK.eie(le.mesh, je))
+       const Lt = tt.fC.NRt(pt);
+       Lt && (null !== Lt.dJ ? tt.Wm.QJ.RD(Lt.dJ, ht) : tt.Wm.ITt(Lt.mesh, ht))
```

#### 2714. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20669` → after: `L20758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20758) · [Before (L20669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20669)

```diff
-   41946: (ee, Qe, je) => {
+   42285: (tt, pt, ht) => {
```

#### 2715. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20672` → after: `L20761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20761) · [Before (L20672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20672)

```diff
-       const Me = null === (je = ee.qL.Aae(Qe)) || void 0 === je ? void 0 : je.YL;
+       const Rt = null === (ht = tt.fC.qAt(pt)) || void 0 === ht ? void 0 : ht.bC;
```

#### 2716. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20676` → after: `L20765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20765) · [Before (L20676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20676)

```diff
-       d: () => le
+       c: () => Lt
```

#### 2717. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20679` → after: `L20768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20768) · [Before (L20679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20679)

```diff
-   41806: (ee, Qe, je) => {
+   42132: (tt, pt, ht) => {
```

#### 2718. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20681` → after: `L20770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20770) · [Before (L20681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20681)

```diff
-       b: () => Ye,
+       e: () => Gt,
```

#### 2719. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20685-L20689` → after: `L20774-L20778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20774-L20778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20774-L20778) · [Before (L20685-L20689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20685-L20689)

```diff
-     var le = je(41087),
-       Me = je(41344),
-       ae = je(41811),
-       Re = je(41183),
-       ne = je(2981);
+     var Lt = ht(41376),
+       Rt = ht(41659),
+       At = ht(42140),
+       bt = ht(41470),
+       Ut = ht(3028);
```

#### 2720. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20692-L20694` → after: `L20781-L20783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20781-L20783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20781-L20783) · [Before (L20692-L20694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20692-L20694)

```diff
-       (0, ae.e)(ee, (ee => {
-         const Qe = (0, le.fb)(ee);
-         Qe && !(0, le.w)(Qe, Re.f.name) && (0, Re.b)(Qe, (0, ne.i)().CK)
+       (0, At.c)(tt, (tt => {
+         const pt = (0, Lt.$)(tt);
+         pt && !(0, Lt.r)(pt, bt.g.name) && (0, bt.c)(pt, (0, Ut.d)().Wm)
```

#### 2721. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20703` → after: `L20792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20792) · [Before (L20703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20703)

```diff
-       ee.VV("aLightLevels", 4), ee.eZ.aLightLevels = (0, Me.m)()
+       tt.I9("aLightLevels", 4), tt.R6.aLightLevels = (0, Rt.r)()
```

#### 2722. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20706` → after: `L20795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20795) · [Before (L20706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20706)

```diff
-   40886: (ee, Qe, je) => {
+   41202: (tt, pt, ht) => {
```

#### 2723. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20708` → after: `L20797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20797) · [Before (L20708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20708)

```diff
-       d: () => pe,
+       e: () => ot,
```

#### 2724. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20710` → after: `L20799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20799) · [Before (L20710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20710)

```diff
-       k: () => me
+       h: () => qt
```

#### 2725. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20712-L20724` → after: `L20801-L20813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20801-L20813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20801-L20813) · [Before (L20712-L20724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20712-L20724)

```diff
-     var le = je(41344),
-       Me = je(41212),
-       ae = je(41032),
-       Re = je(2981),
-       ne = je(2960),
-       Ye = je(39995),
-       re = je(40895),
-       oe = je(41449),
-       Ke = je(41462),
-       ie = je(40907),
-       Ae = je(3600),
-       we = je(41467),
-       fe = je(40978);
+     var Lt = ht(41659),
+       Rt = ht(41508),
+       At = ht(41323),
+       bt = ht(3028),
+       Ut = ht(3006),
+       Gt = ht(40324),
+       et = ht(41208),
+       kt = ht(41788),
+       mt = ht(41808),
+       Tt = ht(41223),
+       Ot = ht(3658),
+       rt = ht(41816),
+       ft = ht(41290);
```

#### 2726. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20736-L20739` → after: `L20825-L20828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20825-L20828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20825-L20828) · [Before (L20736-L20739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20736-L20739)

```diff
-           wj: je,
-           fj: le,
-           Nj: Me
-         } = Qe, ae = (0, Ye.c)(je), Re = (0, fe.c)(ee);
+           Uh: ht,
+           Gh: Lt,
+           eh: Rt
+         } = pt, At = (0, Gt.b)(ht), bt = (0, ft.d)(tt);
```

#### 2727. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20741-L20742` → after: `L20830-L20831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20830-L20831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20830-L20831) · [Before (L20741-L20742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20741-L20742)

```diff
-         const ne = ee.qL.WMe(ae);
-         if (ne && null === ne.uE) return;
+         const Ut = tt.fC.NRt(At);
+         if (Ut && null === Ut.dJ) return;
```

#### 2728. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20748` → after: `L20837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20837) · [Before (L20748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20748)

```diff
-       for (const je of (0, fe.c)(ee).getAttachments(Qe)) ce(ee, je)
+       for (const ht of (0, ft.d)(tt).getAttachments(pt)) It(tt, ht)
```

#### 2729. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20752` → after: `L20841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20841) · [Before (L20752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20752)

```diff
-       (0, fe.c)((0, Re.i)()).clearAttachments((0, Ye.c)(ee))
+       (0, ft.d)((0, bt.d)()).clearAttachments((0, Gt.b)(tt))
```

#### 2730. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20758-L20761` → after: `L20847-L20850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20847-L20850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20847-L20850) · [Before (L20758-L20761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20758-L20761)

```diff
-           wj: je,
-           fj: le,
-           Nj: Me
-         } = Qe, ae = (0, Ye.c)(je), Re = ee.qL.WMe(ae);
+           Uh: ht,
+           Gh: Lt,
+           eh: Rt
+         } = pt, At = (0, Gt.b)(ht), bt = tt.fC.NRt(At);
```

#### 2731. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20763-L20765` → after: `L20852-L20854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20852-L20854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20852-L20854) · [Before (L20763-L20765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20763-L20765)

```diff
-         const ne = Re.uE;
-         if (null === ne) return console.error(`attachMeshToEntity: parent ${je} has no thin instance - not supported`), null;
-         const re = ee.CK.XE,
+         const Ut = bt.dJ;
+         if (null === Ut) return console.error(`attachMeshToEntity: parent ${ht} has no thin instance - not supported`), null;
+         const et = tt.Wm.QJ,
```

#### 2732. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20767` → after: `L20856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20856) · [Before (L20767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20767)

```diff
-         return null === oe ? (console.error(`Couldn't find node ${le} on ${je} to attach mesh ${Me}`), null) : {
+         return null === kt ? (console.error(`Couldn't find node ${Lt} on ${ht} to attach mesh ${Rt}`), null) : {
```

#### 2733. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20783` → after: `L20872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20872) · [Before (L20783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20783)

```diff
-       }(ee, je), Qe.Nj && function(ee, Qe, je) {
+       }(tt, ht), pt.eh && function(tt, pt, ht) {
```

#### 2734. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20785-L20789` → after: `L20874-L20878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20874-L20878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20874-L20878) · [Before (L20785-L20789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20785-L20789)

```diff
-           wj: le,
-           Nj: ne,
-           fj: Ye,
-           Pj: re,
-           mj: oe
+           Uh: Lt,
+           eh: Ut,
+           Gh: Gt,
+           kh: et,
+           mh: kt
```

#### 2735. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20795` → after: `L20884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20884) · [Before (L20795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20795)

```diff
-         } = Qe, ce = (0, Ae.t)(ne);
+         } = pt, It = (0, Ot.s)(Ut);
```

#### 2736. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20800` → after: `L20889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L20889) · [Before (L20800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L20800)

```diff
-         } = ce, Te = (0, fe.c)(ee).bumpAttachmentGeneration(pe, Ye), Ue = {
+         } = It, dt = (0, ft.d)(tt).bumpAttachmentGeneration(ot, Gt), Wt = {
```
