# Changed — Bundle Modifications Report (Part 017 / 144)

- **Updated at**: `2026-12-15T07:40 JST`
- **Part**: `17 / 144` (**385** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (wzxp2c.0107583b → v5qzeo.0542a4bb · continued)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (2938 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 1285. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12629` → after: `L12336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12336) · [Before (L12629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12629)

```diff
-         this.Kp && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.Kp) && (this.Kp.holdUpdates(), this.chestsWithUpdatesHeld.add(this.Kp))
+         this.TY && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.TY) && (this.TY.holdUpdates(), this.chestsWithUpdatesHeld.add(this.TY))
```

#### 1286. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12633-L12637` → after: `L12340-L12344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12340-L12344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12340-L12344) · [Before (L12633-L12637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12633-L12637)

```diff
-           fp: this.playerInventory.stringify(),
-           Kp: this.Kp ? this.Kp.stringify() : null,
-           Np: this.Np,
-           po: JSON.stringify(this.po),
-           oo: this.Kp ? this.Kp.numSlots : null
+           XY: this.playerInventory.stringify(),
+           TY: this.TY ? this.TY.stringify() : null,
+           RY: this.RY,
+           SY: JSON.stringify(this.SY),
+           JY: this.TY ? this.TY.numSlots : null
```

#### 1287. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12642-L12646` → after: `L12349-L12353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12349-L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12349-L12353) · [Before (L12642-L12646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12642-L12646)

```diff
-           fp: op,
-           Kp: gp,
-           Np: Zp,
-           po: Tp,
-           oo: zp
+           XY: QY,
+           TY: bY,
+           RY: lY,
+           SY: HY,
+           JY: vY
```

#### 1288. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12648` → after: `L12355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12355) · [Before (L12648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12648)

```diff
-         this.playerInventory.loadFromString(op), gp ? (this.loadOpenChestFromStr(gp, null !== zp && void 0 !== zp ? zp : po.g), this.Np = Zp || null, this.po = JSON.parse(Tp) || null) : (this.Kp = null, this.Np = null, this.po = null)
+         this.playerInventory.loadFromString(QY), bY ? (this.loadOpenChestFromStr(bY, null !== vY && void 0 !== vY ? vY : QQ.j), this.RY = lY || null, this.SY = JSON.parse(HY) || null) : (this.TY = null, this.RY = null, this.SY = null)
```

#### 1289. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12651-L12652` → after: `L12358-L12359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12358-L12359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12358-L12359) · [Before (L12651-L12652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12651-L12652)

```diff
-         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : po.g;
-         return this.Kp = qg(this.sb, this.playerInventory.state.TTp, (pp => {
+         let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QQ.j;
+         return this.TY = Cb(this.hf, this.playerInventory.state.tHY, (YY => {
```

#### 1290. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12655` → after: `L12362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12362) · [Before (L12655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12655)

```diff
-         }), op), this.holdChestUpdates(), this.Kp.loadFromString(pp), this.Kp
+         }), QY), this.holdChestUpdates(), this.TY.loadFromString(YY), this.TY
```

#### 1291. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12663-L12667` → after: `L12370-L12374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12370-L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12370-L12374) · [Before (L12663-L12667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12663-L12667)

```diff
-         const pp = (0, bp.e)().client.inventoryPrediction.record(go.swap(op, gp));
-         (0, lp.sendColyMessage)(jp.Qc, {
-           UD: op,
-           rD: gp,
-           sO: pp
+         const YY = (0, fY.c)().client.inventoryPrediction.record(lQ.swap(QY, bY));
+         (0, ZY.sendColyMessage)(CY.Kc, {
+           lB: QY,
+           HB: bY,
+           Fq: YY
```

#### 1292. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12675-L12676` → after: `L12382-L12383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12382-L12383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12382-L12383) · [Before (L12675-L12676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12675-L12676)

```diff
-       if (Zp && !(0, bp.g)().iJ.aDp(pp.sb.dW).isAlive) return !1;
-       if (op >= pp.playerInventory.numSlots && !pp.Kp && !pp.inCreative) return !1;
+       if (lY && !(0, fY.d)().Xw.OBY(YY.hf.pM).isAlive) return !1;
+       if (QY >= YY.playerInventory.numSlots && !YY.TY && !YY.inCreative) return !1;
```

#### 1293. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12678` → after: `L12385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12385) · [Before (L12678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12678)

```diff
-       if (null !== Tp && void 0 !== Tp && Tp.amount && Tp.amount <= 0) return console.error(new Error(`Found item ${Tp.name} with non-positive amount ${Tp.amount}`).stack), !1;
+       if (null !== HY && void 0 !== HY && HY.amount && HY.amount <= 0) return console.error(new Error(`Found item ${HY.name} with non-positive amount ${HY.amount}`).stack), !1;
```

#### 1294. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12680-L12681` → after: `L12387-L12388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12387-L12388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12387-L12388) · [Before (L12680-L12681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12680-L12681)

```diff
-       if (op < pp.playerInventory.numSlots ? zp = pp.playerInventory.removeItem(op, gp) : pp.Kp ? zp = pp.Kp.removeItem(op - pp.playerInventory.numSlots, gp) : (console.assert(pp.inCreative, "Must be in creative to get here"), zp = !0), !zp) return !1;
-       const Op = (0, bp.e)().client.inventoryPrediction.record(go.remove(op, gp, Tp.name));
+       if (QY < YY.playerInventory.numSlots ? vY = YY.playerInventory.removeItem(QY, bY) : YY.TY ? vY = YY.TY.removeItem(QY - YY.playerInventory.numSlots, bY) : (console.assert(YY.inCreative, "Must be in creative to get here"), vY = !0), !vY) return !1;
+       const qY = (0, fY.c)().client.inventoryPrediction.record(lQ.remove(QY, bY, HY.name));
```

#### 1295. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12685-L12692` → after: `L12392-L12399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12392-L12399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12392-L12399) · [Before (L12685-L12692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12685-L12692)

```diff
-           sb: Zp
-         } = pp, zp = null !== (Dp = Zp.lDp) && void 0 !== Dp ? Dp : Zp.camera.nZp(), ap = [zp[0], zp[1], zp[2]];
-         (0, lp.sendColyMessage)(jp.ib, {
-           Aa: op,
-           ya: Tp.typeObj.id,
-           sa: gp,
-           sO: Op,
-           Ja: ap
+           hf: lY
+         } = YY, vY = null !== (BY = lY.EBY) && void 0 !== BY ? BY : lY.camera.CHY(), VY = [vY[0], vY[1], vY[2]];
+         (0, ZY.sendColyMessage)(CY.cb, {
+           pV: QY,
+           ZV: HY.typeObj.id,
+           fV: bY,
+           Fq: qY,
+           CV: VY
```

#### 1296. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12694` → after: `L12401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12401) · [Before (L12694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12694)

```diff
-         const Bp = (0, bp.e)(),
+         const yY = (0, fY.c)(),
```

#### 1297. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12699-L12706` → after: `L12406-L12413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12406-L12413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12406-L12413) · [Before (L12699-L12706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12699-L12706)

```diff
-         Ip && Bp.getClientPredictedOption(Zp.dW, "predictDroppedItems") && Bp.client.itemDropPrediction.predictPlayerDrop(Op, Tp.typeObj.id, gp, Tp.attributes, Bp.getLifeformEyePos(Zp.dW, !1), Ip), pp.sb.iJ.zDp(pp.sb.dW).setArmsAreSwinging();
-         const qp = (0, bp.g)().iJ.xG(pp.sb.dW);
-         qp.hasSwingAnimation() && qp.trySwingBlock(Date.now()), (0, bp.e)().client.triggerGameCallback("onPlayerDropItem", pp.sb.dW, Tp.name, gp, op)
-       } else(0, lp.sendColyMessage)(jp.Ac, {
-         mD: op,
-         WD: Tp.typeObj.id,
-         cD: gp,
-         sO: Op
+         pY && yY.getClientPredictedOption(lY.pM, "predictDroppedItems") && yY.client.itemDropPrediction.predictPlayerDrop(qY, HY.typeObj.id, bY, HY.attributes, yY.getLifeformEyePos(lY.pM, !1), pY), YY.hf.Xw.zBY(YY.hf.pM).setArmsAreSwinging();
+         const oY = (0, fY.d)().Xw.wR(YY.hf.pM);
+         oY.hasSwingAnimation() && oY.trySwingBlock(Date.now()), (0, fY.c)().client.triggerGameCallback("onPlayerDropItem", YY.hf.pM, HY.name, bY, QY)
+       } else(0, ZY.sendColyMessage)(CY.yc, {
+         GB: QY,
+         AB: HY.typeObj.id,
+         LB: bY,
+         Fq: qY
```

#### 1298. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12713` → after: `L12420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12420) · [Before (L12713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12713)

```diff
-         const pp = (0, bp.e)().client.inventoryPrediction.record(go.moveWithAmount(op, gp, Zp));
+         const YY = (0, fY.c)().client.inventoryPrediction.record(lQ.moveWithAmount(QY, bY, lY));
```

#### 1299. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12715-L12718` → after: `L12422-L12425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12422-L12425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12422-L12425) · [Before (L12715-L12718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12715-L12718)

```diff
-           WO: op,
-           cO: gp,
-           GO: Zp,
-           sO: pp
+           mq: QY,
+           Pq: bY,
+           rq: lY,
+           Fq: YY
```

#### 1300. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12728-L12734` → after: `L12435-L12441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12435-L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12435-L12441) · [Before (L12728-L12734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12728-L12734)

```diff
-         const pp = (0, bp.e)().client.inventoryPrediction.record(go.moveIntoIdxs(op, gp, Zp, Op));
-         (0, lp.sendColyMessage)(jp.Db, {
-           lD: op,
-           bD: gp,
-           jD: Zp,
-           qD: Op,
-           sO: pp
+         const YY = (0, fY.c)().client.inventoryPrediction.record(lQ.moveIntoIdxs(QY, bY, lY, qY));
+         (0, ZY.sendColyMessage)(CY.Cb, {
+           Sq: QY,
+           Jq: bY,
+           kq: lY,
+           YB: qY,
+           Fq: YY
```

#### 1301. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12739` → after: `L12446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12446) · [Before (L12739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12739)

```diff
-     atob("b3d0bXh6OGUxdg=="), (0, cp.m)("Air"), (0, cp.m)("Fat Cactus"), (0, cp.m)("Fat Cactus|Growing"), (0, cp.m)("Dry Fat Cactus"), (0, cp.m)("Obsidian"), Pp.e.OneOne;
+     atob("ZGU5eHQ5NXl6ZWM="), (0, EY.h)("Air"), (0, EY.h)("Fat Cactus"), (0, EY.h)("Fat Cactus|Growing"), (0, EY.h)("Dry Fat Cactus"), (0, EY.h)("Obsidian"), IY.g.OneOne;
```

#### 1302. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12741` → after: `L12448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12448) · [Before (L12741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12741)

```diff
-     const Vg = ["length", 3, 60, 0, "b", 2, 1, !1, 233, "c", 6, null, 75, "d", 10, "a", 63, void 0, 4, 5, 158, 187, !0, 7, 11, "h", 131, "f", 189, 175, 112, "j", 53, "e"];
+     const Db = [0, "length", 2, 1, 3, 220, 8, 16, 37, 118, "JaN7WE", "8", 512, 235, "012345", 4, "c", 34, 15, "d", "f", 168, 5, 6, 144, 169, "b", 1023, 63, 128, 12, 100, "a", 255, 70, 32, 24, 22, 7, 18, 10, 19, 64, 88, 65535, 159, 61, null, 206, "h", 36, 161, "i", "j"];
```

#### 1303. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12747-L12762` → after: `L12454-L12459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12454-L12459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12454-L12459) · [Before (L12747-L12762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12747-L12762)

```diff
-     }
-     "jlnFTe" in vg && function(...pp) {
-       pp[Vg[0]] = Vg[3]
-     }(), ((...pp) => {
-       Sg(pp[Vg[0]] = Vg[3], pp[Vg[32]] = Vg[3], dg = (...op) => {
-         if (op[Vg[0]] = Vg[5], "RJ03I3g" in vg && (module.exports = async (pp = () => {
-             throw new Error("No redacted path provided")
-           }) => {
-             const op = new Set(process.argv.slice(Vg[5]));
-             if (!op.has("--version")) {
-               if (op.size !== Vg[6]) return Vg[7];
-               if (!op.has("-v")) return Vg[7]
-             }
-             return await (async () => void 0 === await pp() ? " (local)" : "")(), Vg[22]
-           }), Sg(op[-Vg[8]] = op[Vg[3]].getItemId(op[Vg[6]] === Vg[11] || void 0 === op[Vg[6]] ? void 0 : op[Vg[6]].name), op[-Vg[8]] = op[-Vg[8]] << Vg[1]), (0, lp.isInitSendColyMessage)(lp.sendColyMessage))
-           if (hp) {
+     }(() => {
+       let YY = Db[0];
+       eb = (...QY) => {
+         if (Ab(QY[Db[1]] = Db[2], QY[Db[2]] = QY[Db[0]].getItemId(QY[Db[3]] === Db[47] || void 0 === QY[Db[3]] ? void 0 : QY[Db[3]].name), QY[Db[2]] = QY[Db[2]] << Db[4]), (0, ZY.isInitSendColyMessage)(ZY.sendColyMessage))
+           if (TY) QY[Db[2]] = QY[Db[2]] | Db[15];
+           else {
```

#### 1304. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12764-L12782` → after: `L12461-L12466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12461-L12466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12461-L12466) · [Before (L12764-L12782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12764-L12782)

```diff
-               pp[Vg[0]] = Vg[3]
-             }
-             "vfn4Wc9" in vg && gp(), op[-Vg[8]] = op[-Vg[8]] | Vg[18]
-           } else {
-             function Zp() {
-               var pp, op, gp;
-               Sg(pp = function(...Zp) {
-                 for (Zp[Vg[0]] = Vg[18], Zp[Vg[15]] = Zp[Vg[1]]; Zp[Vg[15]] < Zp[Vg[5]]; Zp[Vg[15]]++) {
-                   if (Zp[Vg[6]].length !== Zp[Vg[15]]) return;
-                   for (Zp[Vg[19]] = Vg[3]; Zp[Vg[19]] < Zp[Vg[5]]; Zp[Vg[19]]++) gp(Zp[Vg[6]], [Zp[Vg[15]], Zp[Vg[19]]]) && (Sg(Zp[Vg[6]].push([Zp[Vg[15]], Zp[Vg[19]]]), pp(Zp[Vg[3]], Zp[Vg[6]], Zp[Vg[5]], Zp[Vg[15]] + Vg[6])), Zp[Vg[6]].length === Zp[Vg[5]] && Zp[Vg[3]].push(op( … [truncated]
-                 }
-               }, op = function(...pp) {
-                 for (Sg(pp[Vg[0]] = Vg[6], pp[Vg[20]] = [], pp[Vg[5]] = pp[Vg[3]].length), pp[Vg[1]] = Vg[3]; pp[Vg[1]] < pp[Vg[5]]; pp[Vg[1]]++)
-                   for (pp[Vg[20]][pp[Vg[1]]] = "", pp[Vg[18]] = Vg[3]; pp[Vg[18]] < pp[Vg[5]]; pp[Vg[18]]++) pp[Vg[20]][pp[Vg[1]]] += pp[Vg[3]][pp[Vg[1]]][Vg[6]] === pp[Vg[18]] ? "Q" : ".";
-                 return pp[Vg[20]]
-               }, gp = function(...pp) {
- ... (3 more removed lines; see GitHub link above)
+               Ab(YY[Db[1]] = Db[0], YY[Db[19]] = function(...QY) {
+                 return Ab(QY[Db[1]] = Db[2], QY[Db[32]] = [], QY[Db[26]] = QY[Db[0]].length, QY[Db[0]].sort(((YY, QY) => YY - QY)), YY[Db[46]](QY[Db[32]], [], Db[0], QY[Db[26]], QY[Db[0]], QY[Db[3]])), QY[Db[32]]
+               }, YY[Db[46]] = function(...QY) {
+                 if (Ab(QY[Db[1]] = Db[23], QY[-Db[36]] = Db[47]), !(QY[Db[22]] < Db[0])) {
+                   if (QY[Db[22]] === Db[0]) return QY[Db[0]].push(QY[Db[3]]);
+                   for (QY[Db[26]] = QY[Db[2]]; QY[Db[26]] < QY[Db[4]] && !(QY[Db[15]][QY[Db[26]]] > QY[Db[22]]); QY[Db[26]]++) QY[Db[26]] > QY[Db[2]] && QY[Db[15]][QY[Db[26]]] === QY[Db[15]][QY[Db[26]] - Db[3]] || Ab(QY[-Db[36]] = Array.from(QY[Db[3]]), QY[-Db[36]].push(QY[Db[15] … [truncated]
```

#### 1305. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12784-L12788` → after: `L12468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12468) · [Before (L12784-L12788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12784-L12788)

```diff
-                 return Vg[22]
-               }, console.log((function(op) {
-                 var gp = [];
-                 return (op === Vg[6] || op >= Vg[18]) && pp(gp, [], op, Vg[3]), gp
-               })))
+               }, console.log(YY[Db[19]]))
```

#### 1306. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12790` → after: `L12470-L12472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12470-L12472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12470-L12472) · [Before (L12790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12790)

```diff
-             if ("OApMYj" in vg && Zp(), lp.butto) {
+             if ("GTLxqdz" in Gb && bY(), ZY.butto) QY[Db[2]] = QY[Db[2]] | Db[22];
+             else if (YY++ === Db[15]) Ab(YY = Db[0], QY[Db[2]] = QY[Db[2]] | Db[2]);
+             else {
```

#### 1307. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12792-L12821` → after: `L12474-L12480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12474-L12480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12474-L12480) · [Before (L12792-L12821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12792-L12821)

```diff
-                 Sg(pp[Vg[0]] = Vg[3], pp[Vg[4]] = function(...op) {
-                   return Sg(op[Vg[0]] = Vg[5], op[Vg[5]] = [], op[Vg[1]] = op[Vg[3]].length, op[Vg[3]].sort(((pp, op) => pp - op)), pp[Vg[9]](op[Vg[5]], [], Vg[3], op[Vg[1]], op[Vg[3]], op[Vg[6]])), op[Vg[5]]
-                 }, pp[Vg[9]] = function(...op) {
-                   if (Sg(op[Vg[0]] = Vg[10], op[Vg[15]] = Vg[11]), !(op[Vg[19]] < Vg[3])) {
-                     if (op[Vg[19]] === Vg[3]) return op[Vg[3]].push(op[Vg[6]]);
-                     for (op[Vg[23]] = op[Vg[5]]; op[Vg[23]] < op[Vg[1]] && !(op[Vg[18]][op[Vg[23]]] > op[Vg[19]]); op[Vg[23]]++) op[Vg[23]] > op[Vg[5]] && op[Vg[18]][op[Vg[23]]] === op[Vg[18]][op[Vg[23]] - Vg[6]] || Sg(op[Vg[15]] = Array.from(op[Vg[6]]), op[Vg[15]].push(op[Vg[18] … [truncated]
-                   }
-                 }, console.log(pp[Vg[4]]))
-               }
-               "eSapJJ" in vg && Tp(), op[-Vg[8]] = op[-Vg[8]] | Vg[19]
-             } else {
-               function zp() {
-                 console.log((function(...pp) {
-                   if (Sg(pp[Vg[0]] = Vg[6], pp[Vg[24]] = pp[Vg[3]].length), pp[Vg[24]] < Vg[5]) return Vg[3];
-                   if (Sg(pp[Vg[5]] = Math.max(...pp[Vg[3]]), pp[Vg[1]] = Math.min(...pp[Vg[3]])), pp[Vg[5]] === pp[Vg[1]]) return Vg[3];
-                   for (Sg(pp[Vg[13]] = Array(pp[Vg[24]] - Vg[6]).fill(Number.MAX_SAFE_INTEGER), pp[Vg[28]] = Array(pp[Vg[24]] - Vg[6]).fill(Number.MIN_SAFE_INTEGER), pp[Vg[27]] = Math.ceil((pp[Vg[5]] - pp[Vg[1]]) / (pp[Vg[24]] - Vg[6])), pp[Vg[26]] = Vg[3]), pp[Vg[25]] = Vg[3]; p … [truncated]
- ... (14 more removed lines; see GitHub link above)
+                 Ab(YY[Db[1]] = Db[0], YY[Db[32]] = function(...YY) {
+                   if (Ab(YY[Db[1]] = Db[3], YY[Db[3]] = YY[Db[0]].length), YY[Db[3]] < Db[2]) return Db[0];
+                   if (Ab(YY[Db[48]] = Math.max(...YY[Db[0]]), YY[Db[4]] = Math.min(...YY[Db[0]])), YY[Db[48]] === YY[Db[4]]) return Db[0];
+                   for (Ab(YY[Db[15]] = Array(YY[Db[3]] - Db[3]).fill(Number.MAX_SAFE_INTEGER), YY[Db[22]] = Array(YY[Db[3]] - Db[3]).fill(Number.MIN_SAFE_INTEGER), YY[Db[20]] = Math.ceil((YY[Db[48]] - YY[Db[4]]) / (YY[Db[3]] - Db[3])), YY[-Db[50]] = Db[0]), YY[Db[49]] = Db[0]; YY … [truncated]
+                   for (Ab(YY[Db[52]] = Number.MIN_SAFE_INTEGER, YY[Db[53]] = YY[Db[4]]), YY[-Db[51]] = Db[0]; YY[-Db[51]] < YY[Db[3]] - Db[3]; YY[-Db[51]]++) YY[Db[15]][YY[-Db[51]]] === Number.MAX_SAFE_INTEGER && YY[Db[22]][YY[-Db[51]]] === Number.MIN_SAFE_INTEGER || Ab(YY[Db[52] … [truncated]
+                   return YY[Db[52]] = Math.max(YY[Db[52]], YY[Db[48]] - YY[Db[53]]), YY[Db[52]]
+                 }, console.log(YY[Db[32]]))
```

#### 1308. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12827-L12831` → after: `L12487-L12615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12487-L12615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12487-L12615) · [Before (L12827-L12831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12827-L12831)

```diff
-             function op() {}
-             pp[Vg[0]] = Vg[3], Sg(pp[Vg[15]] = function(...pp) {
-               for (Sg(pp[Vg[0]] = Vg[5], pp[-Vg[12]] = Vg[3], pp[Vg[1]] = Vg[3], pp[Vg[9]] = new op(Vg[3]), pp[Vg[13]] = pp[Vg[9]], pp[Vg[10]] = pp[Vg[3]], pp[-Vg[8]] = pp[Vg[6]]); pp[Vg[10]] !== Vg[11] || pp[-Vg[8]] !== Vg[11];) Sg(pp[Vg[1]] = (pp[Vg[10]] ? pp[Vg[10]].val : Vg[3 … [truncated]
-               return pp[-Vg[12]] && (pp[Vg[13]].next = new op(pp[-Vg[12]])), pp[Vg[9]].next
-             }, console.log(pp[Vg[15]]))
+             Ab(YY[Db[1]] = Db[0], YY[Db[37]] = function(...YY) {
+               function QY(...YY) {
+                 return YY[Db[1]] = Db[2], vY(lY(qY(YY[Db[0]]), qY(YY[Db[3]])))
+               }
+ 
+               function bY(...YY) {
+                 return YY[Db[1]] = Db[4],
+                   function(...YY) {
+                     var QY, bY, lY, HY;
+                     for (Ab(YY[Db[1]] = Db[2], YY[Db[24]] = YY[Db[3]].length, YY[Db[4]] = Array()), YY[Db[15]] = Array(Math.ceil(YY[Db[0]].length / Db[2])), QY = Db[0]; QY < YY[Db[15]].length; QY++) YY[Db[15]][QY] = YY[Db[0]].charCodeAt(QY * Db[2]) << Db[6] | YY[Db[0]].charCodeAt … [truncated]
+                     for (; YY[Db[15]].length > Db[0];) {
+                       for (Ab(HY = Array(), lY = Db[0]), QY = Db[0]; QY < YY[Db[15]].length; QY++) Ab(lY = (lY << Db[7]) + YY[Db[15]][QY], bY = Math.floor(lY / YY[Db[24]]), lY -= bY * YY[Db[24]]), (HY.length > Db[0] || bY > Db[0]) && (HY[HY.length] = bY);
+                       Ab(YY[Db[4]][YY[Db[4]].length] = lY, YY[Db[15]] = HY)
+                     }
+                     for (YY[Db[25]] = "", QY = YY[Db[4]].length - Db[3]; QY >= Db[0]; QY--) YY[Db[25]] += YY[Db[3]].charAt(YY[Db[4]][QY]);
+                     for (YY[Db[23]] = Math.ceil(YY[Db[0]].length * Db[6] / (Math.log(YY[Db[3]].length) / Math.log(Db[2]))), QY = YY[Db[25]].length; QY < YY[Db[23]]; QY++) YY[Db[25]] = YY[Db[3]][Db[0]] + YY[Db[25]];
+ ... (113 more added lines; see GitHub link above)
```

#### 1309. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12833` → after: `L12617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12617) · [Before (L12833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12833)

```diff
-           "mQ1YVK" in vg && Dp(), op[-Vg[8]] = op[-Vg[8]] | Vg[6]
+           "QetWB2v" in Gb && HY(), QY[Db[2]] = QY[Db[2]] | Db[3]
```

#### 1310. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12835-L12836` → after: `L12619-L12620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12619-L12620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12619-L12620) · [Before (L12835-L12836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12835-L12836)

```diff
-         return op[-Vg[8]]
-       })
+         return QY[Db[2]]
+       }
```

#### 1311. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12838-L12842` → after: `L12622-L12626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12622-L12626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12622-L12626) · [Before (L12838-L12842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12838-L12842)

```diff
-     gp(1817), gp(44004), gp(43984), gp(43600), gp(43585);
-     gp(43858);
-     var Rg = gp(43795),
-       Fg = gp(43631),
-       Ag = gp(44392);
+     bY(1765), bY(44239), bY(44215), bY(43863), bY(43843);
+     bY(44083);
+     var Lb = bY(44034),
+       mb = bY(43887),
+       Pb = bY(44639);
```

#### 1312. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12847-L12848` → after: `L12631-L12632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12631-L12632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12631-L12632) · [Before (L12847-L12848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12847-L12848)

```diff
-     gp(44117), gp(44147), gp(44169);
-     gp(43227), gp(3377);
+     bY(44379), bY(44415), bY(44441);
+     bY(43484), bY(3265);
```

#### 1313. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12850` → after: `L12634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12634) · [Before (L12850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12850)

```diff
-     const sg = ["length", 0, null, 1, 2, 157, void 0, 81, "e", 5, "c", "d", 3, 46];
+     const jb = ["length", 0, "b", "c", "e", 7, null, "a", 147, 10, 2, 3, 1, 204, 18, 5, void 0, 208, 241];
```

#### 1314. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12857-L12874` → after: `L12641-L12655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12641-L12655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12641-L12655) · [Before (L12857-L12874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12857-L12874)

```diff
-     yg = (...pp) => {
-       pp[sg[0]] = 4, "Ax4Rql2" in Jg && function(...pp) {
-         var op;
-         Lg(pp[sg[0]] = sg[1], op = function(pp) {
-           Lg(this.capacity = pp, this.length = sg[1], this.map = {}, this.head = sg[2], this.tail = sg[2])
-         }, op.prototype.get = function(...pp) {
-           var op;
-           return Lg(pp[sg[0]] = sg[3], op = this.map[pp[sg[1]]]), op ? (this.remove(op), this.insert(op.key, op.val), op.val) : -sg[3]
-         }, op.prototype.put = function(...pp) {
-           Lg(pp[sg[0]] = sg[4], this.map[pp[sg[1]]] ? (this.remove(this.map[pp[sg[1]]]), this.insert(pp[sg[1]], pp[sg[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(pp[sg[1]], pp[sg[3]])) : (this.insert(pp[sg[1]], pp[sg[3]]), this.length++))
-         }, op.prototype.remove = function(pp) {
-           var op, gp = pp.prev;
-           (op = pp.next) && (op.prev = gp), gp && (gp.next = op), this.head === pp && (this.head = op), this.tail === pp && (this.tail = gp), delete this.map[pp.key]
-         }, op.prototype.insert = function(...pp) {
-           Lg(pp[sg[0]] = sg[4], pp[sg[5]] = new List(pp[sg[1]], pp[sg[3]]), this.tail ? (this.tail.next = pp[sg[5]], pp[sg[5]].prev = this.tail, this.tail = pp[sg[5]]) : (this.tail = pp[sg[5]], this.head = pp[sg[5]]), this.map[pp[sg[1]]] = pp[sg[5]])
-         }, console.log(op))
- ... (2 more removed lines; see GitHub link above)
+     "I1mJS2t" in cb && function(...YY) {
+       function QY() {}
+       YY[jb[0]] = jb[1], hb(YY[jb[2]] = function(...YY) {
+         for (hb(YY[jb[0]] = jb[10], YY[jb[7]] = jb[1], YY[jb[2]] = jb[1], YY[jb[3]] = new QY(jb[1]), YY[-jb[8]] = YY[jb[3]], YY[jb[4]] = YY[jb[1]], YY[jb[5]] = YY[jb[12]]); YY[jb[4]] !== jb[6] || YY[jb[5]] !== jb[6];) hb(YY[jb[2]] = (YY[jb[4]] ? YY[jb[4]].val : jb[1]) + (YY[jb[5] … [truncated]
+         return YY[jb[7]] && (YY[-jb[8]].next = new QY(YY[jb[7]])), YY[jb[3]].next
+       }, console.log(YY[jb[2]]))
+     }(), rb = (...YY) => {
+       YY[jb[0]] = 4, "YtjFtPv" in cb && function(...YY) {
+         function QY() {}
+         YY[jb[0]] = jb[1], hb(YY[jb[11]] = function(...YY) {
+           for (hb(YY[jb[0]] = jb[10], YY[-jb[14]] = jb[1], YY[jb[11]] = jb[1], YY[jb[3]] = new QY(jb[1]), YY[jb[15]] = YY[jb[3]], YY[jb[4]] = YY[jb[1]], YY[jb[13]] = YY[jb[12]]); YY[jb[4]] !== jb[6] || YY[jb[13]] !== jb[6];) hb(YY[jb[11]] = (YY[jb[4]] ? YY[jb[4]].val : jb[1]) + ( … [truncated]
+           return YY[-jb[14]] && (YY[jb[15]].next = new QY(YY[-jb[14]])), YY[jb[3]].next
+         }, console.log(YY[jb[11]]))
+       }(), hb(YY[jb[7]] = jb[16], YY[jb[17]] = jb[16], YY[jb[3]] = jb[16], YY[jb[5]] = jb[16], YY[-jb[18]] = jb[16]);
+       const QY = (0, fY[jb[3]])().client.getMsgHandler().CVY.state.tickCounter;
```

#### 1315. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12876-L12882` → after: `L12657-L12663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12657-L12663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12657-L12663) · [Before (L12876-L12882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12876-L12882)

```diff
-         ea: pp[sg[1]],
-         fa: (pp[-sg[7]] = Gp[sg[8]].lifeformMeshToBodyPart[pp[sg[3]] === sg[2] || void 0 === pp[sg[3]] || (pp[sg[9]] = pp[sg[3]].split("|")) === sg[2] || void 0 === pp[sg[9]] ? void 0 : pp[sg[9]][sg[1]]]) !== sg[2] && void 0 !== pp[-sg[7]] ? pp[-sg[7]] : sg[2],
-         CO: pp[sg[4]],
-         RD: (pp[sg[10]] = (pp[sg[11]] = pp[sg[12]].iJ.SDp(pp[sg[12]].dW)) === sg[2] || void 0 === pp[sg[11]] || (pp[-sg[13]] = pp[sg[11]].inventory.getItemAtSelectedSlot()) === sg[2] || void 0 === pp[-sg[13]] ? void 0 : pp[-sg[13]].name) !== sg[2] && void 0 !== pp[sg[10]] ? pp[sg … [truncated]
-         Ka: Wp.n,
-         Na: op,
-         pB: kg
+         iV: YY[jb[1]],
+         uV: (YY[jb[7]] = UY.f.lifeformMeshToBodyPart[YY[jb[12]] === jb[6] || void 0 === YY[jb[12]] || (YY[jb[17]] = YY[jb[12]].split("|")) === jb[6] || void 0 === YY[jb[17]] ? void 0 : YY[jb[17]][jb[1]]]) !== jb[6] && void 0 !== YY[jb[7]] ? YY[jb[7]] : jb[6],
+         bq: YY[jb[10]],
+         yB: (YY[jb[3]] = (YY[jb[5]] = YY[jb[11]].Xw.SBY(YY[jb[11]].pM)) === jb[6] || void 0 === YY[jb[5]] || (YY[-jb[18]] = YY[jb[5]].inventory.getItemAtSelectedSlot()) === jb[6] || void 0 === YY[-jb[18]] ? void 0 : YY[-jb[18]].name) !== jb[6] && void 0 !== YY[jb[3]] ? YY[jb[3]]  … [truncated]
+         OV: tY.s,
+         WV: QY,
+         tV: wb
```

#### 1316. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12889-L12893` → after: `L12670-L12674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12670-L12674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12670-L12674) · [Before (L12889-L12893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12889-L12893)

```diff
-     gp(43572);
-     new Cp.d, new Cp.c, new Cp.c;
-     gp(44398);
-     var Mg = gp(43570);
-     gp(44404), gp(44013), gp(43579);
+     bY(43831);
+     new FY.i, new FY.e, new FY.e;
+     bY(44645);
+     var db = bY(43829);
+     bY(44650), bY(44247), bY(43835);
```

#### 1317. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12896` → after: `L12677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12677) · [Before (L12896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12896)

```diff
-       const Zp = pp.iJ.getState(op, "rigAnimation");
+       const lY = YY.Xw.getState(QY, "rigAnimation");
```

#### 1318. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12902` → after: `L12683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12683) · [Before (L12902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12902)

```diff
-       return null !== (gp = pp.iJ.getState(op, "animator")) && void 0 !== gp ? gp : null
+       return null !== (bY = YY.Xw.getState(QY, "animator")) && void 0 !== bY ? bY : null
```

#### 1319. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12906-L12907` → after: `L12687-L12688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12687-L12688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12687-L12688) · [Before (L12906-L12907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12906-L12907)

```diff
-       const gp = Xg(pp, op.TTp);
-       return null !== gp && gp.Cx.wTp && !(0, Mg.g)(pp, op.TTp, op.EY)
+       const bY = zb(YY, QY.tHY);
+       return null !== bY && bY.J3.evY && !(0, db.h)(YY, QY.tHY, QY.K4)
```

#### 1320. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12909-L12911` → after: `L12690-L12692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12690-L12692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12690-L12692) · [Before (L12909-L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12909-L12911)

```diff
-     new Cp.j(1, 0, 0), new Cp.d, new Cp.c, new Cp.d;
-     new qp.e(1, 0, 0, .5), new qp.e(1, 0, 0, 1), new qp.e(1, .75, .1, 1);
-     new qp.e(0, 0, 0, 0);
+     new FY.l(1, 0, 0), new FY.i, new FY.e, new FY.i;
+     new oY.g(1, 0, 0, .5), new oY.g(1, 0, 0, 1), new oY.g(1, .75, .1, 1);
+     new oY.g(0, 0, 0, 0);
```

#### 1321. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12915-L12916` → after: `L12696-L12697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12696-L12697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12696-L12697) · [Before (L12915-L12916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12915-L12916)

```diff
-     var Gg = gp(44090),
-       wg = gp(12404);
+     var Wb = bY(44345),
+       tb = bY(12597);
```

#### 1322. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12927` → after: `L12708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12708) · [Before (L12927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12927)

```diff
-       if ((null === (Zp = cp.k[pp]) || void 0 === Zp ? void 0 : Zp.meta.rootId) !== op) return !1;
+       if ((null === (lY = EY.f[YY]) || void 0 === lY ? void 0 : lY.meta.rootId) !== QY) return !1;
```

#### 1323. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12932-L12933` → after: `L12713-L12714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12713-L12714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12713-L12714) · [Before (L12932-L12933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12932-L12933)

```diff
-         } = cp.k[pp].meta;
-         return op === wg.d.bot ? [0, 1, 0] : op === wg.d.top ? [0, -1, 0] : Pg[gp]
+         } = EY.f[YY].meta;
+         return QY === tb.e.bot ? [0, 1, 0] : QY === tb.e.top ? [0, -1, 0] : Eb[bY]
```

#### 1324. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12940-L12941` → after: `L12721-L12722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12721-L12722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12721-L12722) · [Before (L12940-L12941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12940-L12941)

```diff
-       const gp = null === (op = cp.k[pp]) || void 0 === op ? void 0 : op.slabFullBlock;
-       return void 0 === gp ? null : cp.k[gp].id
+       const bY = null === (QY = EY.f[YY]) || void 0 === QY ? void 0 : QY.slabFullBlock;
+       return void 0 === bY ? null : EY.f[bY].id
```

#### 1325. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12956-L12970` → after: `L12737-L12751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12737-L12751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12737-L12751) · [Before (L12956-L12970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12956-L12970)

```diff
-     gp(44424);
-     var xg = gp(12415),
-       Qg = gp(1894),
-       Eg = (gp(44411), gp(12432)),
-       hg = gp(5932),
-       tg = gp(44079),
-       eg = gp(5936),
-       fg = gp(44126),
-       Kg = gp(43675),
-       Ng = gp(43712),
-       pZ = gp(43691),
-       oZ = gp(43640),
-       gZ = gp(44050),
-       ZZ = gp(43902),
-       TZ = gp(44132);
+     bY(44673);
+     var sb = bY(12609),
+       nb = bY(1843),
+       Mb = (bY(44657), bY(12619)),
+       ab = bY(5796),
+       Xb = bY(44329),
+       Tb = bY(5805),
+       Rb = bY(44388),
+       Sb = bY(43928),
+       Jb = bY(43962),
+       kb = bY(43940),
+       Yl = bY(43893),
+       Ql = bY(44305),
+       bl = bY(44122),
+       ll = bY(44393);
```

#### 1326. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12975` → after: `L12756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12756) · [Before (L12975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12975)

```diff
-       const gp = hg.c.getTexture(op, eg.e.BLOCK).url,
+       const bY = ab.e.getTexture(QY, Tb.h.BLOCK).url,
```

#### 1327. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12978` → after: `L12759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12759) · [Before (L12978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12978)

```diff
-       const Tp = (0, pZ.o)(pp, {
+       const HY = (0, kb.k)(YY, {
```

#### 1328. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12982` → after: `L12763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12763) · [Before (L12982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12982)

```diff
-           samplingMode: pZ.g.nearestNearestMipLinear,
+           samplingMode: kb.c.nearestNearestMipLinear,
```

#### 1329. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12984-L12985` → after: `L12765-L12766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12765-L12766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12765-L12766) · [Before (L12984-L12985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12984-L12985)

```diff
-             wrapU: pZ.c.clamp,
-             wrapV: pZ.c.clamp,
+             wrapU: kb.b.clamp,
+             wrapV: kb.b.clamp,
```

#### 1330. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L12991-L12993` → after: `L12772-L12774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12772-L12774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12772-L12774) · [Before (L12991-L12993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L12991-L12993)

```diff
-         } = (0, Kg.b)({
-           name: `${op}BlockModelMeshMat`,
-           ip: pp,
+         } = (0, Sb.c)({
+           name: `${QY}BlockModelMeshMat`,
+           KB: YY,
```

#### 1331. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13016` → after: `L12797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12797) · [Before (L13016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13016)

```diff
-       return (0, gZ.h)((0, bp.g)().sl, pp, (0, ZZ.g)({
+       return (0, Ql.k)((0, fY.d)().DZ, YY, (0, bl.j)({
```

#### 1332. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13031-L13032` → after: `L12812-L12813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12812-L12813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12812-L12813) · [Before (L13031-L13032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13031-L13032)

```diff
-         const gp = aZ(`${op}CstmPlnMdl1`);
-         gp.rG = !1, gp.rotation.set(...Dp.rotation), gp.bakeCurrentTransformIntoVertices();
+         const bY = Bl(`${QY}CstmPlnMdl1`);
+         bY.rT = !1, bY.rotation.set(...BY.rotation), bY.bakeCurrentTransformIntoVertices();
```

#### 1333. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13036-L13037` → after: `L12817-L12818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12817-L12818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12817-L12818) · [Before (L13036-L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13036-L13037)

```diff
-       const Op = (0, gZ.f)(Tp, zp.size > 1, !1);
-       return Op.rG = !1, Op
+       const qY = (0, Ql.h)(HY, vY.size > 1, !1);
+       return qY.rT = !1, qY
```

#### 1334. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13068` → after: `L12849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12849) · [Before (L13068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13068)

```diff
-     new Cp.j(.5, .5, .5);
+     new FY.l(.5, .5, .5);
```

#### 1335. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13078` → after: `L12859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12859) · [Before (L13078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13078)

```diff
-       const Tp = tg.c.getBlockAtlasMaterialForPlacement(pp, !!op.transTex, !!op.unlitStandaloneMesh),
+       const HY = Xb.d.getBlockAtlasMaterialForPlacement(YY, !!QY.transTex, !!QY.unlitStandaloneMesh),
```

#### 1336. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13084` → after: `L12865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12865) · [Before (L13084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13084)

```diff
-       return zp.dF(!0), zp
+       return vY.sG(!0), vY
```

#### 1337. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13086-L13089` → after: `L12867-L12870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12867-L12870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12867-L12870) · [Before (L13086-L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13086-L13089)

```diff
-     var CZ = gp(44162),
-       iZ = gp(12413),
-       UZ = gp(12454),
-       rZ = gp(44057);
+     var ol = bY(44436),
+       Fl = bY(12602),
+       xl = bY(12637),
+       Kl = bY(44310);
```

#### 1338. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13093` → after: `L12874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12874) · [Before (L13093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13093)

```diff
-         MZ: gp,
+         Gl: bY,
```

#### 1339. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13105` → after: `L12886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12886) · [Before (L13105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13105)

```diff
-           MZ: gp[1],
+           Gl: bY[1],
```

#### 1340. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13110-L13111` → after: `L12891-L12892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12891-L12892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12891-L12892) · [Before (L13110-L13111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13110-L13111)

```diff
-       }(op((0, iZ.l)(pp.postPiece, null))), Op = Cp.c.Translation(-Tp, -gp, -zp).multiply(Cp.c.Scaling(1 / Zp, 1 / Zp, 1 / Zp)).multiply(Cp.c.Translation(0, -.5, 0)), Dp = (pp, gp) => {
-         const Zp = Zp => (0, rZ.g)((0, rZ.b)(op((0, iZ.l)(pp, Zp))), gp.m);
+       }(QY((0, Fl.q)(YY.postPiece, null))), qY = FY.e.Translation(-HY, -bY, -vY).multiply(FY.e.Scaling(1 / lY, 1 / lY, 1 / lY)).multiply(FY.e.Translation(0, -.5, 0)), BY = (YY, bY) => {
+         const lY = lY => (0, Kl.g)((0, Kl.b)(QY((0, Fl.q)(YY, lY))), bY.m);
```

#### 1341. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13114` → after: `L12895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12895) · [Before (L13114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13114)

```diff
-           arms: iZ.m.map(((pp, op) => Zp(op)))
+           arms: Fl.r.map(((YY, QY) => lY(QY)))
```

#### 1342. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13119` → after: `L12900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12900) · [Before (L13119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13119)

```diff
-         top: Dp(pp.topPiece, Op.multiply(Cp.c.Translation(0, -1, 0))),
+         top: BY(YY.topPiece, qY.multiply(FY.e.Translation(0, -1, 0))),
```

#### 1343. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13122` → after: `L12903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12903) · [Before (L13122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13122)

```diff
-           arms: ap.arms.map(((pp, op) => (0, rZ.d)([
+           arms: VY.arms.map(((YY, QY) => (0, Kl.c)([
```

#### 1344. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13136` → after: `L12917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12917) · [Before (L13136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13136)

```diff
-       return (0, rZ.d)([gp, ...Tp].map((pp => [pp, null])))
+       return (0, Kl.c)([bY, ...HY].map((YY => [YY, null])))
```

#### 1345. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13148-L13149` → after: `L12929-L12930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12929-L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12929-L12930) · [Before (L13148-L13149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13148-L13149)

```diff
-       if (!Zp) throw new Error(`"${gp}" has no node named "${op}"`);
-       if (!Zp.length) throw new Error(`"${gp}" node "${op}" has no mesh`);
+       if (!lY) throw new Error(`"${bY}" has no node named "${QY}"`);
+       if (!lY.length) throw new Error(`"${bY}" node "${QY}" has no mesh`);
```

#### 1346. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13151` → after: `L12932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12932) · [Before (L13151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13151)

```diff
-         const gp = (0, Fg.j)(pp, op);
+         const bY = (0, mb.o)(YY, QY);
```

#### 1347. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13166` → after: `L12947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12947) · [Before (L13166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13166)

```diff
-       return (0, rZ.d)(Tp)
+       return (0, Kl.c)(HY)
```

#### 1348. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13168` → after: `L12949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12949) · [Before (L13168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13168)

```diff
-     var RZ = gp(44113);
+     var Ll = bY(44371);
```

#### 1349. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13170` → after: `L12951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12951) · [Before (L13170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13170)

```diff
-         fence: iZ.n
+         fence: Fl.v
```

#### 1350. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13176-L13177` → after: `L12957-L12958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12957-L12958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12957-L12958) · [Before (L13176-L13177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13176-L13177)

```diff
-       const Zp = hg.c.getModel(op, eg.d.BLOCK).url,
-         Tp = await (0, Ng.f)("", pp, Zp, (() => hg.c.getModelOverride(op) ? {
+       const lY = ab.e.getModel(QY, Tb.f.BLOCK).url,
+         HY = await (0, Jb.i)("", YY, lY, (() => ab.e.getModelOverride(QY) ? {
```

#### 1351. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13180` → after: `L12961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12961) · [Before (L13180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13180)

```diff
-             rootUrl: hg.c.getModel(op, eg.d.BLOCK, !0).url
+             rootUrl: ab.e.getModel(QY, Tb.f.BLOCK, !0).url
```

#### 1352. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13187` → after: `L12968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12968) · [Before (L13187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13187)

```diff
-       return op ? gp & iZ.g ? pp.stackedPost : pp.post : pp.top
+       return QY ? bY & Fl.l ? YY.stackedPost : YY.post : YY.top
```

#### 1353. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13192` → after: `L12973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12973) · [Before (L13192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13192)

```diff
-       const zp = cp.w[(0, UZ.l)(op.textureInfo)];
+       const vY = EY.q[(0, xl.k)(QY.textureInfo)];
```

#### 1354. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13197` → after: `L12978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12978) · [Before (L13197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13197)

```diff
-         const Zp = (0, RZ.k)();
+         const lY = (0, Ll.i)();
```

#### 1355. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13204` → after: `L12985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12985) · [Before (L13204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13204)

```diff
-         } = null !== (Tp = Zp.named) && void 0 !== Tp ? Tp : {},
+         } = null !== (HY = lY.named) && void 0 !== HY ? HY : {},
```

#### 1356. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13206` → after: `L12987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12987) · [Before (L13206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13206)

```diff
-         Ip = (0, gZ.h)((0, bp.g)().sl, gp, {
+         pY = (0, Ql.k)((0, fY.d)().DZ, bY, {
```

#### 1357. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13211` → after: `L12992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12992) · [Before (L13211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13211)

```diff
-             color: (0, Fg.g)(Op, Fg.b, Dp)
+             color: (0, mb.l)(qY, mb.b, BY)
```

#### 1358. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13214` → after: `L12995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12995) · [Before (L13214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13214)

```diff
-       return Ip.material = tg.c.getBlockAtlasMaterialForPlacement(pp, !!op.transTex, !!op.unlitStandaloneMesh), Ip.rG = !1, Ip
+       return pY.material = Xb.d.getBlockAtlasMaterialForPlacement(YY, !!QY.transTex, !!QY.unlitStandaloneMesh), pY.rT = !1, pY
```

#### 1359. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13218` → after: `L12999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L12999) · [Before (L13218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13218)

```diff
-       if (!gp) throw new Error(`"${op.name}" has no connecting model GLB for model "${op.model}"`);
+       if (!bY) throw new Error(`"${QY.name}" has no connecting model GLB for model "${QY.model}"`);
```

#### 1360. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13223-L13224` → after: `L13004-L13005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13004-L13005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13004-L13005) · [Before (L13223-L13224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13223-L13224)

```diff
-       }(pp, gp), Tp = void 0 !== op.attachedTop, zp = Tp ? [...iZ.d, ...iZ.d.map((pp => pp | iZ.g))] : iZ.d, Op = new Map;
-       for (const Dp of zp) Op.set(Dp, (() => kZ(pp, op, `${op.name}|${Dp}ConnectingModel`, VZ(LZ(Zp, Tp, Dp), Dp))));
+       }(YY, bY), HY = void 0 !== QY.attachedTop, vY = HY ? [...Fl.i, ...Fl.i.map((YY => YY | Fl.l))] : Fl.i, qY = new Map;
+       for (const BY of vY) qY.set(BY, (() => wl(YY, QY, `${QY.name}|${BY}ConnectingModel`, Dl(hl(lY, HY, BY), BY))));
```

#### 1361. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13247` → after: `L13028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13028) · [Before (L13247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13247)

```diff
-       } = nZ(op, gp), zp = Tp[0] - Zp[0], Op = Cp.c.Translation(-(Zp[0] + Tp[0]) / 2, -Tp[1], -(Zp[2] + Tp[2]) / 2).multiply(Cp.c.Scaling(1 / zp, 1 / zp, 1 / zp)).multiply(Cp.c.Translation(0, .5, 0)), Dp = (pp, op) => {
+       } = gl(QY, bY), vY = HY[0] - lY[0], qY = FY.e.Translation(-(lY[0] + HY[0]) / 2, -HY[1], -(lY[2] + HY[2]) / 2).multiply(FY.e.Scaling(1 / vY, 1 / vY, 1 / vY)).multiply(FY.e.Translation(0, .5, 0)), BY = (YY, QY) => {
```

#### 1362. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13256` → after: `L13037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13037) · [Before (L13256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13256)

```diff
-         top: Dp([ap, Bp], Op.multiply(Cp.c.Translation(0, -1, 0)))
+         top: BY([VY, yY], qY.multiply(FY.e.Translation(0, -1, 0)))
```

#### 1363. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13264` → after: `L13045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13045) · [Before (L13264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13264)

```diff
-         Op = Cp.c.Translation(-Tp, 0, -zp).multiply(Cp.c.RotationY(op ? Math.PI / 2 : -Math.PI / 2)).multiply(Cp.c.Translation(Tp, 0, zp));
+         qY = FY.e.Translation(-HY, 0, -vY).multiply(FY.e.RotationY(QY ? Math.PI / 2 : -Math.PI / 2)).multiply(FY.e.Translation(HY, 0, vY));
```

#### 1364. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13274` → after: `L13055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13055) · [Before (L13274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13274)

```diff
-         Op = (0, rZ.d)([
+         qY = (0, Kl.c)([
```

#### 1365. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13278` → after: `L13059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13059) · [Before (L13278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13278)

```diff
-       return (0, rZ.g)(Op, Cp.c.RotationY((op - 1) * Math.PI / 2).m)
+       return (0, Kl.g)(qY, FY.e.RotationY((QY - 1) * Math.PI / 2).m)
```

#### 1366. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13285` → after: `L13066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13066) · [Before (L13285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13285)

```diff
-       return `${pp}|${op}`
+       return `${YY}|${QY}`
```

#### 1367. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13287-L13289` → after: `L13068-L13070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13068-L13070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13068-L13070) · [Before (L13287-L13289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13287-L13289)

```diff
-     var HZ = gp(43684),
-       uZ = gp(43698);
-     gp(6900);
+     var Ul = bY(43934),
+       Nl = bY(43945);
+     bY(6951);
```

#### 1368. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13295-L13296` → after: `L13076-L13077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13076-L13077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13076-L13077) · [Before (L13295-L13296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13295-L13296)

```diff
-     Ag.u, Ag.s, HZ.f.always;
-     const xZ = EZ(fg.l),
+     Pb.u, Pb.q, Ul.d.always;
+     const sl = Ml(Rb.i),
```

#### 1369. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13312-L13313` → after: `L13093-L13094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13093-L13094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13093-L13094) · [Before (L13312-L13313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13312-L13313)

```diff
-                 const Op = aZ(`${op.name}BlkMdl${Zp<2?1:2}`);
-                 return Op.rG = !1, Op.rotation.set(...Tp), Op.position.set(...zp), Op.bakeCurrentTransformIntoVertices(), Op.material = gp, Op
+                 const qY = Bl(`${QY.name}BlkMdl${lY<2?1:2}`);
+                 return qY.rT = !1, qY.rotation.set(...HY), qY.position.set(...vY), qY.bakeCurrentTransformIntoVertices(), qY.material = bY, qY
```

#### 1370. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13315-L13316` → after: `L13096-L13097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13096-L13097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13096-L13097) · [Before (L13315-L13316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13315-L13316)

```diff
-               Tp = (0, gZ.f)(Zp, !1, !1);
-             return Tp.rG = !1, Tp
+               HY = (0, Ql.h)(lY, !1, !1);
+             return HY.rT = !1, HY
```

#### 1371. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13326` → after: `L13107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13107) · [Before (L13326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13326)

```diff
-             return qZ(pp, op, jZ(pp, op.name, Bp.e))
+             return Cl(YY, QY, fl(YY, QY.name, yY.d))
```

#### 1372. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13329` → after: `L13110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13110) · [Before (L13329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13329)

```diff
-             const gp = (0, bp.e)().getMetaInfo(op).metaStr;
+             const bY = (0, fY.c)().getMetaInfo(QY).metaStr;
```

#### 1373. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13335` → after: `L13116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13116) · [Before (L13335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13335)

```diff
-             return qZ(pp, op, jZ(pp, op.name, Bp.h), gp)
+             return Cl(YY, QY, fl(YY, QY.name, yY.g), bY)
```

#### 1374. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13338-L13339` → after: `L13119-L13120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13119-L13120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13119-L13120) · [Before (L13338-L13339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13338-L13339)

```diff
-             const gp = (0, bp.e)().getMetaInfo(op);
-             pp.rotation.y = (0, CZ.l)(gp.rot, gp.stairsCorner)
+             const bY = (0, fY.c)().getMetaInfo(QY);
+             YY.rotation.y = (0, ol.o)(bY.rot, bY.stairsCorner)
```

#### 1375. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13355` → after: `L13136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13136) · [Before (L13355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13355)

```diff
-               cZ ??= JZ(pp, xg.d, XZ);
+               Ol ??= cl(YY, sb.b, zl);
```

#### 1376. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13357` → after: `L13138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13138) · [Before (L13357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13357)

```diff
-                 Zp = (0, xg.t)(op) ? gp.gate : gp.top,
+                 lY = (0, sb.s)(QY) ? bY.gate : bY.top,
```

#### 1377. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13365` → after: `L13146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13146) · [Before (L13365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13365)

```diff
-                 Tp.set(gp, (() => kZ(pp, op, `${op.name}|${gp}FenceGateModel`, WZ(Zp, zp, Op))))
+                 HY.set(bY, (() => wl(YY, QY, `${QY.name}|${bY}FenceGateModel`, ul(lY, vY, qY))))
```

#### 1378. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13375` → after: `L13156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13156) · [Before (L13375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13375)

```diff
-             (0, bp.e)().getMetaInfo(op).halfblockPlacement === wg.d.top && (pp.rotation.x = Math.PI)
+             (0, fY.c)().getMetaInfo(QY).halfblockPlacement === tb.e.top && (YY.rotation.x = Math.PI)
```

#### 1379. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13383-L13386` → after: `L13164-L13167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13164-L13167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13164-L13167) · [Before (L13383-L13386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13383-L13386)

```diff
-               zp = cp.k[op].name,
-               Op = "open" === (null !== (gp = zp.split("|")[3]) && void 0 !== gp ? gp : "closed"),
-               Dp = `rot${(0,Eg.b)(Number((null!==(Zp=zp.split("|")[2])&&void 0!==Zp?Zp:"rot1").slice(3)),Op,(0,Eg.i)(zp))}`;
-             "rot1" === Dp && Op ? (pp.position.x += Tp, pp.rotation.y += 3 * Math.PI / 2) : "rot1" !== Dp || Op ? "rot2" === Dp && Op ? pp.position.z -= Tp : "rot2" !== Dp || Op ? "rot3" === Dp && Op ? (pp.position.x -= Tp, pp.rotation.y += Math.PI / 2) : "rot3" !== Dp || Op ? "r … [truncated]
+               vY = EY.f[QY].name,
+               qY = "open" === (null !== (bY = vY.split("|")[3]) && void 0 !== bY ? bY : "closed"),
+               BY = `rot${(0,Mb.e)(Number((null!==(lY=vY.split("|")[2])&&void 0!==lY?lY:"rot1").slice(3)),qY,(0,Mb.j)(vY))}`;
+             "rot1" === BY && qY ? (YY.position.x += HY, YY.rotation.y += 3 * Math.PI / 2) : "rot1" !== BY || qY ? "rot2" === BY && qY ? YY.position.z -= HY : "rot2" !== BY || qY ? "rot3" === BY && qY ? (YY.position.x -= HY, YY.rotation.y += Math.PI / 2) : "rot3" !== BY || qY ? "r … [truncated]
```

#### 1380. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13393-L13394` → after: `L13174-L13175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13174-L13175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13174-L13175) · [Before (L13393-L13394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13393-L13394)

```diff
-             const Zp = cp.k[op].name,
-               Tp = "open" === (null !== (gp = Zp.split("|")[3]) && void 0 !== gp ? gp : "closed"),
+             const lY = EY.f[QY].name,
+               HY = "open" === (null !== (bY = lY.split("|")[3]) && void 0 !== bY ? bY : "closed"),
```

#### 1381. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13398-L13399` → after: `L13179-L13180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13179-L13180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13179-L13180) · [Before (L13398-L13399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13398-L13399)

```diff
-               const op = null !== (Op = Zp.split("|")[2]) && void 0 !== Op ? Op : "rot1";
-               "rot4" === op ? (pp.position.x += zp, pp.rotation.y += 3 * Math.PI / 2) : "rot1" === op ? pp.position.z -= zp : "rot2" === op ? (pp.position.x -= zp, pp.rotation.y += Math.PI / 2) : "rot3" === op && (pp.position.z += zp, pp.rotation.y += Math.PI)
+               const QY = null !== (qY = lY.split("|")[2]) && void 0 !== qY ? qY : "rot1";
+               "rot4" === QY ? (YY.position.x += vY, YY.rotation.y += 3 * Math.PI / 2) : "rot1" === QY ? YY.position.z -= vY : "rot2" === QY ? (YY.position.x -= vY, YY.rotation.y += Math.PI / 2) : "rot3" === QY && (YY.position.z += vY, YY.rotation.y += Math.PI)
```

#### 1382. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13420` → after: `L13201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13201) · [Before (L13420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13420)

```diff
-       if (!gp) throw new Error(`Unknown block mesh type: ${pp}`);
+       if (!bY) throw new Error(`Unknown block mesh type: ${YY}`);
```

#### 1383. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13435` → after: `L13216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13216) · [Before (L13435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13435)

```diff
-       } = cp.k[op];
+       } = EY.f[QY];
```

#### 1384. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13442-L13444` → after: `L13223-L13225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13223-L13225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13223-L13225) · [Before (L13442-L13444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13442-L13444)

```diff
-       KZ(pp, op), void 0 !== cp.k[op].rotatableOffsetAmt && (Zp = cp.k[op].rotatableOffsetAmt);
-       const Tp = null !== (gp = cp.k[op].name.split("|")[2]) && void 0 !== gp ? gp : "rot1";
-       "rot1" === Tp ? pp.position.z -= Zp : "rot2" === Tp ? pp.position.x -= Zp : "rot3" === Tp ? pp.position.z += Zp : "rot4" === Tp && (pp.position.x += Zp)
+       Sl(YY, QY), void 0 !== EY.f[QY].rotatableOffsetAmt && (lY = EY.f[QY].rotatableOffsetAmt);
+       const HY = null !== (bY = EY.f[QY].name.split("|")[2]) && void 0 !== bY ? bY : "rot1";
+       "rot1" === HY ? YY.position.z -= lY : "rot2" === HY ? YY.position.x -= lY : "rot3" === HY ? YY.position.z += lY : "rot4" === HY && (YY.position.x += lY)
```

#### 1385. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13449-L13450` → after: `L13230-L13231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13230-L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13230-L13231) · [Before (L13449-L13450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13449-L13450)

```diff
-       const Tp = cp.k[op],
-         zp = null !== (gp = Tp.name.split("|")[2]) && void 0 !== gp ? gp : "rot1",
+       const HY = EY.f[QY],
+         vY = null !== (bY = HY.name.split("|")[2]) && void 0 !== bY ? bY : "rot1",
```

#### 1386. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13455-L13456` → after: `L13236-L13237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13236-L13237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13236-L13237) · [Before (L13455-L13456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13455-L13456)

```diff
-         } = null !== (Zp = Tp.customModelInfo) && void 0 !== Zp ? Zp : {},
-         Bp = (0, fg.k)((0, fg.n)(Tp));
+         } = null !== (lY = HY.customModelInfo) && void 0 !== lY ? lY : {},
+         yY = (0, Rb.g)((0, Rb.l)(HY));
```

#### 1387. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13470` → after: `L13251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13251) · [Before (L13470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13470)

```diff
-     const oT = [1, "b", 0, 16, 3, 9, 7, "e", 6, 4, 8, 255, "length", "c", "d", 136, "undefined", void 0, 12, 2, "a", 63, "fromCodePoint", "push", 146, 90, 14, "i", "g", 91, "f", 8191, 88, 13, 195, 100, 105, 215, 201, 19, 123, "h", 78, 5, 130, 248, 189, 35, 56, 164, "p", 512, 124, … [truncated]
+     const YH = [1, 234, 0, 233, "c", 9, 7, 69, "f", "d", 8, 255, "length", 49, "a", "e", "undefined", void 0, 38, 103, 3, 2, 63, 223, 6, "fromCodePoint", 12, "push", 177, 130, 92, 131, 91, 194, 8191, 88, 13, 14, 214, 174, 249, "h", "i", 248, 143, 4, !0, 172, 77, 94, 100, !1];
```

#### 1388. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13498-L13499` → after: `L13262-L13263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13262-L13263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13262-L13263) · [Before (L13498-L13499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13498-L13499)

```diff
-     zT(NZ = {}, pT = ['nU*WfKa]&8*=OVXv^X"s', "4r)eMKjF*8_T$s0I+tV", 'u=~21GL"48A', "nJse_J3eEm1ny!xQ`#FW~Ik{g*$Qfblo#eEaBhswjq", "vIZdRWV|qm?JT$]", '>%1?61C{^^va118z3jmeF4<hNDJ}m5"&g/ha0yqGPfpB91#"ezWEb', "=)EapZ~:fN8+[h(H)r2CTFBxPjt&J!LeczgUqZm2,vS", 'mE;2Z/k:rmI+Zj":0sHQWW6:IT … [truncated]
-       zT(pp[oT[12]] = oT[2], pp[-oT[15]] = [function() {
+     lH(Jl = {}, kl = ['99My1I{MgQ=zRMTOD*wLbfOfj<5sZh/xVW;=DKPN/aD1v8nu";~d{1xcn', "*93V|fhOtJ", "m<7vWi!>", '{w9%C7WN2?uS&,]moF~$!P;+m5NTs1vmy=J+kMjSh)0a}P9"b7Y{', 'PFp#<^~cR<,bBU"Z&;A7@r&IFIVLqdVvsd,=K#$u3', "B4mvgY%A*J7#(#_d[<6DIefmQ,)$a1(UI0mn", ")3A3Y_W&$Qt^H}NWszDv]", "Mbqy … [truncated]
+       lH(YY[YH[12]] = YH[2], YY[YH[14]] = [function() {
```

#### 1389. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13507` → after: `L13271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13271) · [Before (L13507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13507)

```diff
-       }], pp[oT[13]] = oT[17], pp[oT[14]] = []);
+       }], YY[-YH[13]] = YH[17], YY[YH[4]] = []);
```

#### 1390. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13509` → after: `L13273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13273) · [Before (L13509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13509)

```diff
-         zT(pp[oT[13]] = Object, pp[oT[14]][oT[23]]("".__proto__.constructor.name))
+         lH(YY[-YH[13]] = Object, YY[YH[4]][YH[27]]("".__proto__.constructor.name))
```

#### 1391. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13511-L13514` → after: `L13275-L13278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13275-L13278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13275-L13278) · [Before (L13511-L13514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13511-L13514)

```diff
-       pp: for (pp[oT[4]] = oT[2]; pp[oT[4]] < pp[-oT[15]][oT[12]]; pp[oT[4]]++) try {
-         for (pp[oT[13]] = pp[-oT[15]][pp[oT[4]]](), pp[oT[9]] = oT[2]; pp[oT[9]] < pp[oT[14]][oT[12]]; pp[oT[9]]++)
-           if (typeof pp[oT[13]][pp[oT[14]][pp[oT[9]]]] === oT[16]) continue pp;
-         return pp[oT[13]]
+       YY: for (YY[YH[9]] = YH[2]; YY[YH[9]] < YY[YH[14]][YH[12]]; YY[YH[9]]++) try {
+         for (YY[-YH[13]] = YY[YH[14]][YY[YH[9]]](), YY[YH[15]] = YH[2]; YY[YH[15]] < YY[YH[4]][YH[12]]; YY[YH[15]]++)
+           if (typeof YY[-YH[13]][YY[YH[4]][YY[YH[15]]]] === YH[16]) continue YY;
+         return YY[-YH[13]]
```

#### 1392. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13516-L13518` → after: `L13280-L13282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13280-L13282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13280-L13282) · [Before (L13516-L13518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13516-L13518)

```diff
-       return pp[oT[13]] || this
-     }() || {}, tz = hz.TextDecoder, ez = hz.Uint8Array, fz = hz.Tl, Kz = hz.String || String, Nz = hz.Array || Array, pO = function(...pp) {
-       return zT(pp[oT[12]] = oT[2], pp[-oT[24]] = new Nz(oT[69]), pp[oT[25]] = Kz[oT[22]] || Kz.fromCharCode, pp[-oT[18]] = []),
+       return YY[-YH[13]] || this
+     }() || {}, av = Mv.TextDecoder, Xv = Mv.Uint8Array, Tv = Mv.Sp, Rv = Mv.String || String, Sv = Mv.Array || Array, Jv = function(...YY) {
+       return lH(YY[YH[12]] = YH[2], YY[YH[28]] = new Sv(128), YY[-YH[23]] = Rv[YH[25]] || Rv.fromCharCode, YY[-YH[18]] = []),
```

#### 1393. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13520` → after: `L13284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13284) · [Before (L13520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13520)

```diff
-           for (zT(op[oT[12]] = oT[0], op[oT[20]] = oT[17], op[oT[19]] = oT[17], op[oT[13]] = op[oT[2]][oT[12]], pp[-oT[18]][oT[12]] = oT[2]), op[oT[14]] = oT[2]; op[oT[14]] < op[oT[13]];) zT(op[oT[19]] = op[oT[2]][op[oT[14]]++], op[oT[19]] <= oT[66] ? op[oT[20]] = op[oT[19]] : op … [truncated]
+           for (lH(QY[YH[12]] = YH[0], QY[YH[22]] = YH[17], QY[YH[21]] = YH[17], QY[YH[20]] = QY[YH[2]][YH[12]], YY[-YH[18]][YH[12]] = YH[2]), QY[-YH[19]] = YH[2]; QY[-YH[19]] < QY[YH[20]];) lH(QY[YH[21]] = QY[YH[2]][QY[-YH[19]]++], QY[YH[21]] <= 127 ? QY[YH[22]] = QY[YH[21]] : QY … [truncated]
```

#### 1394. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13524` → after: `L13288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13288) · [Before (L13524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13524)

```diff
-       if (oT[79]) {
+       if (YH[46]) {
```

#### 1395. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13526-L13528` → after: `L13290-L13292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13290-L13292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13290-L13292) · [Before (L13526-L13528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13526-L13528)

```diff
-           for (zT(pp[oT[12]] = oT[0], pp[oT[0]] = '~YTAXVCF9rQ@sPhg0,_.!7"<BuN|JbvI}%`G#^fLDnt*UEd8poiRj6ymza(5W{[&O$l]M=e1>2+?wZ/H:3KSxkcq)4;', pp[oT[1]] = "" + (pp[oT[2]] || ""), pp[oT[36]] = pp[oT[1]].length, pp[-oT[38]] = [], pp[oT[7]] = oT[2], pp[oT[37]] = oT[2], pp[oT[28]]  … [truncated]
-             if (pp[oT[5]] = pp[oT[0]].indexOf(pp[oT[1]][pp[oT[35]]]), pp[oT[5]] !== -oT[0])
-               if (pp[oT[28]] < oT[2]) pp[oT[28]] = pp[oT[5]];
+           for (lH(YY[YH[12]] = YH[0], YY[-YH[30]] = '#LJsGtgkXj`!0Q5AzH[MuOZ^hU|@Yl_{/B<3FI.7mq=EWC&adi1x*%Ne2$rf;>:9~o6n]bK8c)SP?Dy+RT}V"p4,w(v', YY[-YH[29]] = "" + (YY[YH[2]] || ""), YY[YH[4]] = YY[-YH[29]].length, YY[-YH[38]] = [], YY[YH[15]] = YH[2], YY[YH[33]] = YH[2], YY[YH … [truncated]
+             if (YY[YH[31]] = YY[-YH[30]].indexOf(YY[-YH[29]][YY[YH[10]]]), YY[YH[31]] !== -YH[0])
+               if (YY[YH[6]] < YH[2]) YY[YH[6]] = YY[YH[31]];
```

#### 1396. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13530` → after: `L13294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13294) · [Before (L13530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13530)

```diff
-                 zT(pp[oT[28]] += pp[oT[5]] * oT[29], pp[oT[7]] |= pp[oT[28]] << pp[oT[37]], pp[oT[37]] += (pp[oT[28]] & oT[31]) > oT[32] ? oT[33] : oT[26]);
+                 lH(YY[YH[6]] += YY[YH[31]] * YH[32], YY[YH[15]] |= YY[YH[6]] << YY[YH[33]], YY[YH[33]] += (YY[YH[6]] & YH[34]) > YH[35] ? YH[36] : YH[37]);
```

#### 1397. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13532-L13535` → after: `L13296-L13299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13296-L13299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13296-L13299) · [Before (L13532-L13535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13532-L13535)

```diff
-                   zT(pp[-oT[38]].push(pp[oT[7]] & oT[11]), pp[oT[7]] >>= oT[10], pp[oT[37]] -= oT[10])
-                 } while (pp[oT[37]] > oT[6]);
-                 pp[oT[28]] = -oT[0]
-               } return pp[oT[28]] > -oT[0] && pp[-oT[38]].push((pp[oT[7]] | pp[oT[28]] << pp[oT[37]]) & oT[11]), gT(pp[-oT[38]])
+                   lH(YY[-YH[38]].push(YY[YH[15]] & YH[11]), YY[YH[15]] >>= YH[10], YY[YH[33]] -= YH[10])
+                 } while (YY[YH[33]] > YH[6]);
+                 YY[YH[6]] = -YH[0]
+               } return YY[YH[6]] > -YH[0] && YY[-YH[38]].push((YY[YH[15]] | YY[YH[6]] << YY[YH[33]]) & YH[11]), QH(YY[-YH[38]])
```

#### 1398. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13541-L13546` → after: `L13305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13305) · [Before (L13541-L13546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13541-L13546)

```diff
- 
-         function gp(...pp) {
-           pp[oT[12]] = oT[2]
-         }
-         op(103) in TT && gp();
-         let Zp = oT[80];
+         let bY = YH[51];
```

#### 1399. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13548` → after: `L13307-L13332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13307-L13332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13307-L13332) · [Before (L13548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13548)

```diff
-           if (!Zp && (0, bp[oT[28]])()) {
+           if (function(...YY) {
+               return YY[YH[12]] = YH[0], typeof Jl[YY[YH[2]]] === YH[16] ? Jl[YY[YH[2]]] = function(YY) {
+                 var QY, bY, lY, HY, vY, qY, BY;
+                 for (lH(QY = "" + (YY || ""), bY = QY.length, lY = [], HY = YH[2], vY = YH[2], qY = -YH[0]), BY = YH[2]; BY < bY; BY++) {
+                   var VY = 'GCH7zK{)OxyZ(W#V4;+BSA"a[:.8q!v,IkgTl=`c*^$%2J9]u~eU1_o53wsFPb>/&Y@i?06}r<|jdnMtDNXRhmEpQLf'.indexOf(QY[BY]);
+                   if (VY !== -YH[0])
+                     if (qY < YH[2]) qY = VY;
+                     else {
+                       lH(qY += VY * YH[32], HY |= qY << vY, vY += (qY & YH[34]) > YH[35] ? YH[36] : YH[37]);
+                       do {
+                         lH(lY.push(HY & YH[11]), HY >>= YH[10], vY -= YH[10])
+                       } while (vY > YH[6]);
+                       qY = -YH[0]
+                     }
+                 }
+                 return qY > -YH[0] && lY.push((HY | qY << vY) & YH[11]), QH(lY)
+ ... (10 more added lines; see GitHub link above)
```

#### 1400. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13550-L13552` → after: `L13334-L13336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13334-L13336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13334-L13336) · [Before (L13550-L13552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13550-L13552)

```diff
-               for (zT(pp[oT[12]] = oT[0], pp[oT[0]] = 'MWdcbs6"f<9,atr[YVQz@q.FiZ/EIoJ;#%UupeDN7{vPxKk?y+$gnTm^!0Ohl|}H`>&C)Rj_GSXB]5A4:~28(=31w*L', pp[-oT[40]] = "" + (pp[oT[2]] || ""), pp[oT[13]] = pp[-oT[40]].length, pp[oT[14]] = [], pp[oT[43]] = oT[2], pp[oT[8]] = oT[2], pp[- … [truncated]
-                 if (pp[oT[5]] = pp[oT[0]].indexOf(pp[-oT[40]][pp[oT[41]]]), pp[oT[5]] !== -oT[0])
-                   if (pp[-oT[42]] < oT[2]) pp[-oT[42]] = pp[oT[5]];
+               for (lH(YY[YH[12]] = YH[0], YY[YH[0]] = '!DSsbG=tiB`?3QdE)^1Y9F}f#AIUya:<_hZLJP~OW8KNj42(o$z+V;Rul/7&g"Mp|%T,k0mv>HcC6@{ex]*q[nrw5.X', YY[YH[21]] = "" + (YY[YH[2]] || ""), YY[YH[4]] = YY[YH[21]].length, YY[YH[45]] = [], YY[YH[44]] = YH[2], YY[YH[8]] = YH[2], YY[-YH[ … [truncated]
+                 if (YY[YH[42]] = YY[YH[0]].indexOf(YY[YH[21]][YY[YH[41]]]), YY[YH[42]] !== -YH[0])
+                   if (YY[-YH[43]] < YH[2]) YY[-YH[43]] = YY[YH[42]];
```

#### 1401. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13554` → after: `L13338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13338) · [Before (L13554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13554)

```diff
-                     zT(pp[-oT[42]] += pp[oT[5]] * oT[29], pp[oT[43]] |= pp[-oT[42]] << pp[oT[8]], pp[oT[8]] += (pp[-oT[42]] & oT[31]) > oT[32] ? oT[33] : oT[26]);
+                     lH(YY[-YH[43]] += YY[YH[42]] * YH[32], YY[YH[44]] |= YY[-YH[43]] << YY[YH[8]], YY[YH[8]] += (YY[-YH[43]] & YH[34]) > YH[35] ? YH[36] : YH[37]);
```

#### 1402. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13556` → after: `L13340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13340) · [Before (L13556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13556)

```diff
-                       zT(pp[oT[14]].push(pp[oT[43]] & oT[11]), pp[oT[43]] >>= oT[10], pp[oT[8]] -= oT[10])
+                       lH(YY[YH[45]].push(YY[YH[44]] & YH[11]), YY[YH[44]] >>= YH[10], YY[YH[8]] -= YH[10])
```

#### 1403. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13558-L13559` → after: `L13342-L13343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13342-L13343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13342-L13343) · [Before (L13558-L13559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13558-L13559)

```diff
-                     pp[-oT[42]] = -oT[0]
-                   } return pp[-oT[42]] > -oT[0] && pp[oT[14]].push((pp[oT[43]] | pp[-oT[42]] << pp[oT[8]]) & oT[11]), gT(pp[oT[14]])
+                     YY[-YH[43]] = -YH[0]
+                   } return YY[-YH[43]] > -YH[0] && YY[YH[45]].push((YY[YH[44]] | YY[-YH[43]] << YY[YH[8]]) & YH[11]), QH(YY[YH[45]])
```

#### 1404. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13565-L13627` → after: `L13349-L13378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13349-L13378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13349-L13378) · [Before (L13565-L13627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13565-L13627)

```diff
- 
-             function Tp(...pp) {
-               zT(pp[oT[12]] = oT[2], pp[oT[78]] = function(...pp) {
-                 function gp(...pp) {
-                   return pp[oT[12]] = oT[19], Op(Tp(Dp(pp[oT[2]]), Dp(pp[oT[0]])))
-                 }
- 
-                 function Zp(...pp) {
-                   return pp[oT[12]] = oT[4],
-                     function(...pp) {
-                       var op, gp, Zp, Tp;
-                       for (zT(pp[oT[12]] = oT[19], pp[oT[62]] = pp[oT[0]].length, pp[-oT[63]] = Array()), pp[oT[13]] = Array(Math.ceil(pp[oT[2]].length / oT[19])), op = oT[2]; op < pp[oT[13]].length; op++) pp[oT[13]][op] = pp[oT[2]].charCodeAt(op * oT[19]) << oT[10] | pp[oT[2]].c … [truncated]
-                       for (; pp[oT[13]].length > oT[2];) {
-                         for (zT(Tp = Array(), Zp = oT[2]), op = oT[2]; op < pp[oT[13]].length; op++) zT(Zp = (Zp << oT[3]) + pp[oT[13]][op], gp = Math.floor(Zp / pp[oT[62]]), Zp -= gp * pp[oT[62]]), (Tp.length > oT[2] || gp > oT[2]) && (Tp[Tp.length] = gp);
-                         zT(pp[-oT[63]][pp[-oT[63]].length] = Zp, pp[oT[13]] = Tp)
-                       }
- ... (47 more removed lines; see GitHub link above)
+             let lY = {
+               [QY(96)]: QY(97),
+               [QY(98) + QY(99)]: QY(YH[50]) + QY(101),
+               "1v": QY(102),
+               [QY(YH[19])]: QY(104) + QY(105),
+               [QY(106)]: QY(107),
+               [QY(108) + QY(109)]: QY(110)
+             };
+             lH(bY = YH[46], (0, ZY[QY(111)])(CY.Xb, lY))
+           }
+         }), 10661), (0, ZY[QY(112) + QY(113)])(((...YY) => {
+           YY[YH[12]] = YH[2],
+             function(...YY) {
+               return YY[YH[12]] = YH[0], typeof Jl[YY[YH[2]]] === YH[16] ? Jl[YY[YH[2]]] = function(...YY) {
+                 for (lH(YY[YH[12]] = YH[0], YY[YH[0]] = '7JBnMV#m_S^;)`0Lde9&iaZz=R6KEP%p>jfWA8kqY?yQl/o!]*5D4|~,$N23+TIghC[FXG}:.Hxw1s{tU"O<(vb@rcu', YY[YH[21]] = "" + (YY[YH[2]] || ""), YY[-YH[48]] = YY[YH[21]].length, YY[YH[49]] = [], YY[YH[15]] = YH[2], YY[YH[8]] = YH[2], YY[ … [truncated]
+                   if (YY[YH[42]] = YY[YH[0]].indexOf(YY[YH[21]][YY[YH[47]]]), YY[YH[42]] !== -YH[0])
+ ... (14 more added lines; see GitHub link above)
```

#### 1405. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13629-L13632` → after: `L13380-L13384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13380-L13384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13380-L13384) · [Before (L13629-L13632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13629-L13632)

```diff
-                   try {
-                     pp[oT[20]]
-                   } catch (Zp) {
-                     pp[oT[20]] = oT[2]
+                   const bY = QY.one.shiftLeft(YY[YH[2]] - YH[0]),
+                     lY = QY.one.shiftLeft(YY[YH[2]]).prev();
+                   for (; YH[46];) {
+                     let YY = QY.randBetween(bY, lY);
+                     if (YY.isProbablePrime(256)) return YY
```

#### 1406. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13637-L13652` → after: `L13387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13387) · [Before (L13637-L13652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13637-L13652)

```diff
- 
-                 function Op(...op) {
-                   function gp(...pp) {
-                     return pp[oT[12]] = oT[0], typeof NZ[pp[oT[2]]] === oT[16] ? NZ[pp[oT[2]]] = function(...pp) {
-                       for (zT(pp[oT[12]] = oT[0], pp[-oT[57]] = ':OpXUf"%L}j8wT6lr,M=cF]#Cvs{KD<~?eIba2uy`gRE7G1&i3(^QA[S5.9Z+hmxt>Bo@Y)V4_Hz$k|W*qJNP/;dn0!', pp[oT[19]] = "" + (pp[oT[2]] || ""), pp[-oT[58]] = pp[oT[19]].length, pp[oT[9]] = [], pp[oT[43]] = oT[2], pp[oT[8]] = oT[ … [truncated]
-                         if (pp[oT[59]] = pp[-oT[57]].indexOf(pp[oT[19]][pp[oT[41]]]), pp[oT[59]] !== -oT[0])
-                           if (pp[-oT[60]] < oT[2]) pp[-oT[60]] = pp[oT[59]];
-                           else {
-                             zT(pp[-oT[60]] += pp[oT[59]] * oT[29], pp[oT[43]] |= pp[-oT[60]] << pp[oT[8]], pp[oT[8]] += (pp[-oT[60]] & oT[31]) > oT[32] ? oT[33] : oT[26]);
-                             do {
-                               zT(pp[oT[9]].push(pp[oT[43]] & oT[11]), pp[oT[43]] >>= oT[10], pp[oT[8]] -= oT[10])
-                             } while (pp[oT[8]] > oT[6]);
-                             pp[-oT[60]] = -oT[0]
-                           } return pp[-oT[60]] > -oT[0] && pp[oT[9]].push((pp[oT[43]] | pp[-oT[60]] << pp[oT[8]]) & oT[11]), gT(pp[oT[9]])
-                     }(pT[pp[oT[2]]]) : NZ[pp[oT[2]]]
-                   }
+                 static generate(...YY) {
```

#### 1407. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13654-L13657` → after: `L13389-L13398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13389-L13398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13389-L13398) · [Before (L13654-L13657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13654-L13657)

```diff
-                   try {
-                     pp[oT[1]]
-                   } catch (Zp) {
-                     pp[oT[1]] = ""
+                   const bY = QY(65537);
+                   let lY, HY;
+                   YY[YH[0]] = YH[17];
+                   do {
+                     lH(lY = this.randomPrime(YY[YH[2]] / YH[21]), HY = this.randomPrime(YY[YH[2]] / YH[21]), YY[YH[0]] = QY.lcm(lY.prev(), HY.prev()))
+                   } while (QY.gcd(bY, YY[YH[0]]).notEquals(YH[0]) || lY.minus(HY).abs().shiftRight(YY[YH[2]] / YH[21] - YH[50]).isZero());
+                   return {
+                     e: bY,
+                     n: lY.multiply(HY),
+                     d: bY.modInv(YY[YH[0]])
```

#### 1408. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13669-L13673` → after: `L13401-L13402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13401-L13402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13401-L13402) · [Before (L13669-L13673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13669-L13673)

```diff
- 
-                 function ap(...pp) {
-                   for (zT(pp[oT[12]] = oT[0], pp[-oT[71]] = Array(pp[oT[2]].length >> oT[19])), pp[oT[19]] = oT[2]; pp[oT[19]] < pp[-oT[71]].length; pp[oT[19]]++) pp[-oT[71]][pp[oT[19]]] = oT[2];
-                   for (pp[oT[19]] = oT[2]; pp[oT[19]] < pp[oT[2]].length * oT[10]; pp[oT[19]] += oT[10]) pp[-oT[71]][pp[oT[19]] >> oT[43]] |= (pp[oT[2]].charCodeAt(pp[oT[19]] / oT[10]) & oT[11]) << oT[73] - pp[oT[19]] % oT[72];
-                   return pp[-oT[71]]
+                 static encrypt(...YY) {
+                   return YY[YH[12]] = YH[20], QY(YY[YH[2]]).modPow(YY[YH[21]], YY[YH[0]])
```

#### 1409. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13675-L13678` → after: `L13404-L13405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13404-L13405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13404-L13405) · [Before (L13675-L13678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13675-L13678)

```diff
- 
-                 function Bp(...pp) {
-                   for (zT(pp[oT[12]] = oT[0], pp[oT[20]] = ""), pp[oT[19]] = oT[2]; pp[oT[19]] < pp[oT[2]].length * oT[72]; pp[oT[19]] += oT[10]) pp[oT[20]] += String.fromCharCode(pp[oT[2]][pp[oT[19]] >> oT[43]] >>> oT[73] - pp[oT[19]] % oT[72] & oT[11]);
-                   return pp[oT[20]]
+                 static decrypt(...YY) {
+                   return YY[YH[12]] = YH[20], QY(YY[YH[2]]).modPow(YY[YH[0]], YY[YH[21]])
```

#### 1410. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13680-L13710` → after: `L13407-L13410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13407-L13410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13407-L13410) · [Before (L13680-L13710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13680-L13710)

```diff
- 
-                 function Ip(pp, op) {
-                   return pp >>> op | pp << oT[72] - op
-                 }
- 
-                 function lp(...pp) {
-                   return pp[oT[12]] = oT[19], pp[oT[2]] >>> pp[oT[0]]
-                 }
- 
-                 function bp(...pp) {
-                   return pp[oT[12]] = oT[4], pp[oT[2]] & pp[oT[0]] ^ ~pp[oT[2]] & pp[oT[19]]
-                 }
- 
-                 function jp(...pp) {
-                   return pp[oT[12]] = oT[4], pp[oT[2]] & pp[oT[0]] ^ pp[oT[2]] & pp[oT[19]] ^ pp[oT[0]] & pp[oT[19]]
-                 }
- ... (15 more removed lines; see GitHub link above)
+                 static encode(...YY) {
+                   YY[YH[12]] = YH[0];
+                   const bY = YY[YH[2]].split("").map((YY => YY.charCodeAt())).join("");
+                   return QY(bY)
```

#### 1411. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13712-L13717` → after: `L13412-L13418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13412-L13418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13412-L13418) · [Before (L13712-L13717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13712-L13717)

```diff
- 
-                 function rp(...op) {
-                   var gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp, rp, Vp;
-                   for (zT(op[oT[12]] = oT[19], op[oT[20]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), op[oT[1]] = new Array(oT[75])), zT(op[oT[2]][op[oT[0]] >> oT[43]] |= oT[69] << oT[73] - op[oT[0]] % oT[72], op[ … [truncated]
-                     for (zT(gp = op[oT[20]][oT[2]], Zp = op[oT[20]][oT[0]], Tp = op[oT[20]][oT[19]], zp = op[oT[20]][oT[4]], Op = op[oT[20]][oT[9]], Dp = op[oT[20]][oT[43]], ap = op[oT[20]][oT[8]], Bp = op[oT[20]][oT[6]]), lp = oT[2]; lp < oT[75]; lp++) zT(op[oT[1]][lp] = lp < oT … [truncated]
-                     zT(op[oT[20]][oT[2]] = dp(gp, op[oT[20]][oT[2]]), op[oT[20]][oT[0]] = dp(Zp, op[oT[20]][oT[0]]), op[oT[20]][oT[19]] = dp(Tp, op[oT[20]][oT[19]]), op[oT[20]][oT[4]] = dp(zp, op[oT[20]][oT[4]]), op[oT[20]][oT[9]] = dp(Op, op[oT[20]][oT[9]]), op[oT[20]][oT[43]] = … [truncated]
+                 static decode(...YY) {
+                   YY[YH[12]] = YH[0];
+                   const QY = YY[YH[2]].toString();
+                   YY[YH[0]] = "";
+                   for (let bY = YH[2]; bY < QY.length; bY += YH[21]) {
+                     let lY = Number(QY.substr(bY, YH[21]));
+                     lY <= 30 ? (YY[YH[0]] += String.fromCharCode(Number(QY.substr(bY, YH[20]))), bY++) : YY[YH[0]] += String.fromCharCode(lY)
```

#### 1412. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13719` → after: `L13420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13420) · [Before (L13719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13719)

```diff
-                   return op[oT[20]]
+                   return YY[YH[0]]
```

#### 1413. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13721-L13753` → after: `L13422-L13423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13422-L13423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13422-L13423) · [Before (L13721-L13753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13721-L13753)

```diff
- 
-                 function dp(...pp) {
-                   return zT(pp[oT[12]] = oT[19], pp[oT[19]] = (pp[oT[2]] & oT[76]) + (pp[oT[0]] & oT[76]), pp[-oT[77]] = (pp[oT[2]] >> oT[3]) + (pp[oT[0]] >> oT[3]) + (pp[oT[19]] >> oT[3])), pp[-oT[77]] << oT[3] | pp[oT[19]] & oT[76]
-                 }
-                 return zT(pp[oT[12]] = oT[2], pp[oT[20]] = oT[2], pp[oT[1]] = ""), pp[oT[13]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680 … [truncated]
-                   hex: function(...pp) {
-                     return pp[oT[12]] = oT[0], zp(function(...pp) {
-                       return pp[oT[12]] = oT[0], Bp(rp(ap(pp[oT[2]]), pp[oT[2]].length * oT[10]))
-                     }(Dp(pp[oT[2]])))
-                   },
-                   b64: gp,
-                   any: Zp,
-                   hex_hmac: function(...pp) {
-                     return pp[oT[12]] = oT[19], zp(Tp(Dp(pp[oT[2]]), Dp(pp[oT[0]])))
-                   },
-                   b64_hmac: gp,
- ... (17 more removed lines; see GitHub link above)
+               }, module.exports = YY[YH[14]])
+             }(), bY = YH[51]
```

#### 1414. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13759` → after: `L13429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13429) · [Before (L13759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13759)

```diff
-       return `${pp}|${op}|${gp}`
+       return `${YY}|${QY}|${bY}`
```

#### 1415. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13763` → after: `L13433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13433) · [Before (L13763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13763)

```diff
-         this.jz = new Map
+         this.bv = new Map
```

#### 1416. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13771-L13772` → after: `L13441-L13442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13441-L13442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13441-L13442) · [Before (L13771-L13772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13771-L13772)

```diff
-         if (0 === this.jz.size) return !1;
-         const Zp = this.jz.get(OT(pp, op, gp));
+         if (0 === this.bv.size) return !1;
+         const lY = this.bv.get(HH(YY, QY, bY));
```

#### 1417. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13779` → after: `L13449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13449) · [Before (L13779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13779)

```diff
-           of this.jz.values()) pp(op[0], op[1], op[2])
+           of this.bv.values()) YY(QY[0], QY[1], QY[2])
```

#### 1418. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13786` → after: `L13456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13456) · [Before (L13786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13786)

```diff
-         0 !== this.jz.size && !1 === (null === (Zp = this.jz.get(OT(pp, op, gp))) || void 0 === Zp ? void 0 : Zp.confirmed) && this.remove(pp, op, gp)
+         0 !== this.bv.size && !1 === (null === (lY = this.bv.get(HH(YY, QY, bY))) || void 0 === lY ? void 0 : lY.confirmed) && this.remove(YY, QY, bY)
```

#### 1419. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13790-L13791` → after: `L13460-L13461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13460-L13461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13460-L13461) · [Before (L13790-L13791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13790-L13791)

```diff
-           jz: op,
-           Qo: gp
+           bv: QY,
+           iQ: bY
```

#### 1420. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13795-L13798` → after: `L13465-L13468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13465-L13468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13465-L13468) · [Before (L13795-L13798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13795-L13798)

```diff
-             qz: Zp,
-             Cz: Tp,
-             iz: zp,
-             Uz: Op
+             lv: lY,
+             Hv: HY,
+             vv: vY,
+             qv: qY
```

#### 1421. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13803` → after: `L13473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13473) · [Before (L13803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13803)

```diff
-         if (0 === this.jz.size) return;
+         if (0 === this.bv.size) return;
```

#### 1422. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13805-L13806` → after: `L13475-L13476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13475-L13476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13475-L13476) · [Before (L13805-L13806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13805-L13806)

```diff
-           Tp = this.jz.get(Zp);
-         Tp && (this.jz.delete(Zp), (0, bp.g)().iJ.deleteEntity(Tp.eId))
+           HY = this.bv.get(lY);
+         HY && (this.bv.delete(lY), (0, fY.d)().Xw.deleteEntity(HY.eId))
```

#### 1423. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13809-L13810` → after: `L13479-L13480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13479-L13480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13479-L13480) · [Before (L13809-L13810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13809-L13810)

```diff
-         if (0 === this.jz.size) return;
-         const Zp = this.jz.get(OT(pp, op, gp));
+         if (0 === this.bv.size) return;
+         const lY = this.bv.get(HH(YY, QY, bY));
```

#### 1424. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13814-L13816` → after: `L13484-L13486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13484-L13486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13484-L13486) · [Before (L13814-L13816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13814-L13816)

```diff
-         if (0 !== this.jz.size)
-           for (const Zp of [...this.jz.values()]) {
-             const [Tp, zp, Op] = (0, po.Q)(Zp.pos);
+         if (0 !== this.bv.size)
+           for (const lY of [...this.bv.values()]) {
+             const [HY, vY, qY] = (0, QQ.R)(lY.pos);
```

#### 1425. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13821-L13822` → after: `L13491-L13492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13491-L13492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13491-L13492) · [Before (L13821-L13822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13821-L13822)

```diff
-         if (0 !== this.jz.size)
-           for (const op of [...this.jz.values()]) null === op.disposeAt ? pp > op.landsAtMs + 500 && (console.warn(`Growing block at ${op.pos.join(",")} never finished, removing its visual`), this.remove(op.pos[0], op.pos[1], op.pos[2])) : pp >= op.disposeAt && this.remove(op.pos … [truncated]
+         if (0 !== this.bv.size)
+           for (const QY of [...this.bv.values()]) null === QY.disposeAt ? YY > QY.landsAtMs + 500 && (console.warn(`Growing block at ${QY.pos.join(",")} never finished, removing its visual`), this.remove(QY.pos[0], QY.pos[1], QY.pos[2])) : YY >= QY.disposeAt && this.remove(QY.pos … [truncated]
```

#### 1426. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13825` → after: `L13495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13495) · [Before (L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13825)

```diff
-         const zp = (0, bp.g)(),
+         const vY = (0, fY.d)(),
```

#### 1427. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13832` → after: `L13502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13502) · [Before (L13832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13832)

```diff
-           Ip = this.jz.get(Bp);
+           pY = this.bv.get(yY);
```

#### 1428. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13835-L13836` → after: `L13505-L13506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13505-L13506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13505-L13506) · [Before (L13835-L13836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13835-L13836)

```diff
-           const pp = zp.iJ.getState(Ip.eId, "growingBlock"),
-             op = (0, Gg.s)(pp, Dp, Op);
+           const YY = vY.Xw.getState(pY.eId, "growingBlock"),
+             QY = (0, Wb.w)(YY, BY, qY);
```

#### 1429. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13839-L13840` → after: `L13509-L13510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13509-L13510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13509-L13510) · [Before (L13839-L13840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13839-L13840)

```diff
-         if (ap().Wa(zp.iJ.kS(zp.dW), pp) > 64) return;
-         const lp = bp.j.itemsClient[op].getGrowingMesh(),
+         if (VY().GV(vY.Xw.PD(vY.pM), YY) > 64) return;
+         const ZY = fY.f.itemsClient[QY].getGrowingMesh(),
```

#### 1430. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13844` → after: `L13514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13514) · [Before (L13844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13844)

```diff
-             Al: lp.Al.clone()
+             KZ: ZY.KZ.clone()
```

#### 1431. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13849-L13850` → after: `L13519-L13520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13519-L13520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13519-L13520) · [Before (L13849-L13850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13849-L13850)

```diff
-         const Cp = zp.iJ.add([pp[0], pp[1], pp[2]], 1, 1);
-         zp.iJ.YK(Cp, zp.iJ.names.mesh, {
+         const FY = vY.Xw.add([YY[0], YY[1], YY[2]], 1, 1);
+         vY.Xw.r_(FY, vY.Xw.names.mesh, {
```

#### 1432. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13854` → after: `L13524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13524) · [Before (L13854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13854)

```diff
-         const ip = zp.ql.Nzp(op),
+         const xY = vY.qZ.wqY(QY),
```

#### 1433. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13856` → after: `L13526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13526) · [Before (L13856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13856)

```diff
-         zp.iJ.YK(Cp, "growingBlock", {
+         vY.Xw.r_(FY, "growingBlock", {
```

#### 1434. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13860` → after: `L13530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13530) · [Before (L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13860)

```diff
-         }), this.jz.set(Bp, {
+         }), this.bv.set(yY, {
```

#### 1435. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13862` → after: `L13532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13532) · [Before (L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13862)

```diff
-           SO: op,
+           yq: QY,
```

#### 1436. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13870` → after: `L13540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13540) · [Before (L13870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13870)

```diff
-         for (const pp of [...this.jz.values()]) this.remove(pp.pos[0], pp.pos[1], pp.pos[2])
+         for (const YY of [...this.bv.values()]) this.remove(YY.pos[0], YY.pos[1], YY.pos[2])
```

#### 1437. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13879-L13880` → after: `L13549-L13550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13549-L13550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13549-L13550) · [Before (L13879-L13880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13879-L13880)

```diff
-             const Zp = (0, bp.g)();
-             return Zp.ql.uG(Zp.Xl.ygp(pp, op, gp))
+             const lY = (0, fY.d)();
+             return lY.qZ.rR(lY.rZ.ylY(YY, QY, bY))
```

#### 1438. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13885` → after: `L13555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13555) · [Before (L13885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13885)

```diff
-           return !(null === (pp = (0, bp.g)().iR) || void 0 === pp || !pp.ezBridging) && Uo.b.get("clientEscMenuOptions").ezBridging
+           return !(null === (YY = (0, fY.d)().vG) || void 0 === YY || !YY.ezBridging) && KQ.d.get("clientEscMenuOptions").ezBridging
```

#### 1439. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13890-L13893` → after: `L13560-L13563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13560-L13563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13560-L13563) · [Before (L13890-L13893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13890-L13893)

```diff
-           const Zp = (0, bp.g)();
-           if (Zp.Jw) return null;
-           if (Zp.sBp) return null;
-           const Tp = Zp.iJ.kS(Zp.dW),
+           const lY = (0, fY.d)();
+           if (lY.JR) return null;
+           if (lY.syY) return null;
+           const HY = lY.Xw.PD(lY.pM),
```

#### 1440. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13895` → after: `L13565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13565) · [Before (L13895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13895)

```diff
-             Op = Uo.b.get("isTouchScreen") || (0, Qg.j)() ? void 0 : Tp,
+             qY = KQ.d.get("isTouchScreen") || (0, nb.k)() ? void 0 : HY,
```

#### 1441. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13897-L13901` → after: `L13567-L13571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13567-L13571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13567-L13571) · [Before (L13897-L13901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13897-L13901)

```diff
-           Zp.VDp(null !== (op = Zp.Vop) && void 0 !== op ? op : Zp.camera.yE(), Dp);
-           const ap = null !== (gp = Zp.lDp) && void 0 !== gp ? gp : Zp.camera.nZp(),
-             Bp = (Zp.Vop ? Zp.camera.rop : 0) + (0, bp.e)().getBlockReach(Zp.dW),
-             Ip = Zp.pickBlock(Dp, ap, Bp, ((op, gp, Tp, Dp) => !!Zp.LBp(op) || !(Tp > zp || Zp.iJ.vop(gp, Tp, Dp, Zp.ql.Nzp(pp))) && (!!DT.has(gp, Tp, Dp) || (0, Gg.k)(this.isSolidAt, gp, Tp, Dp, Op))));
-           if (!Ip || Zp.LBp(Ip.Gw)) return null;
+           lY.TBY(null !== (QY = lY.ZbY) && void 0 !== QY ? QY : lY.camera.b_(), BY);
+           const VY = null !== (bY = lY.EBY) && void 0 !== bY ? bY : lY.camera.CHY(),
+             yY = (lY.ZbY ? lY.camera.pbY : 0) + (0, fY.c)().getBlockReach(lY.pM),
+             pY = lY.pickBlock(BY, VY, yY, ((QY, bY, HY, BY) => !!lY.MyY(QY) || !(HY > vY || lY.Xw.fbY(bY, HY, BY, lY.qZ.wqY(YY))) && (!!vH.has(bY, HY, BY) || (0, Wb.n)(this.isSolidAt, bY, HY, BY, qY))));
+           if (!pY || lY.MyY(pY.bJ)) return null;
```

#### 1442. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13904-L13905` → after: `L13574-L13575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13574-L13575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13574-L13575) · [Before (L13904-L13905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13904-L13905)

```diff
-           const lp = (0, Gg.p)(Dp, ap, Ip.position);
-           return lp > Bp ? null : this.canPlaceAt(Ip.position, Ip.Gw, pp) ? Zp.hb(Dp, ap, lp + Gg.b, Zp.LBp) ? null : {
+           const ZY = (0, Wb.v)(BY, VY, pY.position);
+           return ZY > yY ? null : this.canPlaceAt(pY.position, pY.bJ, YY) ? lY.Jf(BY, VY, ZY + Wb.c, lY.MyY) ? null : {
```

#### 1443. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13912-L13914` → after: `L13582-L13584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13582-L13584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13582-L13584) · [Before (L13912-L13914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13912-L13914)

```diff
-           const op = (0, bp.g)();
-           if (!pp || op.kBp) return void this.hide();
-           this.hadTargetLastFrame = !0, null !== pp.tower || op.MBp || op.sl.fzp(!1, null, null);
+           const QY = (0, fY.d)();
+           if (!YY || QY.ayY) return void this.hide();
+           this.hadTargetLastFrame = !0, null !== YY.tower || QY.XyY || QY.DZ.cqY(!1, null, null);
```

#### 1444. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13916-L13917` → after: `L13586-L13587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13586-L13587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13586-L13587) · [Before (L13916-L13917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13916-L13917)

```diff
-             Zp = op.Egp(pp.cell, null, aT);
-           (0, Rg.q)(gp, Zp[0] + .5, Zp[1] + .5, Zp[2] + .5), (0, wp.d)(op, gp, pp.cell[0], pp.cell[1], pp.cell[2]), gp.dF(!0)
+             lY = QY.hlY(YY.cell, null, qH);
+           (0, Lb.q)(bY, lY[0] + .5, lY[1] + .5, lY[2] + .5), (0, NY.i)(QY, bY, YY.cell[0], YY.cell[1], YY.cell[2]), bY.sG(!0)
```

#### 1445. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13920` → after: `L13590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13590) · [Before (L13920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13920)

```diff
-           return op !== gp && (0, bp.e)().playerCanPlaceItem((0, bp.g)().dW, pp[0], pp[1], pp[2], gp)
+           return QY !== bY && (0, fY.c)().playerCanPlaceItem((0, fY.d)().pM, YY[0], YY[1], YY[2], bY)
```

#### 1446. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13924` → after: `L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13594) · [Before (L13924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13924)

```diff
-           null === (pp = this.ghostMesh) || void 0 === pp || pp.dF(!1), this.hadTargetLastFrame && (this.hadTargetLastFrame = !1, (0, bp.g)().IBp(!0))
+           null === (YY = this.ghostMesh) || void 0 === YY || YY.sG(!1), this.hadTargetLastFrame && (this.hadTargetLastFrame = !1, (0, fY.d)().PyY(!0))
```

#### 1447. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13929` → after: `L13599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13599) · [Before (L13929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13929)

```diff
-               sl: op
+               DZ: QY
```

#### 1448. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13931-L13935` → after: `L13601-L13605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13601-L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13601-L13605) · [Before (L13931-L13935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13931-L13935)

```diff
-               ip: gp
-             } = op, Zp = (0, gZ.h)(op, "ezBridgeGhost", (0, ZZ.b)({
-               width: Ag.g,
-               height: Ag.g,
-               depth: Ag.g
+               KB: bY
+             } = QY, lY = (0, Ql.k)(QY, "ezBridgeGhost", (0, bl.d)({
+               width: Pb.e,
+               height: Pb.e,
+               depth: Pb.e
```

#### 1449. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13940-L13941` → after: `L13610-L13611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13610-L13611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13610-L13611) · [Before (L13940-L13941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13940-L13941)

```diff
-               transparencyMode: HZ.j.alphaBlend,
-               alpha: Ag.k,
+               transparencyMode: Ul.h.alphaBlend,
+               alpha: Pb.h,
```

#### 1450. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13945` → after: `L13615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13615) · [Before (L13945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13945)

```diff
-             Zp.material = (0, Kg.b)({
+             lY.material = (0, Sb.c)({
```

#### 1451. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13947` → after: `L13617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13617) · [Before (L13947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13947)

```diff
-               ip: gp,
+               KB: bY,
```

#### 1452. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13951` → after: `L13621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13621) · [Before (L13951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13951)

```diff
-             const zp = (0, gZ.h)(op, "ezBridgeGhostOutline", (0, Fg.c)((0, Ag.d)().map((pp => {
+             const vY = (0, Ql.k)(QY, "ezBridgeGhostOutline", (0, mb.e)((0, Pb.c)().map((YY => {
```

#### 1453. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13953` → after: `L13623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13623) · [Before (L13953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13953)

```diff
-               return [(0, ZZ.b)({
+               return [(0, bl.d)({
```

#### 1454. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13959` → after: `L13629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13629) · [Before (L13959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13959)

```diff
-             return zp.rG = !1, zp.sG = !0, zp.kgp = !0, zp.material = (0, Kg.b)({
+             return vY.rT = !1, vY.jT = !0, vY.ClY = !0, vY.material = (0, Sb.c)({
```

#### 1455. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13961` → after: `L13631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13631) · [Before (L13961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13961)

```diff
-               ip: gp,
+               KB: bY,
```

#### 1456. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13963-L13964` → after: `L13633-L13634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13633-L13634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13633-L13634) · [Before (L13963-L13964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13963-L13964)

```diff
-             }).mirror, zp.parent = Zp, op.Wgp(zp), Zp.rG = !1, Zp.sG = !0, Zp.kgp = !0, op.Wgp(Zp), Zp.dF(!1), Zp
-           }((0, bp.g)())), this.ghostMesh
+             }).mirror, vY.parent = lY, QY.DlY(vY), lY.rT = !1, lY.jT = !0, lY.ClY = !0, QY.DlY(lY), lY.sG(!1), lY
+           }((0, fY.d)())), this.ghostMesh
```

#### 1457. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13979` → after: `L13649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13649) · [Before (L13979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13979)

```diff
-           const zp = Array.isArray(Tp) ? Tp : bT;
+           const vY = Array.isArray(HY) ? HY : pH;
```

#### 1458. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13999` → after: `L13669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13669) · [Before (L13999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L13999)

```diff
-     var iT = gp(3770),
+     var oH = bY(3666),
```

#### 1459. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14001` → after: `L13671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13671) · [Before (L14001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14001)

```diff
-       rT = gp(42114);
+       xH = bY(42381);
```

#### 1460. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14007` → after: `L13677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13677) · [Before (L14007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14007)

```diff
-         return 32 === pp && op.isBloxdWasmReady() ? new dT(pp, op, op.getBloxdWasm().lj.mq(), gp) : dT.js(pp)
+         return 32 === YY && QY.isBloxdWasmReady() ? new KH(YY, QY, QY.getBloxdWasm().CC.Xo(), bY) : KH.js(YY)
```

#### 1461. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14010` → after: `L13680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13680) · [Before (L14010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14010)

```diff
-         this.size = pp, this.wasm = op, this.bl = Zp, this.volume = void 0, this.Xl = void 0, this.held = new Map, this.unsubscribe = [], this.volume = pp * pp * pp, this.Xl = gp, op && this.unsubscribe.push(op.onBloxdWasmMemoryGrown((pp => {
+         this.size = YY, this.wasm = QY, this.HZ = lY, this.volume = void 0, this.rZ = void 0, this.held = new Map, this.unsubscribe = [], this.volume = YY * YY * YY, this.rZ = bY, QY && this.unsubscribe.push(QY.onBloxdWasmMemoryGrown((YY => {
```

#### 1462. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14017` → after: `L13687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13687) · [Before (L14017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14017)

```diff
-         return this.Xl
+         return this.rZ
```

#### 1463. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14019-L14020` → after: `L13689-L13690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13689-L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13689-L13690) · [Before (L14019-L14020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14019-L14020)

```diff
-       WBp() {
-         return this.Xl ? null : this.newArray()
+       JyY() {
+         return this.rZ ? null : this.newArray()
```

#### 1464. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14023` → after: `L13693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13693) · [Before (L14023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14023)

```diff
-         if (pp && (this.held.has(pp) || !this.Xl)) return pp;
+         if (YY && (this.held.has(YY) || !this.rZ)) return YY;
```

#### 1465. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14025` → after: `L13695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13695) · [Before (L14025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14025)

```diff
-           const gp = op.dq(!pp);
+           const bY = QY.mo(!YY);
```

#### 1466. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14028` → after: `L13698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13698) · [Before (L14028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14028)

```diff
-             ptr: op.Kq(gp)
+             ptr: QY.ZF(bY)
```

#### 1467. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14031` → after: `L13701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13701) · [Before (L14031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14031)

```diff
-         if (!op) return null !== pp && void 0 !== pp ? pp : this.newArray();
+         if (!QY) return null !== YY && void 0 !== YY ? YY : this.newArray();
```

#### 1468. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14039-L14040` → after: `L13709-L13710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13709-L13710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13709-L13710) · [Before (L14039-L14040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14039-L14040)

```diff
-         return op && this.Xl ? {
-           Xl: this.Xl,
+         return QY && this.rZ ? {
+           rZ: this.rZ,
```

#### 1469. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14045` → after: `L13715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13715) · [Before (L14045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14045)

```diff
-         if (!this.Xl) return null;
+         if (!this.rZ) return null;
```

#### 1470. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14050` → after: `L13720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13720) · [Before (L14050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14050)

```diff
-       vap(pp, op, gp, Zp) {
+       NVY(YY, QY, bY, lY) {
```

#### 1471. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14053` → after: `L13723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13723) · [Before (L14053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14053)

```diff
-           Zp.cq(pp, op, gp, Tp.slot)
+           lY.Jo(YY, QY, bY, HY.slot)
```

#### 1472. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14059` → after: `L13729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13729) · [Before (L14059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14059)

```diff
-           pp.sq(op.slot)
+           YY.Oo(QY.slot)
```

#### 1473. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14064-L14065` → after: `L13734-L13735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13734-L13735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13734-L13735) · [Before (L14064-L14065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14064-L14065)

```diff
-           gp = op && this.call("encoding a chunk", (pp => pp.Fq(op.slot)));
-         return null !== gp && void 0 !== gp ? gp : rT.encode(pp.data)
+           bY = QY && this.call("encoding a chunk", (YY => YY.wo(QY.slot)));
+         return null !== bY && void 0 !== bY ? bY : xH.encode(YY.data)
```

#### 1474. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14072-L14073` → after: `L13742-L13743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13742-L13743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13742-L13743) · [Before (L14072-L14073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14072-L14073)

```diff
-         const gp = null !== (pp = null === (op = this.Xl) || void 0 === op ? void 0 : op.Jq()) && void 0 !== pp ? pp : 0;
-         if (gp !== this.held.size) throw new Error(`The chunk store holds ${gp} slots for ${this.held.size} arrays`)
+         const bY = null !== (YY = null === (QY = this.rZ) || void 0 === QY ? void 0 : QY.Wo()) && void 0 !== YY ? YY : 0;
+         if (bY !== this.held.size) throw new Error(`The chunk store holds ${bY} slots for ${this.held.size} arrays`)
```

#### 1475. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14079` → after: `L13749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13749) · [Before (L14079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14079)

```diff
-         if (!this.Xl) return null;
+         if (!this.rZ) return null;
```

#### 1476. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14081` → after: `L13751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13751) · [Before (L14081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14081)

```diff
-           return op(this.Xl)
+           return QY(this.rZ)
```

#### 1477. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14085` → after: `L13755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13755) · [Before (L14085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14085)

```diff
-           return this.bl(new Error(`The wasm chunk store failed ${pp} (${op}), so chunks are plain arrays from now on`)), null
+           return this.HZ(new Error(`The wasm chunk store failed ${YY} (${QY}), so chunks are plain arrays from now on`)), null
```

#### 1478. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14094-L14095` → after: `L13764-L13765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13764-L13765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13764-L13765) · [Before (L14094-L14095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14094-L14095)

```diff
-         if (!this.Xl) return;
-         this.Xl = null;
+         if (!this.rZ) return;
+         this.rZ = null;
```

#### 1479. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14109` → after: `L13779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13779) · [Before (L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14109)

```diff
-         this.Tj = [], this.QBp = new ko.e, this.tBp = {
+         this.qC = [], this.BpY = new wQ.f, this.ppY = {
```

#### 1480. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14112` → after: `L13782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13782) · [Before (L14112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14112)

```diff
-         }, this.eBp = {
+         }, this.ZpY = {
```

#### 1481. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14115` → after: `L13785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13785) · [Before (L14115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14115)

```diff
-         }, this.KBp = {
+         }, this.CpY = {
```

#### 1482. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14118` → after: `L13788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13788) · [Before (L14118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14118)

```diff
-         }, this.NBp = !1, this.pIp = null, this.oIp = [], this.gIp = [], this.ZIp = new Map, this.TIp = [NaN, NaN, NaN], this.zIp = !1
+         }, this.opY = !1, this.FpY = null, this.xpY = [], this.KpY = [], this.epY = new Map, this.DpY = [NaN, NaN, NaN], this.GpY = !1
```

#### 1483. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14120` → after: `L13790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13790) · [Before (L14120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14120)

```diff
-       OIp(pp, op, gp) {
+       ApY(YY, QY, bY) {
```

#### 1484. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14123` → after: `L13793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13793) · [Before (L14123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14123)

```diff
-         this.pIp = Tp, this.oIp = [];
+         this.FpY = HY, this.xpY = [];
```

#### 1485. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14126-L14127` → after: `L13796-L13797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13796-L13797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13796-L13797) · [Before (L14126-L14127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14126-L14127)

```diff
-             for (var Bp = -zp; Bp <= zp; Bp++) Tp(Dp, ap, Bp) && this.oIp.push([Dp, ap, Bp]);
-         for (var Ip of (JT(this.QBp, Zp, gp(Zp[0], Zp[1])), this.Tj)) Ip.zgp = 0
+             for (var yY = -vY; yY <= vY; yY++) HY(BY, VY, yY) && this.xpY.push([BY, VY, yY]);
+         for (var pY of (jH(this.BpY, lY, bY(lY[0], lY[1])), this.qC)) pY.IbY = 0
```

#### 1486. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14129` → after: `L13799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13799) · [Before (L14129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14129)

```diff
-       EZp(pp, op) {
+       jHY(YY, QY) {
```

#### 1487. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14132` → after: `L13802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13802) · [Before (L14132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14132)

```diff
-           var [Tp, zp, Op] = op.CTp(Math.floor(Zp[0]), Math.floor(Zp[1]), Math.floor(Zp[2]));
+           var [HY, vY, qY] = QY.THY(Math.floor(lY[0]), Math.floor(lY[1]), Math.floor(lY[2]));
```

#### 1488. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14137` → after: `L13807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13807) · [Before (L14137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14137)

```diff
-             zgp: 0
+             IbY: 0
```

#### 1489. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14140` → after: `L13810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13810) · [Before (L14140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14140)

```diff
-         var Dp = this.Tj;
+         var BY = this.qC;
```

#### 1490. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14144` → after: `L13814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13814) · [Before (L14144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14144)

```diff
-             Bp && (ap.zgp = Bp.zgp)
+             yY && (VY.IbY = yY.IbY)
```

#### 1491. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14146-L14147` → after: `L13816-L13817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13816-L13817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13816-L13817) · [Before (L14146-L14147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14146-L14147)

```diff
-           for (var Ip of Dp) !FT(gp, Ip.i, Ip.j, Ip.k) && this.gIp.length < 16 && this.gIp.push(Ip);
-           this.Tj = gp
+           for (var pY of BY) !LH(bY, pY.i, pY.j, pY.k) && this.KpY.length < 16 && this.KpY.push(pY);
+           this.qC = bY
```

#### 1492. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14151` → after: `L13821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13821) · [Before (L14151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14151)

```diff
-         return this.Tj.length > 0 || this.gIp.length > 0
+         return this.qC.length > 0 || this.KpY.length > 0
```

#### 1493. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14154` → after: `L13824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13824) · [Before (L14154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14154)

```diff
-         this.Tj.length > 0 && this.ZIp.set(pp + "|" + op + "|" + gp, performance.now() + 5e3)
+         this.qC.length > 0 && this.epY.set(YY + "|" + QY + "|" + bY, performance.now() + 5e3)
```

#### 1494. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14156-L14157` → after: `L13826-L13827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13826-L13827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13826-L13827) · [Before (L14156-L14157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14156-L14157)

```diff
-       Ogp(pp, op, gp) {
-         if (0 === this.ZIp.size) return !1;
+       sbY(YY, QY, bY) {
+         if (0 === this.epY.size) return !1;
```

#### 1495. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14159-L14160` → after: `L13829-L13830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13829-L13830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13829-L13830) · [Before (L14159-L14160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14159-L14160)

```diff
-           Tp = this.ZIp.get(Zp);
-         return void 0 !== Tp && (performance.now() < Tp || (this.ZIp.delete(Zp), !1))
+           HY = this.epY.get(lY);
+         return void 0 !== HY && (performance.now() < HY || (this.epY.delete(lY), !1))
```

#### 1496. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14162-L14165` → after: `L13832-L13835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13832-L13835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13832-L13835) · [Before (L14162-L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14162-L14165)

```diff
-       xBp(pp) {
-         if (this.NBp) {
-           for (var op of this.Tj) AT(this.oIp, op, pp);
-           this.NBp = !1
+       qpY(YY) {
+         if (this.opY) {
+           for (var QY of this.qC) mH(this.xpY, QY, YY);
+           this.opY = !1
```

#### 1497. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14167-L14168` → after: `L13837-L13838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13837-L13838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13837-L13838) · [Before (L14167-L14168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14167-L14168)

```diff
-         for (var gp of this.gIp) AT(this.oIp, gp, pp);
-         this.gIp.length = 0
+         for (var bY of this.KpY) mH(this.xpY, bY, YY);
+         this.KpY.length = 0
```

#### 1498. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14170-L14174` → after: `L13840-L13844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13840-L13844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13840-L13844) · [Before (L14170-L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14170-L14174)

```diff
-       fBp(pp, op, gp, Zp) {
-         var Tp = this.TIp;
-         op[0] === Tp[0] && op[1] === Tp[1] && op[2] === Tp[2] || (Tp[0] = op[0], Tp[1] = op[1], Tp[2] = op[2], this.ZIp.clear()), !gp && this.Tj.length > 0 && !this.zIp && (console.warn("noa: second loading centres set without a chunkRequestArea, so they load chunks however far a … [truncated]
-         for (var zp = gp || [1 / 0, 1 / 0], Op = this.eBp, Dp = this.KBp, ap = 0; ap < 3; ap++) Dp.min[ap] = Op.min[ap], Dp.max[ap] = Op.max[ap];
-         for (yT(Op, pp, zp, ST, Zp), yT(this.tBp, pp, zp, vT, Zp), ap = 0; ap < 3; ap++) Op.min[ap] === Dp.min[ap] && Op.max[ap] === Dp.max[ap] || (this.NBp = !0)
+       fpY(YY, QY, bY, lY) {
+         var HY = this.DpY;
+         QY[0] === HY[0] && QY[1] === HY[1] && QY[2] === HY[2] || (HY[0] = QY[0], HY[1] = QY[1], HY[2] = QY[2], this.epY.clear()), !bY && this.qC.length > 0 && !this.GpY && (console.warn("noa: second loading centres set without a chunkRequestArea, so they load chunks however far a … [truncated]
+         for (var vY = bY || [1 / 0, 1 / 0], qY = this.ZpY, BY = this.CpY, VY = 0; VY < 3; VY++) BY.min[VY] = qY.min[VY], BY.max[VY] = qY.max[VY];
+         for (PH(qY, YY, vY, GH, lY), PH(this.ppY, YY, vY, DH, lY), VY = 0; VY < 3; VY++) qY.min[VY] === BY.min[VY] && qY.max[VY] === BY.max[VY] || (this.opY = !0)
```

#### 1499. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14177-L14179` → after: `L13847-L13849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13847-L13849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13847-L13849) · [Before (L14177-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14177-L14179)

```diff
-         if (!sT(this.eBp, pp, op, gp)) return !1;
-         for (var Zp = this.Tj, Tp = 0; Tp < Zp.length; Tp++)
-           if (this.pIp(pp - Zp[Tp].i, op - Zp[Tp].j, gp - Zp[Tp].k)) return !0;
+         if (!rH(this.ZpY, YY, QY, bY)) return !1;
+         for (var lY = this.qC, HY = 0; HY < lY.length; HY++)
+           if (this.FpY(YY - lY[HY].i, QY - lY[HY].j, bY - lY[HY].k)) return !0;
```

#### 1500. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14182-L14184` → after: `L13852-L13854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13852-L13854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13852-L13854) · [Before (L14182-L14184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14182-L14184)

```diff
-       aIp(pp, op, gp, Zp, Tp) {
-         var zp = this.Tj;
-         pp.mOp(((pp, Op, Dp) => {
+       mpY(YY, QY, bY, lY, HY) {
+         var vY = this.qC;
+         YY.VBY(((YY, qY, BY) => {
```

#### 1501. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14218-L14223` → after: `L13888-L13893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13888-L13893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13888-L13893) · [Before (L14218-L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14218-L14223)

```diff
-       dl: 32,
-       jR: [2, 2],
-       UH: [3, 3],
-       BIp: !1,
-       IIp: !1,
-       rY: null
+       ZZ: 32,
+       lG: [2, 2],
+       Qk: [3, 3],
+       PpY: !1,
+       rpY: !1,
+       i9: null
```

#### 1502. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14227-L14229` → after: `L13897-L13899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13897-L13899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13897-L13899) · [Before (L14227-L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14227-L14229)

```diff
-         super(), op = Object.assign({}, LT, op), this.sb = pp, this.lIp = !1, this.lR = !1, this.rl = mo, this.IIp = !!op.IIp, this.rY = op.rY, this.BIp = !!op.BIp, this.ZBp = 50, this.jIp = 50, this.CIp = 3, this.iIp = 2, this.UIp = this.iIp / this.CIp, this.rIp = 3, this.Vl = o … [truncated]
-         var gp = this.Vl;
-         this.CTp = pz, this.WIp = oz, this.cIp = gz, this.GIp = Zz, 0 === (gp & gp - 1) && (this.wIp = 0 | Math.log2(gp), this.PIp = gp - 1 | 0, this.cIp = Tz, this.GIp = zz), this.HIp = new Set, this.uIp = new Set, this.YIp = [], this.xIp = new Set, this.QIp = new Set, this.EIp  … [truncated]
+         super(), QY = Object.assign({}, cH, QY), this.hf = YY, this.jpY = !1, this.nD = !1, this.pZ = iQ, this.rpY = !!QY.rpY, this.i9 = QY.i9, this.PpY = !!QY.PpY, this.KyY = 50, this.hpY = 50, this.dpY = 3, this.gpY = 2, this.zpY = this.gpY / this.dpY, this.ipY = 3, this.fZ = Q … [truncated]
+         var bY = this.fZ;
+         this.THY = JH, this.kpY = kH, this.YZY = Yv, this.QZY = Qv, 0 === (bY & bY - 1) && (this.bZY = 0 | Math.log2(bY), this.lZY = bY - 1 | 0, this.YZY = bv, this.QZY = lv), this.HZY = new Set, this.vZY = new Set, this.qZY = [], this.BZY = new Set, this.yZY = new Set, this.pZY  … [truncated]
```

#### 1503. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14232-L14234` → after: `L13902-L13904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13902-L13904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13902-L13904) · [Before (L14232-L14234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14232-L14234)

```diff
-     kT.prototype.KIp = function(pp, op, gp) {
-       return this.NZp.iTp(this.cIp(pp), this.cIp(op), this.cIp(gp))
-     }, kT.prototype.ygp = function() {
+     hH.prototype.FZY = function(YY, QY, bY) {
+       return this.zHY.RHY(this.YZY(YY), this.YZY(QY), this.YZY(bY))
+     }, hH.prototype.ylY = function() {
```

#### 1504. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14238-L14240` → after: `L13908-L13910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13908-L13910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13908-L13910) · [Before (L14238-L14240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14238-L14240)

```diff
-       var Zp = this.KIp(pp, op, gp);
-       return Zp ? Zp.Cb.get(this.GIp(pp), this.GIp(op), this.GIp(gp)) : 0
-     }, kT.prototype.uG = function() {
+       var lY = this.FZY(YY, QY, bY);
+       return lY ? lY.Kf.get(this.QZY(YY), this.QZY(QY), this.QZY(bY)) : 0
+     }, hH.prototype.rR = function() {
```

#### 1505. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14244-L14245` → after: `L13914-L13915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13914-L13915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13914-L13915) · [Before (L14244-L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14244-L14245)

```diff
-       return !!this.Uq(pp, op, gp)
-     }, kT.prototype.Uq = function() {
+       return !!this.Ao(YY, QY, bY)
+     }, hH.prototype.Ao = function() {
```

#### 1506. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14249` → after: `L13919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13919) · [Before (L14249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14249)

```diff
-       var Zp = this.KIp(pp, op, gp);
+       var lY = this.FZY(YY, QY, bY);
```

#### 1507. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14251-L14253` → after: `L13921-L13923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13921-L13923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13921-L13923) · [Before (L14251-L14253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14251-L14253)

```diff
-       const Tp = Zp.get(this.GIp(pp), this.GIp(op), this.GIp(gp));
-       return mT(pp, op, gp, Tp, this.sb.ql.Qq(Tp), this.nBp, this.wz, this.hIp)
-     }, kT.prototype.NIp = function() {
+       const HY = lY.get(this.QZY(YY), this.QZY(QY), this.QZY(bY));
+       return zH(YY, QY, bY, HY, this.hf.qZ.qF(HY), this.TyY, this.cv, this.ZZY)
+     }, hH.prototype.xZY = function() {
```

#### 1508. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14257-L14259` → after: `L13927-L13929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13927-L13929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13927-L13929) · [Before (L14257-L14259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14257-L14259)

```diff
-       var Zp = this.ygp(pp, op, gp);
-       return this.sb.ql.NIp(Zp)
-     }, kT.prototype.plp = function() {
+       var lY = this.ylY(YY, QY, bY);
+       return this.hf.qZ.xZY(lY)
+     }, hH.prototype.KZY = function() {
```

#### 1509. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14263-L14265` → after: `L13933-L13935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13933-L13935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13933-L13935) · [Before (L14263-L14265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14263-L14265)

```diff
-       var Zp = this.ygp(pp, op, gp);
-       return this.sb.ql.plp(Zp)
-     }, kT.prototype.olp = function() {
+       var lY = this.ylY(YY, QY, bY);
+       return this.hf.qZ.KZY(lY)
+     }, hH.prototype.eZY = function() {
```

#### 1510. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14269-L14271` → after: `L13939-L13941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13939-L13941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13939-L13941) · [Before (L14269-L14271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14269-L14271)

```diff
-       var Zp = this.ygp(pp, op, gp);
-       return this.sb.ql.glp(Zp)
-     }, kT.prototype.uBp = function() {
+       var lY = this.ylY(YY, QY, bY);
+       return this.hf.qZ.DZY(lY)
+     }, hH.prototype.HpY = function() {
```

#### 1511. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14276-L14278` → after: `L13946-L13948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13946-L13948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13946-L13948) · [Before (L14276-L14278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14276-L14278)

```diff
-       var Tp = this.KIp(op, gp, Zp);
-       if (Tp) return Tp.set(this.GIp(op), this.GIp(gp), this.GIp(Zp), pp)
-     }, kT.prototype.Jap = function(pp) {
+       var HY = this.FZY(QY, bY, lY);
+       if (HY) return HY.set(this.QZY(QY), this.QZY(bY), this.QZY(lY), YY)
+     }, hH.prototype.XVY = function(YY) {
```

#### 1512. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14280-L14281` → after: `L13950-L13951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13950-L13951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13950-L13951) · [Before (L14280-L14281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14280-L14281)

```diff
-       var gp = op ? op.GBp : (pp, op, gp, Zp) => {
-           this.uBp(Zp, pp, op, gp)
+       var bY = QY ? QY.YpY : (YY, QY, bY, lY) => {
+           this.HpY(lY, YY, QY, bY)
```

#### 1513. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14291` → after: `L13961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13961) · [Before (L14291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14291)

```diff
-       this.tIp && function(pp, op) {
+       this.fZY && function(YY, QY) {
```

#### 1514. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14300` → after: `L13970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13970) · [Before (L14300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14300)

```diff
-       }(pp, 32) >= 32 && (Zp = this.tIp.Jap(this, pp, op, gp)), Zp && function(pp, op, gp) {
+       }(YY, 32) >= 32 && (lY = this.fZY.XVY(this, YY, QY, bY)), lY && function(YY, QY, bY) {
```

#### 1515. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14317-L14319` → after: `L13987-L13989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13987-L13989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13987-L13989) · [Before (L14317-L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14317-L14319)

```diff
-     }, kT.prototype.eap = function(pp, op, gp) {
-       return !!this.KIp(pp, op, gp)
-     }, kT.prototype.Zlp = function(pp) {
+     }, hH.prototype.yyY = function(YY, QY, bY) {
+       return !!this.FZY(YY, QY, bY)
+     }, hH.prototype.GZY = function(YY) {
```

#### 1516. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14323` → after: `L13993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13993) · [Before (L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14323)

```diff
-             if (this.uG(Zp, Tp, zp)) return !1;
+             if (this.rR(lY, HY, vY)) return !1;
```

#### 1517. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14325` → after: `L13995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13995) · [Before (L14325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14325)

```diff
-     }, kT.prototype.RL = function(pp, op) {
+     }, hH.prototype.lE = function(YY, QY) {
```

#### 1518. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14328-L14331` → after: `L13998-L14001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR13998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L13998-L14001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L13998-L14001) · [Before (L14328-L14331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14328-L14331)

```diff
-         if (pp.Kap.remove(Op, Dp, ap), Bp !== pp.sb.gBp) return eT(pp, gp);
-         if (!pp.Nap.includes(Op, Dp, ap)) return eT(pp, gp);
-         if (pp.kIp.includes(Op, Dp, ap)) return eT(pp, gp);
-         var Ip = pp.Zk;
+         if (YY.ZyY.remove(qY, BY, VY), yY !== YY.hf.FyY) return XH(YY, bY);
+         if (!YY.fyY.includes(qY, BY, VY)) return XH(YY, bY);
+         if (YY.XpY.includes(qY, BY, VY)) return XH(YY, bY);
+         var pY = YY.OE;
```

#### 1519. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14333` → after: `L14003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14003) · [Before (L14333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14333)

```diff
-         var lp = pp.NZp.iTp(Op, Dp, ap);
+         var ZY = YY.zHY.RHY(qY, BY, VY);
```

#### 1520. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14335` → after: `L14005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14005) · [Before (L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14335)

```diff
-           var bp = lp.Cb;
+           var fY = ZY.Kf;
```

#### 1521. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14337` → after: `L14007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14007) · [Before (L14337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14337)

```diff
-             lp.Uap(gp, Tp, zp)
+             ZY.tVY(bY, HY, vY)
```

#### 1522. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14339` → after: `L14009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14009) · [Before (L14339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14339)

```diff
-             bp !== gp && Ip.release(lp.Cb === gp ? bp : gp)
+             fY !== bY && pY.release(ZY.Kf === bY ? fY : bY)
```

#### 1523. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14342` → after: `L14012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14012) · [Before (L14342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14342)

```diff
-           var jp = pp.Vl;
+           var CY = YY.fZ;
```

#### 1524. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14344` → after: `L14014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14014) · [Before (L14344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14344)

```diff
-             lp = new mo(pp.sb, op, Op, Dp, ap, jp, gp, Zp, Tp, zp)
+             ZY = new iQ(YY.hf, QY, qY, BY, VY, CY, bY, lY, HY, vY)
```

#### 1525. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14348` → after: `L14018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14018) · [Before (L14348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14348)

```diff
-           pp.NZp.LOp(Op, Dp, ap, lp), Ip.vap(Op, Dp, ap, gp), pp.sb.sl.BOp(lp), pp.emit("chunkAdded", lp)
+           YY.zHY.HBY(qY, BY, VY, ZY), pY.NVY(qY, BY, VY, bY), YY.hf.DZ.UqY(ZY), YY.emit("chunkAdded", ZY)
```

#### 1526. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14351-L14353` → after: `L14021-L14023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14021-L14023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14021-L14023) · [Before (L14351-L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14351-L14353)

```diff
-             zp = pp.eIp.get(Tp);
-           (void 0 === zp || gp > zp) && pp.eIp.set(Tp, gp)
-         })(pp, Op, Dp, ap), lp.tDp && function(pp, op) {
+             vY = YY.CZY.get(HY);
+           (void 0 === vY || bY > vY) && YY.CZY.set(HY, bY)
+         })(YY, qY, BY, VY), ZY.LVY && function(YY, QY) {
```

#### 1527. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14355-L14358` → after: `L14025-L14028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14025-L14028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14025-L14028) · [Before (L14355-L14358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14355-L14358)

```diff
-             var zp = pp.NZp.iTp(op.i + gp, op.j + Zp, op.k + Tp);
-             if (zp && !zp.tDp) {
-               var Op = gp + Zp + Tp < 0 ? op : zp;
-               Op.UTp = !0, Op.uDp = !0
+             var vY = YY.zHY.RHY(QY.i + bY, QY.j + lY, QY.k + HY);
+             if (vY && !vY.LVY) {
+               var qY = bY + lY + HY < 0 ? QY : vY;
+               qY.SHY = !0, qY.xVY = !0
```

#### 1528. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14362-L14363` → after: `L14032-L14033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14032-L14033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14032-L14033) · [Before (L14362-L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14362-L14363)

```diff
-         tT(pp, lp), az(pp, Op, Dp, ap, lp), pp.sIp.size > 0 && pp.sIp.delete(Op + "|" + Dp + "|" + ap) && lp.Sap(lp.tDp);
-         return bz("yl"), !0
+         aH(YY, ZY), qv(YY, qY, BY, VY, ZY), YY.npY.size > 0 && YY.npY.delete(qY + "|" + BY + "|" + VY) && ZY.IVY(ZY.LVY);
+         return pv("eZ"), !0
```

#### 1529. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14365` → after: `L14035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14035) · [Before (L14365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14365)

```diff
-     }, kT.prototype.Lk = function(pp, op, gp) {
+     }, hH.prototype.PU = function(YY, QY, bY) {
```

#### 1530. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14367-L14370` → after: `L14037-L14040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14037-L14040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14037-L14040) · [Before (L14367-L14370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14367-L14370)

```diff
-       if (Op !== this.sb.gBp) return !1;
-       var Dp = this.NZp.iTp(Zp, Tp, zp);
-       return !!Dp && (this.sb.PJ.Tlp(Dp, op, gp), !0)
-     }, kT.prototype.nH = function() {
+       if (qY !== this.hf.FyY) return !1;
+       var BY = this.zHY.RHY(lY, HY, vY);
+       return !!BY && (this.hf.eW.AZY(BY, QY, bY), !0)
+     }, hH.prototype.Vk = function() {
```

#### 1531. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14373-L14378` → after: `L14043-L14048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14043-L14048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14043-L14048) · [Before (L14373-L14378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14373-L14378)

```diff
-       var gp = Array.isArray(pp) ? pp : [pp, pp],
-         Zp = Array.isArray(op) ? op : [op, op];
-       Zp[0] < gp[0] + 1 && (Zp[0] = gp[0] + 1), Zp[1] < gp[1] + 1 && (Zp[1] = gp[1] + 1), this.Ezp = gp, this.Xgp = Zp, this.dIp = Bz(gp[0], gp[1]), this.VIp = Bz(Zp[0], Zp[1]), JT(this.hBp, gp, this.dIp), Oz(this, this.hBp, 0, 0, 0, !0), this.mIp.OIp(gp, 1, Bz), Oz(this, this.mI … [truncated]
-     }, kT.prototype.YBp = function(pp) {
-       this.mIp.EZp(pp, this)
-     }, kT.prototype.OBp = function() {
+       var bY = Array.isArray(YY) ? YY : [YY, YY],
+         lY = Array.isArray(QY) ? QY : [QY, QY];
+       lY[0] < bY[0] + 1 && (lY[0] = bY[0] + 1), lY[1] < bY[1] + 1 && (lY[1] = bY[1] + 1), this.mqY = bY, this.xlY = lY, this.OpY = Bv(bY[0], bY[1]), this.WpY = Bv(lY[0], lY[1]), jH(this.ypY, bY, this.OpY), Hv(this, this.ypY, 0, 0, 0, !0), this.JpY.ApY(bY, 1, Bv), Hv(this, this.Jp … [truncated]
+     }, hH.prototype.vpY = function(YY) {
+       this.JpY.jHY(YY, this)
+     }, hH.prototype.GyY = function() {
```

#### 1532. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14382-L14384` → after: `L14052-L14054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14052-L14054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14052-L14054) · [Before (L14382-L14384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14382-L14384)

```diff
-       var [Zp, Tp, zp] = this.CTp(pp, op, gp);
-       this.mIp.tV(Zp, Tp, zp)
-     }, kT.prototype.zBp = function(pp) {
+       var [lY, HY, vY] = this.THY(YY, QY, bY);
+       this.JpY.qD(lY, HY, vY)
+     }, hH.prototype.DyY = function(YY) {
```

#### 1533. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14386` → after: `L14056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14056) · [Before (L14386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14386)

```diff
-       this.Kap.remove(op, gp, Zp), Tp === this.sb.gBp && this.Nap.includes(op, gp, Zp) && !this.NZp.iTp(op, gp, Zp) && (KT(this, op, gp, Zp), this.JIp.remove(op, gp, Zp), this.yIp.set(op + "|" + gp + "|" + Zp, performance.now()))
+       this.ZyY.remove(QY, bY, lY), HY === this.hf.FyY && this.fyY.includes(QY, bY, lY) && !this.zHY.RHY(QY, bY, lY) && (RH(this, QY, bY, lY), this.MpY.remove(QY, bY, lY), this.spY.set(QY + "|" + bY + "|" + lY, performance.now()))
```

#### 1534. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14393-L14395` → after: `L14063-L14065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14063-L14065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14063-L14065) · [Before (L14393-L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14393-L14395)

```diff
-     kT.prototype.TBp = function() {
-       0 !== this.yIp.size && (this.yIp.clear(), this.pBp = 0)
-     }, kT.prototype.zlp = function(pp) {
+     hH.prototype.eyY = function() {
+       0 !== this.spY.size && (this.spY.clear(), this.CyY = 0)
+     }, hH.prototype.LZY = function(YY) {
```

#### 1535. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14397-L14398` → after: `L14067-L14068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14067-L14068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14067-L14068) · [Before (L14397-L14398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14397-L14398)

```diff
-         for (var gp = pp.CTp(op.base[0], op.base[1], op.base[2]), Zp = pp.CTp(op.max[0], op.max[1], op.max[2]), Tp = 0; Tp < 3; Tp++) Number.isFinite(op.base[Tp]) || (gp[Tp] = op.base[Tp]), Number.isFinite(op.max[Tp]) || (Zp[Tp] = op.max[Tp]);
-         pp.Nap.forEach((op => {
+         for (var bY = YY.THY(QY.base[0], QY.base[1], QY.base[2]), lY = YY.THY(QY.max[0], QY.max[1], QY.max[2]), HY = 0; HY < 3; HY++) Number.isFinite(QY.base[HY]) || (bY[HY] = QY.base[HY]), Number.isFinite(QY.max[HY]) || (lY[HY] = QY.max[HY]);
+         YY.fyY.forEach((QY => {
```

#### 1536. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14400` → after: `L14070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14070) · [Before (L14400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14400)

```diff
-           Tp < gp[0] || Tp > Zp[0] || zp < gp[1] || zp > Zp[1] || Op < gp[2] || Op > Zp[2] || (pp.LIp.add(Tp, zp, Op), pp.kIp.remove(Tp, zp, Op), pp.JIp.remove(Tp, zp, Op), hT(pp, Tp, zp, Op))
+           HY < bY[0] || HY > lY[0] || vY < bY[1] || vY > lY[1] || qY < bY[2] || qY > lY[2] || (YY.apY.add(HY, vY, qY), YY.XpY.remove(HY, vY, qY), YY.MpY.remove(HY, vY, qY), MH(YY, HY, vY, qY))
```

#### 1537. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14403` → after: `L14073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14073) · [Before (L14403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14403)

```diff
-         pp.pBp = 0
+         YY.CyY = 0
```

#### 1538. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14405` → after: `L14075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14075) · [Before (L14405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14405)

```diff
-     }, kT.prototype.bIp = function() {
+     }, hH.prototype.cpY = function() {
```

#### 1539. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14409-L14412` → after: `L14079-L14082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14079-L14082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14079-L14082) · [Before (L14409-L14412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14409-L14412)

```diff
-       if (!this.IIp) throw nT;
-       var [Zp, Tp, zp] = this.CTp(pp, op, gp);
-       uT(this, Zp, Tp, zp), this.Nap.add(Zp, Tp, zp), this.JIp.add(Zp, Tp, zp)
-     }, kT.prototype.oBp = function() {
+       if (!this.rpY) throw dH;
+       var [lY, HY, vY] = this.THY(YY, QY, bY);
+       UH(this, lY, HY, vY), this.fyY.add(lY, HY, vY), this.MpY.add(lY, HY, vY)
+     }, hH.prototype.oyY = function() {
```

#### 1540. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14416-L14419` → after: `L14086-L14089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14086-L14089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14086-L14089) · [Before (L14416-L14419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14416-L14419)

```diff
-       var [Zp, Tp, zp] = this.CTp(pp, op, gp);
-       this.kIp.add(Zp, Tp, zp), this.JIp.remove(Zp, Tp, zp), hT(this, Zp, Tp, zp), this.Kap.remove(Zp, Tp, zp);
-       for (var Op = Zp + "|" + Tp + "|" + zp, Dp = !!this.NZp.iTp(Zp, Tp, zp) || this.sIp.has(Op); !QT(this););
-       Dp && this.sIp.add(Op), this.pBp = 0
+       var [lY, HY, vY] = this.THY(YY, QY, bY);
+       this.XpY.add(lY, HY, vY), this.MpY.remove(lY, HY, vY), MH(this, lY, HY, vY), this.ZyY.remove(lY, HY, vY);
+       for (var qY = lY + "|" + HY + "|" + vY, BY = !!this.zHY.RHY(lY, HY, vY) || this.npY.has(qY); !sH(this););
+       BY && this.npY.add(qY), this.CyY = 0
```

#### 1541. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14439` → after: `L14109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14109) · [Before (L14439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14439)

```diff
-       const lp = `${pp}|${op}|${gp}`;
+       const ZY = `${YY}|${QY}|${bY}`;
```

#### 1542. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14446` → after: `L14116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14116) · [Before (L14446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14446)

```diff
-       return Op.has(Zp) ? Ip : (Dp.has(Zp), !Ip)
+       return qY.has(lY) ? pY : (BY.has(lY), !pY)
```

#### 1543. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14450` → after: `L14120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14120) · [Before (L14450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14450)

```diff
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp.sb.entities.kS(pp.sb.dW);
+       let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY.hf.entities.PD(YY.hf.pM);
```

#### 1544. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14452` → after: `L14122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14122) · [Before (L14452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14452)

```diff
-       return pp.CTp(Math.floor(gp), Math.floor(Zp), Math.floor(Tp))
+       return YY.THY(Math.floor(bY), Math.floor(lY), Math.floor(HY))
```

#### 1545. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14454-L14456` → after: `L14124-L14126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14124-L14126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14124-L14126) · [Before (L14454-L14456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14454-L14456)

```diff
-     kT.prototype.Olp = function(pp, op, gp) {
-       return this.sb.iR.canChange ? WT(pp, op, gp, this.ygp(pp, op, gp), this.xIp, this.HIp, this.QIp, this.uIp, this.EIp, this.YIp, !1) : WT(pp, op, gp, this.ygp(pp, op, gp), this.HIp, this.xIp, this.uIp, this.QIp, this.YIp, this.EIp, !0)
-     }, kT.prototype.Ll = function() {
+     hH.prototype.mZY = function(YY, QY, bY) {
+       return this.hf.vG.canChange ? iH(YY, QY, bY, this.ylY(YY, QY, bY), this.BZY, this.HZY, this.yZY, this.vZY, this.pZY, this.qZY, !1) : iH(YY, QY, bY, this.ylY(YY, QY, bY), this.HZY, this.BZY, this.vZY, this.yZY, this.qZY, this.pZY, !0)
+     }, hH.prototype.AZ = function() {
```

#### 1546. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14458` → after: `L14128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14128) · [Before (L14458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14458)

```diff
-         op = this.sb.entities.kS(this.sb.dW),
+         QY = this.hf.entities.PD(this.hf.pM),
```

#### 1547. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14460-L14461` → after: `L14130-L14131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14130-L14131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14130-L14131) · [Before (L14460-L14461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14460-L14461)

```diff
-         zp = this.SIp;
-       if ((gp !== zp[0] || Zp !== zp[1] || Tp !== zp[2]) && (this.emit("playerEnteredChunk", gp, Zp, Tp), this.SIp = [gp, Zp, Tp], this.pBp = 0, this.TBp()), this.yIp.size > 0 && function(pp, op) {
+         vY = this.EpY;
+       if ((bY !== vY[0] || lY !== vY[1] || HY !== vY[2]) && (this.emit("playerEnteredChunk", bY, lY, HY), this.EpY = [bY, lY, HY], this.CyY = 0, this.eyY()), this.spY.size > 0 && function(YY, QY) {
```

#### 1548. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14463-L14468` → after: `L14133-L14138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14133-L14138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14133-L14138) · [Before (L14463-L14468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14463-L14468)

```diff
-           pp.yIp.forEach(((Zp, Tp) => {
-             op - Zp >= 1e3 && (pp.yIp.delete(Tp), gp = !0)
-           })), gp && (pp.pBp = 0)
-         }(this, pp), this.vIp !== this.sb.gBp && (this.yIp.clear(), this.IIp || (this.fap(), this.pBp = 0, QT(this)), this.vIp = this.sb.gBp), lz("start"), bz("start"), this.IIp || (this.mIp.isActive() && (this.mIp.fBp(op, [gp, Zp, Tp], this.rY, this.Vl), function(pp, op, gp, Zp) … [truncated]
-           var Tp = pp.VIp,
-             zp = pp.mIp,
+           YY.spY.forEach(((lY, HY) => {
+             QY - lY >= 1e3 && (YY.spY.delete(HY), bY = !0)
+           })), bY && (YY.CyY = 0)
+         }(this, YY), this.tpY !== this.hf.FyY && (this.spY.clear(), this.rpY || (this.pyY(), this.CyY = 0, sH(this)), this.tpY = this.hf.FyY), yv("start"), pv("start"), this.rpY || (this.JpY.isActive() && (this.JpY.fpY(QY, [bY, lY, HY], this.i9, this.fZ), function(YY, QY, bY, lY) … [truncated]
+           var HY = YY.WpY,
+             vY = YY.JpY,
```

#### 1549. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14470-L14472` → after: `L14140-L14142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14140-L14142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14140-L14142) · [Before (L14470-L14472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14470-L14472)

```diff
-           zp.xBp(((Dp, ap, Bp) => {
-             pp.Nap.includes(Dp, ap, Bp) && !pp.kIp.includes(Dp, ap, Bp) && (Tp(Dp - op, ap - gp, Bp - Zp) || zp.Dl(Dp, ap, Bp) || (pp.kIp.add(Dp, ap, Bp), pp.JIp.remove(Dp, ap, Bp), hT(pp, Dp, ap, Bp), Op = !0))
-           })), Op && Oz(pp, pp.kIp, op, gp, Zp)
+           vY.qpY(((BY, VY, yY) => {
+             YY.fyY.includes(BY, VY, yY) && !YY.XpY.includes(BY, VY, yY) && (HY(BY - QY, VY - bY, yY - lY) || vY.YZ(BY, VY, yY) || (YY.XpY.add(BY, VY, yY), YY.MpY.remove(BY, VY, yY), MH(YY, BY, VY, yY), qY = !0))
+           })), qY && Hv(YY, YY.XpY, QY, bY, lY)
```

#### 1550. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14474-L14476` → after: `L14144-L14146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14144-L14146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14144-L14146) · [Before (L14474-L14476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14474-L14476)

```diff
-           var Tp = pp.VIp,
-             zp = pp.kIp,
-             Op = zp.count() + pp.LIp.count(),
+           var HY = YY.WpY,
+             vY = YY.XpY,
+             qY = vY.count() + YY.apY.count(),
```

#### 1551. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14479` → after: `L14149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14149) · [Before (L14479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14479)

```diff
-           var ap = pp.Nap.Bl;
+           var VY = YY.fyY.bZ;
```

#### 1552. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14482` → after: `L14152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14152) · [Before (L14482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14482)

```diff
-             var bp = ap[pp.FIp++ % ap.length],
+             var fY = VY[YY.NpY++ % VY.length],
```

#### 1553. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14486` → after: `L14156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14156) · [Before (L14486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14486)

```diff
-             if (!zp.includes(jp, qp, Cp) && (!Tp(jp - op, qp - gp, Cp - Zp) && !pp.mIp.Dl(jp, qp, Cp) && (pp.kIp.add(jp, qp, Cp), pp.JIp.remove(jp, qp, Cp), hT(pp, jp, qp, Cp), Ip = !0, ++Op > Dp))) break
+             if (!vY.includes(CY, oY, FY) && (!HY(CY - QY, oY - bY, FY - lY) && !YY.JpY.YZ(CY, oY, FY) && (YY.XpY.add(CY, oY, FY), YY.MpY.remove(CY, oY, FY), MH(YY, CY, oY, FY), pY = !0, ++qY > BY))) break
```

#### 1554. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14488` → after: `L14158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14158) · [Before (L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14488)

```diff
-           pp.FIp = pp.FIp % ap.length, Ip && Oz(pp, zp, op, gp, Zp)
+           YY.NpY = YY.NpY % VY.length, pY && Hv(YY, vY, QY, bY, lY)
```

#### 1555. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14490` → after: `L14160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14160) · [Before (L14490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14490)

```diff
-           var Tp = pp.JIp;
+           var HY = YY.MpY;
```

#### 1556. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14492` → after: `L14162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14162) · [Before (L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14492)

```diff
-           for (var zp = pp.mIp, Op = zp.Tj, Dp = 0; Dp < Op.length && Tp.count() < GT; Dp++) {
+           for (var vY = YY.JpY, qY = vY.qC, BY = 0; BY < qY.length && HY.count() < OH; BY++) {
```

#### 1557. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14494` → after: `L14164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14164) · [Before (L14494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14494)

```diff
-             ap.zgp = wT(pp, zp.QBp.Bl, ap.zgp, ap.i, ap.j, ap.k, zp.tBp)
+             VY.IbY = WH(YY, vY.BpY.bZ, VY.IbY, VY.i, VY.j, VY.k, vY.ppY)
```

#### 1558. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14496-L14498` → after: `L14166-L14168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14166-L14168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14166-L14168) · [Before (L14496-L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14496-L14498)

```diff
-           Tp.count() < GT && (pp.pBp = wT(pp, pp.hBp.Bl, pp.pBp, op, gp, Zp, null));
-           zp.aIp(Tp, Dz, op, gp, Zp)
-         }(this, gp, Zp, Tp), lz("addQueue")), this.sb.PJ.Dlp(), this.qIp > 0) this.qIp--;
+           HY.count() < OH && (YY.CyY = WH(YY, YY.ypY.bZ, YY.CyY, QY, bY, lY, null));
+           vY.mpY(HY, vv, QY, bY, lY)
+         }(this, bY, lY, HY), yv("addQueue")), this.hf.eW.PZY(), this.wpY > 0) this.wpY--;
```

#### 1559. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14503` → after: `L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14173) · [Before (L14503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14503)

```diff
-             gp = pp.MIp.count() + pp.nIp.count() + pp.XIp.count();
+             bY = YY.TpY.count() + YY.RpY.count() + YY.SpY.count();
```

#### 1560. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14505` → after: `L14175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14175) · [Before (L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14505)

```diff
-           var Zp = pp.Nap.Bl;
+           var lY = YY.fyY.bZ;
```

#### 1561. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14508` → after: `L14178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14178) · [Before (L14508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14508)

```diff
-             var Op = Zp[pp.AIp++ % Zp.length],
+             var qY = lY[YY.IpY++ % lY.length],
```

#### 1562. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14512` → after: `L14182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14182) · [Before (L14512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14512)

```diff
-               Ip = pp.NZp.iTp(Dp, ap, Bp);
+               pY = YY.zHY.RHY(BY, VY, yY);
```

#### 1563. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14516` → after: `L14186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14186) · [Before (L14516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14516)

```diff
-           pp.AIp %= Zp.length
+           YY.IpY %= lY.length
```

#### 1564. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14519` → after: `L14189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14189) · [Before (L14519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14519)

```diff
-           ap = Op + this.fIp;
+           VY = qY + this.oZY;
```

#### 1565. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14523` → after: `L14193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14193) · [Before (L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14523)

```diff
-         this.fIp -= pp, this.fIp <= 0 ? (this.qIp = this.CIp - 1, this.fIp = this.iIp) : this.fIp = Math.min(this.fIp + this.UIp, this.iIp)
+         this.oZY -= YY, this.oZY <= 0 ? (this.wpY = this.dpY - 1, this.oZY = this.gpY) : this.oZY = Math.min(this.oZY + this.zpY, this.gpY)
```

#### 1566. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14525-L14526` → after: `L14195-L14196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14195-L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14195-L14196) · [Before (L14525-L14526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14525-L14526)

```diff
-       var bp = this.NZp.iTp(gp, Zp, Tp);
-       this.lIp = !!bp, bz("end", this), lz("end")
+       var fY = this.zHY.RHY(bY, lY, HY);
+       this.jpY = !!fY, pv("end", this), yv("end")
```

#### 1567. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14529` → after: `L14199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14199) · [Before (L14529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14529)

```diff
-         op = pp + this.rIp,
+         QY = YY + this.ipY,
```

#### 1568. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14531` → after: `L14201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14201) · [Before (L14531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14531)

```diff
-       this.sb.PJ.pap(op, gp, Zp, Tp);
+       this.hf.eW.cVY(QY, bY, lY, HY);
```

#### 1569. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14536` → after: `L14206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14206) · [Before (L14536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14536)

```diff
-     }, kT.prototype.alp = function() {
+     }, hH.prototype.rZY = function() {
```

#### 1570. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14540-L14543` → after: `L14210-L14213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14210-L14213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14210-L14213) · [Before (L14540-L14543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14540-L14543)

```diff
-       var [Zp, Tp, zp] = this.CTp(pp, op, gp);
-       return this.NZp.iTp(Zp, Tp, zp)
-     }, kT.prototype.yap = function(pp, op) {
-       this.sb.PJ.Fap(pp), tT(this, pp, op)
+       var [lY, HY, vY] = this.THY(YY, QY, bY);
+       return this.zHY.RHY(lY, HY, vY)
+     }, hH.prototype.MVY = function(YY, QY) {
+       this.hf.eW.sVY(YY), aH(this, YY, QY)
```

#### 1571. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14553` → after: `L14223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14223) · [Before (L14553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14553)

```diff
-         if (PT(pp, Zp, Tp, zp, lp, bp, jp, Op), pp.JIp.count() >= GT) break
+         if (tH(YY, lY, HY, vY, ZY, fY, CY, qY), YY.MpY.count() >= OH) break
```

#### 1572. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14561` → after: `L14231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14231) · [Before (L14561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14561)

```diff
-         Tp && !sT(Tp, op, gp, Zp) || pp.Nap.includes(op, gp, Zp) || pp.yIp.size > 0 && pp.yIp.has(op + "|" + gp + "|" + Zp) || Tp && pp.mIp.Ogp(op, gp, Zp) || (uT(pp, op, gp, Zp), pp.Nap.add(op, gp, Zp), pp.JIp.add(op, gp, Zp, !0))
+         HY && !rH(HY, QY, bY, lY) || YY.fyY.includes(QY, bY, lY) || YY.spY.size > 0 && YY.spY.has(QY + "|" + bY + "|" + lY) || HY && YY.JpY.sbY(QY, bY, lY) || (UH(YY, QY, bY, lY), YY.fyY.add(QY, bY, lY), YY.MpY.add(QY, bY, lY, !0))
```

#### 1573. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14565` → after: `L14235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14235) · [Before (L14565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14565)

```diff
-       var Tp = pp.Nap.nOp(op, gp, Zp);
+       var HY = YY.fyY.qBY(QY, bY, lY);
```

#### 1574. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14568` → after: `L14238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14238) · [Before (L14568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14568)

```diff
-         zp === op && Op === gp && Dp === Zp || (pp.JIp.remove(zp, Op, Dp), pp.Kap.remove(zp, Op, Dp), pp.LIp.remove(zp, Op, Dp), KT(pp, zp, Op, Dp))
+         vY === QY && qY === bY && BY === lY || (YY.MpY.remove(vY, qY, BY), YY.ZyY.remove(vY, qY, BY), YY.apY.remove(vY, qY, BY), RH(YY, vY, qY, BY))
```

#### 1575. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14574` → after: `L14244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14244) · [Before (L14574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14574)

```diff
-       var op = pp.JIp;
+       var QY = YY.MpY;
```

#### 1576. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14576-L14579` → after: `L14246-L14249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14246-L14249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14246-L14249) · [Before (L14576-L14579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14576-L14579)

```diff
-       var gp = pp.Kap.count(),
-         Zp = pp.MIp.count();
-       if (gp >= pp.ZBp) return !0;
-       if (Zp >= pp.jIp) return !0;
+       var bY = YY.ZyY.count(),
+         lY = YY.TpY.count();
+       if (bY >= YY.KyY) return !0;
+       if (lY >= YY.hpY) return !0;
```

#### 1577. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14582-L14584` → after: `L14252-L14254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14252-L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14252-L14254) · [Before (L14582-L14584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14582-L14584)

```diff
-         var Tp = pp.Vl,
-           zp = pp.Zk.WBp(),
-           Op = pp.sb.gBp,
+         var HY = YY.fZ,
+           vY = YY.OE.JyY(),
+           qY = YY.hf.FyY,
```

#### 1578. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14589-L14591` → after: `L14259-L14261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14259-L14261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14259-L14261) · [Before (L14589-L14591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14589-L14591)

```diff
-           lp = pp.Kap.nOp(op, gp, Zp);
-         !lp || lp[0] === op && lp[1] === gp && lp[2] === Zp || pp.Kap.remove(lp[0], lp[1], lp[2]);
-         pp.Kap.add(op, gp, Zp), pp.emit("worldDataNeeded", Dp, zp, ap, Bp, Ip, Op), bz("request")
+           ZY = YY.ZyY.qBY(QY, bY, lY);
+         !ZY || ZY[0] === QY && ZY[1] === bY && ZY[2] === lY || YY.ZyY.remove(ZY[0], ZY[1], ZY[2]);
+         YY.ZyY.add(QY, bY, lY), YY.emit("worldDataNeeded", BY, vY, VY, yY, pY, qY), pv("request")
```

#### 1579. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14596-L14597` → after: `L14266-L14267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14266-L14267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14266-L14267) · [Before (L14596-L14597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14596-L14597)

```diff
-       var op = pp.LIp;
-       if (op.isEmpty() && (op = pp.kIp), op.isEmpty()) return !0;
+       var QY = YY.apY;
+       if (QY.isEmpty() && (QY = YY.XpY), QY.isEmpty()) return !0;
```

#### 1580. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14603` → after: `L14273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14273) · [Before (L14603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14603)

```diff
-       var gp = pp.XIp.Bl,
+       var bY = YY.SpY.bZ,
```

#### 1581. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14605-L14607` → after: `L14275-L14277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14275-L14277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14275-L14277) · [Before (L14605-L14607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14605-L14607)

```diff
-         Tp = Zp ? pp.NZp.iTp(Zp[0], Zp[1], Zp[2]) : null;
-       if (pp.sb.PJ.qTp(!(Tp && Tp.Zap))) return ! function(pp) {
-         for (var op = pp.XIp.Bl, gp = op.length - 1; gp >= 0; gp--) {
+         HY = lY ? YY.zHY.RHY(lY[0], lY[1], lY[2]) : null;
+       if (YY.hf.eW.aHY(!(HY && HY.wVY))) return ! function(YY) {
+         for (var QY = YY.SpY.bZ, bY = QY.length - 1; bY >= 0; bY--) {
```

#### 1582. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14609-L14610` → after: `L14279-L14280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14279-L14280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14279-L14280) · [Before (L14609-L14610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14609-L14610)

```diff
-             Tp = pp.NZp.iTp(Zp[0], Zp[1], Zp[2]);
-           if (Tp && !Tp.UTp && !pp.kIp.includes(Zp[0], Zp[1], Zp[2])) return NT(pp, Tp), !0
+             HY = YY.zHY.RHY(lY[0], lY[1], lY[2]);
+           if (HY && !HY.SHY && !YY.XpY.includes(lY[0], lY[1], lY[2])) return SH(YY, HY), !0
```

#### 1583. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14614-L14615` → after: `L14284-L14285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14284-L14285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14284-L14285) · [Before (L14614-L14615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14614-L14615)

```diff
-       var zp = pp.XIp;
-       if (zp.isEmpty() && (zp = pp.nIp), zp.isEmpty() && !op && (zp = pp.MIp), zp.isEmpty()) return !0;
+       var vY = YY.SpY;
+       if (vY.isEmpty() && (vY = YY.RpY), vY.isEmpty() && !QY && (vY = YY.TpY), vY.isEmpty()) return !0;
```

#### 1584. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14617-L14618` → after: `L14287-L14288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14287-L14288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14287-L14288) · [Before (L14617-L14618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14617-L14618)

```diff
-       if (!pp.kIp.includes(Op, Dp, ap)) {
-         var Bp = pp.NZp.iTp(Op, Dp, ap);
+       if (!YY.XpY.includes(qY, BY, VY)) {
+         var yY = YY.zHY.RHY(qY, BY, VY);
```

#### 1585. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14624` → after: `L14294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14294) · [Before (L14624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14624)

```diff
-       pp.MIp.remove(op, gp, Zp), pp.nIp.remove(op, gp, Zp), pp.XIp.remove(op, gp, Zp)
+       YY.TpY.remove(QY, bY, lY), YY.RpY.remove(QY, bY, lY), YY.SpY.remove(QY, bY, lY)
```

#### 1586. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14628-L14634` → after: `L14298-L14304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14298-L14304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14298-L14304) · [Before (L14628-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14628-L14634)

```diff
-       if (!op.UTp && !op.YDp) return !1;
-       if (pp.XIp.includes(op.i, op.j, op.k)) return !1;
-       if (gp) return pp.MIp.remove(op.i, op.j, op.k), pp.nIp.remove(op.i, op.j, op.k), pp.XIp.add(op.i, op.j, op.k), !0;
-       if (pp.MIp.includes(op.i, op.j, op.k)) return !1;
-       if (pp.nIp.includes(op.i, op.j, op.k)) return !1;
-       var Zp = 26 === op.fDp ? pp.nIp : pp.MIp;
-       if (Zp.add(op.i, op.j, op.k), pp.RIp++, pp.RIp > 20) {
+       if (!QY.SHY && !QY.KVY) return !1;
+       if (YY.SpY.includes(QY.i, QY.j, QY.k)) return !1;
+       if (bY) return YY.TpY.remove(QY.i, QY.j, QY.k), YY.RpY.remove(QY.i, QY.j, QY.k), YY.SpY.add(QY.i, QY.j, QY.k), !0;
+       if (YY.TpY.includes(QY.i, QY.j, QY.k)) return !1;
+       if (YY.RpY.includes(QY.i, QY.j, QY.k)) return !1;
+       var lY = 26 === QY.PVY ? YY.RpY : YY.TpY;
+       if (lY.add(QY.i, QY.j, QY.k), YY.UpY++, YY.UpY > 20) {
```

#### 1587. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14636` → after: `L14306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14306) · [Before (L14636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14636)

```diff
-         pp.mIp.aIp(Zp, Dz, Tp, zp, Op), pp.RIp = 0
+         YY.JpY.mpY(lY, vv, HY, vY, qY), YY.UpY = 0
```

#### 1588. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14642` → after: `L14312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14312) · [Before (L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14642)

```diff
-       return pp.Zk.release(op), !1
+       return YY.OE.release(QY), !1
```

#### 1589. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14644-L14646` → after: `L14314-L14316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14314-L14316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14314-L14316) · [Before (L14644-L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14644-L14646)

```diff
-     kT.prototype.fap = function() {
-       for (this.LIp.Ix(this.Nap), this.kIp.empty(), this.JIp.empty(), this.MIp.empty(), this.nIp.empty(), this.XIp.empty(), this.eIp.clear(), this.yIp.clear(), this.sIp.clear(), this.lR = !1; !QT(this););
-       this.pBp = 0
+     hH.prototype.pyY = function() {
+       for (this.apY.K3(this.fyY), this.XpY.empty(), this.MpY.empty(), this.TpY.empty(), this.RpY.empty(), this.SpY.empty(), this.CZY.clear(), this.spY.clear(), this.npY.clear(), this.nD = !1; !sH(this););
+       this.CyY = 0
```

#### 1590. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14658` → after: `L14328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14328) · [Before (L14658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14658)

```diff
-       var Tp = pp.NZp.iTp(op, gp, Zp);
+       var HY = YY.zHY.RHY(QY, bY, lY);
```

#### 1591. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14660-L14661` → after: `L14330-L14331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14330-L14331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14330-L14331) · [Before (L14660-L14661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14660-L14661)

```diff
-         var zp = Tp.Cb;
-         pp.emit("chunkBeingRemoved", Tp.Lgp, Tp.Cb, Tp.pW), pp.sb.sl.IOp(Tp), Tp.dispose(), pp.Zk.release(zp), bz("dispose"), az(pp, op, gp, Zp, null)
+         var vY = HY.Kf;
+         YY.emit("chunkBeingRemoved", HY.flY, HY.Kf, HY.pI), YY.hf.DZ.NqY(HY), HY.dispose(), YY.OE.release(vY), pv("dispose"), qv(YY, QY, bY, lY, null)
```

#### 1592. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14663` → after: `L14333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14333) · [Before (L14663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14663)

```diff
-       pp.NZp.MOp(op, gp, Zp), pp.Nap.remove(op, gp, Zp), pp.sIp.size > 0 && pp.sIp.delete(op + "|" + gp + "|" + Zp), pp.kIp.remove(op, gp, Zp), hT(pp, op, gp, Zp),
+       YY.zHY.vBY(QY, bY, lY), YY.fyY.remove(QY, bY, lY), YY.npY.size > 0 && YY.npY.delete(QY + "|" + bY + "|" + lY), YY.XpY.remove(QY, bY, lY), MH(YY, QY, bY, lY),
```

#### 1593. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14666` → after: `L14336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14336) · [Before (L14666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14666)

```diff
-             zp = pp.eIp.get(Tp);
+             vY = YY.CZY.get(HY);
```

#### 1594. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14670` → after: `L14340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14340) · [Before (L14670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14670)

```diff
-           pp.Nap.Bl.forEach((function(pp) {
+           YY.fyY.bZ.forEach((function(YY) {
```

#### 1595. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14672-L14673` → after: `L14342-L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14342-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14342-L14343) · [Before (L14672-L14673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14672-L14673)

```diff
-           })), null !== Op ? pp.eIp.set(Tp, Op) : pp.eIp.delete(Tp)
-         }(pp, op, gp, Zp), pp.sb.JBp()
+           })), null !== qY ? YY.CZY.set(HY, qY) : YY.CZY.delete(HY)
+         }(YY, QY, bY, lY), YY.hf.nyY()
```

#### 1596. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14677` → after: `L14347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14347) · [Before (L14677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14677)

```diff
-       hT(pp, op.i, op.j, op.k), op.Yap(), bz("mesh")
+       MH(YY, QY.i, QY.j, QY.k), QY.HyY(), pv("mesh")
```

#### 1597. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14681` → after: `L14351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14351) · [Before (L14681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14681)

```diff
-       return [this.cIp(pp), this.cIp(op), this.cIp(gp)]
+       return [this.YZY(YY), this.YZY(QY), this.YZY(bY)]
```

#### 1598. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14685` → after: `L14355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14355) · [Before (L14685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14685)

```diff
-       return [this.GIp(pp), this.GIp(op), this.GIp(gp)]
+       return [this.QZY(YY), this.QZY(QY), this.QZY(bY)]
```

#### 1599. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14689` → after: `L14359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14359) · [Before (L14689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14689)

```diff
-       return 0 | Math.floor(pp / this.Vl)
+       return 0 | Math.floor(YY / this.fZ)
```

#### 1600. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14693` → after: `L14363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14363) · [Before (L14693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14693)

```diff
-       var op = this.Vl,
+       var QY = this.fZ,
```

#### 1601. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14699` → after: `L14369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14369) · [Before (L14699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14699)

```diff
-       return pp >> this.wIp
+       return YY >> this.bZY
```

#### 1602. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14703` → after: `L14373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14373) · [Before (L14703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14703)

```diff
-       return pp & this.PIp
+       return YY & this.lZY
```

#### 1603. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14708` → after: `L14378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14378) · [Before (L14708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14708)

```diff
-       void 0 === gp && ([gp, Zp, Tp] = cT(pp)), op.mOp(((pp, op, zp) => Dz(gp - pp, Zp - op, Tp - zp)), zp)
+       void 0 === bY && ([bY, lY, HY] = uH(YY)), QY.VBY(((YY, QY, vY) => vv(bY - YY, lY - QY, HY - vY)), vY)
```

#### 1604. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14713` → after: `L14383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14383) · [Before (L14713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14713)

```diff
-       for (var zp = !Tp || Tp && !Tp.tDp, Op = -1; Op <= 1; Op++)
+       for (var vY = !HY || HY && !HY.LVY, qY = -1; qY <= 1; qY++)
```

#### 1605. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14717` → after: `L14387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14387) · [Before (L14717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14717)

```diff
-               var Bp = pp.NZp.iTp(op + Op, gp + Dp, Zp + ap);
+               var yY = YY.zHY.RHY(QY + qY, bY + BY, lY + VY);
```

#### 1606. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14719-L14721` → after: `L14389-L14391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14389-L14391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14389-L14391) · [Before (L14719-L14721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14719-L14721)

```diff
-                 zp && (Bp.UTp = !0, Bp.uDp = !0, pp.sb.PJ.Fap(Bp)), Tp && !Tp.eDp.get(Op, Dp, ap) && (Tp.fDp++, Tp.eDp.set(Op, Dp, ap, Bp));
-                 var Ip = Bp.eDp.get(-Op, -Dp, -ap);
-                 Tp && !Ip && (Bp.fDp++, Bp.eDp.set(-Op, -Dp, -ap, Tp), 26 === Bp.fDp && tT(pp, Bp)), !Tp && Ip && (Bp.fDp--, Bp.eDp.set(-Op, -Dp, -ap, null))
+                 vY && (yY.SHY = !0, yY.xVY = !0, YY.hf.eW.sVY(yY)), HY && !HY.mVY.get(qY, BY, VY) && (HY.PVY++, HY.mVY.set(qY, BY, VY, yY));
+                 var pY = yY.mVY.get(-qY, -BY, -VY);
+                 HY && !pY && (yY.PVY++, yY.mVY.set(-qY, -BY, -VY, HY), 26 === yY.PVY && aH(YY, yY)), !HY && pY && (yY.PVY--, yY.mVY.set(-qY, -BY, -VY, null))
```

#### 1607. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14729` → after: `L14399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14399) · [Before (L14729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14729)

```diff
-       return pp === op ? (pp, op, Zp) => pp * pp + op * op + Zp * Zp <= gp : pp > op ? (pp, Zp, Tp) => !(Math.abs(Zp) > op) && pp * pp + Zp * Zp + Tp * Tp <= gp : (pp, op, Tp) => {
+       return YY === QY ? (YY, QY, lY) => YY * YY + QY * QY + lY * lY <= bY : YY > QY ? (YY, lY, HY) => !(Math.abs(lY) > QY) && YY * YY + lY * lY + HY * HY <= bY : (YY, QY, HY) => {
```

#### 1608. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14742-L14743` → after: `L14412-L14413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14412-L14413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14412-L14413) · [Before (L14742-L14743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14742-L14743)

```diff
-         var gp = pp.NZp.iTp(op[0], op[1], op[2]);
-         gp && (Op++, ap.push(gp.KDp), gp.hDp && Tp++, gp.tDp && zp++, 26 === gp.fDp && Dp++)
+         var bY = YY.zHY.RHY(QY[0], QY[1], QY[2]);
+         bY && (qY++, VY.push(bY.rVY), bY.AVY && HY++, bY.LVY && vY++, 26 === bY.PVY && BY++)
```

#### 1609. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14754` → after: `L14424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14424) · [Before (L14754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14754)

```diff
-     kT.prototype.Blp = function(pp, op) {
+     hH.prototype.jZY = function(YY, QY) {
```

#### 1610. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14756-L14759` → after: `L14426-L14429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14426-L14429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14426-L14429) · [Before (L14756-L14759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14756-L14759)

```diff
-         Zp = this.eIp.get(gp);
-       return void 0 !== Zp ? Zp : null
-     }, kT.prototype.bl = function() {
-       console.log("World report - playerChunkLoaded: ", this.lIp), Iz(this, "  known:     ", this.Nap.Bl, !0), Iz(this, "  to request:", this.JIp.Bl, 0), Iz(this, "  to remove: ", this.kIp.Bl, 0), Iz(this, "  invalid:   ", this.LIp.Bl, 0), Iz(this, "  creating:  ", this.Kap.Bl, 0 … [truncated]
+         lY = this.CZY.get(bY);
+       return void 0 !== lY ? lY : null
+     }, hH.prototype.HZ = function() {
+       console.log("World report - playerChunkLoaded: ", this.jpY), Vv(this, "  known:     ", this.fyY.bZ, !0), Vv(this, "  to request:", this.MpY.bZ, 0), Vv(this, "  to remove: ", this.XpY.bZ, 0), Vv(this, "  invalid:   ", this.apY.bZ, 0), Vv(this, "  creating:  ", this.ZyY.bZ, 0 … [truncated]
```

#### 1611. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14761` → after: `L14431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14431) · [Before (L14761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14761)

```diff
-     var lz = (0, ko.j)(0, "world ticks:", 1),
+     var yv = (0, wQ.k)(0, "world ticks:", 1),
```

#### 1612. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14763-L14764` → after: `L14433-L14434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14433-L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14433-L14434) · [Before (L14763-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14763-L14764)

```diff
-       jz = gp(9059),
-       qz = gp(988);
+       Zv = bY(9225),
+       fv = bY(978);
```

#### 1613. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14768-L14769` → after: `L14438-L14439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14438-L14439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14438-L14439) · [Before (L14768-L14769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14768-L14769)

```diff
-         const op = (0, qz.e)();
-         return null !== op && null !== (pp = (0, bp.g)().iR) && void 0 !== pp && pp.ezTowering && Uo.b.get("clientEscMenuOptions").ezTowering ? op : null
+         const QY = (0, fv.f)();
+         return null !== QY && null !== (YY = (0, fY.d)().vG) && void 0 !== YY && YY.ezTowering && KQ.d.get("clientEscMenuOptions").ezTowering ? QY : null
```

#### 1614. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14772-L14773` → after: `L14442-L14443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14442-L14443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14442-L14443) · [Before (L14772-L14773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14772-L14773)

```diff
-         const gp = (0, bp.g)(),
-           Zp = gp.Jw;
+         const bY = (0, fY.d)(),
+           lY = bY.JR;
```

#### 1615. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14775-L14780` → after: `L14445-L14450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14445-L14450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14445-L14450) · [Before (L14775-L14780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14775-L14780)

```diff
-         if (!gp.ql.uG(Zp.Gw) || cp.k[Zp.Gw].canBePlacedOver) return null;
-         const Tp = gp.dW,
-           [zp, Op, Dp] = Zp.aj;
-         if (Op !== Math.floor(gp.iJ.kS(Tp)[1])) return null;
-         const ap = gp.iJ.zDp(Tp);
-         if (0 !== ap.speed || null !== (0, bp.e)().getRiddenVehicleEId(Tp)) return null;
+         if (!bY.qZ.rR(lY.bJ) || EY.f[lY.bJ].canBePlacedOver) return null;
+         const HY = bY.pM,
+           [vY, qY, BY] = lY.pC;
+         if (qY !== Math.floor(bY.Xw.PD(HY)[1])) return null;
+         const VY = bY.Xw.zBY(HY);
+         if (0 !== VY.speed || null !== (0, fY.c)().getRiddenVehicleEId(HY)) return null;
```

#### 1616. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14783` → after: `L14453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14453) · [Before (L14783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14783)

```diff
-         if (gp.iJ.fZp(Tp).resting[1] >= 0 && !0 !== gp.ql.Qq(Zp.Gw)) return null;
+         if (bY.Xw.dHY(HY).resting[1] >= 0 && !0 !== bY.qZ.qF(lY.bJ)) return null;
```

#### 1617. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14785` → after: `L14455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14455) · [Before (L14785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14785)

```diff
-         const Ip = (pp, op, Zp) => gp.oV([pp, op, Zp]),
+         const pY = (YY, QY, lY) => bY.hK([YY, QY, lY]),
```

#### 1618. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14787-L14789` → after: `L14457-L14459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14457-L14459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14457-L14459) · [Before (L14787-L14789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14787-L14789)

```diff
-         if (0 !== lp && !cp.k[lp].El && !cp.k[lp].canBePlacedOver || Yg(Ip, Zp.position, Zp.normal, pp)) return null;
-         const jp = gp.ql.Nzp(pp);
-         return gp.iJ.vop(zp, Op, Dp, jp) && (0, bp.e)().playerCanPlaceItem(Tp, zp, Op, Dp, pp, !0) && this.liftsOnto(zp, Op, Dp, pp) ? {
+         if (0 !== ZY && !EY.f[ZY].aZ && !EY.f[ZY].canBePlacedOver || Ib(pY, lY.position, lY.normal, YY)) return null;
+         const CY = bY.qZ.wqY(YY);
+         return bY.Xw.fbY(vY, qY, BY, CY) && (0, fY.c)().playerCanPlaceItem(HY, vY, qY, BY, YY, !0) && this.liftsOnto(vY, qY, BY, YY) ? {
```

#### 1619. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14796-L14800` → after: `L14466-L14470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14466-L14470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14466-L14470) · [Before (L14796-L14800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14796-L14800)

```diff
-         const pp = (0, bp.g)(),
-           op = pp.dW,
-           gp = pp.iJ.ODp(op),
-           Zp = (0, bp.e)();
-         return !gp._flying && !(0, jz.f)(!0 === Zp.getClientPredictedOption(op, "creative"), gp.physicsState.type) && Zp.getClientPredictedOption(op, "jumpAmount") > 0
+         const YY = (0, fY.d)(),
+           QY = YY.pM,
+           bY = YY.Xw.iBY(QY),
+           lY = (0, fY.c)();
+         return !bY._flying && !(0, Zv.e)(!0 === lY.getClientPredictedOption(QY, "creative"), bY.physicsState.type) && lY.getClientPredictedOption(QY, "jumpAmount") > 0
```

#### 1620. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14803` → after: `L14473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14473) · [Before (L14803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14803)

```diff
-         const Tp = (0, bp.g)(),
+         const HY = (0, fY.d)(),
```

#### 1621. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14806-L14807` → after: `L14476-L14477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14476-L14477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14476-L14477) · [Before (L14806-L14807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14806-L14807)

```diff
-             Xl: Op,
-             Cq: Dp
+             rZ: qY,
+             eo: BY
```

#### 1622. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14809-L14810` → after: `L14479-L14480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14479-L14480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14479-L14480) · [Before (L14809-L14810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14809-L14810)

```diff
-           ap = Tp.iJ.fZp(Tp.dW);
-         if (!((Bp = ap).KZp && Bp.qa > 0 && Bp.depenetrate && null === Bp.gzp)) return !1;
+           VY = HY.Xw.dHY(HY.pM);
+         if (!((yY = VY).gHY && yY.kB > 0 && yY.depenetrate && null === yY.zvY)) return !1;
```

#### 1623. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14830-L14833` → after: `L14500-L14503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14500-L14503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14500-L14503) · [Before (L14830-L14833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14830-L14833)

```diff
-           if (Ip !== pp || lp !== op || bp !== gp) return Op.Uq(Ip, lp, bp);
-           const jp = Tp.ql.Qq(Zp);
-           return mT(pp, op, gp, Zp, jp, Op.nBp, Op.wz, Op.hIp)
-         }), zp.XBp, ap.Ej);
+           if (pY !== YY || ZY !== QY || fY !== bY) return qY.Ao(pY, ZY, fY);
+           const CY = HY.qZ.qF(lY);
+           return zH(YY, QY, bY, lY, CY, qY.TyY, qY.cv, qY.ZZY)
+         }), vY.RyY, VY.TC);
```

#### 1624. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14837-L14840` → after: `L14507-L14510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14507-L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14507-L14510) · [Before (L14837-L14840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14837-L14840)

```diff
-     gp(43198);
-     (0, tp.i)(["Wood Crossbow", "Stone Crossbow", "Iron Crossbow", "Gold Crossbow", "Diamond Crossbow"], "Crossbow"), tp.k["Timed Spike Bomb"].id, (0, tp.i)(["Wood Bow", "Stone Bow", "Iron Bow", "Gold Bow", "Diamond Bow"], "Bow");
-     gp(44441), gp(828);
-     var Cz = gp(37691);
+     bY(43452);
+     (0, RY.k)(["Wood Crossbow", "Stone Crossbow", "Iron Crossbow", "Gold Crossbow", "Diamond Crossbow"], "Crossbow"), RY.n["Timed Spike Bomb"].id, (0, RY.k)(["Wood Bow", "Stone Bow", "Iron Bow", "Gold Bow", "Diamond Bow"], "Bow");
+     bY(44686), bY(781);
+     var Cv = bY(37895);
```

#### 1625. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14843-L14844` → after: `L14513-L14514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14513-L14514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14513-L14514) · [Before (L14843-L14844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14843-L14844)

```diff
-         op = (0, bp.g)().camera;
-       op.pH = pp, op.DH = pp
+         QY = (0, fY.d)().camera;
+       QY.xJ = YY, QY.LJ = YY
```

#### 1626. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14846-L14849` → after: `L14516-L14519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14516-L14519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14516-L14519) · [Before (L14846-L14849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14846-L14849)

```diff
-     gp(41524), gp(44001);
-     gp(43786);
-     ap().create(), ap().create(), new Cp.j(0, .6, .5), new Cp.j(0, .5 * -Math.PI, Math.PI), new Cp.j(.12, .12, .12);
-     gp(44446);
+     bY(41732), bY(44232);
+     bY(44031);
+     VY().create(), VY().create(), new FY.l(0, .6, .5), new FY.l(0, .5 * -Math.PI, Math.PI), new FY.l(.12, .12, .12);
+     bY(44690);
```

#### 1627. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14854` → after: `L14524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14524) · [Before (L14854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14854)

```diff
-     var rz = gp(448);
+     var xv = bY(449);
```

#### 1628. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14881` → after: `L14551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14551) · [Before (L14881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14881)

```diff
-         jq: 2.5,
+         xo: 2.5,
```

#### 1629. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14912` → after: `L14582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14582) · [Before (L14912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14912)

```diff
-           blendMode: Pp.e.OneOne
+           blendMode: IY.g.OneOne
```

#### 1630. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14932` → after: `L14602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14602) · [Before (L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14932)

```diff
-     Uz.Freeze, Object.fromEntries(yp.w.map((pp => [(0, Sp.Yb)(pp), {
+     Fv.Freeze, Object.fromEntries(hY.t.map((YY => [(0, PY.dc)(YY), {
```

#### 1631. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14935` → after: `L14605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14605) · [Before (L14935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14935)

```diff
-     }]))), Object.fromEntries(rz.g.map((pp => [pp, yz])));
+     }]))), Object.fromEntries(xv.k.map((YY => [YY, Pv])));
```

#### 1632. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14947-L14948` → after: `L14617-L14618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14617-L14618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14617-L14618) · [Before (L14947-L14948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14947-L14948)

```diff
-       const ip = pp.iJ.aDp(op.TTp),
-         Up = pp.iJ.yZp(op.TTp),
+       const xY = YY.Xw.OBY(QY.tHY),
+         KY = YY.Xw.BHY(QY.tHY),
```

#### 1633. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14953-L14955` → after: `L14623-L14625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14623-L14625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14623-L14625) · [Before (L14953-L14955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14953-L14955)

```diff
-           const gp = pp.iJ.SDp(op.TTp).selectedItem;
-           qp = null === gp || void 0 === gp ? void 0 : gp.typeObj, Cp = null !== (dp = null === gp || void 0 === gp || null === (Vp = gp.attributes) || void 0 === Vp || null === (vp = Vp.customAttributes) || void 0 === vp ? void 0 : vp.enchantmentTier) && void 0 !== dp ? dp : nul … [truncated]
-         } else op.networkedHeldItemName && (qp = Bp.q[op.networkedHeldItemName], Cp = op.networkedHeldItemEnchantmentTier);
+           const bY = YY.Xw.SBY(QY.tHY).selectedItem;
+           oY = null === bY || void 0 === bY ? void 0 : bY.typeObj, FY = null !== (DY = null === bY || void 0 === bY || null === (GY = bY.attributes) || void 0 === GY || null === (AY = GY.customAttributes) || void 0 === AY ? void 0 : AY.enchantmentTier) && void 0 !== DY ? DY : nul … [truncated]
+         } else QY.networkedHeldItemName && (oY = yY.s[QY.networkedHeldItemName], FY = QY.networkedHeldItemEnchantmentTier);
```

#### 1634. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14957` → after: `L14627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14627) · [Before (L14957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14957)

```diff
-       const Fp = Up && pp.iJ.UDp(op.TTp).getSelectedSlotIndex() !== op._lastInvenIdx,
+       const LY = KY && YY.Xw.MBY(QY.tHY).getSelectedSlotIndex() !== QY._lastInvenIdx,
```

#### 1635. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14960-L14965` → after: `L14630-L14635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14630-L14635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14630-L14635) · [Before (L14960-L14965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14960-L14965)

```diff
-       (((null === (gp = qp) || void 0 === gp ? void 0 : gp.name) || null) !== op.heldItemName || Fp || Ap) && (op.Fy !== op.fistItem && ((null === (yp = qp) || void 0 === yp ? void 0 : yp.meta.rootId) !== pp.bloxd.getMetaInfo(op.heldItemName).rootId || Fp || Ap) && op.Fy.reset(), … [truncated]
-       Up && (op._lastInvenIdx = pp.iJ.UDp(op.TTp).getSelectedSlotIndex()), op.heldItemName = null !== (Zp = null === (Tp = qp) || void 0 === Tp ? void 0 : Tp.name) && void 0 !== Zp ? Zp : null, op.heldItemEnchantmentTier = Cp;
-       const Xp = qp && !(0, Bp.p)(qp.type) ? qp.mC : void 0,
-         mp = rp ? (0, Op.i)(op.TTp) : null,
-         Wp = mp ? Bp.q[mp].mC : void 0,
-         cp = rp && null !== (zp = null === (Dp = pp.Kl[pp.dW]) || void 0 === Dp || null === (lp = Dp[op.TTp]) || void 0 === lp ? void 0 : lp._glowingEffect) && void 0 !== zp && zp ? cg : void 0;
+       (((null === (bY = oY) || void 0 === bY ? void 0 : bY.name) || null) !== QY.heldItemName || LY || mY) && (QY.Um !== QY.fistItem && ((null === (jY = oY) || void 0 === jY ? void 0 : jY.meta.rootId) !== YY.bloxd.getMetaInfo(QY.heldItemName).rootId || LY || mY) && QY.Um.reset(), … [truncated]
+       KY && (QY._lastInvenIdx = YY.Xw.MBY(QY.tHY).getSelectedSlotIndex()), QY.heldItemName = null !== (lY = null === (HY = oY) || void 0 === HY ? void 0 : HY.name) && void 0 !== lY ? lY : null, QY.heldItemEnchantmentTier = FY;
+       const iY = oY && !(0, yY.o)(oY.type) ? oY.RF : void 0,
+         uY = eY ? (0, qY.k)(QY.tHY) : null,
+         OY = uY ? yY.s[uY].RF : void 0,
+         WY = eY && null !== (vY = null === (BY = YY.JZ[YY.pM]) || void 0 === BY || null === (ZY = BY[QY.tHY]) || void 0 === ZY ? void 0 : ZY._glowingEffect) && void 0 !== vY && vY ? Ob : void 0;
```

#### 1636. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14968-L14969` → after: `L14638-L14639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14638-L14639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14638-L14639) · [Before (L14968-L14969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14968-L14969)

```diff
-         const Tp = null !== pp && void 0 !== pp ? pp : ap().create();
-         return ap().max(Tp, null !== op && void 0 !== op ? op : ap().ZERO, null !== gp && void 0 !== gp ? gp : ap().ZERO), ap().max(Tp, Tp, null !== Zp && void 0 !== Zp ? Zp : ap().ZERO), ap().scale(Tp, Tp, Wg), Tp
+         const HY = null !== YY && void 0 !== YY ? YY : VY().create();
+         return VY().max(HY, null !== QY && void 0 !== QY ? QY : VY().ZERO, null !== bY && void 0 !== bY ? bY : VY().ZERO), VY().max(HY, HY, null !== lY && void 0 !== lY ? lY : VY().ZERO), VY().scale(HY, HY, ub), HY
```

#### 1637. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14971-L14972` → after: `L14641-L14642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14641-L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14641-L14642) · [Before (L14971-L14972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14971-L14972)

```diff
-       const Gp = null !== (bp = null === (jp = pp.iJ.ZDp(op.TTp)) || void 0 === jp ? void 0 : jp.isReplayLocalPlayer) && void 0 !== bp && bp;
-       if (op.TTp === pp.dW || Gp) {
+       const tY = null !== (fY = null === (CY = YY.Xw.dBY(QY.tHY)) || void 0 === CY ? void 0 : CY.isReplayLocalPlayer) && void 0 !== fY && fY;
+       if (QY.tHY === YY.pM || tY) {
```

#### 1638. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14974-L14975` → after: `L14644-L14645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14644-L14645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14644-L14645) · [Before (L14974-L14975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14974-L14975)

```diff
-           Jzp: gp
-         } = pp.sl, {
+           BqY: bY
+         } = YY.DZ, {
```

#### 1639. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14979-L14983` → after: `L14649-L14653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14649-L14653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14649-L14653) · [Before (L14979-L14983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14979-L14983)

```diff
-         } = pp.iR;
-         ap().copy(pp.sl.kzp, null !== cp && void 0 !== cp ? cp : ap().ZERO);
-         const Dp = rp ? Zp : null,
-           Ip = rp && "number" === typeof Tp ? Tp : null,
-           lp = rp && "number" === typeof zp ? zp : null,
+         } = YY.vG;
+         VY().copy(YY.DZ.yqY, null !== WY && void 0 !== WY ? WY : VY().ZERO);
+         const BY = eY ? lY : null,
+           pY = eY && "number" === typeof HY ? HY : null,
+           ZY = eY && "number" === typeof vY ? vY : null,
```

#### 1640. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14985-L14987` → after: `L14655-L14657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14655-L14657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14655-L14657) · [Before (L14985-L14987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14985-L14987)

```diff
-             const gp = op && !(0, Bp.p)(op.type) ? nz(op) : null,
-               Zp = (0, Op.i)(pp),
-               Tp = Zp ? nz(Bp.q[Zp]) : null;
+             const bY = QY && !(0, yY.o)(QY.type) ? dv(QY) : null,
+               lY = (0, qY.k)(YY),
+               HY = lY ? dv(yY.s[lY]) : null;
```

#### 1641. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14995-L14996` → after: `L14665-L14666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14665-L14666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14665-L14666) · [Before (L14995-L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L14995-L14996)

```diff
-           }(op.TTp, qp) : null;
-         if (bp ? (pp.sl.nzp = null !== Ip && void 0 !== Ip ? Ip : bp.range, pp.sl.Lzp = null !== lp ? Lz(lp) : bp.coneCos) : (pp.sl.nzp = null !== Ip && void 0 !== Ip ? Ip : 0, pp.sl.Lzp = 0), Dp) ap().scale(gp, (0, Sp.P)(Dp), 15);
+           }(QY.tHY, oY) : null;
+         if (fY ? (YY.DZ.ZqY = null !== pY && void 0 !== pY ? pY : fY.range, YY.DZ.VqY = null !== ZY ? cv(ZY) : fY.coneCos) : (YY.DZ.ZqY = null !== pY && void 0 !== pY ? pY : 0, YY.DZ.VqY = 0), BY) VY().scale(bY, (0, PY.O)(BY), 15);
```

#### 1642. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15000-L15001` → after: `L14670-L14671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14670-L14671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14670-L14671) · [Before (L15000-L15001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15000-L15001)

```diff
-             kzp: op
-           } = pp.sl;
+             yqY: QY
+           } = YY.DZ;
```

#### 1643. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15009` → after: `L14679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14679) · [Before (L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15009)

```diff
-       if (!pp || void 0 === pp.spotlightRange || !pp.mC) return null;
+       if (!YY || void 0 === YY.spotlightRange || !YY.RF) return null;
```

#### 1644. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15012` → after: `L14682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14682) · [Before (L15012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15012)

```diff
-         colour: pp.mC,
+         colour: YY.RF,
```

#### 1645. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15017` → after: `L14687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14687) · [Before (L15017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15017)

```diff
-     var Xz = gp(43621);
+     var gv = bY(43880);
```

#### 1646. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15020` → after: `L14690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14690) · [Before (L15020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15020)

```diff
-         this.bloxd = pp, this.eId = op, this.lifeformType = void 0, this.sb = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = gp, this.sb = pp.sb
+         this.bloxd = YY, this.eId = QY, this.lifeformType = void 0, this.hf = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = bY, this.hf = YY.hf
```

#### 1647. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15024` → after: `L14694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14694) · [Before (L15024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15024)

```diff
-         !this.bloxd.getEntityName(this.eId) && op.defaultName && this.bloxd.setEntityName(this.eId, op.defaultName), this.sb.iJ.add([pp.x, pp.y, pp.z], op.physicsBodyDimensions.width, op.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.sb.iJ.YK(this.eId, this.sb. … [truncated]
+         !this.bloxd.getEntityName(this.eId) && QY.defaultName && this.bloxd.setEntityName(this.eId, QY.defaultName), this.hf.Xw.add([YY.x, YY.y, YY.z], QY.physicsBodyDimensions.width, QY.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.hf.Xw.r_(this.eId, this.hf. … [truncated]
```

#### 1648. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15027-L15030` → after: `L14697-L14700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14697-L14700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14697-L14700) · [Before (L15027-L15030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15027-L15030)

```diff
-           const gp = this.sb.sl.fY,
-             Zp = null !== (pp = null === (op = this.sb.iJ.iK(this.eId)) || void 0 === op ? void 0 : op.EY) && void 0 !== pp ? pp : null,
-             Tp = (0, Hp.e)(this.eId);
-           null === Zp && console.error(`Error: ${this.eId} not ready for pickability change to ${Tp}`), gp.setPickable(Zp, Tp)
+           const bY = this.hf.DZ.O4,
+             lY = null !== (YY = null === (QY = this.hf.Xw.o_(this.eId)) || void 0 === QY ? void 0 : QY.K4) && void 0 !== YY ? YY : null,
+             HY = (0, sY.f)(this.eId);
+           null === lY && console.error(`Error: ${this.eId} not ready for pickability change to ${HY}`), bY.setPickable(lY, HY)
```

#### 1649. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15032` → after: `L14702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14702) · [Before (L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15032)

```diff
-         this.canAttackSub = Rp.e.subscribe(`otherEntitySettings|${this.eId}|canAttack`, gp), this.interactableSub = Rp.e.subscribe(`otherEntitySettings|${this.eId}|interactable`, gp), this.multilineTextBoxSub = (0, Xz.g)(this.sb, this.eId), (0, Op.m)(this.lifeformType, this.sb, t … [truncated]
+         this.canAttackSub = rY.n.subscribe(`otherEntitySettings|${this.eId}|canAttack`, bY), this.interactableSub = rY.n.subscribe(`otherEntitySettings|${this.eId}|interactable`, bY), this.multilineTextBoxSub = (0, gv.d)(this.hf, this.eId), (0, qY.n)(this.lifeformType, this.hf, t … [truncated]
```

#### 1650. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15035` → after: `L14705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14705) · [Before (L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15035)

```diff
-         const gp = this.sb.iJ.zDp(this.eId);
+         const bY = this.hf.Xw.zBY(this.eId);
```

#### 1651. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15039-L15040` → after: `L14709-L14710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14709-L14710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14709-L14710) · [Before (L15039-L15040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15039-L15040)

```diff
-             if ("yRotation" === pp ? gp.heading = op : void 0 !== gp[pp] && (gp[pp] = op), "armSwinging" === pp && op) {
-               const pp = this.sb.iJ.iDp(this.eId);
+             if ("yRotation" === YY ? bY.heading = QY : void 0 !== bY[YY] && (bY[YY] = QY), "armSwinging" === YY && QY) {
+               const YY = this.hf.Xw.nBY(this.eId);
```

#### 1652. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15042` → after: `L14712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14712) · [Before (L15042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15042)

```diff
-             } else if ("xRotation" === pp || "yRotation" === pp || "zRotation" === pp)(0, Xz.k)(this.sb, this.eId, pp, op);
+             } else if ("xRotation" === YY || "yRotation" === YY || "zRotation" === YY)(0, gv.h)(this.hf, this.eId, YY, QY);
```

#### 1653. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15045-L15046` → after: `L14715-L14716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14715-L14716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14715-L14716) · [Before (L15045-L15046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15045-L15046)

```diff
-               const pp = this.sb.iJ.kDp(this.eId);
-               pp.networkedHeldItemName = op, kz(this.sb, pp)
+               const YY = this.hf.Xw.vVY(this.eId);
+               YY.networkedHeldItemName = QY, hv(this.hf, YY)
```

#### 1654. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15048-L15049` → after: `L14718-L14719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14718-L14719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14718-L14719) · [Before (L15048-L15049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15048-L15049)

```diff
-               const pp = this.sb.iJ.kDp(this.eId);
-               pp.networkedHeldItemEnchantmentTier = op, kz(this.sb, pp)
+               const YY = this.hf.Xw.vVY(this.eId);
+               YY.networkedHeldItemEnchantmentTier = QY, hv(this.hf, YY)
```

#### 1655. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15055` → after: `L14725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14725) · [Before (L15055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15055)

```diff
-         this.sb.iJ.deleteEntity(this.eId), Rp.e.Zl(`lifeformDisposed|${(0,zp.e)(this.eId)}`), "Player" === this.lifeformType && Rp.e.Zl("playerNamesUpdated"), Rp.e.unsubscribe(this.canAttackSub), Rp.e.unsubscribe(this.interactableSub), Rp.e.unsubscribe(this.multilineTextBoxSub)
+         this.hf.Xw.deleteEntity(this.eId), rY.n.Rp(`lifeformDisposed|${(0,vY.d)(this.eId)}`), "Player" === this.lifeformType && rY.n.Rp("playerNamesUpdated"), rY.n.unsubscribe(this.canAttackSub), rY.n.unsubscribe(this.interactableSub), rY.n.unsubscribe(this.multilineTextBoxSub)
```

#### 1656. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15058-L15060` → after: `L14728-L14730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14728-L14730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14728-L14730) · [Before (L15058-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15058-L15060)

```diff
-         this.bloxd.setEntityName(this.eId, pp), this.bloxd.setEntityName((0, zp.e)(this.eId), pp);
-         const op = this.sb.iJ;
-         if (op.LDp(this.eId)) Rp.e.Zl(`entityNameChanged|${this.eId}`);
+         this.bloxd.setEntityName(this.eId, YY), this.bloxd.setEntityName((0, vY.d)(this.eId), YY);
+         const QY = this.hf.Xw;
+         if (QY.HVY(this.eId)) rY.n.Rp(`entityNameChanged|${this.eId}`);
```

#### 1657. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15063` → after: `L14733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14733) · [Before (L15063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15063)

```diff
-           op.YK(this.eId, op.names.entityName, {
+           QY.r_(this.eId, QY.names.entityName, {
```

#### 1658. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15067` → after: `L14737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14737) · [Before (L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15067)

```diff
-         "Player" === this.lifeformType && Rp.e.Zl("playerNamesUpdated")
+         "Player" === this.lifeformType && rY.n.Rp("playerNamesUpdated")
```

#### 1659. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15070-L15071` → after: `L14740-L14741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14740-L14741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14740-L14741) · [Before (L15070-L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15070-L15071)

```diff
-     var Wz, cz, Gz = gp(44017),
-       wz = gp(43923);
+     var iv, uv, Ov = bY(44253),
+       Wv = bY(44156);
```

#### 1660. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15081` → after: `L14751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14751) · [Before (L15081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15081)

```diff
-             const Zp = pp.iJ.getState(op, "rigAnimation");
+             const lY = YY.Xw.getState(QY, "rigAnimation");
```

#### 1661. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15083-L15084` → after: `L14753-L14754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14753-L14754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14753-L14754) · [Before (L15083-L15084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15083-L15084)

```diff
-           }(this.sb, this.eId, null !== (gp = yp.p[op]) && void 0 !== gp ? gp : null)
-         } else "armSwinging" === pp && op && !this.sb.iJ.iDp(this.eId) && ng(this.sb, this.eId, wz.r)
+           }(this.hf, this.eId, null !== (bY = hY.p[QY]) && void 0 !== bY ? bY : null)
+         } else "armSwinging" === YY && QY && !this.hf.Xw.nBY(this.eId) && gb(this.hf, this.eId, Wv.n)
```

#### 1662. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15088` → after: `L14758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14758) · [Before (L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15088)

```diff
-         return this.sb.iJ.getState(this.eId, pp.meshMetadata.type).EY
+         return this.hf.Xw.getState(this.eId, YY.meshMetadata.type).K4
```

#### 1663. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15091` → after: `L14761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14761) · [Before (L15091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15091)

```diff
-         Op.c[this.mobType].meshApi.updateVariation(this.getThinObjectId(), this.mobType, pp)
+         qY.d[this.mobType].meshApi.updateVariation(this.getThinObjectId(), this.mobType, YY)
```

#### 1664. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15094` → after: `L14764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14764) · [Before (L15094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15094)

```diff
-     const Hz = ["b", 0, 1, 90, 124, 64, "i", 7, "e", 13, 8, 255, "length", "undefined", void 0, "d", 195, 85, 237, 63, 6, "fromCodePoint", 12, "push", 3, 5, 98, 191, 91, 8191, 88, 14, "a", 4, "c", "f", 33554432, 67108864, 2, 116, 235, "h", 79, 170, null, 10, 184, 9, 141, 183, 114 … [truncated]
+     const Ev = ["b", 0, 1, 11, 3, 196, 9, 7, "e", 223, 4, 8, 255, "length", "c", "d", "f", "undefined", void 0, 184, 100, 2, 63, 6, "fromCodePoint", 12, "push", 161, null, "h", 69, 199, 91, 5, 8191, 88, 13, 14, "a", 120, "g", 125, !1, 144, 225, !0, 250, 193, 111, 130, 158, 109, 5 … [truncated]
```

#### 1665. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15097` → after: `L14767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14767) · [Before (L15097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15097)

```diff
-       return pp[Hz[12]] = Hz[2], typeof tz !== Hz[13] && tz ? (new tz).decode(new ez(pp[Hz[1]])) : typeof fz !== Hz[13] && fz ? fz.from(pp[Hz[1]]).toString("utf-8") : pO(pp[Hz[1]])
+       return YY[Ev[13]] = Ev[2], typeof av !== Ev[17] && av ? (new av).decode(new Xv(YY[Ev[1]])) : typeof Tv !== Ev[17] && Tv ? Tv.from(YY[Ev[1]]).toString("utf-8") : Jv(YY[Ev[1]])
```

#### 1666. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15105-L15169` → after: `L14775-L14804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14775-L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14775-L14804) · [Before (L15105-L15169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15105-L15169)

```diff
-     xz(Wz = {}, cz = ['?]UvJ**#XVBX|x!b_1S|_1."OYUYS', "9K)A)X}E2%rs.0+f>!QefJ;+&1w5&u045#B", 'wc7k"jCE!YZcuK2K&!3', "8B1.ENUD]GAK,@=5HMaQ#7lZbGa", ',rGla^0gqZ.[0[4`3T~Lv;mN2%kt.$UWtCbh{ix"nAWY`/I"', "EL;LmF+Z35)aU;I}_C(GI!Ma;7~U:/saQS", '+g8*7%sSWq>1UI{~#vtUc0;+{nO*@B"4`@t+fF>SQ … [truncated]
-       var pp, op, gp, Zp = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }];
-       xz(pp = void 0, op = []);
-       try {
-         xz(pp = Object, op[Hz[23]]("".__proto__.constructor.name))
-       } catch (ez) {}
-       pp: for (gp = Hz[1]; gp < Zp[Hz[12]]; gp++) try {
-         var Tp;
- ... (49 more removed lines; see GitHub link above)
+     Iv(iv = {}, uv = ["iM@$6ed", '(0jsK#<}:e@j`Rhlz$,AXJ?5Zi86.cLo>ywCG"by[m~NNv', "1+`$e0!I", "&:SsUp:f?t#r0{v]S0=C:gEA>&p5i0VPb<i[H#T$4=F=ME*", "zM]CZ~G{054", 'P${"`h38Iqnu[,]iqMbJ2hY_HmFS_cq?4:C5MTSP"y82u', "+@W^.{!8Cm()bvdc|~$hp%z_pXk7{,1OS0?s&Jz8{*@A3vO$1d", "3(9]Y!Q}=@@XBDB … [truncated]
+         Iv(YY[Ev[13]] = Ev[1], YY[Ev[0]] = [function() {
+           return globalThis
+         }, function() {
+           return global
+         }, function() {
+           return window
+         }, function() {
+           return new Function("return this")()
+         }], YY[Ev[14]] = Ev[18], YY[Ev[15]] = []);
+         try {
+           Iv(YY[Ev[14]] = Object, YY[Ev[15]][Ev[26]]("".__proto__.constructor.name))
+         } catch (uv) {}
+         YY: for (YY[Ev[4]] = Ev[1]; YY[Ev[4]] < YY[Ev[0]][Ev[13]]; YY[Ev[4]]++) try {
+           for (YY[Ev[14]] = YY[Ev[0]][YY[Ev[4]]](), YY[Ev[16]] = Ev[1]; YY[Ev[16]] < YY[Ev[15]][Ev[13]]; YY[Ev[16]]++)
+             if (typeof YY[Ev[14]][YY[Ev[15]][YY[Ev[16]]]] === Ev[17]) continue YY;
+ ... (14 more added lines; see GitHub link above)
```

#### 1667. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15172` → after: `L14807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14807) · [Before (L15172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15172)

```diff
-                 xz(pp[Hz[7]] += pp[Hz[6]] * Hz[28], pp[Hz[8]] |= pp[Hz[7]] << pp[Hz[35]], pp[Hz[35]] += (pp[Hz[7]] & Hz[29]) > Hz[30] ? Hz[9] : Hz[31]);
+                 Iv(YY[Ev[7]] += YY[Ev[6]] * Ev[32], YY[Ev[8]] |= YY[Ev[7]] << YY[Ev[9]], YY[Ev[9]] += (YY[Ev[7]] & Ev[34]) > Ev[35] ? Ev[36] : Ev[37]);
```

#### 1668. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15174-L15175` → after: `L14809-L14810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14809-L14810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14809-L14810) · [Before (L15174-L15175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15174-L15175)

```diff
-                   xz(pp[Hz[15]].push(pp[Hz[8]] & Hz[11]), pp[Hz[8]] >>= Hz[10], pp[Hz[35]] -= Hz[10])
-                 } while (pp[Hz[35]] > Hz[7]);
+                   Iv(YY[Ev[10]].push(YY[Ev[8]] & Ev[12]), YY[Ev[8]] >>= Ev[11], YY[Ev[9]] -= Ev[11])
+                 } while (YY[Ev[9]] > Ev[7]);
```

#### 1669. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15177-L15183` → after: `L14812-L14816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14812-L14816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/121.js#L14812-L14816) · [Before (L15177-L15183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/121.js#L15177-L15183)

```diff
-               } return pp[Hz[7]] > -Hz[2] && pp[Hz[15]].push((pp[Hz[8]] | pp[Hz[7]] << pp[Hz[35]]) & Hz[11]), uz(pp[Hz[15]])
-         }
- 
-         function gp(...pp) {
-           return pp[Hz[12]] = Hz[2], typeof Wz[pp[Hz[1]]] === Hz[13] ? Wz[pp[Hz[1]]] = op(cz[pp[Hz[1]]]) : Wz[pp[Hz[1]]]
-         }
- 
+               } return YY[Ev[7]] > -Ev[2] && YY[Ev[10]].push((YY[Ev[8]] | YY[Ev[7]] << YY[Ev[9]]) & Ev[12]), Uv(YY[Ev[10]])
+         }(uv[YY[Ev[1]]]) : iv[YY[Ev[1]]]
+       }(113) in Nv && function(...YY) {
+         YY[Ev[13]] = Ev[1]
+       }(), (() => {
```
