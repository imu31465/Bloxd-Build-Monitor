# Changed — Bundle Modifications Report (Part 088 / 150)

- **Updated at**: `2026-12-05T01:40 JST`
- **Part**: `88 / 150` (**388** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 087](part-087.md) · [Part 089 →](part-089.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/98.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/98.js` (4986 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec)

#### 1372. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11148` → after: `L11227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11227) · [Before (L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11148)

```diff
-         super.selected(ss), this.heldItemState.e_ === this.lq.I5 && (this.inInvenIdx = this.bloxd.TJs(this.lq.I5).getSelectedSlotIndex(), this.inUse = !0)
+         super.selected(FF), this.heldItemState.TE === this.Nk.lN && (this.inInvenIdx = this.bloxd.psF(this.Nk.lN).getSelectedSlotIndex(), this.inUse = !0)
```

#### 1373. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11151` → after: `L11230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11230) · [Before (L11151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11151)

```diff
-         if (super.zE(ss, ds), this.heldItemState.e_ === this.lq.I5 && (this.inInvenIdx = this.bloxd.TJs(this.lq.I5).getSelectedSlotIndex(), this.inUse)) {
+         if (super.mG(FF, cF), this.heldItemState.TE === this.Nk.lN && (this.inInvenIdx = this.bloxd.psF(this.Nk.lN).getSelectedSlotIndex(), this.inUse)) {
```

#### 1374. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11153` → after: `L11232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11232) · [Before (L11153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11153)

```diff
-           let ss = null !== (xs = this.lq.uH.TJs(this.lq.I5).getItemAtSelectedSlot().attributes.customAttributes.target) && void 0 !== xs ? xs : this.lq.oR.compassTarget;
+           let FF = null !== (IF = this.Nk.dD.psF(this.Nk.lN).getItemAtSelectedSlot().attributes.customAttributes.target) && void 0 !== IF ? IF : this.Nk.mV.compassTarget;
```

#### 1375. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11155-L11156` → after: `L11234-L11235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11234-L11235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11234-L11235) · [Before (L11155-L11156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11155-L11156)

```diff
-             if (!this.lq.uH.sBs(ss)) return;
-             ss = this.lq.uH.JR(ss)
+             if (!this.Nk.dD.hsF(FF)) return;
+             FF = this.Nk.dD.VV(FF)
```

#### 1376. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11158` → after: `L11237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11237) · [Before (L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11158)

```diff
-           const ds = this.lq.uH.njs(this.heldItemState.e_),
+           const cF = this.Nk.dD.jFF(this.heldItemState.TE),
```

#### 1377. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11160-L11161` → after: `L11239-L11240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11239-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11239-L11240) · [Before (L11160-L11161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11160-L11161)

```diff
-             Ys = null !== (fs = this.lq.sJs) && void 0 !== fs ? fs : this.lq.camera.Gds();
-           this.lq.xds(ds, Gs);
+             uF = null !== (KF = this.Nk.UKF) && void 0 !== KF ? KF : this.Nk.camera.ccF();
+           this.Nk.gFF(cF, AF);
```

#### 1378. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11164-L11165` → after: `L11243-L11244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11243-L11244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11243-L11244) · [Before (L11164-L11165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11164-L11165)

```diff
-           let rs = ((0, Ns.Yb)(Xs) - (0, Ns.Yb)(Ys)) * (180 / Math.PI) - 15;
-           rs = rs < 0 ? 360 + rs : rs, this.dir = Math.abs(Math.round(rs / 30) + 6) % 12 + 1, this.updateItemToStage(this.dir)
+           let bF = ((0, GF.Qb)(iF) - (0, GF.Qb)(uF)) * (180 / Math.PI) - 15;
+           bF = bF < 0 ? 360 + bF : bF, this.dir = Math.abs(Math.round(bF / 30) + 6) % 12 + 1, this.updateItemToStage(this.dir)
```

#### 1379. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11169` → after: `L11248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11248) · [Before (L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11169)

```diff
-         const ds = this.bloxd.TJs(this.lq.I5);
+         const cF = this.bloxd.psF(this.Nk.lN);
```

#### 1380. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11172` → after: `L11251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11251) · [Before (L11172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11172)

```diff
-           const fs = 1 === ss ? this.typeObj.meta.rootName : `${this.typeObj.meta.rootName}|meta|dir${ss}`,
+           const KF = 1 === FF ? this.typeObj.meta.rootName : `${this.typeObj.meta.rootName}|meta|dir${FF}`,
```

#### 1381. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11178-L11179` → after: `L11257-L11258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11257-L11258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11257-L11258) · [Before (L11178-L11179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11178-L11179)

```diff
-     var uj = xs(40422),
-       gj = xs(856);
+     var tc = IF(40225),
+       Rc = IF(879);
```

#### 1382. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11182` → after: `L11261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11261) · [Before (L11182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11182)

```diff
-       return void 0 !== ss && null !== ss && ss > 0 ? ss : void 0
+       return void 0 !== FF && null !== FF && FF > 0 ? FF : void 0
```

#### 1383. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11188` → after: `L11267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11267) · [Before (L11188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11188)

```diff
-     const Sj = 1e3 / gj.e.clientTicksPerSecond / 2,
+     const Mc = 1e3 / Rc.g.clientTicksPerSecond / 2,
```

#### 1384. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11206` → after: `L11285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11285) · [Before (L11206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11206)

```diff
-         const fs = this.restart ? ss : function(ss, ds, xs, fs, Bs) {
+         const KF = this.restart ? FF : function(FF, cF, IF, KF, sF) {
```

#### 1385. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11215-L11221` → after: `L11294-L11300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11294-L11300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11294-L11300) · [Before (L11215-L11221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11215-L11221)

```diff
-     var cj = xs(3409),
-       Hj = xs(41235),
-       vj = xs(41268),
-       Uj = xs(39488),
-       Tj = xs(788),
-       yj = xs(41679),
-       Zj = xs(744);
+     var Lc = IF(3339),
+       Cc = IF(40970),
+       xc = IF(41001),
+       ac = IF(39344),
+       qc = IF(785),
+       Pc = IF(41432),
+       Tc = IF(741);
```

#### 1386. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11224` → after: `L11303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11303) · [Before (L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11224)

```diff
-         this.lq = void 0, this.gunTypeObj = void 0, this.wJ = void 0, this.lq = ss, this.gunTypeObj = ds, this.wJ = xs
+         this.Nk = void 0, this.gunTypeObj = void 0, this.FF = void 0, this.Nk = FF, this.gunTypeObj = cF, this.FF = IF
```

#### 1387. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11228-L11229` → after: `L11307-L11308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11307-L11308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11307-L11308) · [Before (L11228-L11229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11228-L11229)

```diff
-         if (this.wJ !== this.lq.I5) return;
-         const xs = null === (ds = (0, ws.e)().uH.TJs(this.wJ)) || void 0 === ds ? void 0 : ds.getItemAtSelectedSlot();
+         if (this.FF !== this.Nk.lN) return;
+         const IF = null === (cF = (0, QF.h)().dD.psF(this.FF)) || void 0 === cF ? void 0 : cF.getItemAtSelectedSlot();
```

#### 1388. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11233` → after: `L11312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11312) · [Before (L11233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11233)

```diff
-           if (!(0, Zj.P)(null === ds || void 0 === ds ? void 0 : ds[ss])) return ds[ss]
+           if (!(0, Tc.y)(null === cF || void 0 === cF ? void 0 : cF[FF])) return cF[FF]
```

#### 1389. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11237` → after: `L11316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11316) · [Before (L11237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11237)

```diff
-         } = (0, ws.d)().getMetaInfo(this.gunTypeObj.name), Gs = (0, ws.d)().getItemStat(this.wJ, Bs, "gunStats");
+         } = (0, QF.d)().getMetaInfo(this.gunTypeObj.name), AF = (0, QF.d)().getItemStat(this.FF, sF, "gunStats");
```

#### 1390. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11241` → after: `L11320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11320) · [Before (L11241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11241)

```diff
-         if (this.wJ === this.lq.I5) {
+         if (this.FF === this.Nk.lN) {
```

#### 1391. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11243` → after: `L11322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11322) · [Before (L11243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11243)

```diff
-           return null !== ds && void 0 !== ds ? ds : (0, ws.d)().getItemStat(this.wJ, this.gunTypeObj.name, ss)
+           return null !== cF && void 0 !== cF ? cF : (0, QF.d)().getItemStat(this.FF, this.gunTypeObj.name, FF)
```

#### 1392. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11253` → after: `L11332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11332) · [Before (L11253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11253)

```diff
-             Xs = null !== Ys && void 0 !== Ys ? Ys : Bs,
+             iF = null !== uF && void 0 !== uF ? uF : sF,
```

#### 1393. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11255` → after: `L11334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11334) · [Before (L11255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11255)

```diff
-             Es = void 0 === rs ? Xs : 60 / rs * 1e3,
+             oF = void 0 === bF ? iF : 60 / bF * 1e3,
```

#### 1394. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11257-L11258` → after: `L11336-L11337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11336-L11337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11336-L11337) · [Before (L11257-L11258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11257-L11258)

```diff
-             Ns = null !== (xs = null !== (fs = null !== qs && void 0 !== qs ? qs : Ys) && void 0 !== fs ? fs : ss.cadenceMs) && void 0 !== xs ? xs : Bs,
-             Ks = void 0 !== (ws = ds.equipDelay) && null !== ws && ws >= 0 ? ws : void 0;
+             GF = null !== (IF = null !== (KF = null !== rF && void 0 !== rF ? rF : uF) && void 0 !== KF ? KF : FF.cadenceMs) && void 0 !== IF ? IF : sF,
+             kF = void 0 !== (QF = cF.equipDelay) && null !== QF && QF >= 0 ? QF : void 0;
```

#### 1395. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11260` → after: `L11339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11339) · [Before (L11260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11260)

```diff
-           const Ls = ds => null !== Ks && void 0 !== Ks ? Ks : ds || void 0 !== qs ? void 0 : ss.equipDelay;
+           const YF = cF => null !== kF && void 0 !== kF ? kF : cF || void 0 !== rF ? void 0 : FF.equipDelay;
```

#### 1396. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11286` → after: `L11365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11365) · [Before (L11286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11286)

```diff
-             firstShotDue: void 0 === Bs ? fs + Rj(ss, ds) + Sj : xs + Math.max(Bs, Sj),
+             firstShotDue: void 0 === sF ? KF + fc(FF, cF) + Mc : IF + Math.max(sF, Mc),
```

#### 1397. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11293` → after: `L11372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11372) · [Before (L11293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11293)

```diff
-         return (0, Zj.P)(ss) ? this.gunTypeObj.burstCount : ss
+         return (0, Tc.y)(FF) ? this.gunTypeObj.burstCount : FF
```

#### 1398. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11298` → after: `L11377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11377) · [Before (L11298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11298)

```diff
-         return (0, Zj.P)(ds) ? null !== (ss = this.gunTypeObj.burstDelay) && void 0 !== ss ? ss : 0 : ds
+         return (0, Tc.y)(cF) ? null !== (FF = this.gunTypeObj.burstDelay) && void 0 !== FF ? FF : 0 : cF
```

#### 1399. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11302` → after: `L11381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11381) · [Before (L11302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11302)

```diff
-         return (0, Zj.P)(ss) ? this.gunTypeObj.keepScopeOnShot : ss
+         return (0, Tc.y)(FF) ? this.gunTypeObj.keepScopeOnShot : FF
```

#### 1400. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11331-L11332` → after: `L11410-L11411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11410-L11411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11410-L11411) · [Before (L11331-L11332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11331-L11332)

```diff
-     var zj = xs(39843),
-       aj = xs(40828);
+     var yc = IF(39690),
+       lc = IF(40609);
```

#### 1401. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11336` → after: `L11415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11415) · [Before (L11336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11336)

```diff
-         this.lq = void 0, this.gunStats = void 0, this.hasVerticalInaccuracy = void 0, this.currInacc = void 0, this.nonMoveInacc = void 0, this.currMoveInacc = void 0, this.prevBroadcastedInacc = void 0, this.ticksSinceBroadcast = void 0, this.lastTick = void 0, this.isAiming =  … [truncated]
+         this.Nk = void 0, this.gunStats = void 0, this.hasVerticalInaccuracy = void 0, this.currInacc = void 0, this.nonMoveInacc = void 0, this.currMoveInacc = void 0, this.prevBroadcastedInacc = void 0, this.ticksSinceBroadcast = void 0, this.lastTick = void 0, this.isAiming =  … [truncated]
```

#### 1402. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11361-L11365` → after: `L11440-L11444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11440-L11444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11440-L11444) · [Before (L11361-L11365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11361-L11365)

```diff
-         const Bs = this.lq.uH.Uss(this.lq.I5),
-           Gs = (Bs.RL[0] ** 2 + Bs.RL[2] ** 2) ** .5,
-           Ys = Math.max(this.lq.oR.runningSpeed, this.lq.oR.walkingSpeed) * this.lq.uH.vJs(this.lq.I5).speedMultiplier.getTotalMultipliedVal(),
-           Xs = fs.inaccuracyStanding + Gs / Ys * fs.inaccuracyMovement + fs.yVelocityInaccuracy * Math.abs(Bs.RL[1]);
-         0 === Ys || (Xs >= this.currMoveInacc ? this.currMoveInacc = Xs : this.currMoveInacc = this.decreaseInacc(this.currMoveInacc, Xs, xs)), 0 !== this.nonMoveInacc && (this.nonMoveInacc = this.decreaseInacc(this.nonMoveInacc, 0, xs));
+         const sF = this.Nk.dD.P_(this.Nk.lN),
+           AF = (sF.TB[0] ** 2 + sF.TB[2] ** 2) ** .5,
+           uF = Math.max(this.Nk.mV.runningSpeed, this.Nk.mV.walkingSpeed) * this.Nk.dD.tsF(this.Nk.lN).speedMultiplier.getTotalMultipliedVal(),
+           iF = KF.inaccuracyStanding + AF / uF * KF.inaccuracyMovement + KF.yVelocityInaccuracy * Math.abs(sF.TB[1]);
+         0 === uF || (iF >= this.currMoveInacc ? this.currMoveInacc = iF : this.currMoveInacc = this.decreaseInacc(this.currMoveInacc, iF, IF)), 0 !== this.nonMoveInacc && (this.nonMoveInacc = this.decreaseInacc(this.nonMoveInacc, 0, IF));
```

#### 1403. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11372` → after: `L11451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11451) · [Before (L11372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11372)

```diff
-         return fs < .05 ? ds : Math.max(ss - xs * this.gunStats.getStat("recoveryRate") * fs, ds)
+         return KF < .05 ? cF : Math.max(FF - IF * this.gunStats.getStat("recoveryRate") * KF, cF)
```

#### 1404. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11375` → after: `L11454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11454) · [Before (L11375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11375)

```diff
-         const ds = this.currInacc * Lj.l,
+         const cF = this.currInacc * Yc.g,
```

#### 1405. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11377-L11379` → after: `L11456-L11458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11456-L11458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11456-L11458) · [Before (L11377-L11379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11377-L11379)

```diff
-             LE: xs,
-             EBs: fs
-           } = (0, aj.e)(ss),
+             tG: IF,
+             FAF: KF
+           } = (0, lc.h)(FF),
```

#### 1406. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11382` → after: `L11461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11461) · [Before (L11382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11382)

```diff
-         return (0, aj.d)(xs + Bs, fs + Gs)
+         return (0, lc.e)(IF + sF, KF + AF)
```

#### 1407. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11385-L11388` → after: `L11464-L11467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11464-L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11464-L11467) · [Before (L11385-L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11385-L11388)

```diff
-     var oj = xs(40833),
-       mj = xs(41142),
-       Ij = xs(40737),
-       Qj = xs(40542);
+     var Oc = IF(40611),
+       Uc = IF(40889),
+       hc = IF(40522),
+       mc = IF(40358);
```

#### 1408. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11391-L11393` → after: `L11470-L11472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11470-L11472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11470-L11472) · [Before (L11391-L11393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11391-L11393)

```diff
-       nj = new Fs.kK(0, .6, .5),
-       Mj = new Fs.kK(0, .5 * -Math.PI, Math.PI),
-       tj = new Fs.kK(.12, .12, .12),
+       jc = new BF.vY(0, .6, .5),
+       Nc = new BF.vY(0, .5 * -Math.PI, Math.PI),
+       wc = new BF.vY(.12, .12, .12),
```

#### 1409. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11396` → after: `L11475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11475) · [Before (L11396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11396)

```diff
-     class sd extends Ls.d {
+     class Wc extends YF.b {
```

#### 1410. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11398-L11400` → after: `L11477-L11479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11477-L11479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11477-L11479) · [Before (L11398-L11400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11398-L11400)

```diff
-         super(ss, ds, xs, Bs), this.breakingItem = void 0, this.firing = void 0, this.burstRemaining = void 0, this.burstSchedule = void 0, this.wasFiringLastTick = void 0, this.didShootLastTick = void 0, this.attemptAiming = void 0, this.aiming = void 0, this.fireSchedule = void … [truncated]
-         const Gs = this.lq.CE.x_();
-         if (this.heldItemState.e_ === this.lq.I5) {
+         super(FF, cF, IF, sF), this.breakingItem = void 0, this.firing = void 0, this.burstRemaining = void 0, this.burstSchedule = void 0, this.wasFiringLastTick = void 0, this.didShootLastTick = void 0, this.attemptAiming = void 0, this.aiming = void 0, this.fireSchedule = void … [truncated]
+         const AF = this.Nk.UG.vN();
+         if (this.heldItemState.TE === this.Nk.lN) {
```

#### 1411. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11404` → after: `L11483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11483) · [Before (L11404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11404)

```diff
-             Dw: Gs,
+             bB: AF,
```

#### 1412. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11412` → after: `L11491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11491) · [Before (L11412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11412)

```diff
-           }).mirror, this.bulletBlockedBillboardPlane = (0, mj.q)(ss.CE, "bulletBlockedBillboardPlane", (0, Ij.f)({
+           }).mirror, this.bulletBlockedBillboardPlane = (0, Uc.r)(FF.UG, "bulletBlockedBillboardPlane", (0, hc.h)({
```

#### 1413. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11415` → after: `L11494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11494) · [Before (L11415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11415)

```diff
-           })), this.bulletBlockedBillboardPlane.material = this.bulletBlockedBillboardMat, this.bulletBlockedBillboardPlane.dW(!1), ss.CE.xL(this.bulletBlockedBillboardPlane, !1), this.ticksSinceAttackBlockedBillboardUpdate = 0
+           })), this.bulletBlockedBillboardPlane.material = this.bulletBlockedBillboardMat, this.bulletBlockedBillboardPlane.pR(!1), FF.UG.kB(this.bulletBlockedBillboardPlane, !1), this.ticksSinceAttackBlockedBillboardUpdate = 0
```

#### 1414. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11421` → after: `L11500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11500) · [Before (L11421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11421)

```diff
-         super.selected(ss), this.breakingItem.reset(), this.breakingItem.selected(ss), this.gunTypeObj = ss, this.gunStats = new Cj(this.lq, ss, this.heldItemState.e_), this.heldItemState.e_ === this.lq.I5 && this.preloadSounds(), this.firing = !1, this.burstRemaining = 0, this.b … [truncated]
+         super.selected(FF), this.breakingItem.reset(), this.breakingItem.selected(FF), this.gunTypeObj = FF, this.gunStats = new dc(this.Nk, FF, this.heldItemState.TE), this.heldItemState.TE === this.Nk.lN && this.preloadSounds(), this.firing = !1, this.burstRemaining = 0, this.b … [truncated]
```

#### 1415. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11424` → after: `L11503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11503) · [Before (L11424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11424)

```diff
-           Bs = (null !== (ds = this.lastShots.get(this.gunTypeObj.name)) && void 0 !== ds ? ds : -1 / 0) + this.gunStats.getIntervalMs(xs) / 1.2 + Sj,
+           sF = (null !== (cF = this.lastShots.get(this.gunTypeObj.name)) && void 0 !== cF ? cF : -1 / 0) + this.gunStats.getIntervalMs(IF) / 1.2 + Mc,
```

#### 1416. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11426` → after: `L11505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11505) · [Before (L11426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11426)

```diff
-         this.fireSchedule = new Wj(bj), this.pressedAt = 0, this.wasDueLastTick = !1, this.fireSchedule.arm(Gs), this.soundLastRoundFired = fs.soundLastRoundFired, this.aimChangeTime = 0, this.reloadStartTime = 0, this.firstPersonGunMeshScaling = .055, this.smallMuzzleFlashScale  … [truncated]
+         this.fireSchedule = new Dc(ec), this.pressedAt = 0, this.wasDueLastTick = !1, this.fireSchedule.arm(AF), this.soundLastRoundFired = KF.soundLastRoundFired, this.aimChangeTime = 0, this.reloadStartTime = 0, this.firstPersonGunMeshScaling = .055, this.smallMuzzleFlashScale  … [truncated]
```

#### 1417. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11431` → after: `L11510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11510) · [Before (L11431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11431)

```diff
-         })), this.cachedZoomLevel = this.lq.camera.ejs, this.inaccuracyCalculator = null, this.heldItemState.e_ === this.lq.I5 && (this.inaccuracyCalculator = new lj(this.lq, ss, this.gunStats), this.lq.camera.bjs.bds(this.gunStats.getStat("kickbackDecreaseRate"))), this.lastGunS … [truncated]
+         })), this.cachedZoomLevel = this.Nk.camera.MFF, this.inaccuracyCalculator = null, this.heldItemState.TE === this.Nk.lN && (this.inaccuracyCalculator = new Hc(this.Nk, FF, this.gunStats), this.Nk.camera.CFF.tcF(this.gunStats.getStat("kickbackDecreaseRate"))), this.lastGunS … [truncated]
```

#### 1418. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11435` → after: `L11514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11514) · [Before (L11435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11435)

```diff
-         this.muzzleParticleEmitter && !this.muzzleParticleEmitter.vy() || (null === (ss = this.muzzleParticleSystem) || void 0 === ss || ss.dispose(), this.createMuzzleEmitter())
+         this.muzzleParticleEmitter && !this.muzzleParticleEmitter.Ix() || (null === (FF = this.muzzleParticleSystem) || void 0 === FF || FF.dispose(), this.createMuzzleEmitter())
```

#### 1419. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11475` → after: `L11554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11554) · [Before (L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11475)

```diff
-           blendMode: cj.f.Standard
+           blendMode: Lc.g.Standard
```

#### 1420. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11481-L11482` → after: `L11560-L11561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11560-L11561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11560-L11561) · [Before (L11481-L11482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11481-L11482)

```diff
-         (super.reset(), this.aiming && this.bloxd.client.cameraController.setCameraZoomNoValidation(this.cachedZoomLevel), this.firing = !1, this.burstRemaining = 0, this.burstSchedule = new Wj(bj), this.aiming = !1, this.attemptAiming = !1, this.fireSchedule = new Wj(bj), this.p … [truncated]
-         Ks.k.unsubscribe(this.networkedPlayerShotSub), null === (ss = this.bulletBlockedBillboardPlane) || void 0 === ss || ss.dW(!1);
+         (super.reset(), this.aiming && this.bloxd.client.cameraController.setCameraZoomNoValidation(this.cachedZoomLevel), this.firing = !1, this.burstRemaining = 0, this.burstSchedule = new Dc(ec), this.aiming = !1, this.attemptAiming = !1, this.fireSchedule = new Dc(ec), this.p … [truncated]
+         kF.k.unsubscribe(this.networkedPlayerShotSub), null === (FF = this.bulletBlockedBillboardPlane) || void 0 === FF || FF.pR(!1);
```

#### 1421. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11491` → after: `L11570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11570) · [Before (L11491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11491)

```diff
-         null !== ss && this.muzzleParticleEmitter && this.lq.CE.B_.detachTransformNodeIfFound(this.muzzleParticleEmitter, ss, 0), super.releaseThirdPersonThinObject()
+         null !== FF && this.muzzleParticleEmitter && this.Nk.UG.Jw.detachTransformNodeIfFound(this.muzzleParticleEmitter, FF, 0), super.releaseThirdPersonThinObject()
```

#### 1422. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11497` → after: `L11576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11576) · [Before (L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11497)

```diff
-       tBs() {
+       nAF() {
```

#### 1423. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11503-L11504` → after: `L11582-L11583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11582-L11583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11582-L11583) · [Before (L11503-L11504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11503-L11504)

```diff
-       kBs() {
-         return this.breakingItem.kBs(), this.firing = !1, {
+       UAF() {
+         return this.breakingItem.UAF(), this.firing = !1, {
```

#### 1424. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11509` → after: `L11588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11588) · [Before (L11509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11509)

```diff
-       jKs() {
+       LkF() {
```

#### 1425. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11511` → after: `L11590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11590) · [Before (L11511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11511)

```diff
-         return ss.tookAction ? ss : (this.secondaryHeld = !0, this.updateAttemptAiming(), {
+         return FF.tookAction ? FF : (this.secondaryHeld = !0, this.updateAttemptAiming(), {
```

#### 1426. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11516` → after: `L11595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11595) · [Before (L11516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11516)

```diff
-       QBs() {
+       OAF() {
```

#### 1427. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11537-L11538` → after: `L11616-L11617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11616-L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11616-L11617) · [Before (L11537-L11538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11537-L11538)

```diff
-       nBs() {
-         return this.breakingItem.nBs(), !0
+       hAF() {
+         return this.breakingItem.hAF(), !0
```

#### 1428. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11563` → after: `L11642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11642) · [Before (L11563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11563)

```diff
-         fs && this.lastShots.set(this.gunTypeObj.name, ds), !this.firing || this.gunStats.getStat("autoFireWithMouse") || xs || (this.firing = !1), this.heldItemState.e_ === this.lq.I5 && (0 !== this.lq.camera.Rjs ? this.updateAttackBlockedBillboard() : this.bulletBlockedBillboar … [truncated]
+         KF && this.lastShots.set(this.gunTypeObj.name, cF), !this.firing || this.gunStats.getStat("autoFireWithMouse") || IF || (this.firing = !1), this.heldItemState.TE === this.Nk.lN && (0 !== this.Nk.camera.eFF ? this.updateAttackBlockedBillboard() : this.bulletBlockedBillboar … [truncated]
```

#### 1429. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11571` → after: `L11650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11650) · [Before (L11571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11571)

```diff
-         fs > 0 ? "sniper" === Bs && yj.g.setMultiplierType("sniperScope", 1 / (1 + 5 * fs)) : "sniper" === Bs && yj.g.removeMultiplier("sniperScope");
+         KF > 0 ? "sniper" === sF && Pc.i.setMultiplierType("sniperScope", 1 / (1 + 5 * KF)) : "sniper" === sF && Pc.i.removeMultiplier("sniperScope");
```

#### 1430. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11575` → after: `L11654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11654) · [Before (L11575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11575)

```diff
-           this.lq.CE.Cqs(this.mesh, !ss && this.heldItemState._visible)
+           this.Nk.UG.GGF(this.mesh, !FF && this.heldItemState._visible)
```

#### 1431. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11580` → after: `L11659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11659) · [Before (L11580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11580)

```diff
-         this.aimChangeTime = performance.now(), Ks.k.EE("aimingOverlay", this.gunStats.getStat("scopeType")), this.lq.uH.GBs().canRunCombinator.setBooleanType("canRunBecauseNotAiming", !1), this.cachedZoomLevel = this.bloxd.client.cameraController.getZoomDistance(), this.bloxd.cl … [truncated]
+         this.aimChangeTime = performance.now(), kF.k.YG("aimingOverlay", this.gunStats.getStat("scopeType")), this.Nk.dD.EsF().canRunCombinator.setBooleanType("canRunBecauseNotAiming", !1), this.cachedZoomLevel = this.bloxd.client.cameraController.getZoomDistance(), this.bloxd.cl … [truncated]
```

#### 1432. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11583` → after: `L11662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11662) · [Before (L11583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11583)

```diff
-         this.aimChangeTime = performance.now(), Ks.k.EE("aimingOverlay", "none"), this.lq.uH.GBs().canRunCombinator.setBooleanType("canRunBecauseNotAiming", !0), this.bloxd.client.cameraController.setCameraZoomNoValidation(this.cachedZoomLevel)
+         this.aimChangeTime = performance.now(), kF.k.YG("aimingOverlay", "none"), this.Nk.dD.EsF().canRunCombinator.setBooleanType("canRunBecauseNotAiming", !0), this.bloxd.client.cameraController.setCameraZoomNoValidation(this.cachedZoomLevel)
```

#### 1433. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11592` → after: `L11671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11671) · [Before (L11592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11592)

```diff
-         if (this.updateMuzzleFlashFromRenderTick(), !this.lq.CE.Pw) return;
+         if (this.updateMuzzleFlashFromRenderTick(), !this.Nk.UG.IB) return;
```

#### 1434. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11594` → after: `L11673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11673) · [Before (L11594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11594)

```diff
-         null !== ds && this.lq.CE.B_.getActuallyVisible(ds) && this._updateHeldMeshLighting()
+         null !== cF && this.Nk.UG.Jw.getActuallyVisible(cF) && this._updateHeldMeshLighting()
```

#### 1435. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11600` → after: `L11679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11679) · [Before (L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11600)

```diff
-         this.muzzleParticleEmitter && !(0, Qj.h)(this.muzzleParticleEmitter) && null !== this.liveThirdPersonThinObjectId() && (this.muzzleParticleEmitter.position._isDirty = !0)
+         this.muzzleParticleEmitter && !(0, mc.d)(this.muzzleParticleEmitter) && null !== this.liveThirdPersonThinObjectId() && (this.muzzleParticleEmitter.position._isDirty = !0)
```

#### 1436. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11605` → after: `L11684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11684) · [Before (L11605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11605)

```diff
-       DNs() {
+       ekF() {
```

#### 1437. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11609` → after: `L11688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11688) · [Before (L11609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11609)

```diff
-           return this.mesh.yE.set(ss, ss, ss), this.mesh.rotation.set(0, .5 * Math.PI, 0), this.mesh.parent = this.lq.CE.camera, (0, is.s)(this.mesh, 0, 0, 0), this.ensureMuzzleEmitter(), this.muzzleParticleEmitter.parent = this.mesh, this.placeMuzzleEmitter(ss, ss, ss), void thi … [truncated]
+           return this.mesh.HG.set(FF, FF, FF), this.mesh.rotation.set(0, .5 * Math.PI, 0), this.mesh.parent = this.Nk.UG.camera, (0, JF.r)(this.mesh, 0, 0, 0), this.ensureMuzzleEmitter(), this.muzzleParticleEmitter.parent = this.mesh, this.placeMuzzleEmitter(FF, FF, FF), void thi … [truncated]
```

#### 1438. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11611` → after: `L11690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11690) · [Before (L11611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11611)

```diff
-         this.lq.CE.Cqs(this.mesh, !1);
+         this.Nk.UG.GGF(this.mesh, !1);
```

#### 1439. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11615` → after: `L11694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11694) · [Before (L11615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11615)

```diff
-           return void(null !== ss && this.lq.CE.B_.setVisibility(ss, !1))
+           return void(null !== FF && this.Nk.UG.Jw.setVisibility(FF, !1))
```

#### 1440. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11625` → after: `L11704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11704) · [Before (L11625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11625)

```diff
-         if ("arm" === ss) return void(0, Os.h)(this.typeObj, ds.itemOffset, this.thirdPersonPose);
+         if ("arm" === FF) return void(0, SF.f)(this.typeObj, cF.itemOffset, this.thirdPersonPose);
```

#### 1441. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11629` → after: `L11708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11708) · [Before (L11629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11629)

```diff
-           yE: Xs
+           HG: iF
```

#### 1442. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11631` → after: `L11710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11710) · [Before (L11631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11631)

```diff
-         this.thirdPersonPose.usesQuaternion = !1, Xs.Xk(tj);
+         this.thirdPersonPose.usesQuaternion = !1, iF.vy(wc);
```

#### 1443. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11633-L11635` → after: `L11712-L11714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11712-L11714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11712-L11714) · [Before (L11633-L11635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11633-L11635)

```diff
-           Es = nj.x + (null !== (xs = null === rs || void 0 === rs ? void 0 : rs[0]) && void 0 !== xs ? xs : 0),
-           qs = nj.y + (null !== (fs = null === rs || void 0 === rs ? void 0 : rs[1]) && void 0 !== fs ? fs : 0),
-           Ns = nj.z + (null !== (Bs = null === rs || void 0 === rs ? void 0 : rs[2]) && void 0 !== Bs ? Bs : 0),
+           oF = jc.x + (null !== (IF = null === bF || void 0 === bF ? void 0 : bF[0]) && void 0 !== IF ? IF : 0),
+           rF = jc.y + (null !== (KF = null === bF || void 0 === bF ? void 0 : bF[1]) && void 0 !== KF ? KF : 0),
+           GF = jc.z + (null !== (sF = null === bF || void 0 === bF ? void 0 : bF[2]) && void 0 !== sF ? sF : 0),
```

#### 1444. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11639-L11640` → after: `L11718-L11719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11718-L11719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11718-L11719) · [Before (L11639-L11640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11639-L11640)

```diff
-           Fs.kK.TransformCoordinatesFromFloatsToRef(Es, qs, Ns, ss, Gs), Ys.Bfs(Mj.x + Ks[0], Mj.y + Ks[1], Mj.z + Ks[2])
-         } else Gs.Bfs(Es, qs, Ns), Ys.Bfs(Mj.x, Mj.y, Mj.z)
+           BF.vY.TransformCoordinatesFromFloatsToRef(oF, rF, GF, FF, AF), uF.gIF(Nc.x + kF[0], Nc.y + kF[1], Nc.z + kF[2])
+         } else AF.gIF(oF, rF, GF), uF.gIF(Nc.x, Nc.y, Nc.z)
```

#### 1445. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11646` → after: `L11725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11725) · [Before (L11646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11646)

```diff
-         const ds = this.lq.CE.B_;
+         const cF = this.Nk.UG.Jw;
```

#### 1446. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11649` → after: `L11728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11728) · [Before (L11649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11649)

```diff
-           yE: xs
+           HG: IF
```

#### 1447. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11660` → after: `L11739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11739) · [Before (L11660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11660)

```diff
-         Bs.yE.set(Ys / Math.abs(ss), Ys / Math.abs(ds), Ys / Math.abs(xs))
+         sF.HG.set(uF / Math.abs(FF), uF / Math.abs(cF), uF / Math.abs(IF))
```

#### 1448. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11667` → after: `L11746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11746) · [Before (L11667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11667)

```diff
-         if (console.assert(this.heldItemState.e_ === this.lq.I5, "fireBulletLocal should only be called for local player."), this.reloading) return !1;
+         if (console.assert(this.heldItemState.TE === this.Nk.lN, "fireBulletLocal should only be called for local player."), this.reloading) return !1;
```

#### 1449. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11669` → after: `L11748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11748) · [Before (L11669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11669)

```diff
-         const xs = this.lq.uH.TJs(this.lq.I5),
+         const IF = this.Nk.dD.psF(this.Nk.lN),
```

#### 1450. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11672` → after: `L11751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11751) · [Before (L11672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11672)

```diff
-           Gs = null !== (ds = this.gunStats.getStat("shotPelletCount")) && void 0 !== ds ? ds : 1;
+           AF = null !== (cF = this.gunStats.getStat("shotPelletCount")) && void 0 !== cF ? cF : 1;
```

#### 1451. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11688` → after: `L11767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11767) · [Before (L11688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11688)

```diff
-               VX: Ns,
+               Nr: GF,
```

#### 1452. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11693` → after: `L11772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11772) · [Before (L11693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11693)

```diff
-             us = null !== (Os = gj.e.lifeformMeshToBodyPart[ws]) && void 0 !== Os ? Os : Ks;
+             tF = null !== (SF = Rc.g.lifeformMeshToBodyPart[QF]) && void 0 !== SF ? SF : kF;
```

#### 1453. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11695` → after: `L11774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11774) · [Before (L11695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11695)

```diff
-           const gs = fs === vj.c.HIT_ENTITY && (null === (ps = this.lq.sV[this.lq.I5][Bs]) || void 0 === ps ? void 0 : ps.canAttack) && !this.lq.sV[this.lq.I5][Bs]._invincible;
+           const RF = KF === xc.c.HIT_ENTITY && (null === (VF = this.Nk.cJ[this.Nk.lN][sF]) || void 0 === VF ? void 0 : VF.canAttack) && !this.Nk.cJ[this.Nk.lN][sF]._invincible;
```

#### 1454. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11697-L11698` → after: `L11776-L11777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11776-L11777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11776-L11777) · [Before (L11697-L11698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11697-L11698)

```diff
-             VX: Ns,
-             FX: Xs,
+             Nr: GF,
+             wr: iF,
```

#### 1455. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11700-L11701` → after: `L11779-L11780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11779-L11780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11779-L11780) · [Before (L11700-L11701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11700-L11701)

```diff
-               wJ: Bs,
-               iX: us
+               FF: sF,
+               Er: tF
```

#### 1456. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11703-L11704` → after: `L11782-L11783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11782-L11783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11782-L11783) · [Before (L11703-L11704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11703-L11704)

```diff
-               wJ: null,
-               iX: null
+               FF: null,
+               Er: null
```

#### 1457. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11707` → after: `L11786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11786) · [Before (L11707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11707)

```diff
-         }(0, ws.d)().client.gameRecorder.recordBulletShot(this.heldItemState.e_, rs);
+         }(0, QF.d)().client.gameRecorder.recordBulletShot(this.heldItemState.TE, bF);
```

#### 1458. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11709-L11713` → after: `L11788-L11792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11788-L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11788-L11792) · [Before (L11709-L11713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11709-L11713)

```diff
-           qX: fs.name,
-           NX: (0, ws.d)().client.getMsgHandler().TBs.state.tickCounter,
-           KX: qs,
-           wX: Ys,
-           uB: Bs
+           hr: KF.name,
+           mr: (0, QF.d)().client.getMsgHandler().eAF.state.tickCounter,
+           nr: rF,
+           Zr: uF,
+           Gu: sF
```

#### 1459. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11715` → after: `L11794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11794) · [Before (L11715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11715)

```diff
-         if ((0, Xs.sendColyMessage)(ns.Sj, us), Ls) {
+         if ((0, iF.sendColyMessage)(jF.Oj, tF), YF) {
```

#### 1460. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11717` → after: `L11796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11796) · [Before (L11717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11717)

```diff
-           const ss = this.lq.oR,
+           const FF = this.Nk.mV,
```

#### 1461. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11719-L11723` → after: `L11798-L11802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11798-L11802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11798-L11802) · [Before (L11719-L11723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11719-L11723)

```diff
-             xs = null !== (gs = null === (es = fs.attributes.customAttributes) || void 0 === es ? void 0 : es.enchantments) && void 0 !== gs ? gs : {},
-             Bs = ds.getEffectLevel(this.lq.I5, "Damage"),
-             Gs = ds.getEffectLevel(this.lq.I5, "Rested Damage"),
-             Xs = null !== (Rs = xs.Damage) && void 0 !== Rs ? Rs : 0,
-             rs = null !== (Ss = xs["Critical Damage"]) && void 0 !== Ss ? Ss : 0;
+             IF = null !== (RF = null === (pF = KF.attributes.customAttributes) || void 0 === pF ? void 0 : pF.enchantments) && void 0 !== RF ? RF : {},
+             sF = cF.getEffectLevel(this.Nk.lN, "Damage"),
+             AF = cF.getEffectLevel(this.Nk.lN, "Rested Damage"),
+             iF = null !== (fF = IF.Damage) && void 0 !== fF ? fF : 0,
+             bF = null !== (MF = IF["Critical Damage"]) && void 0 !== MF ? MF : 0;
```

#### 1462. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11725-L11726` → after: `L11804-L11805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11804-L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11804-L11805) · [Before (L11725-L11726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11725-L11726)

```diff
-               wJ: fs,
-               iX: qs
+               FF: KF,
+               Er: rF
```

#### 1463. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11730` → after: `L11809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11809) · [Before (L11730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11730)

```diff
-             const xs = this.lq.sV[this.lq.I5][fs];
+             const IF = this.Nk.cJ[this.Nk.lN][KF];
```

#### 1464. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11735` → after: `L11814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11814) · [Before (L11735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11735)

```diff
-             ws = (0, Ns.q)(ws, Bs, Gs, Xs), "Head" === qs && rs > 0 && (ws *= 1 + .08 * rs);
+             QF = (0, GF.p)(QF, sF, AF, iF), "Head" === rF && bF > 0 && (QF *= 1 + .08 * bF);
```

#### 1465. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11737` → after: `L11816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11816) · [Before (L11737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11737)

```diff
-               Vs = (0, Ns.T)(xs._armourReductionSum, xs._protectionEnchantSum, ds.getEffectLevel(fs, "Damage Reduction"), ds.getEffectLevel(fs, "Weakness"), xs._receivingDamageMultiplier),
+               zF = (0, GF.O)(IF._armourReductionSum, IF._protectionEnchantSum, cF.getEffectLevel(KF, "Damage Reduction"), cF.getEffectLevel(KF, "Weakness"), IF._receivingDamageMultiplier),
```

#### 1466. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11739` → after: `L11818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11818) · [Before (L11739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11739)

```diff
-             Ks.k.EE("shotPlayer", {
+             kF.k.YG("shotPlayer", {
```

#### 1467. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11746-L11747` → after: `L11825-L11826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11825-L11826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11825-L11826) · [Before (L11746-L11747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11746-L11747)

```diff
-           Ks.k.EE("localGunHitmarker", {
-             ss: Vs
+           kF.k.YG("localGunHitmarker", {
+             Ss: zF
```

#### 1468. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11750` → after: `L11829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11829) · [Before (L11750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11750)

```diff
-         Ks.k.EE("localPlayerNewShotsLeft", fs.attributes.customAttributes.shotsLeft);
+         kF.k.YG("localPlayerNewShotsLeft", KF.attributes.customAttributes.shotsLeft);
```

#### 1469. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11756` → after: `L11835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11835) · [Before (L11756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11756)

```diff
-         return this.inaccuracyCalculator.shot(ss), this.lq.camera.bjs.add(vs), 0 === this.getShotsLeftCount() && this.reload(ss), !0
+         return this.inaccuracyCalculator.shot(FF), this.Nk.camera.CFF.add(xF), 0 === this.getShotsLeftCount() && this.reload(FF), !0
```

#### 1470. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11768-L11769` → after: `L11847-L11848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11847-L11848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11847-L11848) · [Before (L11768-L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11768-L11769)

```diff
-           uH: Xs
-         } = this.lq, rs = this.bloxd.hjs(this.heldItemState.e_), Es = this.pickActionHelper.pickWeaponRaycast(ss, ds, this.bulletReachDistance, {
+           dD: iF
+         } = this.Nk, bF = this.bloxd.NFF(this.heldItemState.TE), oF = this.pickActionHelper.pickWeaponRaycast(FF, cF, this.bulletReachDistance, {
```

#### 1471. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11775` → after: `L11854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11854) · [Before (L11775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11775)

```diff
-           Ess: ws,
+           i_: QF,
```

#### 1472. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11777-L11778` → after: `L11856-L11857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11856-L11857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11856-L11857) · [Before (L11777-L11778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11777-L11778)

```diff
-         } = Es, Vs = null !== (Gs = Es.globalRayOrigin) && void 0 !== Gs ? Gs : Bs().copy(kj, this.bloxd.getLifeformEyePos(this.heldItemState.e_, !1)), Fs = null !== (Ys = Es.distanceTravelled) && void 0 !== Ys ? Ys : this.bulletReachDistance, is = Bs().gq(Pj, Vs, ds, 2.5 * rs),  … [truncated]
-         Xs.R_(Os, "hidingMeshManager", {
+         } = oF, zF = null !== (AF = oF.globalRayOrigin) && void 0 !== AF ? AF : sF().copy(nc, this.bloxd.getLifeformEyePos(this.heldItemState.TE, !1)), BF = null !== (uF = oF.distanceTravelled) && void 0 !== uF ? uF : this.bulletReachDistance, JF = sF().pk(Zc, zF, cF, 2.5 * bF),  … [truncated]
+         iF.XE(SF, "hidingMeshManager", {
```

#### 1473. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11781` → after: `L11860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11860) · [Before (L11781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11781)

```diff
-             Xs.R_(Os, Xs.names.mesh, {
+             iF.XE(SF, iF.names.mesh, {
```

#### 1474. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11783` → after: `L11862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11862) · [Before (L11783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11783)

```diff
-               AEs: !0
+               krF: !0
```

#### 1475. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11787` → after: `L11866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11866) · [Before (L11787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11787)

```diff
-             Xs.S_(Os, Xs.names.mesh)
+             iF.yE(SF, iF.names.mesh)
```

#### 1476. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11792-L11793` → after: `L11871-L11872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11871-L11872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11871-L11872) · [Before (L11792-L11793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11792-L11793)

```diff
-           Rr: "bullet"
-         }), Xs.R_(Os, "bullet", {
+           Bb: "bullet"
+         }), iF.XE(SF, "bullet", {
```

#### 1477. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11808` → after: `L11887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11887) · [Before (L11808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11808)

```diff
-           VX: us,
+           Nr: tF,
```

#### 1478. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11813` → after: `L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11892) · [Before (L11813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11813)

```diff
-         return "head" === this.lq.oR.gunshotOrigin ? "head" : "default"
+         return "head" === this.Nk.mV.gunshotOrigin ? "head" : "default"
```

#### 1479. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11816` → after: `L11895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11895) · [Before (L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11816)

```diff
-         return this.heldItemState.e_ === this.lq.I5 && !0 === ts.c.get("clientEscMenuOptions").showWeaponRaycasts
+         return this.heldItemState.TE === this.Nk.lN && !0 === wF.c.get("clientEscMenuOptions").showWeaponRaycasts
```

#### 1480. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11820` → after: `L11899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11899) · [Before (L11820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11820)

```diff
-         const xs = this.heldItemState.e_ === this.lq.I5,
+         const IF = this.heldItemState.TE === this.Nk.lN,
```

#### 1481. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11824` → after: `L11903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11903) · [Before (L11824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11824)

```diff
-           if (fs && null === this.lq.uH.TJs(this.lq.I5).findItem("Ammo")) return
+           if (KF && null === this.Nk.dD.psF(this.Nk.lN).findItem("Ammo")) return
```

#### 1482. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11829-L11830` → after: `L11908-L11909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11908-L11909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11908-L11909) · [Before (L11829-L11830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11829-L11830)

```diff
-           (0, Xs.sendColyMessage)(ns.Aj, {
-             uB: ss
+           (0, iF.sendColyMessage)(jF.rj, {
+             Gu: FF
```

#### 1483. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11834` → after: `L11913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11913) · [Before (L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11834)

```diff
-         this.heldItemState.e_ === this.lq.I5 && Ks.k.EE("middleScreenBarInitiate", {
+         this.heldItemState.TE === this.Nk.lN && kF.k.YG("middleScreenBarInitiate", {
```

#### 1484. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11836` → after: `L11915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11915) · [Before (L11836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11836)

```diff
-           hd: !0,
+           bA: !0,
```

#### 1485. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11839` → after: `L11918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11918) · [Before (L11839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11839)

```diff
-           this.reloading = !1, this.numBulletsReloading = 0, this.reloadTimeouts = [], this.heldItemState.e_ === this.lq.I5 && (this.setShotsLeft(this.gunStats.getStat("clipSize")), Ks.k.EE("localPlayerNewShotsLeft", this.getShotsLeftCount()))
+           this.reloading = !1, this.numBulletsReloading = 0, this.reloadTimeouts = [], this.heldItemState.TE === this.Nk.lN && (this.setShotsLeft(this.gunStats.getStat("clipSize")), kF.k.YG("localPlayerNewShotsLeft", this.getShotsLeftCount()))
```

#### 1486. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11841` → after: `L11920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11920) · [Before (L11841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11841)

```diff
-         const Gs = this.heldItemState.e_ === this.lq.I5 ? Hj.f.firstPersonReload : Hj.f.thirdPersonReload,
+         const AF = this.heldItemState.TE === this.Nk.lN ? Cc.h.firstPersonReload : Cc.h.thirdPersonReload,
```

#### 1487. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11843-L11844` → after: `L11922-L11923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11922-L11923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11922-L11923) · [Before (L11843-L11844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11843-L11844)

```diff
-             const ds = (0, Uj.e)(ss);
-             void 0 !== ds && wj.b.play(ds, Gs, this.heldItemState.e_, void 0, void 0)
+             const cF = (0, ac.h)(FF);
+             void 0 !== cF && Qc.c.play(cF, AF, this.heldItemState.TE, void 0, void 0)
```

#### 1488. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11851` → after: `L11930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11930) · [Before (L11851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11851)

```diff
-           Ys(`${rs}_load_bullet_`);
+           uF(`${bF}_load_bullet_`);
```

#### 1489. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11853` → after: `L11932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11932) · [Before (L11853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11853)

```diff
-             Ys(`${rs}_load_bullet_`)
+             uF(`${bF}_load_bullet_`)
```

#### 1490. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11856` → after: `L11935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11935) · [Before (L11856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11856)

```diff
-             Ys(`${rs}_cock_`)
+             uF(`${bF}_cock_`)
```

#### 1491. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11860-L11861` → after: `L11939-L11940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11939-L11940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11939-L11940) · [Before (L11860-L11861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11860-L11861)

```diff
-           Ys(`${rs}_magazine_unload_`), this.reloadTimeouts.push(setTimeout((() => {
-             Ys(`${rs}_magazine_load_`)
+           uF(`${bF}_magazine_unload_`), this.reloadTimeouts.push(setTimeout((() => {
+             uF(`${bF}_magazine_load_`)
```

#### 1492. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11863` → after: `L11942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11942) · [Before (L11863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11863)

```diff
-             Ys(`${rs}_cock_`)
+             uF(`${bF}_cock_`)
```

#### 1493. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11881` → after: `L11960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11960) · [Before (L11881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11881)

```diff
-           return ds < xs ? ds / xs : ds > ss - xs ? 1 - (ds - (ss - xs)) / xs : 1
+           return cF < IF ? cF / IF : cF > FF - IF ? 1 - (cF - (FF - IF)) / IF : 1
```

#### 1494. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11889-L11890` → after: `L11968-L11969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11968-L11969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11968-L11969) · [Before (L11889-L11890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11889-L11890)

```diff
-         const ds = this.lq.uH.TJs(this.heldItemState.e_).getItemAtSelectedSlot().attributes.customAttributes;
-         ds.shotsLeft = ss, this.lq.uH.TJs(this.heldItemState.e_).getItemAtSelectedSlot().attributes.customAttributes = ds
+         const cF = this.Nk.dD.psF(this.heldItemState.TE).getItemAtSelectedSlot().attributes.customAttributes;
+         cF.shotsLeft = FF, this.Nk.dD.psF(this.heldItemState.TE).getItemAtSelectedSlot().attributes.customAttributes = cF
```

#### 1495. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11894` → after: `L11973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11973) · [Before (L11894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11894)

```diff
-         return null === (ss = this.lq.uH.TJs(this.heldItemState.e_).getItemAtSelectedSlot().attributes.customAttributes) || void 0 === ss ? void 0 : ss.shotsLeft
+         return null === (FF = this.Nk.dD.psF(this.heldItemState.TE).getItemAtSelectedSlot().attributes.customAttributes) || void 0 === FF ? void 0 : FF.shotsLeft
```

#### 1496. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11905-L11906` → after: `L11984-L11985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11984-L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11984-L11985) · [Before (L11905-L11906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11905-L11906)

```diff
-         this.lq.xds([ss, ds, xs], fs);
-         const Bs = this.lq.uH.add(fs, .1, .1, this.gunTypeObj.getBulletCasingMesh(), null, !0),
+         this.Nk.gFF([FF, cF, IF], KF);
+         const sF = this.Nk.dD.add(KF, .1, .1, this.gunTypeObj.getBulletCasingMesh(), null, !0),
```

#### 1497. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11910-L11911` → after: `L11989-L11990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11989-L11990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11989-L11990) · [Before (L11910-L11911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11910-L11911)

```diff
-         Xs = this.aimsAsLocalPlayer() ? Ps.b.getAimHeading(this.lq) : this.lq.uH.vJs(this.heldItemState.e_).heading, this.lq.uH.Uss(Bs).applyImpulse([Math.cos(Xs) * Ys, Gs, -Math.sin(Xs) * Ys]), setTimeout((() => {
-           this.lq.uH.deleteEntity(Bs)
+         iF = this.aimsAsLocalPlayer() ? ZF.e.getAimHeading(this.Nk) : this.Nk.dD.tsF(this.heldItemState.TE).heading, this.Nk.dD.P_(sF).applyImpulse([Math.cos(iF) * uF, AF, -Math.sin(iF) * uF]), setTimeout((() => {
+           this.Nk.dD.deleteEntity(sF)
```

#### 1498. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11917-L11922` → after: `L11996-L12001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11996-L12001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11996-L12001) · [Before (L11917-L11922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11917-L11922)

```diff
-           Ys = this.lq.gJs(ss, null, kj),
-           Xs = new Fs.kK(Ys[0] + ds[0] * Gs, Ys[1] + ds[1] * Gs, Ys[2] + ds[2] * Gs),
-           rs = new Fs.kK(Ys[0] - ds[0], Ys[1] - ds[1], Ys[2] - ds[2]);
-         fs.position = Xs, (0, is.p)(fs, rs.x - Xs.x, rs.y - Xs.y, rs.z - Xs.z), fs.jL = !1;
-         const Es = Bs().gq(Pj, ss, ds, Gs);
-         this.lq.CE.xL(fs, !1, Es), setTimeout((() => {
+           uF = this.Nk.ksF(FF, null, nc),
+           iF = new BF.vY(uF[0] + cF[0] * AF, uF[1] + cF[1] * AF, uF[2] + cF[2] * AF),
+           bF = new BF.vY(uF[0] - cF[0], uF[1] - cF[1], uF[2] - cF[2]);
+         KF.position = iF, (0, JF.q)(KF, bF.x - iF.x, bF.y - iF.y, bF.z - iF.z), KF.rB = !1;
+         const oF = sF().pk(Zc, FF, cF, AF);
+         this.Nk.UG.kB(KF, !1, oF), setTimeout((() => {
```

#### 1499. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11931` → after: `L12010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12010) · [Before (L11931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11931)

```diff
-           (0, is.s)(this.mesh, fs, Bs + Gs, .4)
+           (0, JF.r)(this.mesh, KF, sF + AF, .4)
```

#### 1500. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11936-L11937` → after: `L12015-L12016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12015-L12016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12015-L12016) · [Before (L11936-L11937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11936-L11937)

```diff
-         const xs = 1 - .25 * ss * (null !== (ds = this.gunStats.getStat("aimZoomFactor")) && void 0 !== ds ? ds : 1);
-         this.lq.uH.getState(this.lq.I5, "playerCameraAdjustment").fovMultiplier.setMultiplierType("aimingGunZoom", xs)
+         const IF = 1 - .25 * FF * (null !== (cF = this.gunStats.getStat("aimZoomFactor")) && void 0 !== cF ? cF : 1);
+         this.Nk.dD.getState(this.Nk.lN, "playerCameraAdjustment").fovMultiplier.setMultiplierType("aimingGunZoom", IF)
```

#### 1501. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11948` → after: `L12027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12027) · [Before (L11948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11948)

```diff
-           Bs().gq(ds, ds, xs, .001);
+           sF().pk(cF, cF, IF, .001);
```

#### 1502. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11950` → after: `L12029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12029) · [Before (L11950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11950)

```diff
-           (0, is.s)(this.bulletBlockedBillboardPlane, fs, Gs, Ys), Bs().gq(ds, ds, xs, -1), (0, is.p)(this.bulletBlockedBillboardPlane, ds[0] - fs, ds[1] - Gs, ds[2] - Ys)
+           (0, JF.r)(this.bulletBlockedBillboardPlane, KF, AF, uF), sF().pk(cF, cF, IF, -1), (0, JF.q)(this.bulletBlockedBillboardPlane, cF[0] - KF, cF[1] - AF, cF[2] - uF)
```

#### 1503. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11952` → after: `L12031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12031) · [Before (L11952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11952)

```diff
-         this.lq.CE.Cqs(this.bulletBlockedBillboardPlane, null !== ss)
+         this.Nk.UG.GGF(this.bulletBlockedBillboardPlane, null !== FF)
```

#### 1504. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11958` → after: `L12037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12037) · [Before (L11958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11958)

```diff
-         wj.b.preloadAtIdle([...(0, Uj.o)(ss), hj, Dj])
+         Qc.c.preloadAtIdle([...(0, ac.n)(FF), Ec, gc])
```

#### 1505. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11970` → after: `L12049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12049) · [Before (L11970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11970)

```diff
-         if (ss - this.soundLastRoundFired > 3 * ds && (0, Uj.i)(xs, `${fs}_first_shot_01`)) this.lastGunShotTail = wj.b.play(`${fs}_first_shot_01`, Hj.f.gunShot, this.heldItemState.e_, 75, 10);
+         if (FF - this.soundLastRoundFired > 3 * cF && (0, ac.k)(IF, `${KF}_first_shot_01`)) this.lastGunShotTail = Qc.c.play(`${KF}_first_shot_01`, Cc.h.gunShot, this.heldItemState.TE, 75, 10);
```

#### 1506. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11972-L11974` → after: `L12051-L12053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12051-L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12051-L12053) · [Before (L11972-L11974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11972-L11974)

```diff
-           const ss = (0, Uj.e)(`${fs}_shot_`);
-           this.lastGunShotTail = wj.b.play(ss, Hj.f.gunShot, this.heldItemState.e_, 75, 10)
-         }(0, Uj.i)(xs, `${fs}_tail_only_shot_01`) && (this.lastGunShotTail = wj.b.play(`${fs}_tail_only_shot_01`, Hj.f.gunShot, this.heldItemState.e_, 75, 10))
+           const FF = (0, ac.h)(`${KF}_shot_`);
+           this.lastGunShotTail = Qc.c.play(FF, Cc.h.gunShot, this.heldItemState.TE, 75, 10)
+         }(0, ac.k)(IF, `${KF}_tail_only_shot_01`) && (this.lastGunShotTail = Qc.c.play(`${KF}_tail_only_shot_01`, Cc.h.gunShot, this.heldItemState.TE, 75, 10))
```

#### 1507. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11977` → after: `L12056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12056) · [Before (L11977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11977)

```diff
-         wj.b.play((0, Uj.e)(hj), Hj.f.gunHeadshot)
+         Qc.c.play((0, ac.h)(Ec), Cc.h.gunHeadshot)
```

#### 1508. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11982` → after: `L12061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12061) · [Before (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11982)

```diff
-           wj.b.play((0, Uj.e)(Dj), Hj.f.bulletShellBounce)
+           Qc.c.play((0, ac.h)(gc), Cc.h.bulletShellBounce)
```

#### 1509. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11986-L11988` → after: `L12065-L12067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12065-L12067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12065-L12067) · [Before (L11986-L11988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11986-L11988)

```diff
-     var jd = xs(41472),
-       dd = xs(41683),
-       xd = xs(40812);
+     var vc = IF(41221),
+       FI = IF(41438),
+       cI = IF(40592);
```

#### 1510. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11991` → after: `L12070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12070) · [Before (L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11991)

```diff
-         super(ss, ds, xs, fs, Bs), this.inputs = void 0, this.schedule = void 0, this.readyOffset = void 0, this.firingOffset = void 0, this.fireInterval = void 0, this.inputs = 0, this.schedule = new Wj(50), this.readyOffset = this.firstPersonPosOffset, this.firingOffset = new F … [truncated]
+         super(FF, cF, IF, KF, sF), this.inputs = void 0, this.schedule = void 0, this.readyOffset = void 0, this.firingOffset = void 0, this.fireInterval = void 0, this.inputs = 0, this.schedule = new Dc(50), this.readyOffset = this.firstPersonPosOffset, this.firingOffset = new B … [truncated]
```

#### 1511. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12000` → after: `L12079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12079) · [Before (L12000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12000)

```diff
-         ds ? this.schedule.fired(ss, fs, !0) : this.schedule.arm(ss + fs), Ks.k.EE("middleScreenBarInitiate", {
+         cF ? this.schedule.fired(FF, KF, !0) : this.schedule.arm(FF + KF), kF.k.YG("middleScreenBarInitiate", {
```

#### 1512. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12002` → after: `L12081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12081) · [Before (L12002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12002)

```diff
-           hd: !0,
+           bA: !0,
```

#### 1513. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12008` → after: `L12087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12087) · [Before (L12008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12008)

```diff
-         if (!jd.e.includes(Bs)) return this._performAltAction();
+         if (!vc.c.includes(sF)) return this._performAltAction();
```

#### 1514. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12010-L12012` → after: `L12089-L12091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12089-L12091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12089-L12091) · [Before (L12010-L12012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12010-L12012)

```diff
-           lq: Gs
-         } = this, Ys = null === (xs = Gs.uH.UJs(Gs.I5)) || void 0 === xs ? void 0 : xs.inventory, Xs = null === Ys || void 0 === Ys ? void 0 : Ys.getSelectedSlotIndex();
-         return (0, Zj.P)(Xs) ? (console.error("Failed to get selected slot"), {
+           Nk: AF
+         } = this, uF = null === (IF = AF.dD.RsF(AF.lN)) || void 0 === IF ? void 0 : IF.inventory, iF = null === uF || void 0 === uF ? void 0 : uF.getSelectedSlotIndex();
+         return (0, Tc.y)(iF) ? (console.error("Failed to get selected slot"), {
```

#### 1515. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12015` → after: `L12094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12094) · [Before (L12015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12015)

```diff
-         }) : (new dd.e(this.bloxd, "", Bs).initClientPredicted(Xs), {
+         }) : (new FI.b(this.bloxd, "", sF).initClientPredicted(iF), {
```

#### 1516. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12029` → after: `L12108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12108) · [Before (L12029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12029)

```diff
-         null === this.fireInterval && (this.fireInterval = null !== (ss = this.bloxd.getItemStat(this.lq.I5, this.typeObj.name, "fireInterval")) && void 0 !== ss ? ss : 0);
+         null === this.fireInterval && (this.fireInterval = null !== (FF = this.bloxd.getItemStat(this.Nk.lN, this.typeObj.name, "fireInterval")) && void 0 !== FF ? FF : 0);
```

#### 1517. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12038` → after: `L12117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12117) · [Before (L12038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12038)

```diff
-       tBs() {
+       nAF() {
```

#### 1518. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12041` → after: `L12120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12120) · [Before (L12041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12041)

```diff
-       kBs() {
+       UAF() {
```

#### 1519. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12047` → after: `L12126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12126) · [Before (L12047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12047)

```diff
-       jKs() {
+       LkF() {
```

#### 1520. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12050` → after: `L12129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12129) · [Before (L12050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12050)

```diff
-       QBs() {
+       OAF() {
```

#### 1521. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12053` → after: `L12132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12132) · [Before (L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12053)

```diff
-       sKs() {
+       DkF() {
```

#### 1522. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12071-L12072` → after: `L12150-L12151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12150-L12151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12150-L12151) · [Before (L12071-L12072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12071-L12072)

```diff
-       hBs() {
-         return null !== (0, xd.l)(this.pickActionHelper) ? this._performAltAction() : this.fire(Date.now(), !1)
+       ZAF() {
+         return null !== (0, cI.o)(this.pickActionHelper) ? this._performAltAction() : this.fire(Date.now(), !1)
```

#### 1523. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12075` → after: `L12154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12154) · [Before (L12075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12075)

```diff
-         super.zE(ss, ds), this.inputs > 0 && this.getFireInterval() && this.fire(ds, !0)
+         super.mG(FF, cF), this.inputs > 0 && this.getFireInterval() && this.fire(cF, !0)
```

#### 1524. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12079` → after: `L12158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12158) · [Before (L12079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12079)

```diff
-         this.firstPersonPosOffset = Fs.kK.Lerp(this.firingOffset, this.readyOffset, xs), super.renderTickLocalPlayer(ss, ds)
+         this.firstPersonPosOffset = BF.vY.Lerp(this.firingOffset, this.readyOffset, IF), super.renderTickLocalPlayer(FF, cF)
```

#### 1525. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12085` → after: `L12164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12164) · [Before (L12085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12085)

```diff
-     var Jd = xs(41704);
+     var KI = IF(41455);
```

#### 1526. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12088-L12089` → after: `L12167-L12168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12167-L12168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12167-L12168) · [Before (L12088-L12089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12088-L12089)

```diff
-       const ss = (0, ws.e)(),
-         ds = ss.uH.jBs(ss.I5);
+       const FF = (0, QF.h)(),
+         cF = FF.dD.msF(FF.lN);
```

#### 1527. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12104` → after: `L12183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12183) · [Before (L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12104)

```diff
-         name: "YH",
+         name: "pD",
```

#### 1528. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12107` → after: `L12186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12186) · [Before (L12107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12107)

```diff
-           YH: null,
+           pD: null,
```

#### 1529. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12129` → after: `L12208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12208) · [Before (L12129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12129)

```diff
-         pH: function(ds, xs) {
+         PD: function(cF, IF) {
```

#### 1530. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12132-L12134` → after: `L12211-L12213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12211-L12213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12211-L12213) · [Before (L12132-L12134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12132-L12134)

```diff
-             Gs = new qs.e(ss, ds);
-           xs.fistItem = new Vs.b(ss, xs, fs, Gs), xs.YH = xs.fistItem, xs.heldType = "Fist", xs._standardItem = new Ts(ss, xs, fs, xs.fistItem, Gs), xs._blockItem = new Kj(ss, xs, fs, xs.fistItem, Gs), xs._chargeableItem = new Oj(ss, xs, fs, xs.fistItem, Gs), xs._gunItem = new sd … [truncated]
-             xs.YH.hNs()
+             AF = new rF.d(FF, cF);
+           IF.fistItem = new zF.c(FF, IF, KF, AF), IF.pD = IF.fistItem, IF.heldType = "Fist", IF._standardItem = new qF(FF, IF, KF, IF.fistItem, AF), IF._blockItem = new kc(FF, IF, KF, IF.fistItem, AF), IF._chargeableItem = new Sc(FF, IF, KF, IF.fistItem, AF), IF._gunItem = new Wc … [truncated]
+             IF.pD.MkF()
```

#### 1531. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12136-L12138` → after: `L12215-L12217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12215-L12217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12215-L12217) · [Before (L12136-L12138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12136-L12138)

```diff
-             xs.YH !== xs.fistItem && (xs.YH.reset(), xs.YH = xs.fistItem, xs.heldType = "Fist", xs.heldItemName = null, xs._heldLightTintFloor = null, xs.fistItem.selected(), Ks.k.EE("newLocalPlayerHeldItem", xs.YH)), xs._gunItem.forgetLastShots()
-           }))), xs._playerInvisSub = Ks.k.subscribe(`otherEntitySettingsClientifiedEId|${xs.e_}|_invisibleEffect`, (ds => {
-             xs.e_ !== ss.I5 && (xs._visible = !ds, xs.YH && xs.YH.hNs())
+             IF.pD !== IF.fistItem && (IF.pD.reset(), IF.pD = IF.fistItem, IF.heldType = "Fist", IF.heldItemName = null, IF._heldLightTintFloor = null, IF.fistItem.selected(), kF.k.YG("newLocalPlayerHeldItem", IF.pD)), IF._gunItem.forgetLastShots()
+           }))), IF._playerInvisSub = kF.k.subscribe(`otherEntitySettingsClientifiedEId|${IF.TE}|_invisibleEffect`, (cF => {
+             IF.TE !== FF.lN && (IF._visible = !cF, IF.pD && IF.pD.MkF())
```

#### 1532. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12141-L12143` → after: `L12220-L12222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12220-L12222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12220-L12222) · [Before (L12141-L12143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12141-L12143)

```diff
-         rD: function(ss, ds) {
-           for (const xs in ds) ds[xs] instanceof Ls.d && ds[xs].reset();
-           for (const xs in ds) ds[xs] instanceof Ls.d && ds[xs].destroy();
+         jU: function(FF, cF) {
+           for (const IF in cF) cF[IF] instanceof YF.b && cF[IF].reset();
+           for (const IF in cF) cF[IF] instanceof YF.b && cF[IF].destroy();
```

#### 1533. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12148` → after: `L12227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12227) · [Before (L12148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12148)

```diff
-           for (const Bs of xs) qd(ss, Bs), Bs.YH ? Bs.YH.zE(ds, fs) : console.error(new Error(`state.helditem for player ${Bs.e_} is falsy - ${Bs.YH}`))
+           for (const sF of IF) rI(FF, sF), sF.pD ? sF.pD.mG(cF, KF) : console.error(new Error(`state.helditem for player ${sF.TE} is falsy - ${sF.pD}`))
```

#### 1534. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12150` → after: `L12229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12229) · [Before (L12150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12150)

```diff
-         UH: function(ds, xs) {
+         lD: function(cF, IF) {
```

#### 1535. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12152-L12153` → after: `L12231-L12232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12231-L12232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12231-L12232) · [Before (L12152-L12153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12152-L12153)

```diff
-             Bs = (0, Jd.h)();
-           for (const Gs of xs) Gs.YH ? Gs.e_ === ss.I5 || (0, Jd.j)(Gs.e_, Bs) ? Gs.YH.renderTickLocalPlayer(ds, fs) : Gs.YH.renderTickNetworkedPlayer(ds, fs) : console.error(new Error(`state.helditem for player ${Gs.e_} is falsy - ${Gs.YH}`))
+             sF = (0, KI.e)();
+           for (const AF of IF) AF.pD ? AF.TE === FF.lN || (0, KI.h)(AF.TE, sF) ? AF.pD.renderTickLocalPlayer(cF, KF) : AF.pD.renderTickNetworkedPlayer(cF, KF) : console.error(new Error(`state.helditem for player ${AF.TE} is falsy - ${AF.pD}`))
```

#### 1536. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12161-L12162` → after: `L12240-L12241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12240-L12241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12240-L12241) · [Before (L12161-L12162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12161-L12162)

```diff
-       const is = ss.uH.sBs(ds.e_),
-         Os = ss.uH.ZJs(ds.e_),
+       const JF = FF.dD.hsF(cF.TE),
+         SF = FF.dD.MsF(cF.TE),
```

#### 1537. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12167-L12169` → after: `L12246-L12248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12246-L12248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12246-L12248) · [Before (L12167-L12169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12167-L12169)

```diff
-           const xs = ss.uH.UJs(ds.e_).selectedItem;
-           Vs = null === xs || void 0 === xs ? void 0 : xs.typeObj, Fs = null !== (us = null === xs || void 0 === xs || null === (gs = xs.attributes) || void 0 === gs || null === (es = gs.customAttributes) || void 0 === es ? void 0 : es.enchantmentTier) && void 0 !== us ? us : nul … [truncated]
-         } else ds.networkedHeldItemName && (Vs = Gs.w[ds.networkedHeldItemName], Fs = ds.networkedHeldItemEnchantmentTier);
+           const IF = FF.dD.RsF(cF.TE).selectedItem;
+           zF = null === IF || void 0 === IF ? void 0 : IF.typeObj, BF = null !== (tF = null === IF || void 0 === IF || null === (RF = IF.attributes) || void 0 === RF || null === (pF = RF.customAttributes) || void 0 === pF ? void 0 : pF.enchantmentTier) && void 0 !== tF ? tF : nul … [truncated]
+         } else cF.networkedHeldItemName && (zF = AF.s[cF.networkedHeldItemName], BF = cF.networkedHeldItemEnchantmentTier);
```

#### 1538. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12171` → after: `L12250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12250) · [Before (L12171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12171)

```diff
-       const Rs = Os && ss.uH.TJs(ds.e_).getSelectedSlotIndex() !== ds._lastInvenIdx,
+       const fF = SF && FF.dD.psF(cF.TE).getSelectedSlotIndex() !== cF._lastInvenIdx,
```

#### 1539. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12174-L12182` → after: `L12253-L12261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12253-L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12253-L12261) · [Before (L12174-L12182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12174-L12182)

```diff
-       (((null === (xs = Vs) || void 0 === xs ? void 0 : xs.name) || null) !== ds.heldItemName || Rs || Ss) && (ds.YH !== ds.fistItem && ((null === (bs = Vs) || void 0 === bs ? void 0 : bs.meta.rootId) !== ss.bloxd.getMetaInfo(ds.heldItemName).rootId || Rs || Ss) && ds.YH.reset(), … [truncated]
-       Os && (ds._lastInvenIdx = ss.uH.TJs(ds.e_).getSelectedSlotIndex()), ds.heldItemName = null !== (fs = null === (Xs = Vs) || void 0 === Xs ? void 0 : Xs.name) && void 0 !== fs ? fs : null, ds.heldItemEnchantmentTier = Fs;
-       const Cs = Vs && !(0, Gs.u)(Vs.type) ? Vs.AK : void 0,
-         As = ps ? (0, Zs.j)(ds.e_) : null,
-         zs = As ? Gs.w[As].AK : void 0,
-         as = ps && null !== (rs = null === (Es = ss.sV[ss.I5]) || void 0 === Es || null === (qs = Es[ds.e_]) || void 0 === qs ? void 0 : qs._glowingEffect) && void 0 !== rs && rs ? ys.GLOWING_EFFECT_EMISSION : void 0;
-       ds._heldLightTintFloor = (0, ys.computeHeldLightTintFloor)(ds._heldLightTintFloor, Cs, zs, as);
-       const ls = null !== (ws = null === (Ls = ss.uH.nJs(ds.e_)) || void 0 === Ls ? void 0 : Ls.isReplayLocalPlayer) && void 0 !== ws && ws;
-       if (ds.e_ === ss.I5 || ls) {
+       (((null === (IF = zF) || void 0 === IF ? void 0 : IF.name) || null) !== cF.heldItemName || fF || MF) && (cF.pD !== cF.fistItem && ((null === (eF = zF) || void 0 === eF ? void 0 : eF.meta.rootId) !== FF.bloxd.getMetaInfo(cF.heldItemName).rootId || fF || MF) && cF.pD.reset(), … [truncated]
+       SF && (cF._lastInvenIdx = FF.dD.psF(cF.TE).getSelectedSlotIndex()), cF.heldItemName = null !== (KF = null === (iF = zF) || void 0 === iF ? void 0 : iF.name) && void 0 !== KF ? KF : null, cF.heldItemEnchantmentTier = BF;
+       const dF = zF && !(0, AF.r)(zF.type) ? zF.mY : void 0,
+         XF = VF ? (0, TF.n)(cF.TE) : null,
+         yF = XF ? AF.s[XF].mY : void 0,
+         lF = VF && null !== (bF = null === (oF = FF.cJ[FF.lN]) || void 0 === oF || null === (rF = oF[cF.TE]) || void 0 === rF ? void 0 : rF._glowingEffect) && void 0 !== bF && bF ? PF.GLOWING_EFFECT_EMISSION : void 0;
+       cF._heldLightTintFloor = (0, PF.computeHeldLightTintFloor)(cF._heldLightTintFloor, dF, yF, lF);
+       const HF = null !== (QF = null === (YF = FF.dD.ysF(cF.TE)) || void 0 === YF ? void 0 : YF.isReplayLocalPlayer) && void 0 !== QF && QF;
+       if (cF.TE === FF.lN || HF) {
```

#### 1540. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12184-L12185` → after: `L12263-L12264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12263-L12264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12263-L12264) · [Before (L12184-L12185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12184-L12185)

```diff
-           KEs: xs
-         } = ss.CE, {
+           hoF: IF
+         } = FF.UG, {
```

#### 1541. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12189-L12193` → after: `L12268-L12272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12268-L12272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12268-L12272) · [Before (L12189-L12193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12189-L12193)

```diff
-         } = ss.oR;
-         Bs().copy(ss.CE.uqs, null !== as && void 0 !== as ? as : Bs().ZERO);
-         const rs = ps ? fs : null,
-           Es = ps && "number" === typeof Ys ? Ys : null,
-           qs = ps && "number" === typeof Xs ? Xs : null,
+         } = FF.mV;
+         sF().copy(FF.UG.grF, null !== lF && void 0 !== lF ? lF : sF().ZERO);
+         const bF = VF ? KF : null,
+           oF = VF && "number" === typeof uF ? uF : null,
+           rF = VF && "number" === typeof iF ? iF : null,
```

#### 1542. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12195-L12197` → after: `L12274-L12276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12274-L12276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12274-L12276) · [Before (L12195-L12197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12195-L12197)

```diff
-             const xs = ds && !(0, Gs.u)(ds.type) ? Kd(ds) : null,
-               fs = (0, Zs.j)(ss),
-               Ys = fs ? Kd(Gs.w[fs]) : null;
+             const IF = cF && !(0, AF.r)(cF.type) ? kI(cF) : null,
+               KF = (0, TF.n)(FF),
+               uF = KF ? kI(AF.s[KF]) : null;
```

#### 1543. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12205-L12206` → after: `L12284-L12285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12284-L12285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12284-L12285) · [Before (L12205-L12206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12205-L12206)

```diff
-           }(ds.e_, Vs) : null;
-         if (Ks ? (ss.CE.gqs = null !== Es && void 0 !== Es ? Es : Ks.range, ss.CE.pqs = null !== qs ? rd(qs) : Ks.coneCos) : (ss.CE.gqs = null !== Es && void 0 !== Es ? Es : 0, ss.CE.pqs = 0), rs) Bs().scale(xs, (0, Ns._)(rs), 15);
+           }(cF.TE, zF) : null;
+         if (kF ? (FF.UG.WrF = null !== oF && void 0 !== oF ? oF : kF.range, FF.UG.ErF = null !== rF ? bI(rF) : kF.coneCos) : (FF.UG.WrF = null !== oF && void 0 !== oF ? oF : 0, FF.UG.ErF = 0), bF) sF().scale(IF, (0, GF.T)(bF), 15);
```

#### 1544. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12210-L12211` → after: `L12289-L12290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12289-L12290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12289-L12290) · [Before (L12210-L12211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12210-L12211)

```diff
-             uqs: ds
-           } = ss.CE;
+             grF: cF
+           } = FF.UG;
```

#### 1545. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12219` → after: `L12298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12298) · [Before (L12219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12219)

```diff
-       if (!ss || void 0 === ss.spotlightRange || !ss.AK) return null;
+       if (!FF || void 0 === FF.spotlightRange || !FF.mY) return null;
```

#### 1546. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12222` → after: `L12301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12301) · [Before (L12222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12222)

```diff
-         colour: ss.AK,
+         colour: FF.mY,
```

#### 1547. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12228` → after: `L12307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12307) · [Before (L12228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12228)

```diff
-   41634: (ss, ds, xs) => {
+   41370: (FF, cF, IF) => {
```

#### 1548. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12230-L12231` → after: `L12309-L12310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12309-L12310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12309-L12310) · [Before (L12230-L12231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12230-L12231)

```diff
-       b: () => vs,
-       c: () => Us
+       c: () => CF,
+       g: () => xF
```

#### 1549. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12233-L12238` → after: `L12312-L12317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12312-L12317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12312-L12317) · [Before (L12233-L12238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12233-L12238)

```diff
-     var fs = xs(41300),
-       Bs = xs(41027),
-       Gs = xs(41112),
-       Ys = xs(2793),
-       Xs = xs(856),
-       rs = xs(467),
+     var KF = IF(41031),
+       sF = IF(40780),
+       AF = IF(40860),
+       uF = IF(2694),
+       iF = IF(879),
+       bF = IF(462),
```

#### 1550. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12240-L12249` → after: `L12319-L12328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12319-L12328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12319-L12328) · [Before (L12240-L12249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12240-L12249)

```diff
-       qs = xs(41268),
-       Ns = xs(39488),
-       Ks = xs(39486),
-       ws = xs(41164),
-       Ls = xs(456),
-       Vs = xs(19),
-       Fs = xs(2807),
-       is = xs(41235),
-       Os = xs(41410),
-       ps = xs(41407);
+       rF = IF(41001),
+       GF = IF(39344),
+       kF = IF(39339),
+       QF = IF(40907),
+       YF = IF(450),
+       zF = IF(34),
+       BF = IF(2707),
+       JF = IF(40970),
+       SF = IF(41151),
+       VF = IF(41143);
```

#### 1551. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12255` → after: `L12334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12334) · [Before (L12255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12255)

```diff
-         return null === this.estimatedEndTime ? 0 : Math.min(1, Math.max(0, ss - this.startTime) / Ls.f.timeTillMaxMomentum)
+         return null === this.estimatedEndTime ? 0 : Math.min(1, Math.max(0, FF - this.startTime) / YF.e.timeTillMaxMomentum)
```

#### 1552. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12261` → after: `L12340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12340) · [Before (L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12261)

```diff
-         this.keptAt(ss) || (this.startTime = ss), this.estimatedEndTime = Ls.f.momentumBreakEstimatedEnd(ss, ds, this.estimatedEndTime)
+         this.keptAt(FF) || (this.startTime = FF), this.estimatedEndTime = YF.e.momentumBreakEstimatedEnd(FF, cF, this.estimatedEndTime)
```

#### 1553. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12267-L12270` → after: `L12346-L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12346-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12346-L12349) · [Before (L12267-L12270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12267-L12270)

```diff
-     var gs = xs(41637),
-       es = xs(2868),
-       Rs = xs(2912),
-       Ss = xs(439);
+     var RF = IF(41372),
+       pF = IF(2777),
+       fF = IF(2811),
+       MF = IF(432);
```

#### 1554. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12272-L12274` → after: `L12351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12351) · [Before (L12272-L12274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12272-L12274)

```diff
-     const Ws = ["length", 2, 0, "a", 1, 3, 8, 16, 4, "cjcl7Z", "I", 512, "012345", "b", 208, 246, 151, 15, 6, 1023, 63, 128, 12, 217, 255, 32, 5, 24, 7, 18, 10, 19, 31, 64, 20, 65535, 131, 26, 60, "/", void 0, "e", null];
- 
-     function cs() {}
+     const DF = ["length", 0, 145, 1, 2, 4, 60, void 0, "c", !1, 166, !0, "a", 176, 5, null, 48, 241, 3, "e"];
```

#### 1555. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12279-L12291` → after: `L12356-L12379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12356-L12379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12356-L12379) · [Before (L12279-L12291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12279-L12291)

```diff
-     bs = (...ss) => {
-       ss[Ws[0]] = Ws[8], "w_GIlY" + Ws[41] in cs && function(...ss) {
-         ss[Ws[0]] = Ws[2]
-       }(), Hs(ss[Ws[8]] = Ws[40], ss[Ws[26]] = Ws[40], ss[Ws[18]] = Ws[40], ss[Ws[41]] = Ws[40], ss[Ws[6]] = Ws[40]);
-       const ds = (0, Fs.d)().client.getMsgHandler().TBs.state.tickCounter;
-       (0, Ys.sendColyMessage)(Rs.Qh, {
-         Vr: ss[Ws[2]],
-         Fr: (ss[Ws[8]] = Xs[Ws[41]].lifeformMeshToBodyPart[ss[Ws[4]] === Ws[42] || void 0 === ss[Ws[4]] || (ss[Ws[26]] = ss[Ws[4]].split("|")) === Ws[42] || void 0 === ss[Ws[26]] ? void 0 : ss[Ws[26]][Ws[2]]]) !== Ws[42] && void 0 !== ss[Ws[8]] ? ss[Ws[8]] : Ws[42],
-         pB: ss[Ws[1]],
-         Kr: (ss[Ws[18]] = (ss[Ws[41]] = ss[Ws[5]].uH.UJs(ss[Ws[5]].I5)) === Ws[42] || void 0 === ss[Ws[41]] || (ss[Ws[6]] = ss[Ws[41]].inventory.getItemAtSelectedSlot()) === Ws[42] || void 0 === ss[Ws[6]] ? void 0 : ss[Ws[6]].name) !== Ws[42] && void 0 !== ss[Ws[18]] ? ss[Ws[18]] … [truncated]
-         ir: Ss.v,
-         pr: ds,
-         ur: Ts
+     "FV_vl7" in function() {} && function(...FF) {
+       LF(FF[DF[0]] = DF[1], FF[DF[12]] = function(...cF) {
+         return cF[DF[0]] = DF[4], FF[-DF[2]]({}, cF[DF[1]], cF[DF[3]])
+       }, FF[-DF[2]] = function(...cF) {
+         if (LF(cF[DF[0]] = DF[18], cF[-DF[6]] = {}), cF[DF[1]][cF[DF[3]] + cF[DF[4]]] !== DF[7]) return cF[DF[1]][cF[DF[3]] + cF[DF[4]]];
+         if (cF[DF[3]] === cF[DF[4]]) return DF[11];
+         for (cF[DF[5]] = DF[1]; cF[DF[5]] < cF[DF[3]].length; cF[DF[5]]++) cF[-DF[6]][cF[DF[3]][cF[DF[5]]]] === DF[7] && (cF[-DF[6]][cF[DF[3]][cF[DF[5]]]] = DF[1]), cF[-DF[6]][cF[DF[4]][cF[DF[5]]]] === DF[7] && (cF[-DF[6]][cF[DF[4]][cF[DF[5]]]] = DF[1]), LF(cF[-DF[6]][cF[DF[3]][c … [truncated]
+         for (cF[DF[8]] in cF[-DF[6]])
+           if (cF[-DF[6]][cF[DF[8]]] !== DF[1]) return cF[DF[1]][cF[DF[3]] + cF[DF[4]]] = DF[9], DF[9];
+         for (cF[DF[10]] = DF[3]; cF[DF[10]] < cF[DF[3]].length; cF[DF[10]]++)
+           if (FF[-DF[2]](cF[DF[1]], cF[DF[3]].substr(DF[1], cF[DF[10]]), cF[DF[4]].substr(DF[1], cF[DF[10]])) && FF[-DF[2]](cF[DF[1]], cF[DF[3]].substr(cF[DF[10]]), cF[DF[4]].substr(cF[DF[10]])) || FF[-DF[2]](cF[DF[1]], cF[DF[3]].substr(DF[1], cF[DF[10]]), cF[DF[4]].substr(cF[DF[ … [truncated]
+         return cF[DF[1]][cF[DF[3]] + cF[DF[4]]] = DF[9], DF[9]
+       }, console.log(FF[DF[12]]))
+     }(), eF = (...FF) => {
+       LF(FF[DF[0]] = DF[5], FF[DF[13]] = DF[7], FF[DF[14]] = DF[7], FF[-DF[16]] = DF[7], FF[-DF[17]] = DF[7], FF[DF[19]] = DF[7]);
+       const cF = (DF[1], BF.d)().client.getMsgHandler().eAF.state.tickCounter;
+ ... (8 more added lines; see GitHub link above)
```

#### 1556. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12294` → after: `L12382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12382) · [Before (L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12294)

```diff
-     class vs extends ps.d {
+     class CF extends VF.b {
```

#### 1557. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12296` → after: `L12384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12384) · [Before (L12296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12296)

```diff
-         super(ss, ds, xs, fs), this.toolType = null, this.toolHarvestLevel = null, this.toolMultiplier = 1, this.attemptingToBreak = !1, this.targetedPosition = null, this.currBreakingMesh = null, this.currBreakingStage = null, this.targetedStartTime = 0, this.anyBreakingStartTim … [truncated]
+         super(FF, cF, IF, KF), this.toolType = null, this.toolHarvestLevel = null, this.toolMultiplier = 1, this.attemptingToBreak = !1, this.targetedPosition = null, this.currBreakingMesh = null, this.currBreakingStage = null, this.targetedStartTime = 0, this.anyBreakingStartTim … [truncated]
```

#### 1558. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12308` → after: `L12396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12396) · [Before (L12308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12308)

```diff
-         super.reset(), this.heldItemState.e_ === this.lq.I5 && this.breakingParticles.zE(!1), this.resetTargetedBlock(Date.now()), this.attemptingToBreak = !1, this.targetedPosition = null, this.currBreakingMesh = null, this.currBreakingStage = null, this.targetedStartTime = 0, t … [truncated]
+         super.reset(), this.heldItemState.TE === this.Nk.lN && this.breakingParticles.mG(!1), this.resetTargetedBlock(Date.now()), this.attemptingToBreak = !1, this.targetedPosition = null, this.currBreakingMesh = null, this.currBreakingStage = null, this.targetedStartTime = 0, t … [truncated]
```

#### 1559. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12310` → after: `L12398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12398) · [Before (L12310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12310)

```diff
-       tBs() {
+       nAF() {
```

#### 1560. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12312` → after: `L12400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12400) · [Before (L12312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12312)

```diff
-         const Bs = super.tBs(),
+         const sF = super.nAF(),
```

#### 1561. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12317-L12319` → after: `L12405-L12407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12405-L12407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12405-L12407) · [Before (L12317-L12319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12317-L12319)

```diff
-             Xss: rs
-           } = this.dKs();
-         if (Ys && !Bs.preventAttack) return this.AXs(Gs, Ys, Xs, rs), this.xKs(Gs, Ys), {
+             A_: bF
+           } = this.CkF();
+         if (uF && !sF.preventAttack) return this.abF(AF, uF, iF, bF), this.xkF(AF, uF), {
```

#### 1562. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12323-L12326` → after: `L12411-L12414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12411-L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12411-L12414) · [Before (L12323-L12326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12323-L12326)

```diff
-         const Es = null !== (ss = null === (ds = this.lq.Zfs) || void 0 === ds ? void 0 : ds.position) && void 0 !== ss ? ss : null,
-           qs = null !== (xs = null === (fs = this.lq.Zfs) || void 0 === fs ? void 0 : fs.vds) && void 0 !== xs ? xs : null,
-           Ns = this.lq.uH.UJs(this.lq.I5);
-         if (!Ns || !this.lq.oR.canAltAction) return {
+         const oF = null !== (FF = null === (cF = this.Nk.fKF) || void 0 === cF ? void 0 : cF.position) && void 0 !== FF ? FF : null,
+           rF = null !== (IF = null === (KF = this.Nk.fKF) || void 0 === KF ? void 0 : KF.McF) && void 0 !== IF ? IF : null,
+           GF = this.Nk.dD.RsF(this.Nk.lN);
+         if (!GF || !this.Nk.mV.canAltAction) return {
```

#### 1563. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12331` → after: `L12419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12419) · [Before (L12331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12331)

```diff
-           ws = new Os.d(this, null, null, Es, qs, Ks).performPrimaryFire();
+           QF = new SF.e(this, null, null, oF, rF, kF).performPrimaryFire();
```

#### 1564. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12334` → after: `L12422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12422) · [Before (L12334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12334)

```diff
-       hBs() {
+       ZAF() {
```

#### 1565. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12339-L12341` → after: `L12427-L12429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12427-L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12427-L12429) · [Before (L12339-L12341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12339-L12341)

```diff
-           Xss: fs
-         } = this.dKs(), Bs = super.hBs();
-         return ds && !Bs.preventAttack && (this.AXs(ss, ds, xs, fs), this.lq.uH.vJs(this.heldItemState.e_).setArmsAreSwinging()), Bs
+           A_: KF
+         } = this.CkF(), sF = super.ZAF();
+         return cF && !sF.preventAttack && (this.abF(FF, cF, IF, KF), this.Nk.dD.tsF(this.heldItemState.TE).setArmsAreSwinging()), sF
```

#### 1566. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12343` → after: `L12431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12431) · [Before (L12343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12343)

```diff
-       nBs() {
+       hAF() {
```

#### 1567. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12347-L12348` → after: `L12435-L12436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12435-L12436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12435-L12436) · [Before (L12347-L12348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12347-L12348)

```diff
-         } = this.dKs();
-         return ds ? this.xKs(ss, ds) : this.breakingStart(), !0
+         } = this.CkF();
+         return cF ? this.xkF(FF, cF) : this.breakingStart(), !0
```

#### 1568. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12355-L12357` → after: `L12443-L12445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12443-L12445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12443-L12445) · [Before (L12355-L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12355-L12357)

```diff
-           Xss: fs
-         } = this.dKs();
-         return !(!ds || !this.canAttack(ds)) && (this.lq.uH.vJs(this.heldItemState.e_).setArmsAreSwinging(), this.AXs(ss, ds, xs, fs), !0)
+           A_: KF
+         } = this.CkF();
+         return !(!cF || !this.canAttack(cF)) && (this.Nk.dD.tsF(this.heldItemState.TE).setArmsAreSwinging(), this.abF(FF, cF, IF, KF), !0)
```

#### 1569. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12362` → after: `L12450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12450) · [Before (L12362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12362)

```diff
-           lq: fs
+           Nk: KF
```

#### 1570. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12364` → after: `L12452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12452) · [Before (L12364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12364)

```diff
-         return null !== (ds = null === (xs = fs.sV[fs.I5][ss]) || void 0 === xs ? void 0 : xs.canAttack) && void 0 !== ds && ds
+         return null !== (cF = null === (IF = KF.cJ[KF.lN][FF]) || void 0 === IF ? void 0 : IF.canAttack) && void 0 !== cF && cF
```

#### 1571. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12366` → after: `L12454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12454) · [Before (L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12366)

```diff
-       AXs(ss, ds, xs, fs) {
+       abF(FF, cF, IF, KF) {
```

#### 1572. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12368` → after: `L12456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12456) · [Before (L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12368)

```diff
-           lq: Bs
+           Nk: sF
```

#### 1573. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12370` → after: `L12458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12458) · [Before (L12370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12370)

```diff
-         this.canAttack(ds) && (bs(ds, xs, ss, Bs), this.bloxd.client.triggerGameCallback("onPlayerAttackEntity", Bs.I5, ds, [fs[0], fs[1], fs[2]]))
+         this.canAttack(cF) && (eF(cF, IF, FF, sF), this.bloxd.client.triggerGameCallback("onPlayerAttackEntity", sF.lN, cF, [KF[0], KF[1], KF[2]]))
```

#### 1574. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12372` → after: `L12460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12460) · [Before (L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12372)

```diff
-       dKs() {
+       CkF() {
```

#### 1575. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12374-L12376` → after: `L12462-L12464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12462-L12464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12462-L12464) · [Before (L12374-L12376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12374-L12376)

```diff
-         const fs = null !== (ss = this.lq.sJs) && void 0 !== ss ? ss : this.lq.camera.Gds(),
-           Bs = null !== (ds = null === (xs = this.lq.uH.UJs(this.lq.I5)) || void 0 === xs ? void 0 : xs.inventory.getItemAtSelectedSlot()) && void 0 !== ds ? ds : null,
-           Gs = this.bloxd.getAttackRangeFromHeldItem(this.lq.I5, Bs),
+         const KF = null !== (FF = this.Nk.UKF) && void 0 !== FF ? FF : this.Nk.camera.ccF(),
+           sF = null !== (cF = null === (IF = this.Nk.dD.RsF(this.Nk.lN)) || void 0 === IF ? void 0 : IF.inventory.getItemAtSelectedSlot()) && void 0 !== cF ? cF : null,
+           AF = this.bloxd.getAttackRangeFromHeldItem(this.Nk.lN, sF),
```

#### 1576. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12387` → after: `L12475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12475) · [Before (L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12387)

```diff
-           Xss: rs
+           A_: bF
```

#### 1577. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12392` → after: `L12480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12480) · [Before (L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12392)

```diff
-           Xss: null
+           A_: null
```

#### 1578. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12395` → after: `L12483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12483) · [Before (L12395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12395)

```diff
-       xKs(ss, ds) {
+       xkF(FF, cF) {
```

#### 1579. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12398` → after: `L12486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12486) · [Before (L12398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12398)

```diff
-           lq: Gs
+           Nk: AF
```

#### 1580. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12400-L12403` → after: `L12488-L12491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12488-L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12488-L12491) · [Before (L12400-L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12400-L12403)

```diff
-         (0, Ys.sendColyMessage)(Rs.vg, {
-           Nr: ds,
-           pB: ss,
-           Kr: null !== (xs = null === (fs = Gs.uH.UJs(Gs.I5)) || void 0 === fs || null === (Bs = fs.inventory.getItemAtSelectedSlot()) || void 0 === Bs ? void 0 : Bs.name) && void 0 !== xs ? xs : null
+         (0, uF.sendColyMessage)(fF.ug, {
+           xu: cF,
+           au: FF,
+           qu: null !== (IF = null === (KF = AF.dD.RsF(AF.lN)) || void 0 === KF || null === (sF = KF.inventory.getItemAtSelectedSlot()) || void 0 === sF ? void 0 : sF.name) && void 0 !== IF ? IF : null
```

#### 1581. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12407-L12409` → after: `L12495-L12497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12495-L12497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12495-L12497) · [Before (L12407-L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12407-L12409)

```diff
-         const ss = this.lq.lfs;
-         ss && !(0, Fs.d)().posSatisfiesModifyConstraints(this.lq.I5, ss.position[0], ss.position[1], ss.position[2]) && (this.lq.oR.canChange || this.lq.oR.cantBreakError || "You cannot modify this block" !== this.lq.oR.cantChangeError) && Vs.k.EE("showBottomMessage", {
-           message: this.lq.oR.cantBreakError || this.lq.oR.cantChangeError,
+         const FF = this.Nk.LKF;
+         FF && !(0, BF.d)().posSatisfiesModifyConstraints(this.Nk.lN, FF.position[0], FF.position[1], FF.position[2]) && (this.Nk.mV.canChange || this.Nk.mV.cantBreakError || "You cannot modify this block" !== this.Nk.mV.cantChangeError) && zF.k.YG("showBottomMessage", {
+           message: this.Nk.mV.cantBreakError || this.Nk.mV.cantChangeError,
```

#### 1582. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12414` → after: `L12502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12502) · [Before (L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12414)

```diff
-         if (this.heldItemState.e_ !== this.lq.I5) return !1;
+         if (this.heldItemState.TE !== this.Nk.lN) return !1;
```

#### 1583. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12416` → after: `L12504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12504) · [Before (L12416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12416)

```diff
-         return this.attemptingToBreak && (xs = this.breakBlock(ds)), this.breakingParticles.zE(xs), this.successfullyBreakingBlockLastTick = xs, xs
+         return this.attemptingToBreak && (IF = this.breakBlock(cF)), this.breakingParticles.mG(IF), this.successfullyBreakingBlockLastTick = IF, IF
```

#### 1584. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12423-L12425` → after: `L12511-L12513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12511-L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12511-L12513) · [Before (L12423-L12425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12423-L12425)

```diff
-         let fs = Bs.w[ss].ttb;
-         const Gs = (0, Fs.d)().getBlockTypeIsHarvestable(this.lq.I5, ss);
-         return Gs || (fs *= 2.5), this.toolType === this.bloxd.getItemStat(this.lq.I5, ss, "harvestType") && Gs && (fs *= 1 / this.toolMultiplier), fs *= Ls.f.getBreakSpeedMultiplier(ds), null !== xs && (fs *= Ls.f.getMomentumMultiplier(ds, xs)), fs
+         let KF = sF.s[FF].ttb;
+         const AF = (0, BF.d)().getBlockTypeIsHarvestable(this.Nk.lN, FF);
+         return AF || (KF *= 2.5), this.toolType === this.bloxd.getItemStat(this.Nk.lN, FF, "harvestType") && AF && (KF *= 1 / this.toolMultiplier), KF *= YF.e.getBreakSpeedMultiplier(cF), null !== IF && (KF *= YF.e.getMomentumMultiplier(cF, IF)), KF
```

#### 1585. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12427-L12428` → after: `L12515-L12516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12515-L12516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12515-L12516) · [Before (L12427-L12428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12427-L12428)

```diff
-       kBs() {
-         super.kBs();
+       UAF() {
+         super.UAF();
```

#### 1586. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12436` → after: `L12524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12524) · [Before (L12436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12436)

```diff
-         this.targetedPosition = null, this.targetedStartTime = ss, this.lastBreakingSoundTime = Math.min(ss - 150, this.lastBreakingSoundTime), this.currBreakingStage = -1, this.currBreakingMesh && (this.currBreakingMesh.dW(!1), this.currBreakingMesh = null)
+         this.targetedPosition = null, this.targetedStartTime = FF, this.lastBreakingSoundTime = Math.min(FF - 150, this.lastBreakingSoundTime), this.currBreakingStage = -1, this.currBreakingMesh && (this.currBreakingMesh.pR(!1), this.currBreakingMesh = null)
```

#### 1587. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12440` → after: `L12528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12528) · [Before (L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12440)

```diff
-         const xs = (0, Fs.d)().getInvenHeldItem(this.lq.I5);
+         const IF = (0, BF.d)().getInvenHeldItem(this.Nk.lN);
```

#### 1588. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12442-L12446` → after: `L12530-L12534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12530-L12534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12530-L12534) · [Before (L12442-L12446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12442-L12446)

```diff
-         const Xs = null === (ds = this.lq.lfs) || void 0 === ds ? void 0 : ds.position;
-         if (!Xs || !(0, Fs.d)().posSatisfiesModifyConstraints(this.lq.I5, Xs[0], Xs[1], Xs[2])) return this.resetTargetedBlock(ss), !1;
-         this.lq.uH.vJs(this.heldItemState.e_).setArmsAreSwinging();
-         const rs = (0, Fs.d)().getMetaInfo(this.lq.kF(Xs)).rootId;
-         if (!this.targetedPosition !== !Xs || !Es().exactEquals(this.targetedPosition, Xs)) return this.resetTargetedBlock(ss), this.targetedPosition = Es().copy(this._targetedPosition, Xs), this.momentum.startBreak(ss, this.survivalTimeToBreak(rs, xs, null)), (0, Ys.sendColyMess … [truncated]
+         const iF = null === (cF = this.Nk.LKF) || void 0 === cF ? void 0 : cF.position;
+         if (!iF || !(0, BF.d)().posSatisfiesModifyConstraints(this.Nk.lN, iF[0], iF[1], iF[2])) return this.resetTargetedBlock(FF), !1;
+         this.Nk.dD.tsF(this.heldItemState.TE).setArmsAreSwinging();
+         const bF = (0, BF.d)().getMetaInfo(this.Nk.kS(iF)).rootId;
+         if (!this.targetedPosition !== !iF || !oF().exactEquals(this.targetedPosition, iF)) return this.resetTargetedBlock(FF), this.targetedPosition = oF().copy(this._targetedPosition, iF), this.momentum.startBreak(FF, this.survivalTimeToBreak(bF, IF, null)), (0, uF.sendColyMess … [truncated]
```

#### 1589. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12448-L12449` → after: `L12536-L12537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12536-L12537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12536-L12537) · [Before (L12448-L12449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12448-L12449)

```diff
-         if (this.lq.oR.creative) {
-           qs = Bs.w[rs].ttb;
+         if (this.Nk.mV.creative) {
+           rF = sF.s[bF].ttb;
```

#### 1590. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12451` → after: `L12539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12539) · [Before (L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12451)

```diff
-           ds > 20 * Gs.h ? qs *= 1 / 6 : ds > 6 * Gs.h ? qs *= 1 / 3 : ds > 4 * Gs.h ? qs *= .5 : ds > 2 * Gs.h && (qs *= 2 / 3)
+           cF > 20 * AF.g ? rF *= 1 / 6 : cF > 6 * AF.g ? rF *= 1 / 3 : cF > 4 * AF.g ? rF *= .5 : cF > 2 * AF.g && (rF *= 2 / 3)
```

#### 1591. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12457-L12458` → after: `L12545-L12546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12545-L12546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12545-L12546) · [Before (L12457-L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12457-L12458)

```diff
-           const ds = (0, Ns.e)(`step_${(0,is.c)(rs,!1)}`);
-           void 0 !== ds && Ks.b.play(ds, .3).rate(.5)
+           const cF = (0, GF.h)(`step_${(0,JF.d)(bF,!1)}`);
+           void 0 !== cF && kF.c.play(cF, .3).rate(.5)
```

#### 1592. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12460` → after: `L12548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12548) · [Before (L12460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12460)

```diff
-         return this.currBreakingMesh && Ls === this.currBreakingStage || (this.currBreakingMesh && this.currBreakingMesh.dW(!1), Ls < 10 ? (this.currBreakingMesh = (0, fs.g)(this.lq, this.targetedPosition, Ls), this.currBreakingStage = Ls) : ((0, Bs.j)(Xs), this.resetTargetedBloc … [truncated]
+         return this.currBreakingMesh && YF === this.currBreakingStage || (this.currBreakingMesh && this.currBreakingMesh.pR(!1), YF < 10 ? (this.currBreakingMesh = (0, KF.f)(this.Nk, this.targetedPosition, YF), this.currBreakingStage = YF) : ((0, sF.f)(iF), this.resetTargetedBloc … [truncated]
```

#### 1593. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12472` → after: `L12560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12560) · [Before (L12472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12472)

```diff
-   41407: (ss, ds, xs) => {
+   41143: (FF, cF, IF) => {
```

#### 1594. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12474` → after: `L12562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12562) · [Before (L12474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12474)

```diff
-       d: () => es
+       b: () => pF
```

#### 1595. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12476-L12493` → after: `L12564-L12581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12564-L12581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12564-L12581) · [Before (L12476-L12493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12476-L12493)

```diff
-     var fs = xs(41453),
-       Bs = xs(439),
-       Gs = xs(41465),
-       Ys = xs(11383),
-       Xs = xs(11351),
-       rs = xs(856),
-       Es = xs(40699),
-       qs = xs(41410),
-       Ns = xs(40821),
-       Ks = xs(19),
-       ws = xs(2807),
-       Ls = xs(1621),
-       Vs = xs(41445),
-       Fs = xs(40833),
-       is = xs(40814),
-       Os = xs(41626),
- ... (2 more removed lines; see GitHub link above)
+     var KF = IF(41195),
+       sF = IF(432),
+       AF = IF(41211),
+       uF = IF(11322),
+       iF = IF(11284),
+       bF = IF(879),
+       oF = IF(40489),
+       rF = IF(41151),
+       GF = IF(40602),
+       kF = IF(34),
+       QF = IF(2707),
+       YF = IF(1582),
+       zF = IF(41183),
+       BF = IF(40611),
+       JF = IF(40600),
+       SF = IF(41358),
+ ... (2 more added lines; see GitHub link above)
```

#### 1596. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12497` → after: `L12585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12585) · [Before (L12497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12497)

```diff
-         this.lq = void 0, this.heldItemState = void 0, this.itemZoomer = void 0, this.bloxd = (0, ws.d)(), this.pickActionHelper = void 0, this.typeObj = null, this.hfs = !0, this._doneFirstMeshSetup = !1, this._modelLoadedSub = null, this._newBloxdSub = null, this.thirdPersonThi … [truncated]
+         this.Nk = void 0, this.heldItemState = void 0, this.itemZoomer = void 0, this.bloxd = (0, QF.d)(), this.pickActionHelper = void 0, this.typeObj = null, this.HKF = !0, this._doneFirstMeshSetup = !1, this._modelLoadedSub = null, this._newBloxdSub = null, this.thirdPersonThi … [truncated]
```

#### 1597. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12502` → after: `L12590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12590) · [Before (L12502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12502)

```diff
-         this.lq.zfs(!0), this.typeObj = ss, this.enchantmentTier = ds
+         this.Nk.DKF(!0), this.typeObj = FF, this.enchantmentTier = cF
```

#### 1598. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12504` → after: `L12592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12592) · [Before (L12504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12504)

```diff
-       hNs() {
+       MkF() {
```

#### 1599. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12507` → after: `L12595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12595) · [Before (L12507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12507)

```diff
-       DNs() {}
+       ekF() {}
```

#### 1600. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12515` → after: `L12603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12603) · [Before (L12515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12515)

```diff
-         return void 0 !== this.heldItemState.replayUseFirstPersonMesh ? this.heldItemState.replayUseFirstPersonMesh : this.heldItemState.e_ === this.lq.I5 && this.lq.camera.ejs <= 1 && !Ns.b.isCameraDetachedFromPlayer(this.lq)
+         return void 0 !== this.heldItemState.replayUseFirstPersonMesh ? this.heldItemState.replayUseFirstPersonMesh : this.heldItemState.TE === this.Nk.lN && this.Nk.camera.MFF <= 1 && !GF.e.isCameraDetachedFromPlayer(this.Nk)
```

#### 1601. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12518` → after: `L12606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12606) · [Before (L12518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12518)

```diff
-         return this.isFirstPersonLocalPlayer() || this.heldItemState.e_ === this.lq.I5 && Ns.b.isCameraDetachedFromPlayer(this.lq)
+         return this.isFirstPersonLocalPlayer() || this.heldItemState.TE === this.Nk.lN && GF.e.isCameraDetachedFromPlayer(this.Nk)
```

#### 1602. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12520-L12521` → after: `L12608-L12609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12608-L12609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12608-L12609) · [Before (L12520-L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12520-L12521)

```diff
-       tBs() {
-         return es.clearSecondaryDownFireTimeout(), this.lq.uH.vJs(this.heldItemState.e_).setArmsAreSwinging(), {
+       nAF() {
+         return pF.clearSecondaryDownFireTimeout(), this.Nk.dD.tsF(this.heldItemState.TE).setArmsAreSwinging(), {
```

#### 1603. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12529` → after: `L12617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12617) · [Before (L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12529)

```diff
-       kBs() {
+       UAF() {
```

#### 1604. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12535` → after: `L12623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12623) · [Before (L12535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12535)

```diff
-       jKs() {
+       LkF() {
```

#### 1605. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12541` → after: `L12629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12629) · [Before (L12541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12541)

```diff
-               this.sKs().once || ds()
+               this.DkF().once || cF()
```

#### 1606. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12545` → after: `L12633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12633) · [Before (L12545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12545)

```diff
-         const xs = this.sKs();
+         const IF = this.DkF();
```

#### 1607. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12548` → after: `L12636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12636) · [Before (L12548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12548)

```diff
-       sKs() {
+       DkF() {
```

#### 1608. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12551` → after: `L12639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12639) · [Before (L12551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12551)

```diff
-       QBs() {
+       OAF() {
```

#### 1609. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12560-L12562` → after: `L12648-L12650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12648-L12650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12648-L12650) · [Before (L12560-L12562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12560-L12562)

```diff
-           lq: xs
-         } = this, Gs = xs.oR.canUseDevCreativeItems, Ys = null === (ds = this.bloxd.getItemStat(xs.I5, ss, "showInCreativeInven")) || void 0 === ds || ds;
-         return !(0, fs.e)(ss, (0, Bs.G)((0, Ls.d)().lobbyName), Ys, Gs)
+           Nk: IF
+         } = this, AF = IF.mV.canUseDevCreativeItems, uF = null === (cF = this.bloxd.getItemStat(IF.lN, FF, "showInCreativeInven")) || void 0 === cF || cF;
+         return !(0, KF.d)(FF, (0, sF.J)((0, YF.e)().lobbyName), uF, AF)
```

#### 1610. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12564` → after: `L12652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12652) · [Before (L12564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12564)

```diff
-       fKs() {
+       akF() {
```

#### 1611. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12567` → after: `L12655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12655) · [Before (L12567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12567)

```diff
-           lq: ss
+           Nk: FF
```

#### 1612. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12569-L12572` → after: `L12657-L12660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12657-L12660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12657-L12660) · [Before (L12569-L12572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12569-L12572)

```diff
-         if (ss.oR.creative && ss.oR.canPickBlocks && ss.uH.tfs(ss.I5, "inventory") && null !== ss.Zfs) {
-           const xs = ss.Zfs.vds,
-             Bs = (0, Gs.i)(xs) ? Ys.q : this.bloxd.getMetaInfo(xs).rootName,
-             Xs = fs.d.indexOf(Bs);
+         if (FF.mV.creative && FF.mV.canPickBlocks && FF.dD.lKF(FF.lN, "inventory") && null !== FF.fKF) {
+           const IF = FF.fKF.McF,
+             sF = (0, AF.g)(IF) ? uF.n : this.bloxd.getMetaInfo(IF).rootName,
+             iF = KF.c.indexOf(sF);
```

#### 1613. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12574` → after: `L12662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12662) · [Before (L12574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12574)

```diff
-             const xs = ss.uH.yJs(ss.I5),
+             const IF = FF.dD.fsF(FF.lN),
```

#### 1614. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12576` → after: `L12664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12664) · [Before (L12576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12576)

```diff
-               Gs = this.lq.uH.UJs(this.lq.I5);
+               AF = this.Nk.dD.RsF(this.Nk.lN);
```

#### 1615. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12581` → after: `L12669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12669) · [Before (L12581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12581)

```diff
-               if ((null === (ds = Ys[ss]) || void 0 === ds ? void 0 : ds.name) === Bs) return Ks.k.EE("setSelectedInventorySlotI", ss, !0), !0
+               if ((null === (cF = uF[FF]) || void 0 === cF ? void 0 : cF.name) === sF) return kF.k.YG("setSelectedInventorySlotI", FF, !0), !0
```

#### 1616. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12583` → after: `L12671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12671) · [Before (L12583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12583)

```diff
-             return Vs.c.swapPosClient(xs, xs.playerInventory.getSelectedSlotIndex(), fs), !0
+             return zF.b.swapPosClient(IF, IF.playerInventory.getSelectedSlotIndex(), KF), !0
```

#### 1617. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12592` → after: `L12680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12680) · [Before (L12592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12592)

```diff
-       hBs() {
+       ZAF() {
```

#### 1618. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12594` → after: `L12682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12682) · [Before (L12594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12594)

```diff
-         return this.lq.uH.vJs(this.heldItemState.e_).setArmsAreSwinging(), ss
+         return this.Nk.dD.tsF(this.heldItemState.TE).setArmsAreSwinging(), FF
```

#### 1619. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12597-L12598` → after: `L12685-L12686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12685-L12686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12685-L12686) · [Before (L12597-L12598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12597-L12598)

```diff
-         const ss = this.oBs();
-         return ss.tookAction && this.lq.uH.vJs(this.heldItemState.e_).setArmsAreSwinging(), ss
+         const FF = this.yAF();
+         return FF.tookAction && this.Nk.dD.tsF(this.heldItemState.TE).setArmsAreSwinging(), FF
```

#### 1620. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12601-L12602` → after: `L12689-L12690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12689-L12690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12689-L12690) · [Before (L12601-L12602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12601-L12602)

```diff
-         const ss = this.lq.uH.UJs(this.lq.I5);
-         if (!ss || !this.lq.oR.canAltAction) return {
+         const FF = this.Nk.dD.RsF(this.Nk.lN);
+         if (!FF || !this.Nk.mV.canAltAction) return {
```

#### 1621. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12606-L12607` → after: `L12694-L12695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12694-L12695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12694-L12695) · [Before (L12606-L12607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12606-L12607)

```diff
-         const ds = this.lq.Zfs;
-         if ("preventAction" === this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.lq.I5, null === ds || void 0 === ds ? void 0 : ds.position[0], null === ds || void 0 === ds ? void 0 : ds.position[1], null === ds || void 0 === ds ? void 0 : ds.position[2], ds … [truncated]
+         const cF = this.Nk.fKF;
+         if ("preventAction" === this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.Nk.lN, null === cF || void 0 === cF ? void 0 : cF.position[0], null === cF || void 0 === cF ? void 0 : cF.position[1], null === cF || void 0 === cF ? void 0 : cF.position[2], cF … [truncated]
```

#### 1622. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12611-L12612` → after: `L12699-L12700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12699-L12700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12699-L12700) · [Before (L12611-L12612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12611-L12612)

```diff
-         const xs = new qs.d(this, null, null, null, null, ss.selectedItem).performGliderBoost();
-         return xs.tookAction && this.lq.uH.vJs(this.heldItemState.e_).setArmsAreSwinging(), xs
+         const IF = new rF.e(this, null, null, null, null, FF.selectedItem).performGliderBoost();
+         return IF.tookAction && this.Nk.dD.tsF(this.heldItemState.TE).setArmsAreSwinging(), IF
```

#### 1623. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12616-L12618` → after: `L12704-L12706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12704-L12706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12704-L12706) · [Before (L12616-L12618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12616-L12618)

```diff
-         if (!this.lq.Zfs) return !1;
-         const ds = this.lq.Zfs.vds;
-         return null !== (ss = Xs.f[ds].canBePlacedOver) && void 0 !== ss && ss
+         if (!this.Nk.fKF) return !1;
+         const cF = this.Nk.fKF.McF;
+         return null !== (FF = iF.g[cF].canBePlacedOver) && void 0 !== FF && FF
```

#### 1624. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12620` → after: `L12708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12708) · [Before (L12620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12620)

```diff
-       oBs() {
+       yAF() {
```

#### 1625. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12622-L12623` → after: `L12710-L12711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12710-L12711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12710-L12711) · [Before (L12622-L12623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12622-L12623)

```diff
-         const fs = this.lq.uH.UJs(this.lq.I5);
-         if (!fs || !this.lq.oR.canAltAction) return {
+         const KF = this.Nk.dD.RsF(this.Nk.lN);
+         if (!KF || !this.Nk.mV.canAltAction) return {
```

#### 1626. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12627` → after: `L12715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12715) · [Before (L12627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12627)

```diff
-         if (fs.opWrapper.pd) return Ks.k.EE("toggleMenu", "inventory"), {
+         if (KF.opWrapper.uc) return kF.k.YG("toggleMenu", "inventory"), {
```

#### 1627. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12633` → after: `L12721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12721) · [Before (L12633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12633)

```diff
-         if ((0, us.c)(null === Bs || void 0 === Bs ? void 0 : Bs.typeObj.type) && this.lq.uH.vJs(this.heldItemState.e_).crouching) return {
+         if ((0, tF.d)(null === sF || void 0 === sF ? void 0 : sF.typeObj.type) && this.Nk.dD.tsF(this.heldItemState.TE).crouching) return {
```

#### 1628. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12637` → after: `L12725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12725) · [Before (L12637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12637)

```diff
-         const Gs = null !== (ss = this.lq.sJs) && void 0 !== ss ? ss : this.lq.camera.Gds(),
+         const AF = null !== (FF = this.Nk.UKF) && void 0 !== FF ? FF : this.Nk.camera.ccF(),
```

#### 1629. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12642` → after: `L12730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12730) · [Before (L12642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12642)

```diff
-             Ess: ws,
+             i_: QF,
```

#### 1630. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12644-L12648` → after: `L12732-L12736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12732-L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12732-L12736) · [Before (L12644-L12648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12644-L12648)

```diff
-           } = this.pickActionHelper.doPickAction(Gs, rs.e.entityInteractReach),
-           Vs = null === (ds = this.lq.Zfs) || void 0 === ds ? void 0 : ds.vds,
-           Fs = null === (xs = this.lq.Zfs) || void 0 === xs ? void 0 : xs.position,
-           is = null !== Ys && void 0 !== Ys ? Ys : null,
-           Os = this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.lq.I5, null === Fs || void 0 === Fs ? void 0 : Fs[0], null === Fs || void 0 === Fs ? void 0 : Fs[1], null === Fs || void 0 === Fs ? void 0 : Fs[2], Vs ? (0, Xs.d)(Vs) : "Air", is);
+           } = this.pickActionHelper.doPickAction(AF, bF.g.entityInteractReach),
+           zF = null === (cF = this.Nk.fKF) || void 0 === cF ? void 0 : cF.McF,
+           BF = null === (IF = this.Nk.fKF) || void 0 === IF ? void 0 : IF.position,
+           JF = null !== uF && void 0 !== uF ? uF : null,
+           SF = this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.Nk.lN, null === BF || void 0 === BF ? void 0 : BF[0], null === BF || void 0 === BF ? void 0 : BF[1], null === BF || void 0 === BF ? void 0 : BF[2], zF ? (0, iF.f)(zF) : "Air", JF);
```

#### 1631. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12654` → after: `L12742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12742) · [Before (L12654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12654)

```diff
-           gs = new qs.d(this, is, Es, Fs, Vs, Bs).performAltAction(!ps);
+           RF = new rF.e(this, JF, oF, BF, zF, sF).performAltAction(!VF);
```

#### 1632. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12660` → after: `L12748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12748) · [Before (L12660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12660)

```diff
-       nBs() {
+       hAF() {
```

#### 1633. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12669` → after: `L12757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12757) · [Before (L12669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12669)

```diff
-         ds <= 1.2 && ss > 1.2 ? (this.lq.camera.Rjs = 0, this.lq.camera.ejs = 0, this.itemZoomer.forceXyOffsetToZero(), this.hNs()) : 0 === ds && (this.itemZoomer.forceXyOffsetToZero(), this.hNs()), ds > .001 && ss < .001 && (this.lq.camera.Rjs = 1.2, this.hNs())
+         cF <= 1.2 && FF > 1.2 ? (this.Nk.camera.eFF = 0, this.Nk.camera.MFF = 0, this.itemZoomer.forceXyOffsetToZero(), this.MkF()) : 0 === cF && (this.itemZoomer.forceXyOffsetToZero(), this.MkF()), cF > .001 && FF < .001 && (this.Nk.camera.eFF = 1.2, this.MkF())
```

#### 1634. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12685` → after: `L12773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12773) · [Before (L12685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12685)

```diff
-         Ks.k.unsubscribe(this._modelLoadedSub), this.heldItemState.e_ === this.lq.I5 && es.clearSecondaryDownFireTimeout(), this._doneFirstMeshSetup = void 0 !== this.lq.uH.RJs(this.heldItemState.e_)
+         kF.k.unsubscribe(this._modelLoadedSub), this.heldItemState.TE === this.Nk.lN && pF.clearSecondaryDownFireTimeout(), this._doneFirstMeshSetup = void 0 !== this.Nk.dD.YsF(this.heldItemState.TE)
```

#### 1635. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12691` → after: `L12779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12779) · [Before (L12691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12691)

```diff
-         if (this.DNs(), this._doneFirstMeshSetup) return;
+         if (this.ekF(), this._doneFirstMeshSetup) return;
```

#### 1636. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12693-L12695` → after: `L12781-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12781-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12781-L12783) · [Before (L12693-L12695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12693-L12695)

```diff
-         const ss = this.heldItemState.e_;
-         this.lq.uH.RJs(ss) || (this._modelLoadedSub = Ks.k.subscribe(`lifeformSetupFinished|${ss}`, (() => {
-           this.DNs()
+         const FF = this.heldItemState.TE;
+         this.Nk.dD.YsF(FF) || (this._modelLoadedSub = kF.k.subscribe(`lifeformSetupFinished|${FF}`, (() => {
+           this.ekF()
```

#### 1637. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12706` → after: `L12794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12794) · [Before (L12706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12706)

```diff
-         return null === ss || this.lq.CE.B_.has(ss) ? ss : (this.thirdPersonThinObjectId = null, null)
+         return null === FF || this.Nk.UG.Jw.has(FF) ? FF : (this.thirdPersonThinObjectId = null, null)
```

#### 1638. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12710-L12713` → after: `L12798-L12801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12798-L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12798-L12801) · [Before (L12710-L12713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12710-L12713)

```diff
-           yE: ds
-         } = this.thirdPersonPose, xs = ds.x * this.heldPoseScaleY() * ds.z < 0, fs = ss.thinInstMgr.getNodeWorldMatrix(ss.Y_, ss.nodeIndex).determinant() < 0, Bs = (0, Fs.g)(xs, fs);
-         if (this.thirdPersonFlippedWinding === Bs && this.thirdPersonAttachedToId === ss.Y_ && this.thirdPersonAttachedToNode === ss.nodeIndex && (null === this.thirdPersonThinObjectId || null !== this.liveThirdPersonThinObjectId())) return void this.applyThirdPersonPose();
-         this.releaseThirdPersonThinObject(), this.thirdPersonFlippedWinding = Bs, this.thirdPersonAttachedToId = ss.Y_, this.thirdPersonAttachedToNode = ss.nodeIndex;
+           HG: cF
+         } = this.thirdPersonPose, IF = cF.x * this.heldPoseScaleY() * cF.z < 0, KF = FF.thinInstMgr.getNodeWorldMatrix(FF.Xw, FF.nodeIndex).determinant() < 0, sF = (0, BF.e)(IF, KF);
+         if (this.thirdPersonFlippedWinding === sF && this.thirdPersonAttachedToId === FF.Xw && this.thirdPersonAttachedToNode === FF.nodeIndex && (null === this.thirdPersonThinObjectId || null !== this.liveThirdPersonThinObjectId())) return void this.applyThirdPersonPose();
+         this.releaseThirdPersonThinObject(), this.thirdPersonFlippedWinding = sF, this.thirdPersonAttachedToId = FF.Xw, this.thirdPersonAttachedToNode = FF.nodeIndex;
```

#### 1639. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12716` → after: `L12804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12804) · [Before (L12716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12716)

```diff
-           er: !0,
+           nu: !0,
```

#### 1640. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12719-L12720` → after: `L12807-L12808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12807-L12808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12807-L12808) · [Before (L12719-L12720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12719-L12720)

```diff
-           const xs = this.lq.CE.B_;
-           Gs === this.thirdPersonRequestId && xs.has(ss.Y_) ? (this.thirdPersonThinObjectId = ds, xs.attachThinObject(ds, ss.Y_, ss.nodeIndex), xs.set(ds, "aOpacity", (0, is.holderAttachmentOpacity)(this.lq, this.heldItemState.e_)), (0, is.invalidateAttachmentProximityFade)(this. … [truncated]
+           const IF = this.Nk.UG.Jw;
+           AF === this.thirdPersonRequestId && IF.has(FF.Xw) ? (this.thirdPersonThinObjectId = cF, IF.attachThinObject(cF, FF.Xw, FF.nodeIndex), IF.set(cF, "aOpacity", (0, JF.holderAttachmentOpacity)(this.Nk, this.heldItemState.TE)), (0, JF.invalidateAttachmentProximityFade)(this. … [truncated]
```

#### 1641. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12724` → after: `L12812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12812) · [Before (L12724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12724)

```diff
-         return Fs.d * this.thirdPersonPose.yE.y
+         return BF.d * this.thirdPersonPose.HG.y
```

#### 1642. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12730` → after: `L12818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12818) · [Before (L12730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12730)

```diff
-         const ds = this.lq.CE.B_,
+         const cF = this.Nk.UG.Jw,
```

#### 1643. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12734` → after: `L12822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12822) · [Before (L12734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12734)

```diff
-             yE: Bs,
+             HG: sF,
```

#### 1644. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12743` → after: `L12831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12831) · [Before (L12743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12743)

```diff
-           } = (0, Os.d)(xs, Ys ? Gs : fs, Xs, this.typeObj.heldModelOffsetY());
+           } = (0, SF.c)(IF, uF ? AF : KF, iF, this.typeObj.heldModelOffsetY());
```

#### 1645. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12749` → after: `L12837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12837) · [Before (L12749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12749)

```diff
-         null !== ss && (this.lq.CE.B_.delete(ss), this.thirdPersonThinObjectId = null)
+         null !== FF && (this.Nk.UG.Jw.delete(FF), this.thirdPersonThinObjectId = null)
```

#### 1646. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12753` → after: `L12841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12841) · [Before (L12753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12753)

```diff
-           lq: ss,
+           Nk: FF,
```

#### 1647. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12756-L12758` → after: `L12844-L12846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12844-L12846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12844-L12846) · [Before (L12756-L12758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12756-L12758)

```diff
-         if (!ss.uH.tfs(ds.e_, "humanoidMesh")) return null;
-         const xs = ss.uH.fBs(ds.e_),
-           fs = ss.CE.B_,
+         if (!FF.dD.lKF(cF.TE, "humanoidMesh")) return null;
+         const IF = FF.dD.jsF(cF.TE),
+           KF = FF.UG.Jw,
```

#### 1648. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12760` → after: `L12848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12848) · [Before (L12760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12760)

```diff
-             Y_: Bs
+             Xw: sF
```

#### 1649. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12767` → after: `L12855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12855) · [Before (L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12767)

```diff
-           Y_: Bs,
+           Xw: sF,
```

#### 1650. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12776` → after: `L12864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12864) · [Before (L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12776)

```diff
-           Y_: ss.Y_,
+           Xw: FF.Xw,
```

#### 1651. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12781` → after: `L12869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12869) · [Before (L12781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12781)

```diff
-           lq: ds,
+           Nk: cF,
```

#### 1652. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12784-L12786` → after: `L12872-L12874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12872-L12874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12872-L12874) · [Before (L12784-L12786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12784-L12786)

```diff
-         if (!ds.uH.tfs(xs.e_, "fourLeggedMesh")) return null;
-         const fs = ds.uH.JBs(xs.e_),
-           Bs = ds.CE.B_,
+         if (!cF.dD.lKF(IF.TE, "fourLeggedMesh")) return null;
+         const KF = cF.dD.NsF(IF.TE),
+           sF = cF.UG.Jw,
```

#### 1653. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12788` → after: `L12876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12876) · [Before (L12788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12788)

```diff
-             Y_: Gs
+             Xw: AF
```

#### 1654. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12795` → after: `L12883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12883) · [Before (L12795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12795)

```diff
-           Y_: Gs,
+           Xw: AF,
```

#### 1655. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12801` → after: `L12889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12889) · [Before (L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12801)

```diff
-         if (!this.lq.CE.Pw) return;
+         if (!this.Nk.UG.IB) return;
```

#### 1656. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12803` → after: `L12891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12891) · [Before (L12803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12803)

```diff
-         if (null !== ss) return void this.lq.CE.B_.set(ss, "aLightLevels", this.heldItemLightLevels());
+         if (null !== FF) return void this.Nk.UG.Jw.set(FF, "aLightLevels", this.heldItemLightLevels());
```

#### 1657. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12806-L12808` → after: `L12894-L12896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12894-L12896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12894-L12896) · [Before (L12806-L12808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12806-L12808)

```diff
-         if (this.lightTargetsForMesh !== ds && (this.lightTargetsForMesh = ds, this.aEs = [], this.lightTargetsBuilt = !1), !this.lightTargetsBuilt) {
-           const ss = (0, Es.m)(ds);
-           for (const ds of ss) ds.y_ && "aLightLevels" in ds.y_ && this.aEs.push(ds);
+         if (this.lightTargetsForMesh !== cF && (this.lightTargetsForMesh = cF, this.YrF = [], this.lightTargetsBuilt = !1), !this.lightTargetsBuilt) {
+           const FF = (0, oF.h)(cF);
+           for (const cF of FF) cF.cW && "aLightLevels" in cF.cW && this.YrF.push(cF);
```

#### 1658. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12811` → after: `L12899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12899) · [Before (L12811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12811)

```diff
-         if (0 === this.aEs.length) return;
+         if (0 === this.YrF.length) return;
```

#### 1659. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12813` → after: `L12901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12901) · [Before (L12813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12813)

```diff
-         for (const fs of this.aEs)(0, Es.r)(fs, xs)
+         for (const KF of this.YrF)(0, oF.k)(KF, IF)
```

#### 1660. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12816` → after: `L12904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12904) · [Before (L12816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12816)

```diff
-         return this.lq.uH.nJs(this.heldItemState.e_)._lightLevels
+         return this.Nk.dD.ysF(this.heldItemState.TE)._lightLevels
```

#### 1661. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12820` → after: `L12908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12908) · [Before (L12820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12820)

```diff
-   41631: (ss, ds, xs) => {
+   41367: (FF, cF, IF) => {
```

#### 1662. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12822-L12824` → after: `L12910-L12912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12910-L12912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12910-L12912) · [Before (L12822-L12824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12822-L12824)

```diff
-       e: () => Ls,
-       h: () => Vs,
-       i: () => ws,
+       d: () => YF,
+       f: () => zF,
+       j: () => QF,
```

#### 1663. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12827-L12829` → after: `L12915-L12917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12915-L12917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12915-L12917) · [Before (L12827-L12829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12827-L12829)

```diff
-     var fs = xs(40271),
-       Bs = xs(40713),
-       Gs = xs(5881);
+     var KF = IF(40068),
+       sF = IF(40494),
+       AF = IF(5801);
```

#### 1664. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12833-L12835` → after: `L12921-L12923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12921-L12923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12921-L12923) · [Before (L12833-L12835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12833-L12835)

```diff
-         position: new fs.kK,
-         rotation: new fs.kK,
-         yE: new fs.kK,
+         position: new KF.vY,
+         rotation: new KF.vY,
+         HG: new KF.vY,
```

#### 1665. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12840-L12842` → after: `L12928-L12930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12928-L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12928-L12930) · [Before (L12840-L12842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12840-L12842)

```diff
-     const Xs = new fs.kK(-.18, -.66, .48),
-       rs = new fs.kK(.4, 1.25, Math.PI + .9),
-       Es = new fs.kK(-.12, .12, .12),
+     const iF = new KF.vY(-.18, -.66, .48),
+       bF = new KF.vY(.4, 1.25, Math.PI + .9),
+       oF = new KF.vY(-.12, .12, .12),
```

#### 1666. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12848` → after: `L12936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12936) · [Before (L12848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12848)

```diff
-       return fs.Matrix.RotationYawPitchRollToRef(ss.y, ss.x, ss.z, qs), fs.Matrix.RotationYawPitchRollToRef(ds[1], ds[0], ds[2], Ns), Bs.e.matMulToRef(Ns, qs, Ks), fs.Quaternion.FromRotationMatrixToRef(Ks, xs)
+       return KF.Matrix.RotationYawPitchRollToRef(FF.y, FF.x, FF.z, rF), KF.Matrix.RotationYawPitchRollToRef(cF[1], cF[0], cF[2], GF), sF.c.matMulToRef(GF, rF, kF), KF.Quaternion.FromRotationMatrixToRef(kF, IF)
```

#### 1667. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12860` → after: `L12948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12948) · [Before (L12860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12860)

```diff
-         yE: Ys
+         HG: uF
```

#### 1668. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12862-L12864` → after: `L12950-L12952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12950-L12952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12950-L12952) · [Before (L12862-L12864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12862-L12864)

```diff
-       if (xs.usesQuaternion = !1, "Gun" === ss.type) return fs.Xk(Xs), Bs.Xk(rs), void Ys.Xk(Es);
-       const [qs, Ns, Ks] = null !== ds && void 0 !== ds ? ds : [0, 0, 0], ws = (0, Gs.b)(ss.type), Vs = ws ? 2.25 : 1.35, Fs = ws ? 0 : .08;
-       if ("TwoDTool" === ss.type || ss.holdAsAiming) fs.Bfs(qs, -.48 + Ns, .24 + Ks + Fs), Ys.Bfs(.19 * Vs, -.19 * Vs, .19 * Vs), ss.holdAsAiming ? Bs.Bfs(.4 + Math.PI, 1.25, Math.PI / 2) : Bs.Bfs(Math.PI, Math.PI / 2, .35 * Math.PI);
+       if (IF.usesQuaternion = !1, "Gun" === FF.type) return KF.vy(iF), sF.vy(bF), void uF.vy(oF);
+       const [rF, GF, kF] = null !== cF && void 0 !== cF ? cF : [0, 0, 0], QF = (0, AF.c)(FF.type), zF = QF ? 2.25 : 1.35, BF = QF ? 0 : .08;
+       if ("TwoDTool" === FF.type || FF.holdAsAiming) KF.gIF(rF, -.48 + GF, .24 + kF + BF), uF.gIF(.19 * zF, -.19 * zF, .19 * zF), FF.holdAsAiming ? sF.gIF(.4 + Math.PI, 1.25, Math.PI / 2) : sF.gIF(Math.PI, Math.PI / 2, .35 * Math.PI);
```

#### 1669. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12866` → after: `L12954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12954) · [Before (L12866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12866)

```diff
-         fs.Bfs(qs, -.72 + Ns, .18 + Ks + Fs);
+         KF.gIF(rF, -.72 + GF, .18 + kF + BF);
```

#### 1670. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12868` → after: `L12956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12956) · [Before (L12868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12868)

```diff
-         Ys.Bfs(ss, ss, ss), Bs.Bfs(ws ? 0 : Math.PI, Math.PI / 2, -Math.PI / 2)
+         uF.gIF(FF, FF, FF), sF.gIF(QF ? 0 : Math.PI, Math.PI / 2, -Math.PI / 2)
```

#### 1671. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12873` → after: `L12961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12961) · [Before (L12873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12873)

```diff
-   41626: (ss, ds, xs) => {
+   41358: (FF, cF, IF) => {
```

#### 1672. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12875` → after: `L12963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12963) · [Before (L12875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12875)

```diff
-       d: () => Ys
+       c: () => uF
```

#### 1673. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12877` → after: `L12965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12965) · [Before (L12877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12877)

```diff
-     var fs = xs(40271);
+     var KF = IF(40068);
```

#### 1674. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12879` → after: `L12967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12967) · [Before (L12879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12879)

```diff
-       Gs = new fs.kK;
+       AF = new KF.vY;
```

#### 1675. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12883` → after: `L12971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12971) · [Before (L12883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12883)

```diff
-       const Xs = ds instanceof fs.Quaternion ? ds : fs.Quaternion.RotationYawPitchRollToRef(ds.y, ds.x, ds.z, Bs);
+       const iF = cF instanceof KF.Quaternion ? cF : KF.Quaternion.RotationYawPitchRollToRef(cF.y, cF.x, cF.z, sF);
```

#### 1676. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12887` → after: `L12975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12975) · [Before (L12887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12887)

```diff
-   40256: (ss, ds, xs) => {
+   40057: (FF, cF, IF) => {
```

#### 1677. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12897-L12901` → after: `L12985-L12989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR12985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L12985-L12989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L12985-L12989) · [Before (L12897-L12901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12897-L12901)

```diff
-     var fs = xs(40264),
-       Bs = xs(2807),
-       Gs = xs(744),
-       Ys = xs(439),
-       Xs = xs(19);
+     var KF = IF(40065),
+       sF = IF(2707),
+       AF = IF(741),
+       uF = IF(432),
+       iF = IF(34);
```

#### 1678. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12916` → after: `L13004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13004) · [Before (L12916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12916)

```diff
-         if (null !== Bs.Y_)
+         if (null !== sF.Xw)
```

#### 1679. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12925` → after: `L13013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13013) · [Before (L12925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12925)

```diff
-         if (null === Bs.Y_ || null === (fs = Bs.hideOnArmourPartsEquip) || void 0 === fs || !fs.length) continue;
+         if (null === sF.Xw || null === (KF = sF.hideOnArmourPartsEquip) || void 0 === KF || !KF.length) continue;
```

#### 1680. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12927` → after: `L13015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13015) · [Before (L12927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12927)

```diff
-         ss.setVisibility(Bs.Y_, !Gs)
+         FF.setVisibility(sF.Xw, !AF)
```

#### 1681. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12930-L12936` → after: `L13018-L13024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13018-L13024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13018-L13024) · [Before (L12930-L12936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12930-L12936)

```diff
-     var Ns = xs(40699),
-       Ks = xs(456),
-       ws = xs(40346),
-       Ls = xs(40499),
-       Vs = xs(40745),
-       Fs = xs(40812),
-       is = xs(40814);
+     var GF = IF(40489),
+       kF = IF(450),
+       QF = IF(40149),
+       YF = IF(40312),
+       zF = IF(40524),
+       BF = IF(40592),
+       JF = IF(40600);
```

#### 1682. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12941` → after: `L13029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13029) · [Before (L12941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12941)

```diff
-         this.attachments = [], this.animatedAttachments = [], this.zIndexSub = void 0, this.personFullBody = !1, this.e_ = void 0
+         this.attachments = [], this.animatedAttachments = [], this.zIndexSub = void 0, this.personFullBody = !1, this.TE = void 0
```

#### 1683. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12949` → after: `L13037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13037) · [Before (L12949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12949)

```diff
-       } = fs, Xs = (0, Ls.e)(Gs, Ys);
+       } = KF, iF = (0, YF.h)(AF, uF);
```

#### 1684. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12951-L12952` → after: `L13039-L13040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13039-L13040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13039-L13040) · [Before (L12951-L12952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12951-L12952)

```diff
-       const rs = (0, ws.j)(Gs, Ys);
-       Os.has(rs) || (Os.add(rs), (0, Ls.b)(ss, Gs, Ys, {
+       const bF = (0, QF.k)(AF, uF);
+       SF.has(bF) || (SF.add(bF), (0, YF.d)(FF, AF, uF, {
```

#### 1685. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12957-L12959` → after: `L13045-L13047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13045-L13047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13045-L13047) · [Before (L12957-L12959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12957-L12959)

```diff
-           const fs = (0, Bs.e)(),
-             Gs = fs.CE.B_,
-             Ys = fs.uH.F_(fs.uH.names.meshAttachments);
+           const KF = (0, sF.h)(),
+             AF = KF.UG.Jw,
+             uF = KF.dD.qE(KF.dD.names.meshAttachments);
```

#### 1686. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12962` → after: `L13050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13050) · [Before (L12962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12962)

```diff
-             const Ys = null !== (Xs = null === (rs = fs.uH.RJs(Bs.e_)) || void 0 === rs ? void 0 : rs.Y_) && void 0 !== Xs ? Xs : null;
+             const uF = null !== (iF = null === (bF = KF.dD.YsF(sF.TE)) || void 0 === bF ? void 0 : bF.Xw) && void 0 !== iF ? iF : null;
```

#### 1687. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12964` → after: `L13052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13052) · [Before (L12964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12964)

```diff
-               for (const fs of Bs.attachments) fs.modelGlb === ds && fs.texture === xs && null === fs.Y_ && es(Bs, Ys, ss, fs);
+               for (const KF of sF.attachments) KF.modelGlb === cF && KF.texture === IF && null === KF.Xw && pF(sF, uF, FF, KF);
```

#### 1688. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12966` → after: `L13054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13054) · [Before (L12966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12966)

```diff
-             } else console.error(`Loaded ${(0,ws.j)(ds,xs)} but theres no thinObjectId ${Ys} for parent entity ${Bs.e_}`)
+             } else console.error(`Loaded ${(0,QF.k)(cF,IF)} but theres no thinObjectId ${uF} for parent entity ${sF.TE}`)
```

#### 1689. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12970` → after: `L13058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13058) · [Before (L12970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12970)

```diff
-         console.error(`Failed to load ${Gs}:`, ss.stack)
+         console.error(`Failed to load ${AF}:`, FF.stack)
```

#### 1690. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12976-L12978` → after: `L13064-L13066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13064-L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13064-L13066) · [Before (L12976-L12978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12976-L12978)

```diff
-       const Xs = (0, Bs.e)(),
-         rs = Xs.CE.B_,
-         Es = `${(0,ws.j)(fs.modelGlb,fs.texture)}|${fs.modelNode}`;
+       const iF = (0, sF.h)(),
+         bF = iF.UG.Jw,
+         oF = `${(0,QF.k)(KF.modelGlb,KF.texture)}|${KF.modelNode}`;
```

#### 1691. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12981` → after: `L13069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13069) · [Before (L12981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12981)

```diff
-         if (!ss) return void console.error(`Node ${fs.modelNode} not found in container ${fs.modelGlb}`);
+         if (!FF) return void console.error(`Node ${KF.modelNode} not found in container ${KF.modelGlb}`);
```

#### 1692. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12992-L12993` → after: `L13080-L13081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13080-L13081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13080-L13081) · [Before (L12992-L12993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L12992-L12993)

```diff
-         }), void 0 !== fs.animation && (0, ws.r)(xs), rs.setPickableForType(Es, !0);
-         for (const ds of [ss, ...ss.getChildMeshes()]) ds.material && Xs.CE.L_(ds)
+         }), void 0 !== KF.animation && (0, QF.v)(IF), bF.setPickableForType(oF, !0);
+         for (const cF of [FF, ...FF.getChildMeshes()]) cF.material && iF.UG.pE(cF)
```

#### 1693. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13000-L13002` → after: `L13088-L13090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13088-L13090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13088-L13090) · [Before (L13000-L13002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13000-L13002)

```diff
-       const us = Xs.sV[Xs.I5][Os];
-       if (rs.setRenderingGroupId(qs, null !== (Gs = null === us || void 0 === us ? void 0 : us.zIndex) && void 0 !== Gs ? Gs : 0), null !== us && void 0 !== us && us.overlayColour) {
-         const [ss, ds, xs] = (0, Ks.ab)(us.overlayColour);
+       const tF = iF.cJ[iF.lN][SF];
+       if (bF.setRenderingGroupId(rF, null !== (AF = null === tF || void 0 === tF ? void 0 : tF.zIndex) && void 0 !== AF ? AF : 0), null !== tF && void 0 !== tF && tF.overlayColour) {
+         const [FF, cF, IF] = (0, kF.X)(tF.overlayColour);
```

#### 1694. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13005-L13006` → after: `L13093-L13094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13093-L13094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13093-L13094) · [Before (L13005-L13006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13005-L13006)

```diff
-       const gs = Xs.uH.nJs(Os);
-       if (rs.set(qs, "aLightLevels", null !== (Ys = null === gs || void 0 === gs ? void 0 : gs._lightLevels) && void 0 !== Ys ? Ys : Ns.e), fs.overlayColour) {
+       const RF = iF.dD.ysF(SF);
+       if (bF.set(rF, "aLightLevels", null !== (uF = null === RF || void 0 === RF ? void 0 : RF._lightLevels) && void 0 !== uF ? uF : GF.d), KF.overlayColour) {
```

#### 1695. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13010` → after: `L13098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13098) · [Before (L13010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13010)

```diff
-       if (fs.Y_ = qs, void 0 !== fs.animation) {
+       if (KF.Xw = rF, void 0 !== KF.animation) {
```

#### 1696. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13012` → after: `L13100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13100) · [Before (L13012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13012)

```diff
-         void 0 === ds && (ds = Vs.b.fromRests(rs, Es, fs.animation, (0, Vs.h)(rs, qs)), ps.set(Es, ds)), fs.clipPose = ds, null !== ds && ss.animatedAttachments.push(fs)
+         void 0 === cF && (cF = zF.d.fromRests(bF, oF, KF.animation, (0, zF.n)(bF, rF)), VF.set(oF, cF)), KF.clipPose = cF, null !== cF && FF.animatedAttachments.push(KF)
```

#### 1697. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13017` → after: `L13105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13105) · [Before (L13017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13017)

```diff
-       const fs = ss.uH.getState(ds, ss.uH.names.meshAttachments);
+       const KF = FF.dD.getState(cF, FF.dD.names.meshAttachments);
```

#### 1698. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13019` → after: `L13107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13107) · [Before (L13019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13019)

```diff
-         for (const Bs of fs.attachments) null !== Bs.Y_ && ss.CE.B_.setPickable(Bs.Y_, xs)
+         for (const sF of KF.attachments) null !== sF.Xw && FF.UG.Jw.setPickable(sF.Xw, IF)
```

#### 1699. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13027-L13029` → after: `L13115-L13117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13115-L13117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13115-L13117) · [Before (L13027-L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13027-L13029)

```diff
-         pH: function(ds, xs) {
-           xs.zIndexSub = Xs.k.subscribe(`otherEntitySettingsClientifiedEId|${ds}|zIndex`, (ds => {
-             for (const fs of xs.attachments) null !== fs.Y_ && ss.CE.B_.setRenderingGroupId(fs.Y_, ds)
+         PD: function(cF, IF) {
+           IF.zIndexSub = iF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|zIndex`, (cF => {
+             for (const KF of IF.attachments) null !== KF.Xw && FF.UG.Jw.setRenderingGroupId(KF.Xw, cF)
```

#### 1700. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13032` → after: `L13120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13120) · [Before (L13032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13032)

```diff
-         rD: function(ds, xs) {
+         jU: function(cF, IF) {
```

#### 1701. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13034` → after: `L13122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13122) · [Before (L13034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13034)

```diff
-           const fs = ss.CE.B_;
+           const KF = FF.UG.Jw;
```

#### 1702. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13036-L13037` → after: `L13124-L13125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13124-L13125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13124-L13125) · [Before (L13036-L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13036-L13037)

```diff
-             if (null !== ss.Y_ && fs.has(ss.Y_)) try {
-               fs.delete(ss.Y_)
+             if (null !== FF.Xw && KF.has(FF.Xw)) try {
+               KF.delete(FF.Xw)
```

#### 1703. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13039` → after: `L13127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13127) · [Before (L13039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13039)

```diff
-               console.error(`Failed to cleanup attachment ${ss.Y_} of entity ${ds}:`, Bs.stack)
+               console.error(`Failed to cleanup attachment ${FF.Xw} of entity ${cF}:`, sF.stack)
```

#### 1704. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13043` → after: `L13131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13131) · [Before (L13043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13043)

```diff
-         UH: function(ds, xs) {
+         lD: function(cF, IF) {
```

#### 1705. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13047-L13048` → after: `L13135-L13136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13135-L13136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13135-L13136) · [Before (L13047-L13048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13047-L13048)

```diff
-             const ds = null !== (Bs = null === (Gs = ss.uH.RJs(Ys.e_)) || void 0 === Gs ? void 0 : Gs.Y_) && void 0 !== Bs ? Bs : null;
-             null === ds || (0, fs.pausesOutOfView)(ss, Ys.e_, ds) || Ws(ss, Ys)
+             const cF = null !== (sF = null === (AF = FF.dD.YsF(uF.TE)) || void 0 === AF ? void 0 : AF.Xw) && void 0 !== sF ? sF : null;
+             null === cF || (0, KF.pausesOutOfView)(FF, uF.TE, cF) || DF(FF, uF)
```

#### 1706. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13055` → after: `L13143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13143) · [Before (L13055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13055)

```diff
-       const xs = ss.uH.getState(ds, ss.uH.names.meshAttachments);
+       const IF = FF.dD.getState(cF, FF.dD.names.meshAttachments);
```

#### 1707. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13060-L13062` → after: `L13148-L13150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13148-L13150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13148-L13150) · [Before (L13060-L13062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13060-L13062)

```diff
-       const xs = ss.CE.B_,
-         fs = ss.Zk / 1e3;
-       for (const Bs of ds.animatedAttachments) Bs.clipPose.write(xs, Bs.Y_, fs)
+       const IF = FF.UG.Jw,
+         KF = FF.UH / 1e3;
+       for (const sF of cF.animatedAttachments) sF.clipPose.write(IF, sF.Xw, KF)
```

#### 1708. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13066` → after: `L13154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13154) · [Before (L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13066)

```diff
-       const fs = ss.uH.getState(ds, ss.uH.names.meshAttachments);
+       const KF = FF.dD.getState(cF, FF.dD.names.meshAttachments);
```

#### 1709. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13069` → after: `L13157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13157) · [Before (L13069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13069)

```diff
-           if (Bs.Y_ === xs) return !0;
+           if (sF.Xw === IF) return !0;
```

#### 1710. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13075` → after: `L13163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13163) · [Before (L13075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13075)

```diff
-       return Us(ss, ds, null !== (fs = xs.attachments) && void 0 !== fs ? fs : [])
+       return aF(FF, cF, null !== (KF = IF.attachments) && void 0 !== KF ? KF : [])
```

#### 1711. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13084-L13087` → after: `L13172-L13175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13172-L13175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13172-L13175) · [Before (L13084-L13087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13084-L13087)

```diff
-       if ((0, Gs.P)(ss)) return console.error("Cannot update mesh attachments for invalid eId", ss), fs;
-       const Xs = (0, Bs.e)(),
-         rs = Xs.uH.RJs(ss);
-       if (!rs) return console.error(`Cannot update mesh attachments for entity ${ss} as it has no mesh`), fs;
+       if ((0, AF.y)(FF)) return console.error("Cannot update mesh attachments for invalid eId", FF), KF;
+       const iF = (0, sF.h)(),
+         bF = iF.dD.YsF(FF);
+       if (!bF) return console.error(`Cannot update mesh attachments for entity ${FF} as it has no mesh`), KF;
```

#### 1712. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13089` → after: `L13177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13177) · [Before (L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13089)

```diff
-         Y_: Es
+         Xw: oF
```

#### 1713. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13091-L13093` → after: `L13179-L13181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13179-L13181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13179-L13181) · [Before (L13091-L13093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13091-L13093)

```diff
-       if (null === Es) return console.error(`Cannot update mesh attachments for entity ${ss} as it has no thinObjectId`), fs;
-       const Ns = Xs.uH.getState(ss, Xs.uH.names.meshAttachments);
-       if (!Ns) return console.error(`Cannot update mesh attachments for entity ${ss} as it has no meshAttachments component`), fs;
+       if (null === oF) return console.error(`Cannot update mesh attachments for entity ${FF} as it has no thinObjectId`), KF;
+       const GF = iF.dD.getState(FF, iF.dD.names.meshAttachments);
+       if (!GF) return console.error(`Cannot update mesh attachments for entity ${FF} as it has no meshAttachments component`), KF;
```

#### 1714. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13101` → after: `L13189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13189) · [Before (L13101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13101)

```diff
-               fs.owners.push(xs), ys(ss, fs.Y_, Ys.overlayColour), Bs = !0;
+               KF.owners.push(IF), PF(FF, KF.Xw, uF.overlayColour), sF = !0;
```

#### 1715. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13107` → after: `L13195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13195) · [Before (L13107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13107)

```diff
-             Y_: null,
+             Xw: null,
```

#### 1716. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13112` → after: `L13200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13200) · [Before (L13112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13112)

```diff
-         return qs(ss.CE.B_, fs, ds.attachments), Gs
+         return rF(FF.UG.Jw, KF, cF.attachments), AF
```

#### 1717. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13114` → after: `L13202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13202) · [Before (L13114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13114)

```diff
-       const Ks = Xs.CE.B_;
+       const kF = iF.UG.Jw;
```

#### 1718. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13117` → after: `L13205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13205) · [Before (L13117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13117)

```diff
-         0 === ss.owners.length && (null !== ss.Y_ && Ks.delete(ss.Y_), (0, Ys.ib)(Ns.attachments, ss), null !== ss.clipPose && (0, Ys.ib)(Ns.animatedAttachments, ss), Bs--)
+         0 === FF.owners.length && (null !== FF.Xw && kF.delete(FF.Xw), (0, uF.ib)(GF.attachments, FF), null !== FF.clipPose && (0, uF.ib)(GF.animatedAttachments, FF), sF--)
```

#### 1719. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13124-L13125` → after: `L13212-L13213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13212-L13213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13212-L13213) · [Before (L13124-L13125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13124-L13125)

```diff
-       const xs = (0, Bs.e)(),
-         fs = xs.uH.getState(ss, xs.uH.names.meshAttachments);
+       const IF = (0, sF.h)(),
+         KF = IF.dD.getState(FF, IF.dD.names.meshAttachments);
```

#### 1720. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13127-L13128` → after: `L13215-L13216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13215-L13216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13215-L13216) · [Before (L13127-L13128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13127-L13128)

```diff
-       const Ys = null === (ds = xs.uH.RJs(ss)) || void 0 === ds ? void 0 : ds.Y_;
-       (0, Gs.P)(Ys) || qs(xs.CE.B_, Ys, fs.attachments)
+       const uF = null === (cF = IF.dD.YsF(FF)) || void 0 === cF ? void 0 : cF.Xw;
+       (0, AF.y)(uF) || rF(IF.UG.Jw, uF, KF.attachments)
```

#### 1721. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13133` → after: `L13221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13221) · [Before (L13133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13133)

```diff
-       const fs = ss.CE.B_;
+       const KF = FF.UG.Jw;
```

#### 1722. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13140` → after: `L13228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13228) · [Before (L13140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13140)

```diff
-   40847: (ss, ds, xs) => {
+   40623: (FF, cF, IF) => {
```

#### 1723. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13148-L13153` → after: `L13236-L13241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13236-L13241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13236-L13241) · [Before (L13148-L13153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13148-L13153)

```diff
-     var fs = xs(2807),
-       Bs = xs(2304),
-       Gs = xs(456),
-       Ys = xs(40864),
-       Xs = xs(40862),
-       rs = xs(467),
+     var KF = IF(2707),
+       sF = IF(2240),
+       AF = IF(450),
+       uF = IF(40638),
+       iF = IF(40631),
+       bF = IF(462),
```

#### 1724. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13155-L13157` → after: `L13243-L13245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13243-L13245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13243-L13245) · [Before (L13155-L13157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13155-L13157)

```diff
-       qs = xs(40821),
-       Ns = xs(40264),
-       Ks = xs(40855);
+       rF = IF(40602),
+       GF = IF(40065),
+       kF = IF(40627);
```

#### 1725. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13161` → after: `L13249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13249) · [Before (L13161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13161)

```diff
-         this.isServerControlled = !1, this.defaultRotationsPerSecond = 5, this.childrenNodeParams = [], this.playerControlledRotationSoftTolerance = null, this.playerControlledRotationHardTolerance = null, this.modelYRotationOffset = 0, this.renderRotation = null, this.serverSetR … [truncated]
+         this.isServerControlled = !1, this.defaultRotationsPerSecond = 5, this.childrenNodeParams = [], this.playerControlledRotationSoftTolerance = null, this.playerControlledRotationHardTolerance = null, this.modelYRotationOffset = 0, this.renderRotation = null, this.serverSetR … [truncated]
```

#### 1726. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13170` → after: `L13258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13258) · [Before (L13170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13170)

```diff
-         pH: function(ss, ds) {
+         PD: function(FF, cF) {
```

#### 1727. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13178-L13179` → after: `L13266-L13267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13266-L13267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13266-L13267) · [Before (L13178-L13179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13178-L13179)

```diff
-         rD: null,
-         UH: function(ds, xs) {
+         jU: null,
+         lD: function(cF, IF) {
```

#### 1728. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13183` → after: `L13271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13271) · [Before (L13183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13183)

```diff
-             const xs = ss.uH.RJs(Gs.e_);
+             const IF = FF.dD.YsF(AF.TE);
```

#### 1729. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13185` → after: `L13273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13273) · [Before (L13185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13185)

```diff
-               Gs.AE = !1;
+               AF.hG = !1;
```

#### 1730. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13189` → after: `L13277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13277) · [Before (L13189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13189)

```diff
-               zBs: Ys
+               PAF: uF
```

#### 1731. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13191-L13192` → after: `L13279-L13280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13279-L13280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13279-L13280) · [Before (L13191-L13192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13191-L13192)

```diff
-             if (!(null !== (fs = null === Ys || void 0 === Ys ? void 0 : Ys.aBs) && void 0 !== fs ? fs : null === (Bs = xs.mesh) || void 0 === Bs ? void 0 : Bs.isEnabled())) {
-               Gs.AE = !1;
+             if (!(null !== (KF = null === uF || void 0 === uF ? void 0 : uF.TAF) && void 0 !== KF ? KF : null === (sF = IF.mesh) || void 0 === sF ? void 0 : sF.isEnabled())) {
+               AF.hG = !1;
```

#### 1732. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13196` → after: `L13284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13284) · [Before (L13196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13196)

```diff
-               Y_: Xs
+               Xw: iF
```

#### 1733. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13198` → after: `L13286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13286) · [Before (L13198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13198)

```diff
-             Ys ? Gs._thinObjectId !== Xs && us(Gs, Xs) : Gs._rootMesh !== xs.mesh && gs(Gs, xs.mesh), Ys && (0, Ns.pausesOutOfView)(ss, Gs.e_, Xs) ? Gs.AE = !0 : ps(ss, Gs)
+             uF ? AF._thinObjectId !== iF && tF(AF, iF) : AF._rootMesh !== IF.mesh && RF(AF, IF.mesh), uF && (0, GF.pausesOutOfView)(FF, AF.TE, iF) ? AF.hG = !0 : VF(FF, AF)
```

#### 1734. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13205` → after: `L13293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13293) · [Before (L13205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13205)

```diff
-       ds.AE && null !== ds._thinObjectId && ss.CE.B_.has(ds._thinObjectId) && ps(ss, ds)
+       cF.hG && null !== cF._thinObjectId && FF.UG.Jw.has(cF._thinObjectId) && VF(FF, cF)
```

#### 1735. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13209` → after: `L13297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13297) · [Before (L13209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13209)

```diff
-       const xs = ds.isServerControlled ? ds.serverSetRotation[1] : ss.uH.vJs(ds.e_).heading;
+       const IF = cF.isServerControlled ? cF.serverSetRotation[1] : FF.dD.tsF(cF.TE).heading;
```

#### 1736. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13214` → after: `L13302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13302) · [Before (L13214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13214)

```diff
-       const xs = ss.uH.getState(ds, "meshRotation");
+       const IF = FF.dD.getState(cF, "meshRotation");
```

#### 1737. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13220-L13226` → after: `L13308-L13314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13308-L13314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13308-L13314) · [Before (L13220-L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13220-L13226)

```diff
-       ds.AE = !1;
-       const is = ss.uH.qJs(ss.I5),
-         Os = ss.uH.wBs(ds.e_),
-         ps = ds.e_ === ss.I5,
-         us = (0, Ks.b)(ss, ds.e_, Os),
-         gs = ss.uH.vJs(ss.I5),
-         es = ss.uH.vJs(ds.e_),
+       cF.hG = !1;
+       const JF = FF.dD.csF(FF.lN),
+         SF = FF.dD.sAF(cF.TE),
+         VF = cF.TE === FF.lN,
+         tF = (0, kF.d)(FF, cF.TE, SF),
+         RF = FF.dD.tsF(FF.lN),
+         pF = FF.dD.tsF(cF.TE),
```

#### 1738. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13229-L13230` → after: `L13317-L13318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13317-L13318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13317-L13318) · [Before (L13229-L13230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13229-L13230)

```diff
-         const xs = ss.bloxd.getResolvedPhysicsSettings(ss.I5, is.physicsState);
-         null === xs.fixedHeading && xs.steering && is._steeringActiveLastTick ? bs[1] = (0, Xs.k)(ss, is) : bs[1] = (0, Ys.r)(xs, is.steeringHeading, ds.baseRenderRotation[1] + qs.b.getPlayerFacingHeading(ss))
+         const IF = FF.bloxd.getResolvedPhysicsSettings(FF.lN, JF.physicsState);
+         null === IF.fixedHeading && IF.steering && JF._steeringActiveLastTick ? eF[1] = (0, iF.h)(FF, JF) : eF[1] = (0, uF.p)(IF, JF.steeringHeading, cF.baseRenderRotation[1] + rF.e.getPlayerFacingHeading(FF))
```

#### 1739. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13233-L13235` → after: `L13321-L13323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13321-L13323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13321-L13323) · [Before (L13233-L13235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13233-L13235)

```diff
-         if ((null === Os || void 0 === Os ? void 0 : Os.LBs) && ss.bloxd.getRiddenVehicleEId(Os.SK) === ds.e_ && null === ss.bloxd.getLifeformType(ds.e_)) {
-           const ss = Bs.e.lerpWeight(ws * ds._accumulatedDt);
-           bs[1] = ds.renderRotation[1] + Gs.e.computeShortestRotation(ds.renderRotation[1], bs[1]) * ss
+         if ((null === SF || void 0 === SF ? void 0 : SF.AAF) && FF.bloxd.getRiddenVehicleEId(SF.qY) === cF.TE && null === FF.bloxd.getLifeformType(cF.TE)) {
+           const FF = sF.b.lerpWeight(QF * cF._accumulatedDt);
+           eF[1] = cF.renderRotation[1] + AF.d.computeShortestRotation(cF.renderRotation[1], eF[1]) * FF
```

#### 1740. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13238-L13239` → after: `L13326-L13327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13326-L13327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13326-L13327) · [Before (L13238-L13239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13238-L13239)

```diff
-       const Ws = us ? null !== (xs = null === gs || void 0 === gs ? void 0 : gs.speed) && void 0 !== xs ? xs : 0 : null !== (fs = null === es || void 0 === es ? void 0 : es.speed) && void 0 !== fs ? fs : 0,
-         cs = null !== (rs = null === es || void 0 === es ? void 0 : es.pose) && void 0 !== rs ? rs : "standing",
+       const DF = tF ? null !== (IF = null === RF || void 0 === RF ? void 0 : RF.speed) && void 0 !== IF ? IF : 0 : null !== (KF = null === pF || void 0 === pF ? void 0 : pF.speed) && void 0 !== KF ? KF : 0,
+         LF = null !== (bF = null === pF || void 0 === pF ? void 0 : pF.pose) && void 0 !== bF ? bF : "standing",
```

#### 1741. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13244-L13245` → after: `L13332-L13333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13332-L13333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13332-L13333) · [Before (L13244-L13245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13244-L13245)

```diff
-         ys = !(us && !ps) && !0 === (null === (Ns = ss.sV) || void 0 === Ns || null === (Ls = Ns[ss.I5]) || void 0 === Ls || null === (Vs = Ls[ds.e_]) || void 0 === Vs ? void 0 : Vs.lockHeadToBody),
-         Zs = null !== (Fs = ss.uH.getState(ds.e_, "animator")) && void 0 !== Fs ? Fs : null;
+         PF = !(tF && !VF) && !0 === (null === (GF = FF.cJ) || void 0 === GF || null === (YF = GF[FF.lN]) || void 0 === YF || null === (zF = YF[cF.TE]) || void 0 === zF ? void 0 : zF.lockHeadToBody),
+         TF = null !== (BF = FF.dD.getState(cF.TE, "animator")) && void 0 !== BF ? BF : null;
```

#### 1742. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13254` → after: `L13342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13342) · [Before (L13254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13254)

```diff
-       const Gs = (0, fs.e)().CE.B_.getNodeNames(ds),
+       const AF = (0, KF.h)().UG.Jw.getNodeNames(cF),
```

#### 1743. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13298` → after: `L13386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13386) · [Before (L13298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13298)

```diff
-       let bs = Ks ? 0 : null !== rs && void 0 !== rs ? rs : 0,
+       let eF = kF ? 0 : null !== bF && void 0 !== bF ? bF : 0,
```

#### 1744. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13306` → after: `L13394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13394) · [Before (L13306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13306)

```diff
-           vs = Math.max(vs, null !== (Us = Vs[fs].rotationsPerSecond) && void 0 !== Us ? Us : Fs)
+           xF = Math.max(xF, null !== (aF = zF[KF].rotationsPerSecond) && void 0 !== aF ? aF : BF)
```

#### 1745. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13312-L13313` → after: `L13400-L13401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13400-L13401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13400-L13401) · [Before (L13312-L13313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13312-L13313)

```diff
-           xs = Ks ? 0 : null !== rs && void 0 !== rs ? rs : ss.softTolerance,
-           Ys = Ks ? null : null !== qs && void 0 !== qs ? qs : ss.hardTolerance,
+           IF = kF ? 0 : null !== bF && void 0 !== bF ? bF : FF.softTolerance,
+           uF = kF ? null : null !== rF && void 0 !== rF ? rF : FF.hardTolerance,
```

#### 1746. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13317` → after: `L13405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13405) · [Before (L13317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13317)

```diff
-         const Ns = Ks ? vs : null !== (Ts = ss.rotationsPerSecond) && void 0 !== Ts ? Ts : Fs,
+         const GF = kF ? xF : null !== (qF = FF.rotationsPerSecond) && void 0 !== qF ? qF : BF,
```

#### 1747. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13322-L13323` → after: `L13410-L13411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13410-L13411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13410-L13411) · [Before (L13322-L13323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13322-L13323)

```diff
-             xs = Gs.e.computeShortestRotation(Ss[fs], Xs[fs]);
-           xs < -bs ? Xs[fs] = Ss[fs] - bs : xs > bs && (Xs[fs] = Ss[fs] + bs);
+             IF = AF.d.computeShortestRotation(MF[KF], iF[KF]);
+           IF < -eF ? iF[KF] = MF[KF] - eF : IF > eF && (iF[KF] = MF[KF] + eF);
```

#### 1748. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13326` → after: `L13414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13414) · [Before (L13326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13326)

```diff
-             const ss = Gs.e.computeShortestRotation(Ss[fs], Es[fs]),
+             const FF = AF.d.computeShortestRotation(MF[KF], oF[KF]),
```

#### 1749. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13330` → after: `L13418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13418) · [Before (L13330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13330)

```diff
-           Bs || (Es[fs] = Gs.e.applyRotation(Es[fs], Xs[fs], ws)), Xs[fs] === ss && Es[fs] === ds || (Rs = !0)
+           sF || (oF[KF] = AF.d.applyRotation(oF[KF], iF[KF], QF)), iF[KF] === FF && oF[KF] === cF || (fF = !0)
```

#### 1750. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13335` → after: `L13423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13423) · [Before (L13335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13335)

```diff
-       const ys = (0, fs.e)().CE.B_,
+       const PF = (0, KF.h)().UG.Jw,
```

#### 1751. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13344` → after: `L13432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13432) · [Before (L13344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13344)

```diff
-         const Bs = Gs.e.computeShortestRotation(xs[1], Ss[1]);
+         const sF = AF.d.computeShortestRotation(IF[1], MF[1]);
```

#### 1752. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13356` → after: `L13444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13444) · [Before (L13356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13356)

```diff
-   40880: (ss, ds, xs) => {
+   40659: (FF, cF, IF) => {
```

#### 1753. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13361-L13364` → after: `L13449-L13452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13449-L13452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13449-L13452) · [Before (L13361-L13364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13361-L13364)

```diff
-     var fs = xs(40904),
-       Bs = xs(856),
-       Gs = xs(8215),
-       Ys = xs(467),
+     var KF = IF(40672),
+       sF = IF(879),
+       AF = IF(8275),
+       uF = IF(462),
```

#### 1754. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13366-L13372` → after: `L13454-L13460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13454-L13460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13454-L13460) · [Before (L13366-L13372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13366-L13372)

```diff
-       rs = xs(40886),
-       Es = xs(11351),
-       qs = xs(40864),
-       Ns = xs(40871),
-       Ks = xs(40875);
-     var ws = xs(2304),
-       Ls = xs(456);
+       bF = IF(40662),
+       oF = IF(11284),
+       rF = IF(40638),
+       GF = IF(40643),
+       kF = IF(40652);
+     var QF = IF(2240),
+       YF = IF(450);
```

#### 1755. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13377` → after: `L13465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13465) · [Before (L13377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13377)

```diff
-     const us = [0, 1, 8, 255, "length", "d", "e", 116, 110, 4, "undefined", void 0, 145, 181, "b", 63, 6, "fromCodePoint", 7, 12, "push", 195, 54, 3, "h", "c", 216, 9, "g", 91, "f", 8191, 88, 13, 14, 33554432, 2, 67108864, 203, "i", 221, 175, 245, "a", 226, 5, 103, 77, 184, 232,  … [truncated]
+     const tF = ["b", 0, 1, "h", "c", "a", 9, 7, "e", "f", 4, 8, 255, "length", 219, "undefined", void 0, 25, 187, 63, 6, "fromCodePoint", 12, "push", 174, 92, 181, 91, 184, 8191, 88, 13, 14, "d", 54, "g", 5, 3, 142, 1023, 90, 65536, 10, 55296, 56320, 223, 2, 128, 31, 15, 18, 161, … [truncated]
```

#### 1756. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13380-L13385` → after: `L13468-L13471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13468-L13471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13468-L13471) · [Before (L13380-L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13380-L13385)

```diff
-       return ss[us[4]] = us[1], typeof Os[ss[us[0]]] === us[10] ? Os[ss[us[0]]] = function(ss) {
-         var ds, xs, fs, Bs, Gs, Ys, Xs;
-         for (bs(ds = "" + (ss || ""), xs = ds.length, fs = [], Bs = us[0], Gs = us[0], Ys = -us[1]), Xs = us[0]; Xs < xs; Xs++) {
-           var rs = '>THlLohdsktABbcIOJmfjSNPXEqWFVCKapUrMQDZGgY}uxiR@{(5ne8%!<4*+~z_&2^#=:"67],|[v?`9./)1y30;$w'.indexOf(ds[Xs]);
-           if (rs !== -us[1])
-             if (Ys < us[0]) Ys = rs;
+       return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = function(...FF) {
+         for (MF(FF[tF[13]] = tF[2], FF[tF[5]] = ')Wk,&H1@}ZR(^gPz]Ubpm_hXa8nDVs2eJN0vuS:7|CFwL>r93x6/$"K5<`Oq+l#d4cyA~.GoIiEMQ?*YBT=[{t;%!fj', FF[tF[0]] = "" + (FF[tF[1]] || ""), FF[tF[4]] = FF[tF[0]].length, FF[tF[10]] = [], FF[tF[8]] = tF[1], FF[tF[9]] = tF[1], FF[tF[7]] = -tF[ … [truncated]
+           if (FF[tF[6]] = FF[tF[5]].indexOf(FF[tF[0]][FF[tF[3]]]), FF[tF[6]] !== -tF[2])
+             if (FF[tF[7]] < tF[1]) FF[tF[7]] = FF[tF[6]];
```

#### 1757. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13387` → after: `L13473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13473) · [Before (L13387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13387)

```diff
-               bs(Ys += rs * us[29], Bs |= Ys << Gs, Gs += (Ys & us[31]) > us[32] ? us[33] : us[34]);
+               MF(FF[tF[7]] += FF[tF[6]] * tF[27], FF[tF[8]] |= FF[tF[7]] << FF[tF[9]], FF[tF[9]] += (FF[tF[7]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
```

#### 1758. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13389-L13399` → after: `L13475-L13479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13475-L13479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13475-L13479) · [Before (L13389-L13399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13389-L13399)

```diff
-                 bs(fs.push(Bs & us[3]), Bs >>= us[2], Gs -= us[2])
-               } while (Gs > us[18]);
-               Ys = -us[1]
-             }
-         }
-         return Ys > -us[1] && fs.push((Bs | Ys << Gs) & us[3]), es(fs)
-       }(ps[ss[us[0]]]) : Os[ss[us[0]]]
-     }
- 
-     function es(...ss) {
-       return ss[us[4]] = us[1], typeof ls !== us[10] && ls ? (new ls).decode(new os(ss[us[0]])) : typeof ms !== us[10] && ms ? ms.from(ss[us[0]]).toString("utf-8") : ks(ss[us[0]])
+                 MF(FF[tF[10]].push(FF[tF[8]] & tF[12]), FF[tF[8]] >>= tF[11], FF[tF[9]] -= tF[11])
+               } while (FF[tF[9]] > tF[7]);
+               FF[tF[7]] = -tF[2]
+             } return FF[tF[7]] > -tF[2] && FF[tF[10]].push((FF[tF[8]] | FF[tF[7]] << FF[tF[9]]) & tF[12]), pF(FF[tF[10]])
+       }(VF[FF[tF[1]]]) : SF[FF[tF[1]]]
```

#### 1759. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13403-L13416` → after: `L13483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR13483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L13483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L13483) · [Before (L13403-L13416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L13403-L13416)

```diff
-       if (ss[us[4]] = us[23], ss[us[0]] === function(...ss) {
-           return ss[us[4]] = us[1], typeof Os[ss[us[0]]] === us[10] ? Os[ss[us[0]]] = function(...ss) {
-             for (bs(ss[us[4]] = us[1], ss[-us[26]] = '_3#9AdvFPK>bp4z.Q8W]HN"s1@Oc(`,hU*/u{~tS0o|)k2TMw=DJ:Rm+xI6Ln<V?%lfgY[Gj;aB7$qCZEiX^yer}5&!', ss[-us[8]] = "" + (ss[us[0]] || ""), ss[us[25]] = ss[-us[8]].length, ss[us[9]] = [], ss[us[6]] = us[0], ss[us[30]] = us[0], ss[us[28 … [truncated]
-               if (ss[us[27]] = ss[-us[26]].indexOf(ss[-us[8]][ss[us[24]]]), ss[us[27]] !== -us[1])
-                 if (ss[us[28]] < us[0]) ss[us[28]] = ss[us[27]];
-                 else {
-                   bs(ss[us[28]] += ss[us[27]] * us[29], ss[us[6]] |= ss[us[28]] << ss[us[30]], ss[us[30]] += (ss[us[28]] & us[31]) > us[32] ? us[33] : us[34]);
-                   do {
-                     bs(ss[us[9]].push(ss[us[6]] & us[3]), ss[us[6]] >>= us[2], ss[us[30]] -= us[2])
-                   } while (ss[us[30]] > us[18]);
-                   ss[us[28]] = -us[1]
-                 } return ss[us[28]] > -us[1] && ss[us[9]].push((ss[us[6]] | ss[us[28]] << ss[us[30]]) & us[3]), es(ss[us[9]])
-           }(ps[ss[us[0]]]) : Os[ss[us[0]]]
-         }(us[89]) + us[85]) return ss[us[1]] + ss[us[36]]
+       return FF[tF[13]] = tF[2], typeof lF !== tF[15] && lF ? (new lF).decode(new HF(FF[tF[1]])) : typeof OF !== tF[15] && OF ? OF.from(FF[tF[1]]).toString("utf-8") : mF(FF[tF[1]])
```
