# Changed — Bundle Modifications Report (Part 103 / 155)

- **Updated at**: `2026-11-29T03:52 JST`
- **Part**: `103 / 155` (**424** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 102](part-102.md) · [Part 104 →](part-104.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/90.js` (2ftl9.b431fc5e → 75ii39.2d2d305d · continued)

- **File**: `bundles/bloxd.io/chunks/js/90.js` (4844 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20)

#### 4304. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34046` → after: `L34482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34482) · [Before (L34046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34046)

```diff
-         this.playerInventory.loadFromString(qt), this.Db ? this.Db.loadFromString(tt) : this.chestOpened(tt, jt, bt, null, dt)
+         this.playerInventory.loadFromString(sJ), this.oZ ? this.oZ.loadFromString(JJ) : this.chestOpened(JJ, ZJ, cJ, null, eJ)
```

#### 4305. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34049` → after: `L34485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34485) · [Before (L34049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34049)

```diff
-         return !(tt >= this.playerInventory.numSlots && !this.Db && !this.inCreative) && (tt < this.playerInventory.numSlots ? this.playerInventory.removeItem(tt, jt) : this.Db ? this.Db.removeItem(tt - this.playerInventory.numSlots, jt) : (console.assert(this.inCreative, "Must b … [truncated]
+         return !(JJ >= this.playerInventory.numSlots && !this.oZ && !this.inCreative) && (JJ < this.playerInventory.numSlots ? this.playerInventory.removeItem(JJ, ZJ) : this.oZ ? this.oZ.removeItem(JJ - this.playerInventory.numSlots, ZJ) : (console.assert(this.inCreative, "Must b … [truncated]
```

#### 4306. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34052` → after: `L34488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34488) · [Before (L34052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34052)

```diff
-         if (!this.Db && !this.inCreative && (tt >= this.playerInventory.numSlots || jt >= this.playerInventory.numSlots)) return !1;
+         if (!this.oZ && !this.inCreative && (JJ >= this.playerInventory.numSlots || ZJ >= this.playerInventory.numSlots)) return !1;
```

#### 4307. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34057` → after: `L34493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34493) · [Before (L34057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34057)

```diff
-         if (Dt && dt && (0, Ct.Gb)(dt.name) !== Dt || Wt && Kt && (0, Ct.Gb)(Kt.name) !== Wt) return !1;
+         if (PJ && eJ && (0, FJ.Lb)(eJ.name) !== PJ || WJ && nJ && (0, FJ.Lb)(nJ.name) !== WJ) return !1;
```

#### 4308. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34059-L34060` → after: `L34495-L34496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34495-L34496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34495-L34496) · [Before (L34059-L34060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34059-L34060)

```diff
-           if ("Name Tag" === dt.name && dt.attributes.customAttributes.text && null === Kt.amount && !qt.e.nonRenameableItems.includes(Kt.name)) return this.BV.bloxd.renameItem(Kt, dt, bt), this.setItemAtIdx(tt, Kt), this.removeItem(jt, 1), this.update(), !0;
-           if ("Name Tag" === Kt.name && Kt.attributes.customAttributes.text && null === dt.amount && !qt.e.nonRenameableItems.includes(dt.name)) return this.BV.bloxd.renameItem(dt, Kt, bt), this.setItemAtIdx(jt, dt), this.removeItem(tt, 1), this.update(), !0
+           if ("Name Tag" === eJ.name && eJ.attributes.customAttributes.text && null === nJ.amount && !sJ.h.nonRenameableItems.includes(nJ.name)) return this.mS.bloxd.renameItem(nJ, eJ, cJ), this.setItemAtIdx(JJ, nJ), this.removeItem(ZJ, 1), this.update(), !0;
+           if ("Name Tag" === nJ.name && nJ.attributes.customAttributes.text && null === eJ.amount && !sJ.h.nonRenameableItems.includes(eJ.name)) return this.mS.bloxd.renameItem(eJ, nJ, cJ), this.setItemAtIdx(ZJ, eJ), this.removeItem(JJ, 1), this.update(), !0
```

#### 4309. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34065` → after: `L34501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34501) · [Before (L34065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34065)

```diff
-         return this.inCreative && !this.Db && tt >= this.playerInventory.numSlots
+         return this.inCreative && !this.oZ && JJ >= this.playerInventory.numSlots
```

#### 4310. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34068` → after: `L34504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34504) · [Before (L34068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34068)

```diff
-         if (!this.Db && !this.inCreative && (tt >= this.playerInventory.numSlots || jt >= this.playerInventory.numSlots)) return !1;
+         if (!this.oZ && !this.inCreative && (JJ >= this.playerInventory.numSlots || ZJ >= this.playerInventory.numSlots)) return !1;
```

#### 4311. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34073` → after: `L34509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34509) · [Before (L34073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34073)

```diff
-         if (Kt && (!(0, Qt.c)(dt, Kt) || Kt.amount + bt > qt.e.maxItemStackSize)) return !1;
+         if (nJ && (!(0, xJ.c)(eJ, nJ) || nJ.amount + cJ > sJ.h.maxItemStackSize)) return !1;
```

#### 4312. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34075` → after: `L34511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34511) · [Before (L34075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34075)

```diff
-         if (dt.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${dt.name} with amount ${dt.amount}`).stack), !1;
+         if (eJ.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${eJ.name} with amount ${eJ.amount}`).stack), !1;
```

#### 4313. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34078-L34079` → after: `L34514-L34515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34514-L34515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34514-L34515) · [Before (L34078-L34079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34078-L34079)

```diff
-         if (Wt && (0, Ct.Gb)(dt.name) !== Wt) return !1;
-         const Vt = (0, Dt.f)(dt.attributes);
+         if (WJ && (0, FJ.Lb)(eJ.name) !== WJ) return !1;
+         const hJ = (0, PJ.d)(eJ.attributes);
```

#### 4314. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34091` → after: `L34527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34527) · [Before (L34091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34091)

```diff
-         if (null !== Wt.amount && Wt.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${Wt.name} with amount ${Wt.amount}`).stack), Kt;
+         if (null !== WJ.amount && WJ.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${WJ.name} with amount ${WJ.amount}`).stack), nJ;
```

#### 4315. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34101` → after: `L34537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34537) · [Before (L34101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34101)

```diff
-                 console.error(new Error(`moveItemIntoIdxs found item ${tt.name} with amount ${tt.amount}`).stack);
+                 console.error(new Error(`moveItemIntoIdxs found item ${JJ.name} with amount ${JJ.amount}`).stack);
```

#### 4316. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34105` → after: `L34541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34541) · [Before (L34105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34105)

```diff
-               if (tt.amount + Jt <= qt.e.maxItemStackSize) return tt.amount += Jt, Wt.amount -= Jt, Wt.amount <= 0 && (this.setItemAtIdx(bt, null), Wt.amount < 0 && !(this.inCreative && !this.Db && bt >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
+               if (JJ.amount + iJ <= sJ.h.maxItemStackSize) return JJ.amount += iJ, WJ.amount -= iJ, WJ.amount <= 0 && (this.setItemAtIdx(cJ, null), WJ.amount < 0 && !(this.inCreative && !this.oZ && cJ >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
```

#### 4317. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34109-L34110` → after: `L34545-L34546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34545-L34546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34545-L34546) · [Before (L34109-L34110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34109-L34110)

```diff
-               if (tt.amount < qt.e.maxItemStackSize) {
-                 const jt = qt.e.maxItemStackSize - tt.amount;
+               if (JJ.amount < sJ.h.maxItemStackSize) {
+                 const ZJ = sJ.h.maxItemStackSize - JJ.amount;
```

#### 4318. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34122-L34123` → after: `L34558-L34559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34558-L34559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34558-L34559) · [Before (L34122-L34123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34122-L34123)

```diff
-             attributes: (0, Dt.f)(Wt.attributes)
-           }), Wt.amount -= Jt, Wt.amount <= 0 && (this.setItemAtIdx(bt, null), Wt.amount < 0 && !(this.inCreative && !this.Db && bt >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${Jt} ${Wt.name} from slot ${bt} that had ${tt} ${W … [truncated]
+             attributes: (0, PJ.d)(WJ.attributes)
+           }), WJ.amount -= iJ, WJ.amount <= 0 && (this.setItemAtIdx(cJ, null), WJ.amount < 0 && !(this.inCreative && !this.oZ && cJ >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${iJ} ${WJ.name} from slot ${cJ} that had ${JJ} ${W … [truncated]
```

#### 4319. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34128` → after: `L34564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34564) · [Before (L34128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34128)

```diff
-         return this.update(), null === Ct ? Kt : {
+         return this.update(), null === FJ ? nJ : {
```

#### 4320. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34134` → after: `L34570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34570) · [Before (L34134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34134)

```diff
-         const bt = this.playerInventory.numSlots + (this.Db ? this.Db.numSlots : 0);
+         const cJ = this.playerInventory.numSlots + (this.oZ ? this.oZ.numSlots : 0);
```

#### 4321. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34141` → after: `L34577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34577) · [Before (L34141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34141)

```diff
-           if (this.Db) this.Db.setItemSlot(tt - this.playerInventory.numSlots, jt, bt, qt);
+           if (this.oZ) this.oZ.setItemSlot(JJ - this.playerInventory.numSlots, ZJ, cJ, sJ);
```

#### 4322. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34145` → after: `L34581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34581) · [Before (L34145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34145)

```diff
-           if ("Air" !== jt && (0, Ct.Gb)(jt) !== dt.e[Kt]) throw new Error(`Attempting to put invalid item ${jt} ${bt} ${qt} \t\t\t\t\tinto armour inven slot idx ${tt}`);
+           if ("Air" !== ZJ && (0, FJ.Lb)(ZJ) !== eJ.e[nJ]) throw new Error(`Attempting to put invalid item ${ZJ} ${cJ} ${sJ} \t\t\t\t\tinto armour inven slot idx ${JJ}`);
```

#### 4323. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34151-L34152` → after: `L34587-L34588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34587-L34588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34587-L34588) · [Before (L34151-L34152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34151-L34152)

```diff
-         if (jt && null !== jt.amount && (jt.amount < 0 || jt.amount > qt.e.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${tt} with invalid amount ${jt.amount}. Slot will be set to null instead`).stack), jt = null), tt >= this.playerInventory.numSlots) {
-           if (this.Db) this.Db.items[tt - this.playerInventory.numSlots] = jt;
+         if (ZJ && null !== ZJ.amount && (ZJ.amount < 0 || ZJ.amount > sJ.h.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${JJ} with invalid amount ${ZJ.amount}. Slot will be set to null instead`).stack), ZJ = null), JJ >= this.playerInventory.numSlots) {
+           if (this.oZ) this.oZ.items[JJ - this.playerInventory.numSlots] = ZJ;
```

#### 4324. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34157` → after: `L34593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34593) · [Before (L34157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34157)

```diff
-           if (jt && (0, Ct.Gb)(jt.name) !== dt.e[qt]) throw new Error(`Attempting to put invalid item ${null===(bt=jt)||void 0===bt?void 0:bt.name} ${null===(Kt=jt)||void 0===Kt?void 0:Kt.amount} ${JSON.stringify(null!==(Wt=null===(Dt=jt)||void 0===Dt?void 0:Dt.attributes)&&void  … [truncated]
+           if (ZJ && (0, FJ.Lb)(ZJ.name) !== eJ.e[sJ]) throw new Error(`Attempting to put invalid item ${null===(cJ=ZJ)||void 0===cJ?void 0:cJ.name} ${null===(nJ=ZJ)||void 0===nJ?void 0:nJ.amount} ${JSON.stringify(null!==(WJ=null===(PJ=ZJ)||void 0===PJ?void 0:PJ.attributes)&&void  … [truncated]
```

#### 4325. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34163` → after: `L34599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34599) · [Before (L34163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34163)

```diff
-           if (this.Db) return this.Db.items[tt - this.playerInventory.numSlots];
+           if (this.oZ) return this.oZ.items[JJ - this.playerInventory.numSlots];
```

#### 4326. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34165-L34167` → after: `L34601-L34603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34601-L34603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34601-L34603) · [Before (L34165-L34167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34165-L34167)

```diff
-             const jt = Kt.c[tt - this.playerInventory.numSlots],
-               bt = this.BV.bloxd.getItemTypeObj(jt);
-             if (!bt) throw new Error(`item ${jt} defined in creativeItems but not elsewhere`);
+             const ZJ = nJ.d[JJ - this.playerInventory.numSlots],
+               cJ = this.mS.bloxd.getItemTypeObj(ZJ);
+             if (!cJ) throw new Error(`item ${ZJ} defined in creativeItems but not elsewhere`);
```

#### 4327. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34171` → after: `L34607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34607) · [Before (L34171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34171)

```diff
-               attributes: (0, Dt.g)(jt),
+               attributes: (0, PJ.e)(ZJ),
```

#### 4328. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34175` → after: `L34611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34611) · [Before (L34175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34175)

```diff
-           return this.BV.RT(`Attempting to get item in high idx ${tt} when not in chest or creative`, new Error(`Attempting to get item in high idx ${tt} when not in chest or creative`)), null
+           return this.mS.rt(`Attempting to get item in high idx ${JJ} when not in chest or creative`, new Error(`Attempting to get item in high idx ${JJ} when not in chest or creative`)), null
```

#### 4329. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34180` → after: `L34616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34616) · [Before (L34180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34180)

```diff
-         const jt = tt - Wt.o + dt.e.length;
+         const ZJ = JJ - WJ.p + eJ.e.length;
```

#### 4330. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34185` → after: `L34621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34621) · [Before (L34185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34185)

```diff
-         this.playerInventory.update(!0), null === (tt = this.Db) || void 0 === tt || tt.update(!0)
+         this.playerInventory.update(!0), null === (JJ = this.oZ) || void 0 === JJ || JJ.update(!0)
```

#### 4331. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34198` → after: `L34634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34634) · [Before (L34198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34198)

```diff
-         this.Db && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.Db) && (this.Db.holdUpdates(), this.chestsWithUpdatesHeld.add(this.Db))
+         this.oZ && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.oZ) && (this.oZ.holdUpdates(), this.chestsWithUpdatesHeld.add(this.oZ))
```

#### 4332. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34202-L34206` → after: `L34638-L34642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34638-L34642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34638-L34642) · [Before (L34202-L34206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34202-L34206)

```diff
-           Wb: this.playerInventory.stringify(),
-           Db: this.Db ? this.Db.stringify() : null,
-           ab: this.ab,
-           Qb: JSON.stringify(this.Qb),
-           Cb: this.Db ? this.Db.numSlots : null
+           TZ: this.playerInventory.stringify(),
+           oZ: this.oZ ? this.oZ.stringify() : null,
+           Jc: this.Jc,
+           Zc: JSON.stringify(this.Zc),
+           sc: this.oZ ? this.oZ.numSlots : null
```

#### 4333. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34211-L34215` → after: `L34647-L34651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34647-L34651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34647-L34651) · [Before (L34211-L34215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34211-L34215)

```diff
-           Wb: jt,
-           Db: bt,
-           ab: dt,
-           Qb: qt,
-           Cb: Kt
+           TZ: ZJ,
+           oZ: cJ,
+           Jc: eJ,
+           Zc: sJ,
+           sc: nJ
```

#### 4334. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34217` → after: `L34653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34653) · [Before (L34217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34217)

```diff
-         this.playerInventory.loadFromString(jt), bt ? (this.loadOpenChestFromStr(bt, null !== Kt && void 0 !== Kt ? Kt : Wt.h), this.ab = dt || null, this.Qb = JSON.parse(qt) || null) : (this.Db = null, this.ab = null, this.Qb = null)
+         this.playerInventory.loadFromString(ZJ), cJ ? (this.loadOpenChestFromStr(cJ, null !== nJ && void 0 !== nJ ? nJ : WJ.i), this.Jc = eJ || null, this.Zc = JSON.parse(sJ) || null) : (this.oZ = null, this.Jc = null, this.Zc = null)
```

#### 4335. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34220-L34221` → after: `L34656-L34657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34656-L34657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34656-L34657) · [Before (L34220-L34221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34220-L34221)

```diff
-         let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wt.h;
-         return this.Db = (0, Dt.k)(this.BV, this.playerInventory.state.uZ, (tt => {
+         let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WJ.i;
+         return this.oZ = (0, PJ.f)(this.mS, this.playerInventory.state.EY, (JJ => {
```

#### 4336. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34224` → after: `L34660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34660) · [Before (L34224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34224)

```diff
-         }), jt), this.holdChestUpdates(), this.Db.loadFromString(tt), this.Db
+         }), ZJ), this.holdChestUpdates(), this.oZ.loadFromString(JJ), this.oZ
```

#### 4337. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34228` → after: `L34664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34664) · [Before (L34228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34228)

```diff
-   39927: (tt, jt, bt) => {
+   39954: (JJ, ZJ, cJ) => {
```

#### 4338. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34230-L34231` → after: `L34666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34666) · [Before (L34230-L34231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34230-L34231)

```diff
-       c: () => ot,
-       f: () => Tt,
+       e: () => gJ,
```

#### 4339. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34233` → after: `L34668-L34669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34668-L34669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34668-L34669) · [Before (L34233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34233)

```diff
-       m: () => Jt,
+       j: () => RJ,
+       k: () => iJ,
```

#### 4340. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34235-L34236` → after: `L34671-L34672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34671-L34672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34671-L34672) · [Before (L34235-L34236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34235-L34236)

```diff
-       q: () => Vt,
-       t: () => Wt
+       r: () => hJ,
+       s: () => WJ
```

#### 4341. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34238-L34240` → after: `L34674-L34676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34674-L34676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34674-L34676) · [Before (L34238-L34240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34238-L34240)

```diff
-     var dt = bt(2031),
-       qt = bt(4416),
-       Kt = bt(3099);
+     var eJ = cJ(2040),
+       sJ = cJ(4506),
+       nJ = cJ(3198);
```

#### 4342. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34243` → after: `L34679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34679) · [Before (L34243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34243)

```diff
-       Qt = (0, dt.k)(20),
+       xJ = (0, eJ.i)(20),
```

#### 4343. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34249-L34253` → after: `L34685-L34689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34685-L34689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34685-L34689) · [Before (L34249-L34253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34249-L34253)

```diff
-       Jt = (0, dt.k)(40),
-       Vt = (0, dt.k)(0),
-       pt = (0, dt.k)(20),
-       It = (0, dt.k)(35),
-       Tt = (0, dt.k)(40),
+       iJ = (0, eJ.i)(40),
+       hJ = (0, eJ.i)(0),
+       SJ = (0, eJ.i)(20),
+       RJ = (0, eJ.i)(35),
+       CJ = (0, eJ.i)(40),
```

#### 4344. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34256-L34257` → after: `L34692-L34693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34692-L34693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34692-L34693) · [Before (L34256-L34257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34256-L34257)

```diff
-         numTexturesInAtlas: qt.d,
-         textureOffsets: Kt.e,
+         numTexturesInAtlas: sJ.e,
+         textureOffsets: nJ.b,
```

#### 4345. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34456` → after: `L34892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34892) · [Before (L34456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34456)

```diff
-               softTolerance: (0, dt.k)(60),
+               softTolerance: (0, eJ.i)(60),
```

#### 4346. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34472` → after: `L34908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34908) · [Before (L34472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34472)

```diff
-               softTolerance: (0, dt.k)(60),
+               softTolerance: (0, eJ.i)(60),
```

#### 4347. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34487` → after: `L34923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L34923) · [Before (L34487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34487)

```diff
-               softTolerance: (0, dt.k)(60),
+               softTolerance: (0, eJ.i)(60),
```

#### 4348. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34717` → after: `L35153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L35153) · [Before (L34717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34717)

```diff
-               softTolerance: (0, dt.k)(60),
+               softTolerance: (0, eJ.i)(60),
```

#### 4349. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34792` → after: `L35228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L35228) · [Before (L34792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34792)

```diff
-             softTolerance: (0, dt.k)(60),
+             softTolerance: (0, eJ.i)(60),
```

#### 4350. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34797` → after: `L35233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L35233) · [Before (L34797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34797)

```diff
-             softTolerance: (0, dt.k)(60),
+             softTolerance: (0, eJ.i)(60),
```

#### 4351. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34933` → after: `L35369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L35369) · [Before (L34933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34933)

```diff
-   38625: (tt, jt, bt) => {
+   38668: (JJ, ZJ, cJ) => {
```

#### 4352. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34935` → after: `L35371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L35371) · [Before (L34935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34935)

```diff
-       e: () => qt
+       d: () => sJ
```

#### 4353. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34959` → after: `L35395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L35395) · [Before (L34959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L34959)

```diff
-       return null !== (jt = Wt[tt]) && void 0 !== jt ? jt : null
+       return null !== (ZJ = WJ[JJ]) && void 0 !== ZJ ? ZJ : null
```

#### 4354. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35031` → after: `L35467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L35467) · [Before (L35031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35031)

```diff
-   39918: (tt, jt, bt) => {
+   39945: (JJ, ZJ, cJ) => {
```

#### 4355. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35033` → after: `L35469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L35469) · [Before (L35033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35033)

```diff
-       c: () => qt
+       d: () => sJ
```

#### 4356. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35819` → after: `L36255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36255) · [Before (L35819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35819)

```diff
-   39666: (tt, jt, bt) => {
+   39628: (JJ, ZJ, cJ) => {
```

#### 4357. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35821` → after: `L36257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36257) · [Before (L35821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35821)

```diff
-       d: () => dt
+       b: () => eJ
```

#### 4358. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35825` → after: `L36261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36261) · [Before (L35825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35825)

```diff
-   39147: (tt, jt, bt) => {
+   39166: (JJ, ZJ, cJ) => {
```

#### 4359. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35827-L35828` → after: `L36263-L36264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36263-L36264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36263-L36264) · [Before (L35827-L35828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35827-L35828)

```diff
-       e: () => Qt,
-       i: () => ft,
+       d: () => xJ,
+       g: () => XJ,
```

#### 4360. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35831-L35835` → after: `L36267-L36271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36267-L36271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36267-L36271) · [Before (L35831-L35835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35831-L35835)

```diff
-     var dt = bt(182),
-       qt = bt(5751),
-       Kt = bt(5770),
-       Wt = bt(39155),
-       Dt = bt(348);
+     var eJ = cJ(186),
+       sJ = cJ(5835),
+       nJ = cJ(5851),
+       WJ = cJ(39172),
+       PJ = cJ(378);
```

#### 4361. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35839` → after: `L36275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36275) · [Before (L35839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35839)

```diff
-       return (0, Wt.h)((dt => {
+       return (0, WJ.f)((eJ => {
```

#### 4362. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35842` → after: `L36278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36278) · [Before (L35842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35842)

```diff
-         return dt === Kt.lN.Dk(Kt.xG) ? function(tt, jt) {
+         return eJ === nJ.aE.PD(nJ.Yk) ? function(JJ, ZJ) {
```

#### 4363. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35846` → after: `L36282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36282) · [Before (L35846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35846)

```diff
-             if (!tt.o5(jt[0], jt[1], jt[2])) return !0
+             if (!JJ.Zm(ZJ[0], ZJ[1], ZJ[2])) return !0
```

#### 4364. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35849` → after: `L36285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36285) · [Before (L35849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35849)

```diff
-         }(qt, dt) : (bt[0] = Math.floor((dt.TV.base[0] + dt.TV.max[0]) / 2), bt[1] = Math.floor(dt.TV.base[1]), bt[2] = Math.floor((dt.TV.base[2] + dt.TV.max[2]) / 2), qt.m_(bt, bt), !qt.o5(bt[0], bt[1], bt[2]))
+         }(sJ, eJ) : (cJ[0] = Math.floor((eJ.OS.base[0] + eJ.OS.max[0]) / 2), cJ[1] = Math.floor(eJ.OS.base[1]), cJ[2] = Math.floor((eJ.OS.base[2] + eJ.OS.max[2]) / 2), sJ.Z5(cJ, cJ), !sJ.Zm(cJ[0], cJ[1], cJ[2]))
```

#### 4365. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35854-L35857` → after: `L36290-L36293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36290-L36293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36290-L36293) · [Before (L35854-L35857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35854-L35857)

```diff
-       Vt = [...Dt.Vc.map((tt => qt.h[tt].id)), qt.h.Vines.id, qt.h["Maple Trapdoor"].id, qt.h["Pine Trapdoor"].id, qt.h["Plum Trapdoor"].id, qt.h["Cedar Trapdoor"].id, qt.h["Aspen Trapdoor"].id, qt.h["Jungle Trapdoor"].id, qt.h["Palm Trapdoor"].id, qt.h["Pear Trapdoor"].id, qt.h[ … [truncated]
-       pt = [qt.h.Cobweb.id, qt.h.Net.id],
-       It = [qt.h["Fat Brown Mushroom"].id, qt.h["Fat Red Mushroom"].id],
-       Tt = Object.keys(qt.h).filter((tt => qt.h[tt].zp)).map((tt => qt.h[tt].id)),
+       hJ = [...PJ.$c.map((JJ => sJ.k[JJ].id)), sJ.k.Vines.id, sJ.k["Maple Trapdoor"].id, sJ.k["Pine Trapdoor"].id, sJ.k["Plum Trapdoor"].id, sJ.k["Cedar Trapdoor"].id, sJ.k["Aspen Trapdoor"].id, sJ.k["Jungle Trapdoor"].id, sJ.k["Palm Trapdoor"].id, sJ.k["Pear Trapdoor"].id, sJ.k[ … [truncated]
+       SJ = [sJ.k.Cobweb.id, sJ.k.Net.id],
+       RJ = [sJ.k["Fat Brown Mushroom"].id, sJ.k["Fat Red Mushroom"].id],
+       CJ = Object.keys(sJ.k).filter((JJ => sJ.k[JJ].BR)).map((JJ => sJ.k[JJ].id)),
```

#### 4366. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35860-L35862` → after: `L36296-L36298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36296-L36298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36296-L36298) · [Before (L35860-L35862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35860-L35862)

```diff
-     for (const [dj, qj] of Object.entries(Kt._b)) {
-       const tt = qt.h[dj];
-       if (!tt) throw new Error(`Jump pad "${dj}" not found in blockMetadata`);
+     for (const [cZ, eZ] of Object.entries(nJ.Yb)) {
+       const JJ = sJ.k[cZ];
+       if (!JJ) throw new Error(`Jump pad "${cZ}" not found in blockMetadata`);
```

#### 4367. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35870-L35871` → after: `L36306-L36307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36306-L36307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36306-L36307) · [Before (L35870-L35871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35870-L35871)

```diff
-     for (const dj of Object.keys(qt.h)) {
-       const tt = qt.h[dj],
+     for (const cZ of Object.keys(sJ.k)) {
+       const JJ = sJ.k[cZ],
```

#### 4368. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35875-L35876` → after: `L36311-L36312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36311-L36312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36311-L36312) · [Before (L35875-L35876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35875-L35876)

```diff
-       let bt = tt.Qn ? 0 : 1;
-       for (let dt = 4; tt.Qn && dt < tt.Qn.length; dt += 6) bt = Math.max(bt, tt.Qn[dt]);
+       let cJ = JJ.Yg ? 0 : 1;
+       for (let eJ = 4; JJ.Yg && eJ < JJ.Yg.length; eJ += 6) cJ = Math.max(cJ, JJ.Yg[eJ]);
```

#### 4369. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35881` → after: `L36317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36317) · [Before (L35881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35881)

```diff
-       return tt[tt.bounceable = 1] = "bounceable", tt[tt.wallClimbable = 2] = "wallClimbable", tt[tt.ceilingClimbable = 4] = "ceilingClimbable", tt[tt.cobweb = 8] = "cobweb", tt[tt.zp = 16] = "zp", tt[tt.jumpPad = 32] = "jumpPad", tt[tt.conveyor = 64] = "conveyor", tt
+       return JJ[JJ.bounceable = 1] = "bounceable", JJ[JJ.wallClimbable = 2] = "wallClimbable", JJ[JJ.ceilingClimbable = 4] = "ceilingClimbable", JJ[JJ.cobweb = 8] = "cobweb", JJ[JJ.BR = 16] = "BR", JJ[JJ.jumpPad = 32] = "jumpPad", JJ[JJ.conveyor = 64] = "conveyor", JJ
```

#### 4370. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35883` → after: `L36319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36319) · [Before (L35883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35883)

```diff
-     const Nt = (0, Dt.bb)(qt.h, (tt => {
+     const bJ = (0, PJ.bb)(sJ.k, (JJ => {
```

#### 4371. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35886` → after: `L36322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36322) · [Before (L35886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35886)

```diff
-       return It.includes(tt) && (bt |= Yt.bounceable), Vt.includes(tt) && (bt |= Yt.wallClimbable), null !== (jt = qt.h[tt]) && void 0 !== jt && jt.climbableInside && (bt |= Yt.ceilingClimbable), pt.includes(tt) && (bt |= Yt.cobweb), Tt.includes(tt) && (bt |= Yt.zp), nt.includes( … [truncated]
+       return RJ.includes(JJ) && (cJ |= AJ.bounceable), hJ.includes(JJ) && (cJ |= AJ.wallClimbable), null !== (ZJ = sJ.k[JJ]) && void 0 !== ZJ && ZJ.climbableInside && (cJ |= AJ.ceilingClimbable), SJ.includes(JJ) && (cJ |= AJ.cobweb), CJ.includes(JJ) && (cJ |= AJ.BR), tJ.includes( … [truncated]
```

#### 4372. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35893-L35894` → after: `L36329-L36330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36329-L36330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36329-L36330) · [Before (L35893-L35894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35893-L35894)

```diff
-     const ct = (0, Dt.bb)(qt.h, (tt => {
-       const jt = qt.h[tt];
+     const QJ = (0, PJ.bb)(sJ.k, (JJ => {
+       const ZJ = sJ.k[JJ];
```

#### 4373. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35900` → after: `L36336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36336) · [Before (L35900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35900)

```diff
-       return 1 === jt || 2 === jt ? 1 === jt : "trapdoor" === qt.h[tt].model
+       return 1 === ZJ || 2 === ZJ ? 1 === ZJ : "trapdoor" === sJ.k[JJ].model
```

#### 4374. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35904` → after: `L36340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36340) · [Before (L35904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35904)

```diff
-       const jt = tt.DJ;
+       const ZJ = JJ.ah;
```

#### 4375. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35912` → after: `L36348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36348) · [Before (L35912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35912)

```diff
-         bt && Number.isInteger(bt.rootId) && !(Math.abs(bt.rootId) > 2147483647) && (null == qt || Number.isInteger(qt) && qt >= 0 && qt <= 127) && (Ot[dt] = 1, St[dt] = bt.rootId, Mt[dt] = null !== qt && void 0 !== qt ? qt : 0, Ht[dt] = bt.open ? 1 : 0)
+         cJ && Number.isInteger(cJ.rootId) && !(Math.abs(cJ.rootId) > 2147483647) && (null == sJ || Number.isInteger(sJ) && sJ >= 0 && sJ <= 127) && (HJ[eJ] = 1, aJ[eJ] = cJ.rootId, vJ[eJ] = null !== sJ && void 0 !== sJ ? sJ : 0, zJ[eJ] = cJ.open ? 1 : 0)
```

#### 4376. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35935-L35936` → after: `L36371-L36372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36371-L36372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36371-L36372) · [Before (L35935-L35936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35935-L35936)

```diff
-       tt.DJ !== vt && mt(tt);
-       const qt = tt.BV.lN.W8(jt).Mbt,
+       JJ.ah !== EJ && GJ(JJ);
+       const sJ = JJ.mS.aE.WU(ZJ).dZJ,
```

#### 4377. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35939` → after: `L36375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36375) · [Before (L35939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35939)

```diff
-         Dt = tt.m_(qt, xt),
+         PJ = JJ.Z5(sJ, YJ),
```

#### 4378. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35943-L35944` → after: `L36379-L36380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36379-L36380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36379-L36380) · [Before (L35943-L35944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L35943-L35944)

```diff
-         It = Vt + dt.e.ao,
-         Tt = .5 * (bt.TV.max[0] - bt.TV.base[0]),
+         RJ = hJ + eJ.h.Ip,
+         CJ = .5 * (cJ.OS.max[0] - cJ.OS.base[0]),
```

#### 4379. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36003` → after: `L36439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36439) · [Before (L36003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36003)

```diff
-             1 === dt || 3 === dt ? (tt = 2, Kt = 0, Wt = Ct + .5, qt = 1 === dt ? Rt : Rt + 1) : (tt = 0, Kt = 2, Wt = Rt + .5, qt = 2 === dt ? Ct : Ct + 1), Math.abs(Dt[tt] - qt) < Pt && Math.abs(Dt[Kt] - Wt) - .499 < Tt && (Ft = !0, 0 !== bt.resting[tt] && (Gt[tt] = jt))
+             1 === eJ || 3 === eJ ? (JJ = 2, nJ = 0, WJ = FJ + .5, sJ = 1 === eJ ? jJ : jJ + 1) : (JJ = 0, nJ = 2, WJ = jJ + .5, sJ = 2 === eJ ? FJ : FJ + 1), Math.abs(PJ[JJ] - sJ) < KJ && Math.abs(PJ[nJ] - WJ) - .499 < CJ && (BJ = !0, 0 !== cJ.resting[JJ] && (MJ[JJ] = ZJ))
```

#### 4380. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36006` → after: `L36442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36442) · [Before (L36006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36006)

```diff
-             !(Qt - it > Ct + 1 || Qt + it < Ct || pt - it > Rt + 1 || pt + it < Rt) && (kt || (kt = !!(vt & Yt.cobweb)), ft || (ft = !!(vt & Yt.zp)))
+             !(xJ - qJ > FJ + 1 || xJ + qJ < FJ || SJ - qJ > jJ + 1 || SJ + qJ < jJ) && (fJ || (fJ = !!(EJ & AJ.cobweb)), XJ || (XJ = !!(EJ & AJ.BR)))
```

#### 4381. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36017-L36018` → after: `L36453-L36454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36453-L36454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36453-L36454) · [Before (L36017-L36018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36017-L36018)

```diff
-       const qt = jt.TV.base,
-         Kt = jt.TV.max,
+       const sJ = ZJ.OS.base,
+         nJ = ZJ.OS.max,
```

#### 4382. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36020` → after: `L36456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36456) · [Before (L36020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36020)

```diff
-       return Wt[0] = qt[0] - bt, Wt[1] = qt[1] - dt, Wt[2] = qt[2] - bt, Wt[3] = Kt[0] + bt, Wt[4] = Kt[1] + dt, Wt[5] = Kt[2] + bt, Lt(tt.BV, Wt)
+       return WJ[0] = sJ[0] - cJ, WJ[1] = sJ[1] - eJ, WJ[2] = sJ[2] - cJ, WJ[3] = nJ[0] + cJ, WJ[4] = nJ[1] + eJ, WJ[5] = nJ[2] + cJ, mJ(JJ.mS, WJ)
```

#### 4383. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36028` → after: `L36464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36464) · [Before (L36028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36028)

```diff
-       const bt = tt.ZV;
+       const cJ = JJ.hR;
```

#### 4384. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36057-L36058` → after: `L36493-L36494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36493-L36494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36493-L36494) · [Before (L36057-L36058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36057-L36058)

```diff
-         const Kt = tt.lN.W8(jt),
-           Wt = tt.lN.Dk(jt);
+         const nJ = JJ.aE.WU(ZJ),
+           WJ = JJ.aE.PD(ZJ);
```

#### 4385. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36060-L36061` → after: `L36496-L36497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36496-L36497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36496-L36497) · [Before (L36060-L36061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36060-L36061)

```diff
-         const Dt = Kt.Jqt,
-           Qt = null !== (qt = Kt.ZV) && void 0 !== qt ? qt : tt.ZV,
+         const PJ = nJ.PeJ,
+           xJ = null !== (sJ = nJ.hR) && void 0 !== sJ ? sJ : JJ.hR,
```

#### 4386. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36072-L36073` → after: `L36508-L36509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36508-L36509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36508-L36509) · [Before (L36072-L36073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36072-L36073)

```diff
-           const pt = tt.pB(jt);
-           if (tt.DJ.U1(pt)) {
+           const SJ = JJ.JI(ZJ);
+           if (JJ.ah.oB(SJ)) {
```

#### 4387. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36109` → after: `L36545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36545) · [Before (L36109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36109)

```diff
-   39880: (tt, jt, bt) => {
+   39916: (JJ, ZJ, cJ) => {
```

#### 4388. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36112-L36113` → after: `L36549-L36550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36549-L36550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36549-L36550) · [Before (L36112-L36113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36112-L36113)

```diff
-       E: () => Nt,
-       H: () => lt,
+       F: () => IJ,
+       G: () => SJ,
```

#### 4389. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36116-L36119` → after: `L36553-L36555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36553-L36555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36553-L36555) · [Before (L36116-L36119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36116-L36119)

```diff
-       L: () => nt,
-       M: () => rt,
-       P: () => qt,
-       d: () => Jt,
+       N: () => sJ,
+       c: () => iJ,
+       e: () => xJ,
```

#### 4390. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36126-L36127` → after: `L36563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36563) · [Before (L36126-L36127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36126-L36127)

```diff
-       x: () => Yt,
-       z: () => It
+       x: () => LJ
```

#### 4391. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36129` → after: `L36565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36565) · [Before (L36129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36129)

```diff
-     var dt = bt(5835);
+     var eJ = cJ(5919);
```

#### 4392. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36144` → after: `L36580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36580) · [Before (L36144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36144)

```diff
-       return (0, dt.i)(jt) ? jt === dt.c ? "cryo" : "water" : null
+       return (0, eJ.m)(ZJ) ? ZJ === eJ.e ? "cryo" : "water" : null
```

#### 4393. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36240` → after: `L36676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36676) · [Before (L36240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36240)

```diff
-       return 1e3 * (null !== jt && void 0 !== jt ? jt : 0) / tt.opMs
+       return 1e3 * (null !== ZJ && void 0 !== ZJ ? ZJ : 0) / JJ.opMs
```

#### 4394. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36252` → after: `L36688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36688) · [Before (L36252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36252)

```diff
-   39499: (tt, jt, bt) => {
+   39475: (JJ, ZJ, cJ) => {
```

#### 4395. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36254-L36255` → after: `L36690-L36691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36690-L36691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36690-L36691) · [Before (L36254-L36255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36254-L36255)

```diff
-       e: () => qt,
-       i: () => Kt
+       b: () => sJ,
+       c: () => nJ
```

#### 4396. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36257` → after: `L36693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36693) · [Before (L36257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36257)

```diff
-     var dt = bt(5751);
+     var eJ = cJ(5835);
```

#### 4397. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36270` → after: `L36706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36706) · [Before (L36270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36270)

```diff
-         qt = dt.h[tt].soundType,
+         sJ = eJ.k[JJ].soundType,
```

#### 4398. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36274-L36275` → after: `L36710-L36711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36710-L36711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36710-L36711) · [Before (L36274-L36275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36274-L36275)

```diff
-         const qt = dt.h[tt].harvestType;
-         return void 0 === qt ? (console.error("no harvest type for block", dt.h[tt], dt.h[tt].name, jt), "stone") : bt[qt]
+         const sJ = eJ.k[JJ].harvestType;
+         return void 0 === sJ ? (console.error("no harvest type for block", eJ.k[JJ], eJ.k[JJ].name, ZJ), "stone") : cJ[sJ]
```

#### 4399. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36286` → after: `L36722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36722) · [Before (L36286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36286)

```diff
-   39013: (tt, jt, bt) => {
+   39045: (JJ, ZJ, cJ) => {
```

#### 4400. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36291-L36293` → after: `L36725-L36729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36725-L36729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36725-L36729) · [Before (L36291-L36293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36291-L36293)

```diff
-       f: () => Dt,
-       g: () => Wt,
-       h: () => Kt
+       h: () => sJ,
+       k: () => xJ,
+       n: () => PJ,
+       r: () => WJ,
+       s: () => nJ
```

#### 4401. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36304` → after: `L36740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36740) · [Before (L36304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36304)

```diff
-   39037: (tt, jt, bt) => {
+   39069: (JJ, ZJ, cJ) => {
```

#### 4402. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36306` → after: `L36742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36742) · [Before (L36306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36306)

```diff
-       c: () => Mt,
+       e: () => vJ,
```

#### 4403. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36308` → after: `L36744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36744) · [Before (L36308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36308)

```diff
-       g: () => Ht
+       i: () => zJ
```

#### 4404. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36310` → after: `L36746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36746) · [Before (L36310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36310)

```diff
-     var dt = bt(39026);
+     var eJ = cJ(39056);
```

#### 4405. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36360-L36361` → after: `L36796-L36797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36796-L36797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36796-L36797) · [Before (L36360-L36361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36360-L36361)

```diff
-       if (tt.loop === dt.g.Loop || null !== tt.animTimeUpdate) return 1 / 0;
-       if (tt.loop === dt.g.Hold && tt.lengthSeconds > 0) return tt.startDelaySeconds + tt.lengthSeconds;
+       if (JJ.loop === eJ.d.Loop || null !== JJ.animTimeUpdate) return 1 / 0;
+       if (JJ.loop === eJ.d.Hold && JJ.lengthSeconds > 0) return JJ.startDelaySeconds + JJ.lengthSeconds;
```

#### 4406. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36363` → after: `L36799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36799) · [Before (L36363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36363)

```diff
-       return bt ? 1 / 0 : tt.startDelaySeconds + jt + 2 * dt.h
+       return cJ ? 1 / 0 : JJ.startDelaySeconds + ZJ + 2 * eJ.g
```

#### 4407. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36385` → after: `L36821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36821) · [Before (L36385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36385)

```diff
-       return "number" === typeof tt ? tt : tt.constant
+       return "number" === typeof JJ ? JJ : JJ.constant
```

#### 4408. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36387-L36389` → after: `L36823-L36825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36823-L36825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36823-L36825) · [Before (L36387-L36389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36387-L36389)

```diff
-     var It = bt(39039),
-       Tt = bt(39019),
-       nt = bt(39032);
+     var RJ = cJ(39076),
+       CJ = cJ(39049),
+       tJ = cJ(39065);
```

#### 4409. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36395-L36397` → after: `L36831-L36833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36831-L36833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36831-L36833) · [Before (L36395-L36397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36395-L36397)

```diff
-         ["rotation", dt.e.Rotation],
-         ["position", dt.e.Position],
-         ["scale", dt.e.Scale]
+         ["rotation", eJ.c.Rotation],
+         ["position", eJ.c.Position],
+         ["scale", eJ.c.Scale]
```

#### 4410. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36403` → after: `L36839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36839) · [Before (L36403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36403)

```diff
-       if (tt.length > rt) return Nt(jt, `file is ${tt.length} characters, over the 524288 limit`);
+       if (JJ.length > pJ) return bJ(ZJ, `file is ${JJ.length} characters, over the 524288 limit`);
```

#### 4411. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36408` → after: `L36844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36844) · [Before (L36408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36408)

```diff
-         return Nt(jt, `invalid JSON: ${qt.message}`)
+         return bJ(ZJ, `invalid JSON: ${sJ.message}`)
```

#### 4412. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36413` → after: `L36849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36849) · [Before (L36413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36413)

```diff
-         return Nt(jt, `could not be loaded: ${qt.message}`)
+         return bJ(ZJ, `could not be loaded: ${sJ.message}`)
```

#### 4413. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36432` → after: `L36868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36868) · [Before (L36432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36432)

```diff
-         if (!(0, Tt.l)(tt)) return Nt(this.source, "the file is not a JSON object");
+         if (!(0, CJ.j)(JJ)) return bJ(this.source, "the file is not a JSON object");
```

#### 4414. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36434` → after: `L36870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36870) · [Before (L36434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36434)

```diff
-         if ("string" !== typeof jt || !ot.includes(jt)) return Nt(this.source, `unsupported format_version ${JSON.stringify(jt)}; expected one of ${ot.join(", ")}`);
+         if ("string" !== typeof ZJ || !gJ.includes(ZJ)) return bJ(this.source, `unsupported format_version ${JSON.stringify(ZJ)}; expected one of ${gJ.join(", ")}`);
```

#### 4415. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36436` → after: `L36872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36872) · [Before (L36436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36436)

```diff
-         if (!(0, Tt.l)(bt)) return Nt(this.source, 'missing "animations" object');
+         if (!(0, CJ.j)(cJ)) return bJ(this.source, 'missing "animations" object');
```

#### 4416. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36438` → after: `L36874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36874) · [Before (L36438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36438)

```diff
-         if (qt.length > 128) return Nt(this.source, `${qt.length} animations, over the 128 limit`);
+         if (sJ.length > 128) return bJ(this.source, `${sJ.length} animations, over the 128 limit`);
```

#### 4417. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36443-L36444` → after: `L36879-L36880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36879-L36880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36879-L36880) · [Before (L36443-L36444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36443-L36444)

```diff
-           if (!(Wt instanceof Tt.b)) throw Wt;
-           this.KJ(dt.b.Error, `${Dt}: ${Wt.message}`)
+           if (!(WJ instanceof CJ.d)) throw WJ;
+           this.Eh(eJ.b.Error, `${PJ}: ${WJ.message}`)
```

#### 4418. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36457-L36458` → after: `L36893-L36894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36893-L36894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36893-L36894) · [Before (L36457-L36458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36457-L36458)

```diff
-         if (0 === tt.length || tt.length > Rt) throw new Tt.b("animation names must be 1-128 characters");
-         if (!(0, Tt.l)(jt)) throw new Tt.b("is not an object");
+         if (0 === JJ.length || JJ.length > jJ) throw new CJ.d("animation names must be 1-128 characters");
+         if (!(0, CJ.j)(ZJ)) throw new CJ.d("is not an object");
```

#### 4419. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36462-L36464` → after: `L36898-L36900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36898-L36900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36898-L36900) · [Before (L36462-L36464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36462-L36464)

```diff
-         Dt.length > 0 && this.KJ(dt.b.Warning, `${tt}: ${Dt.join(", ")} not supported and ignored`), Qt.length > 0 && this.KJ(dt.b.Warning, `${tt}: unknown keys ignored: ${Qt.slice(0,5).join(", ")}${Qt.length>5?", ...":""}`);
-         const Ct = null !== (bt = jt.bones) && void 0 !== bt ? bt : {};
-         if (!(0, Tt.l)(Ct)) throw new Tt.b('"bones" is not an object');
+         PJ.length > 0 && this.Eh(eJ.b.Warning, `${JJ}: ${PJ.join(", ")} not supported and ignored`), xJ.length > 0 && this.Eh(eJ.b.Warning, `${JJ}: unknown keys ignored: ${xJ.slice(0,5).join(", ")}${xJ.length>5?", ...":""}`);
+         const FJ = null !== (cJ = ZJ.bones) && void 0 !== cJ ? cJ : {};
+         if (!(0, CJ.j)(FJ)) throw new CJ.d('"bones" is not an object');
```

#### 4420. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36466` → after: `L36902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36902) · [Before (L36466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36466)

```diff
-         if (Jt.length > 128) throw new Tt.b(`${Jt.length} bones, over the 128 limit`);
+         if (iJ.length > 128) throw new CJ.d(`${iJ.length} bones, over the 128 limit`);
```

#### 4421. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36472-L36473` → after: `L36908-L36909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36908-L36909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36908-L36909) · [Before (L36472-L36473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36472-L36473)

```diff
-           if (0 === dt.length || dt.length > Rt) throw new Tt.b("bone names must be 1-128 characters");
-           if (pt.has(tt)) throw new Tt.b(`bone "${dt}" appears twice (bone names are case-insensitive)`);
+           if (0 === eJ.length || eJ.length > jJ) throw new CJ.d("bone names must be 1-128 characters");
+           if (SJ.has(JJ)) throw new CJ.d(`bone "${eJ}" appears twice (bone names are case-insensitive)`);
```

#### 4422. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36484` → after: `L36920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36920) · [Before (L36484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36484)

```diff
-           if ("number" !== typeof ot || !Number.isFinite(ot) || ot < 0 || ot > Tt.d) throw new Tt.b(`animation_length must be a number from 0 to ${Tt.d}`);
+           if ("number" !== typeof gJ || !Number.isFinite(gJ) || gJ < 0 || gJ > CJ.e) throw new CJ.d(`animation_length must be a number from 0 to ${CJ.e}`);
```

#### 4423. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36488` → after: `L36924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36924) · [Before (L36488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36488)

```diff
-         if ("boolean" !== typeof it) throw new Tt.b("override_previous_animation must be true or false");
+         if ("boolean" !== typeof qJ) throw new CJ.d("override_previous_animation must be true or false");
```

#### 4424. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36504-L36505` → after: `L36940-L36941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36940-L36941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36940-L36941) · [Before (L36504-L36505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36504-L36505)

```diff
-           Nt = (0, It.m)(Yt);
-         if (Nt > It.h) throw new Tt.b(`costs ${Nt} to play each frame, over the ${It.h} limit: animate fewer bones or simplify its Molang`);
+           bJ = (0, RJ.l)(AJ);
+         if (bJ > RJ.f) throw new CJ.d(`costs ${bJ} to play each frame, over the ${RJ.f} limit: animate fewer bones or simplify its Molang`);
```

#### 4425. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36509` → after: `L36945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36945) · [Before (L36509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36509)

```diff
-         if (!(0, Tt.l)(jt)) throw new Tt.b(`bone "${tt}" is not an object`);
+         if (!(0, CJ.j)(ZJ)) throw new CJ.d(`bone "${JJ}" is not an object`);
```

#### 4426. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36511-L36513` → after: `L36947-L36949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36947-L36949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36947-L36949) · [Before (L36511-L36513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36511-L36513)

```diff
-           [dt.e.Rotation]: null,
-           [dt.e.Position]: null,
-           [dt.e.Scale]: null
+           [eJ.c.Rotation]: null,
+           [eJ.c.Position]: null,
+           [eJ.c.Scale]: null
```

#### 4427. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36517-L36518` → after: `L36953-L36954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36953-L36954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36953-L36954) · [Before (L36517-L36518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36517-L36518)

```diff
-           if (void 0 === qt) throw new Tt.b(`bone "${tt}": "${dt}" is not supported (only rotation, position and scale)`);
-           bt[qt] = this.compileChannel(jt[dt], qt, `${tt}.${dt}`)
+           if (void 0 === sJ) throw new CJ.d(`bone "${JJ}": "${eJ}" is not supported (only rotation, position and scale)`);
+           cJ[sJ] = this.compileChannel(ZJ[eJ], sJ, `${JJ}.${eJ}`)
```

#### 4428. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36522-L36524` → after: `L36958-L36960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36958-L36960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36958-L36960) · [Before (L36522-L36524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36522-L36524)

```diff
-           rotation: bt[dt.e.Rotation],
-           position: bt[dt.e.Position],
-           scale: bt[dt.e.Scale]
+           rotation: cJ[eJ.c.Rotation],
+           position: cJ[eJ.c.Position],
+           scale: cJ[eJ.c.Scale]
```

#### 4429. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36531` → after: `L36967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36967) · [Before (L36531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36531)

```diff
-           dataPoints: (0, Tt.m)(tt, jt, bt),
+           dataPoints: (0, CJ.n)(JJ, ZJ, cJ),
```

#### 4430. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36535` → after: `L36971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36971) · [Before (L36535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36535)

```diff
-         else if ((0, Tt.l)(tt) && tt.post) qt.push({
+         else if ((0, CJ.j)(JJ) && JJ.post) sJ.push({
```

#### 4431. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36537-L36538` → after: `L36973-L36974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36973-L36974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36973-L36974) · [Before (L36537-L36538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36537-L36538)

```diff
-           dataPoints: (0, Tt.m)(tt, jt, bt),
-           catmullRom: (0, Tt.p)(tt, bt),
+           dataPoints: (0, CJ.n)(JJ, ZJ, cJ),
+           catmullRom: (0, CJ.q)(JJ, cJ),
```

#### 4432. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36542` → after: `L36978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36978) · [Before (L36542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36542)

```diff
-           if (!(0, Tt.l)(tt)) throw new Tt.b(`${bt} must be a value, an array or a map of keyframes`);
+           if (!(0, CJ.j)(JJ)) throw new CJ.d(`${cJ} must be a value, an array or a map of keyframes`);
```

#### 4433. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36545` → after: `L36981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36981) · [Before (L36545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36545)

```diff
-             if (dt.length > 2048) throw new Tt.b(`${bt} has ${dt.length} keyframes, over the 2048 limit`);
+             if (eJ.length > 2048) throw new CJ.d(`${cJ} has ${eJ.length} keyframes, over the 2048 limit`);
```

#### 4434. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36548` → after: `L36984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36984) · [Before (L36548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36548)

```diff
-                 Wt = `${bt}@${Kt}`;
+                 WJ = `${cJ}@${nJ}`;
```

#### 4435. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36550-L36552` → after: `L36986-L36988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36986-L36988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36986-L36988) · [Before (L36550-L36552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36550-L36552)

```diff
-                 time: (0, Tt.o)(Kt, bt),
-                 dataPoints: (0, Tt.m)(dt, jt, Wt),
-                 catmullRom: !!(0, Tt.l)(dt) && (0, Tt.p)(dt, Wt),
+                 time: (0, CJ.p)(nJ, cJ),
+                 dataPoints: (0, CJ.n)(eJ, ZJ, WJ),
+                 catmullRom: !!(0, CJ.j)(eJ) && (0, CJ.q)(eJ, WJ),
```

#### 4436. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36558-L36559` → after: `L36994-L36995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36994-L36995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36994-L36995) · [Before (L36558-L36559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36558-L36559)

```diff
-         if (0 === qt.length) throw new Tt.b(`${bt} has no keyframes`);
-         if (this.keyframeCount += qt.length, this.keyframeCount > 2e4) throw new Tt.b("the file has over 20000 keyframes");
+         if (0 === sJ.length) throw new CJ.d(`${cJ} has no keyframes`);
+         if (this.keyframeCount += sJ.length, this.keyframeCount > 2e4) throw new CJ.d("the file has over 20000 keyframes");
```

#### 4437. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36562-L36563` → after: `L36998-L36999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36998-L36999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L36998-L36999) · [Before (L36562-L36563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36562-L36563)

```diff
-           if (qt[Kt].time - qt[Kt - 1].time < dt.h) throw new Tt.b(`${bt} has two keyframes at ${qt[Kt].time}s`);
-         return (0, Tt.h)(qt), {
+           if (sJ[nJ].time - sJ[nJ - 1].time < eJ.g) throw new CJ.d(`${cJ} has two keyframes at ${sJ[nJ].time}s`);
+         return (0, CJ.f)(sJ), {
```

#### 4438. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36589` → after: `L37025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37025) · [Before (L36589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36589)

```diff
-         return null !== (bt = dt.constant) && void 0 !== bt ? bt : dt
+         return null !== (cJ = eJ.constant) && void 0 !== cJ ? cJ : eJ
```

#### 4439. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36592-L36596` → after: `L37028-L37032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37028-L37032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37028-L37032) · [Before (L36592-L36596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36592-L36596)

```diff
-         if ("number" === typeof tt) return (0, nt.k)(Ot(tt, jt));
-         if ("string" !== typeof tt) throw new Tt.b(`${jt}: expected a number or a Molang string`);
-         if (this.molangChars += tt.length, this.molangChars > 65536) throw new Tt.b("the file has over 65536 characters of Molang");
-         if (!this.variables.reserve(tt)) throw new Tt.b(`${jt}: the pack reads too many different variables`);
-         const bt = (0, nt.h)(tt, {
+         if ("number" === typeof JJ) return (0, tJ.m)(HJ(JJ, ZJ));
+         if ("string" !== typeof JJ) throw new CJ.d(`${ZJ}: expected a number or a Molang string`);
+         if (this.molangChars += JJ.length, this.molangChars > 65536) throw new CJ.d("the file has over 65536 characters of Molang");
+         if (!this.variables.reserve(JJ)) throw new CJ.d(`${ZJ}: the pack reads too many different variables`);
+         const cJ = (0, tJ.i)(JJ, {
```

#### 4440. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36599-L36600` → after: `L37035-L37036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37035-L37036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37035-L37036) · [Before (L36599-L36600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36599-L36600)

```diff
-         if (!bt.ok) throw new Tt.b(`${jt}: ${bt.error}`);
-         return null === bt.value.constant ? bt.value : (0, nt.k)(Ot(bt.value.constant, jt))
+         if (!cJ.ok) throw new CJ.d(`${ZJ}: ${cJ.error}`);
+         return null === cJ.value.constant ? cJ.value : (0, tJ.m)(HJ(cJ.value.constant, ZJ))
```

#### 4441. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36605` → after: `L37041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37041) · [Before (L36605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36605)

```diff
-         if (null === bt || bt < 0 || bt > Tt.d) throw new Tt.b(`${jt} must be a constant number of seconds from 0 to ${Tt.d}`);
+         if (null === cJ || cJ < 0 || cJ > CJ.e) throw new CJ.d(`${ZJ} must be a constant number of seconds from 0 to ${CJ.e}`);
```

#### 4442. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36618` → after: `L37054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37054) · [Before (L36618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36618)

```diff
-       if (!Number.isFinite(tt) || Math.abs(tt) > it) throw new Tt.b(`${jt}: ${tt} is not a finite number within \xb11000000`);
+       if (!Number.isFinite(JJ) || Math.abs(JJ) > qJ) throw new CJ.d(`${ZJ}: ${JJ} is not a finite number within \xb11000000`);
```

#### 4443. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36623-L36626` → after: `L37059-L37062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37059-L37062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37059-L37062) · [Before (L36623-L36626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36623-L36626)

```diff
-       if (void 0 === tt || !1 === tt) return dt.g.Once;
-       if (!0 === tt) return dt.g.Loop;
-       if ("hold_on_last_frame" === tt) return dt.g.Hold;
-       throw new Tt.b(`loop ${JSON.stringify(tt)} is not supported (true, false or "hold_on_last_frame")`)
+       if (void 0 === JJ || !1 === JJ) return eJ.d.Once;
+       if (!0 === JJ) return eJ.d.Loop;
+       if ("hold_on_last_frame" === JJ) return eJ.d.Hold;
+       throw new CJ.d(`loop ${JSON.stringify(JJ)} is not supported (true, false or "hold_on_last_frame")`)
```

#### 4444. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36642` → after: `L37078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37078) · [Before (L36642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36642)

```diff
-                 message: `${qt.id} is already defined by another file; the first definition is kept`
+                 message: `${sJ.id} is already defined by another file; the first definition is kept`
```

#### 4445. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36654` → after: `L37090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37090) · [Before (L36654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36654)

```diff
-         return null !== (jt = null !== (bt = this.byId.get(tt)) && void 0 !== bt ? bt : this.byShortName.get(tt)) && void 0 !== jt ? jt : null
+         return null !== (ZJ = null !== (cJ = this.byId.get(JJ)) && void 0 !== cJ ? cJ : this.byShortName.get(JJ)) && void 0 !== ZJ ? ZJ : null
```

#### 4446. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36677` → after: `L37113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37113) · [Before (L36677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36677)

```diff
-   39060: (tt, jt, bt) => {
+   39095: (JJ, ZJ, cJ) => {
```

#### 4447. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36680-L36681` → after: `L37116-L37117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37116-L37117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37116-L37117) · [Before (L36680-L36681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36680-L36681)

```diff
-       g: () => Kt,
-       j: () => Wt
+       f: () => nJ,
+       h: () => WJ
```

#### 4448. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36683` → after: `L37119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37119) · [Before (L36683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36683)

```diff
-     var dt = bt(39026);
+     var eJ = cJ(39056);
```

#### 4449. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36692` → after: `L37128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37128) · [Before (L36692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36692)

```diff
-         case dt.g.Once:
+         case eJ.d.Once:
```

#### 4450. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36694` → after: `L37130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37130) · [Before (L36694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36694)

```diff
-         case dt.g.Hold:
+         case eJ.d.Hold:
```

#### 4451. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36696` → after: `L37132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37132) · [Before (L36696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36696)

```diff
-         case dt.g.Loop: {
+         case eJ.d.Loop: {
```

#### 4452. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36719` → after: `L37155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37155) · [Before (L36719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36719)

```diff
-       if (null !== pt && Math.abs(pt.time - jt) < dt.h ? Tt = pt : null !== It && Math.abs(It.time - jt) < dt.h ? Tt = It : null === pt || !pt.step && null !== It ? null !== It && null === pt && (Tt = It) : Tt = pt, null !== Tt) return void Ct(Tt, jt, qt, Kt);
+       if (null !== SJ && Math.abs(SJ.time - ZJ) < eJ.g ? CJ = SJ : null !== RJ && Math.abs(RJ.time - ZJ) < eJ.g ? CJ = RJ : null === SJ || !SJ.step && null !== RJ ? null !== RJ && null === SJ && (CJ = RJ) : CJ = SJ, null !== CJ) return void FJ(CJ, ZJ, sJ, nJ);
```

#### 4453. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36743` → after: `L37179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37179) · [Before (L36743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36743)

```diff
-           Wt = tt[0 === qt ? qt : qt - 1],
+           WJ = JJ[0 === sJ ? sJ : sJ - 1],
```

#### 4454. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36757` → after: `L37193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37193) · [Before (L36757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36757)

```diff
-       }(tt.time > jt || Math.abs(tt.time - jt) < dt.h ? tt.pre : tt.post, bt, qt)
+       }(JJ.time > ZJ || Math.abs(JJ.time - ZJ) < eJ.g ? JJ.pre : JJ.post, cJ, sJ)
```

#### 4455. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36761` → after: `L37197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37197) · [Before (L36761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36761)

```diff
-       return "number" === typeof tt ? tt : tt.evaluate(jt)
+       return "number" === typeof JJ ? JJ : JJ.evaluate(ZJ)
```

#### 4456. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36764` → after: `L37200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37200) · [Before (L36764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36764)

```diff
-   39026: (tt, jt, bt) => {
+   39056: (JJ, ZJ, cJ) => {
```

#### 4457. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36767-L36769` → after: `L37203-L37205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37203-L37205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37203-L37205) · [Before (L36767-L36769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36767-L36769)

```diff
-       e: () => qt,
-       g: () => Kt,
-       h: () => dt
+       c: () => sJ,
+       d: () => nJ,
+       g: () => eJ
```

#### 4458. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36782` → after: `L37218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37218) · [Before (L36782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36782)

```diff
-   39039: (tt, jt, bt) => {
+   39076: (JJ, ZJ, cJ) => {
```

#### 4459. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36784-L36787` → after: `L37220-L37223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37220-L37223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37220-L37223) · [Before (L36784-L36787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36784-L36787)

```diff
-       d: () => qt,
-       h: () => dt,
-       j: () => nt,
-       m: () => Vt
+       c: () => sJ,
+       f: () => eJ,
+       i: () => tJ,
+       l: () => hJ
```

#### 4460. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36802` → after: `L37238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37238) · [Before (L36802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36802)

```diff
-         jt = Tt(tt.blendWeight) + (null !== (bt = null === (dt = tt.animTimeUpdate) || void 0 === dt ? void 0 : dt.cost) && void 0 !== bt ? bt : 0);
+         ZJ = CJ(JJ.blendWeight) + (null !== (cJ = null === (eJ = JJ.animTimeUpdate) || void 0 === eJ ? void 0 : eJ.cost) && void 0 !== cJ ? cJ : 0);
```

#### 4461. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36816` → after: `L37252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37252) · [Before (L36816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36816)

```diff
-       return bt && dt > 1 ? Wt + qt + (dt >= 3 ? Qt : dt) * jt : Kt + qt + Math.min(Dt, dt) * jt
+       return cJ && eJ > 1 ? WJ + sJ + (eJ >= 3 ? xJ : eJ) * ZJ : nJ + sJ + Math.min(PJ, eJ) * ZJ
```

#### 4462. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36847` → after: `L37283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37283) · [Before (L36847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36847)

```diff
-   39048: (tt, jt, bt) => {
+   39082: (JJ, ZJ, cJ) => {
```

#### 4463. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36850` → after: `L37286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37286) · [Before (L36850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36850)

```diff
-       f: () => Kt,
+       e: () => nJ,
```

#### 4464. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36855` → after: `L37291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37291) · [Before (L36855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36855)

```diff
-     var dt = bt(39032);
+     var eJ = cJ(39065);
```

#### 4465. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36877` → after: `L37313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37313) · [Before (L36877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36877)

```diff
-       Qt[dt.d.LifeTime] = bt, Qt[dt.d.DeltaTime] = Kt, Qt[dt.d.GroundSpeed] = jt[qt.GroundSpeed], Qt[dt.d.ModifiedMoveSpeed] = jt[qt.GroundSpeed], Qt[dt.d.ModifiedDistanceMoved] = Wt, Qt[dt.d.VerticalSpeed] = jt[qt.VerticalSpeed], Qt[dt.d.IsOnGround] = jt[qt.OnGround], Qt[dt.d.Is … [truncated]
+       xJ[eJ.h.LifeTime] = cJ, xJ[eJ.h.DeltaTime] = nJ, xJ[eJ.h.GroundSpeed] = ZJ[sJ.GroundSpeed], xJ[eJ.h.ModifiedMoveSpeed] = ZJ[sJ.GroundSpeed], xJ[eJ.h.ModifiedDistanceMoved] = WJ, xJ[eJ.h.VerticalSpeed] = ZJ[sJ.VerticalSpeed], xJ[eJ.h.IsOnGround] = ZJ[sJ.OnGround], xJ[eJ.h.Is … [truncated]
```

#### 4466. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36886` → after: `L37322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37322) · [Before (L36886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36886)

```diff
-   38599: (tt, jt, bt) => {
+   38635: (JJ, ZJ, cJ) => {
```

#### 4467. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36890-L36891` → after: `L37327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37327) · [Before (L36890-L36891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36890-L36891)

```diff
-       l: () => Jt,
-       o: () => Wt,
+       m: () => WJ,
```

#### 4468. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36893` → after: `L37329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37329) · [Before (L36893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36893)

```diff
-       s: () => Vt
+       t: () => hJ
```

#### 4469. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36947` → after: `L37383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37383) · [Before (L36947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36947)

```diff
-   39009: (tt, jt, bt) => {
+   39042: (JJ, ZJ, cJ) => {
```

#### 4470. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36949-L36950` → after: `L37385-L37388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37385-L37388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37385-L37388) · [Before (L36949-L36950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36949-L36950)

```diff
-       e: () => Ut,
-       h: () => et,
+       c: () => dJ,
+       d: () => kJ,
+       g: () => uJ,
+       i: () => YJ,
```

#### 4471. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36952` → after: `L37390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37390) · [Before (L36952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36952)

```diff
-       m: () => xt,
+       l: () => XJ,
```

#### 4472. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36954-L36956` → after: `L37392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37392) · [Before (L36954-L36956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36954-L36956)

```diff
-       r: () => ft,
-       s: () => Xt,
-       w: () => yt
+       q: () => rJ
```

#### 4473. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36958-L36962` → after: `L37394-L37398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37394-L37398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37394-L37398) · [Before (L36958-L36962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36958-L36962)

```diff
-     var dt = bt(637),
-       qt = bt(635),
-       Kt = bt(38504),
-       Wt = bt(39013),
-       Dt = bt(39019);
+     var eJ = cJ(638),
+       sJ = cJ(636),
+       nJ = cJ(38543),
+       WJ = cJ(39045),
+       PJ = cJ(39049);
```

#### 4474. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36977-L36979` → after: `L37413-L37415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37413-L37415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37413-L37415) · [Before (L36977-L36979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36977-L36979)

```diff
-       if (void 0 === tt || "add" === tt) return Wt.d.Add;
-       if ("override" === tt) return Wt.d.Override;
-       throw new Qt(`${jt} must be "add" or "override"`)
+       if (void 0 === JJ || "add" === JJ) return WJ.k.Add;
+       if ("override" === JJ) return WJ.k.Override;
+       throw new xJ(`${ZJ} must be "add" or "override"`)
```

#### 4475. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36984` → after: `L37420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37420) · [Before (L36984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36984)

```diff
-       if (!Array.isArray(tt) || 0 === tt.length || tt.length > 128) throw new Qt(`${jt} must list 1-128 bone names`);
+       if (!Array.isArray(JJ) || 0 === JJ.length || JJ.length > 128) throw new xJ(`${ZJ} must list 1-128 bone names`);
```

#### 4476. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36986` → after: `L37422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37422) · [Before (L36986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36986)

```diff
-         if ("string" !== typeof bt || 0 === bt.length || bt.length > 128) throw new Qt(`${jt} must list bone names`);
+         if ("string" !== typeof cJ || 0 === cJ.length || cJ.length > 128) throw new xJ(`${ZJ} must list bone names`);
```

#### 4477. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36992` → after: `L37428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37428) · [Before (L36992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36992)

```diff
-       if ("number" !== typeof tt || !Number.isFinite(tt) || tt < bt || tt > dt) throw new Qt(`${qt} must be a number from ${bt} to ${dt}`);
+       if ("number" !== typeof JJ || !Number.isFinite(JJ) || JJ < cJ || JJ > eJ) throw new xJ(`${sJ} must be a number from ${cJ} to ${eJ}`);
```

#### 4478. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36997` → after: `L37433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37433) · [Before (L36997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L36997)

```diff
-       if (!(0, Dt.l)(tt)) throw new Qt(`${jt} must be an object`);
+       if (!(0, PJ.j)(JJ)) throw new xJ(`${ZJ} must be an object`);
```

#### 4479. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37003` → after: `L37439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37439) · [Before (L37003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37003)

```diff
-         if (!jt.includes(dt)) throw new Qt(`${bt}: unknown key "${dt}"`)
+         if (!ZJ.includes(eJ)) throw new xJ(`${cJ}: unknown key "${eJ}"`)
```

#### 4480. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37005-L37008` → after: `L37441-L37444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37441-L37444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37441-L37444) · [Before (L37005-L37008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37005-L37008)

```diff
-     var ot = bt(39037),
-       rt = bt(39039),
-       it = bt(39026),
-       Rt = bt(39048);
+     var gJ = cJ(39069),
+       pJ = cJ(39076),
+       qJ = cJ(39056),
+       jJ = cJ(39082);
```

#### 4481. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37023` → after: `L37459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37459) · [Before (L37023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37023)

```diff
-       if (tt.length > zt) return dt(`file is ${tt.length} characters, over the ${zt} limit`);
+       if (JJ.length > IJ) return eJ(`file is ${JJ.length} characters, over the ${IJ} limit`);
```

#### 4482. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37028` → after: `L37464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37464) · [Before (L37028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37028)

```diff
-         return dt(`invalid JSON: ${Kt.message}`)
+         return eJ(`invalid JSON: ${nJ.message}`)
```

#### 4483. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37045` → after: `L37481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37481) · [Before (L37045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37045)

```diff
-         return (0, Dt.l)(jt) && "string" === typeof jt.target ? jt.target : null
+         return (0, PJ.j)(ZJ) && "string" === typeof ZJ.target ? ZJ.target : null
```

#### 4484. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37053` → after: `L37489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37489) · [Before (L37053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37053)

```diff
-         for (const [bt, dt] of Rt.f) this.inputIndexByName.set(bt, dt)
+         for (const [cJ, eJ] of jJ.e) this.inputIndexByName.set(cJ, eJ)
```

#### 4485. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37057` → after: `L37493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37493) · [Before (L37057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37057)

```diff
-         if (nt(jt, ["format_version", "target", "inputs", "variables", "layers", "actions"], "the file"), jt.format_version !== Wt.b) throw new Qt(`format_version must be "${Wt.b}"`);
+         if (tJ(ZJ, ["format_version", "target", "inputs", "variables", "layers", "actions"], "the file"), ZJ.format_version !== WJ.d) throw new xJ(`format_version must be "${WJ.d}"`);
```

#### 4486. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37069-L37070` → after: `L37505-L37506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37505-L37506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37505-L37506) · [Before (L37069-L37070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37069-L37070)

```diff
-             const bt = this.compileLayer(tt, `layers[${jt}]`);
-             if (Ct.has(bt.name)) throw new Qt(`two layers are named "${bt.name}"`);
+             const cJ = this.compileLayer(JJ, `layers[${ZJ}]`);
+             if (FJ.has(cJ.name)) throw new xJ(`two layers are named "${cJ.name}"`);
```

#### 4487. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37083-L37084` → after: `L37519-L37520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37519-L37520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37519-L37520) · [Before (L37083-L37084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37083-L37084)

```diff
-           pt = (0, rt.j)(Vt);
-         if (pt > rt.d) throw new Qt(`its layers cost ${pt} to play each frame, over the ${rt.d} limit: use fewer layers or lighter clips`);
+           SJ = (0, pJ.i)(hJ);
+         if (SJ > pJ.c) throw new xJ(`its layers cost ${SJ} to play each frame, over the ${pJ.c} limit: use fewer layers or lighter clips`);
```

#### 4488. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37092-L37093` → after: `L37528-L37529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37528-L37529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37528-L37529) · [Before (L37092-L37093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37092-L37093)

```diff
-           const dt = `inputs.${tt}`;
-           if (!Yt.test(tt) || this.inputIndexByName.has(tt)) throw new Qt(`${dt}: input names must be identifiers distinct from the engine inputs`);
+           const eJ = `inputs.${JJ}`;
+           if (!AJ.test(JJ) || this.inputIndexByName.has(JJ)) throw new xJ(`${eJ}: input names must be identifiers distinct from the engine inputs`);
```

#### 4489. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37096` → after: `L37532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37532) · [Before (L37096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37096)

```diff
-           const Kt = It(qt.rise, 0, 0, 1e3, `${dt}.rise`),
+           const nJ = RJ(sJ.rise, 0, 0, 1e3, `${eJ}.rise`),
```

#### 4490. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37099-L37104` → after: `L37535-L37540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37535-L37540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37535-L37540) · [Before (L37099-L37104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37099-L37104)

```diff
-               from: this.engineInput(qt.from, `${dt}.from`),
-               gate: void 0 === qt.gate ? -1 : this.engineInput(qt.gate, `${dt}.gate`),
-               scale: It(qt.scale, 1, -1e6, lt, `${dt}.scale`),
-               offset: It(qt.offset, 0, -1e6, lt, `${dt}.offset`),
-               min: It(qt.min, -1e6, -1e6, lt, `${dt}.min`),
-               max: It(qt.max, lt, -1e6, lt, `${dt}.max`),
+               from: this.engineInput(sJ.from, `${eJ}.from`),
+               gate: void 0 === sJ.gate ? -1 : this.engineInput(sJ.gate, `${eJ}.gate`),
+               scale: RJ(sJ.scale, 1, -1e6, wJ, `${eJ}.scale`),
+               offset: RJ(sJ.offset, 0, -1e6, wJ, `${eJ}.offset`),
+               min: RJ(sJ.min, -1e6, -1e6, wJ, `${eJ}.min`),
+               max: RJ(sJ.max, wJ, -1e6, wJ, `${eJ}.max`),
```

#### 4491. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37106` → after: `L37542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37542) · [Before (L37106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37106)

```diff
-               fall: It(qt.fall, Kt, 0, 1e3, `${dt}.fall`)
+               fall: RJ(sJ.fall, nJ, 0, 1e3, `${eJ}.fall`)
```

#### 4492. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37108` → after: `L37544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37544) · [Before (L37108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37108)

```diff
-           if (Wt.min > Wt.max) throw new Qt(`${dt}: min is above max`);
+           if (WJ.min > WJ.max) throw new xJ(`${eJ}: min is above max`);
```

#### 4493. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37120` → after: `L37556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37556) · [Before (L37120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37120)

```diff
-           if (!Yt.test(Wt)) throw new Qt(`variables.${Wt}: variable names must be identifiers`);
+           if (!AJ.test(WJ)) throw new xJ(`variables.${WJ}: variable names must be identifiers`);
```

#### 4494. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37122` → after: `L37558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37558) · [Before (L37122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37122)

```diff
-           if (Kt.has(tt)) throw new Qt(`variables.${Wt}: another variable has this name in a different case`);
+           if (nJ.has(JJ)) throw new xJ(`variables.${WJ}: another variable has this name in a different case`);
```

#### 4495. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37128` → after: `L37564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37564) · [Before (L37128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37128)

```diff
-               value: It(bt, 0, -1e6, lt, `variables.${Wt}`)
+               value: RJ(cJ, 0, -1e6, wJ, `variables.${WJ}`)
```

#### 4496. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37133` → after: `L37569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37569) · [Before (L37133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37133)

```diff
-           if (void 0 === Dt) throw new Qt(`variables.${Wt} must be a number or name an engine input or one of the binding's inputs`);
+           if (void 0 === PJ) throw new xJ(`variables.${WJ} must be a number or name an engine input or one of the binding's inputs`);
```

#### 4497. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37148-L37149` → after: `L37584-L37585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37584-L37585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37584-L37585) · [Before (L37148-L37149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37148-L37149)

```diff
-         if ("string" !== typeof dt || !Yt.test(dt)) throw new Qt(`${jt}.name must be an identifier`);
-         jt = `layer "${dt}"`;
+         if ("string" !== typeof eJ || !AJ.test(eJ)) throw new xJ(`${ZJ}.name must be an identifier`);
+         ZJ = `layer "${eJ}"`;
```

#### 4498. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37154-L37155` → after: `L37590-L37591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37590-L37591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37590-L37591) · [Before (L37154-L37155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37154-L37155)

```diff
-           if (Bt.some((tt => void 0 !== bt[tt]))) throw new Qt(`${jt}: use either "states" or a single "clip"/"blend", not both`);
-           this.compileStates(Tt(bt.states, `${jt}.states`), jt, qt), Kt = null !== (Dt = qt.get(Wt.c)) && void 0 !== Dt ? Dt : null, qt.delete(Wt.c)
+           if (LJ.some((JJ => void 0 !== cJ[JJ]))) throw new xJ(`${ZJ}: use either "states" or a single "clip"/"blend", not both`);
+           this.compileStates(CJ(cJ.states, `${ZJ}.states`), ZJ, sJ), nJ = null !== (PJ = sJ.get(WJ.h)) && void 0 !== PJ ? PJ : null, sJ.delete(WJ.h)
```

#### 4499. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37162-L37165` → after: `L37598-L37601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37598-L37601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37598-L37601) · [Before (L37162-L37165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37162-L37165)

```diff
-           mode: Vt(bt.mode, `${jt}.mode`),
-           bones: pt(bt.bones, `${jt}.bones`),
-           weight: void 0 === bt.weight ? Ct(1) : this.valueSource(bt.weight, `${jt}.weight`),
-           transitionSeconds: It(bt.transition, .2, 0, 10, `${jt}.transition`),
+           mode: hJ(cJ.mode, `${ZJ}.mode`),
+           bones: SJ(cJ.bones, `${ZJ}.bones`),
+           weight: void 0 === cJ.weight ? FJ(1) : this.valueSource(cJ.weight, `${ZJ}.weight`),
+           transitionSeconds: RJ(cJ.transition, .2, 0, 10, `${ZJ}.transition`),
```

#### 4500. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37172` → after: `L37608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37608) · [Before (L37172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37172)

```diff
-         if (0 === dt.length || dt.length > 64) throw new Qt(`${jt}.states must list 1-64 states`);
+         if (0 === eJ.length || eJ.length > 64) throw new xJ(`${ZJ}.states must list 1-64 states`);
```

#### 4501. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37174` → after: `L37610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37610) · [Before (L37174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37174)

```diff
-           if (Dt !== Wt.c && !this.options.stateNames.has(Dt)) throw new Qt(`${jt}: "${Dt}" is not a state of this target`);
+           if (PJ !== WJ.h && !this.options.stateNames.has(PJ)) throw new xJ(`${ZJ}: "${PJ}" is not a state of this target`);
```

#### 4502. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37181-L37182` → after: `L37617-L37618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37617-L37618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37617-L37618) · [Before (L37181-L37182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37181-L37182)

```diff
-               if (!Object.prototype.hasOwnProperty.call(tt, Dt)) throw new Qt(`${jt}: "${dt}" shares "${Dt}", which the layer does not define`);
-               if (qt.has(dt)) throw new Qt(`${jt}: "${dt}" shares itself through a cycle`);
+               if (!Object.prototype.hasOwnProperty.call(JJ, PJ)) throw new xJ(`${ZJ}: "${eJ}" shares "${PJ}", which the layer does not define`);
+               if (sJ.has(eJ)) throw new xJ(`${ZJ}: "${eJ}" shares itself through a cycle`);
```

#### 4503. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37187` → after: `L37623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37623) · [Before (L37187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37187)

```diff
-             const Ct = this.compileState(Dt, dt, `${jt} state "${dt}"`);
+             const FJ = this.compileState(PJ, eJ, `${ZJ} state "${eJ}"`);
```

#### 4504. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37195-L37196` → after: `L37631-L37632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37631-L37632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37631-L37632) · [Before (L37195-L37196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37195-L37196)

```diff
-         const qt = void 0 === dt.rate ? Ct(1) : this.valueSource(dt.rate, `${bt}.rate`);
-         if (qt.input < 0 && qt.constant < 0) throw new Qt(`${bt}.rate must not be negative`);
+         const sJ = void 0 === eJ.rate ? FJ(1) : this.valueSource(eJ.rate, `${cJ}.rate`);
+         if (sJ.input < 0 && sJ.constant < 0) throw new xJ(`${cJ}.rate must not be negative`);
```

#### 4505. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37201` → after: `L37637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37637) · [Before (L37201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37201)

```diff
-             if (dt > 32 || Math.abs(bt - 1 / dt) > 5e-4) throw new Qt(`${jt} must divide a cycle evenly into at most 32 parts (1, 0.5, 0.333, 0.25, ...)`);
+             if (eJ > 32 || Math.abs(cJ - 1 / eJ) > 5e-4) throw new xJ(`${ZJ} must divide a cycle evenly into at most 32 parts (1, 0.5, 0.333, 0.25, ...)`);
```

#### 4506. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37203` → after: `L37639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37639) · [Before (L37203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37203)

```diff
-           }(dt.rest, `${bt}.rest`),
+           }(eJ.rest, `${cJ}.rest`),
```

#### 4507. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37205` → after: `L37641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37641) · [Before (L37205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37205)

```diff
-             if (Kt > 0 && !tt.some((tt => tt.strideBlocks > 0))) throw new Qt(`${bt}.rest needs a clip with a stride, as only a gait comes to rest`);
+             if (nJ > 0 && !JJ.some((JJ => JJ.strideBlocks > 0))) throw new xJ(`${cJ}.rest needs a clip with a stride, as only a gait comes to rest`);
```

#### 4508. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37209` → after: `L37645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37645) · [Before (L37209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37209)

```diff
-           if (void 0 !== dt.blend) throw new Qt(`${bt}: use either "clip" or "blend"`);
+           if (void 0 !== eJ.blend) throw new xJ(`${cJ}: use either "clip" or "blend"`);
```

#### 4509. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37213` → after: `L37649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37649) · [Before (L37213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37213)

```diff
-               clip: this.clip(dt.clip, `${bt}.clip`),
+               clip: this.clip(eJ.clip, `${cJ}.clip`),
```

#### 4510. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37215` → after: `L37651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37651) · [Before (L37215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37215)

```diff
-               strideBlocks: Jt(dt.stride, `${bt}.stride`)
+               strideBlocks: iJ(eJ.stride, `${cJ}.stride`)
```

#### 4511. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37222-L37225` → after: `L37658-L37661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37658-L37661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37658-L37661) · [Before (L37222-L37225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37222-L37225)

```diff
-         if (void 0 !== dt.stride) throw new Qt(`${bt}: give each blend clip its own stride`);
-         if (void 0 === dt.blend) throw new Qt(`${bt}: needs a "clip" or a "blend"`);
-         const Dt = Tt(dt.blend, `${bt}.blend`);
-         nt(Dt, ["input", "clips"], `${bt}.blend`);
+         if (void 0 !== eJ.stride) throw new xJ(`${cJ}: give each blend clip its own stride`);
+         if (void 0 === eJ.blend) throw new xJ(`${cJ}: needs a "clip" or a "blend"`);
+         const PJ = CJ(eJ.blend, `${cJ}.blend`);
+         tJ(PJ, ["input", "clips"], `${cJ}.blend`);
```

#### 4512. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37227-L37228` → after: `L37663-L37664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37663-L37664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37663-L37664) · [Before (L37227-L37228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37227-L37228)

```diff
-         if (!Array.isArray(Vt) || 0 === Vt.length || Vt.length > 16) throw new Qt(`${bt}.blend.clips must list 1-16 clips`);
-         const pt = Vt.map(((tt, jt) => this.compileBlendChild(tt, `${bt}.blend.clips[${jt}]`)));
+         if (!Array.isArray(hJ) || 0 === hJ.length || hJ.length > 16) throw new xJ(`${cJ}.blend.clips must list 1-16 clips`);
+         const SJ = hJ.map(((JJ, ZJ) => this.compileBlendChild(JJ, `${cJ}.blend.clips[${ZJ}]`)));
```

#### 4513. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37230` → after: `L37666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37666) · [Before (L37230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37230)

```diff
-           if (pt[Ct].at <= pt[Ct - 1].at) throw new Qt(`${bt}.blend.clips must be in increasing "at" order`);
+           if (SJ[FJ].at <= SJ[FJ - 1].at) throw new xJ(`${cJ}.blend.clips must be in increasing "at" order`);
```

#### 4514. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37234` → after: `L37670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37670) · [Before (L37234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37234)

```diff
-           blendInput: this.input(Dt.input, `${bt}.blend.input`),
+           blendInput: this.input(PJ.input, `${cJ}.blend.input`),
```

#### 4515. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37245-L37246` → after: `L37681-L37682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37681-L37682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37681-L37682) · [Before (L37245-L37246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37245-L37246)

```diff
-         if (Array.isArray(tt) && (tt.length < 2 || tt.length > 3)) throw new Qt(`${jt} must be [clip, at] or [clip, at, stride]`);
-         if (nt(bt, ["clip", "at", "stride"], jt), "number" !== typeof bt.at) throw new Qt(`${jt}.at must be a number`);
+         if (Array.isArray(JJ) && (JJ.length < 2 || JJ.length > 3)) throw new xJ(`${ZJ} must be [clip, at] or [clip, at, stride]`);
+         if (tJ(cJ, ["clip", "at", "stride"], ZJ), "number" !== typeof cJ.at) throw new xJ(`${ZJ}.at must be a number`);
```

#### 4516. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37248-L37250` → after: `L37684-L37686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37684-L37686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37684-L37686) · [Before (L37248-L37250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37248-L37250)

```diff
-           clip: this.clip(bt.clip, `${jt}.clip`),
-           at: It(bt.at, 0, -1e6, lt, `${jt}.at`),
-           strideBlocks: Jt(bt.stride, `${jt}.stride`)
+           clip: this.clip(cJ.clip, `${ZJ}.clip`),
+           at: RJ(cJ.at, 0, -1e6, wJ, `${ZJ}.at`),
+           strideBlocks: iJ(cJ.stride, `${ZJ}.stride`)
```

#### 4517. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37259-L37260` → after: `L37695-L37696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37695-L37696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37695-L37696) · [Before (L37259-L37260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37259-L37260)

```diff
-           const tt = `actions.${qt}`;
-           if (!Yt.test(qt)) throw new Qt(`${tt}: action names must be identifiers`);
+           const JJ = `actions.${sJ}`;
+           if (!AJ.test(sJ)) throw new xJ(`${JJ}: action names must be identifiers`);
```

#### 4518. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37263-L37264` → after: `L37699-L37700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37699-L37700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37699-L37700) · [Before (L37263-L37264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37263-L37264)

```diff
-           const Kt = this.clip(bt.clip, `${tt}.clip`);
-           if (Wt.f.has(qt) && Kt.clip.loop !== it.g.Once) throw new Qt(`${tt}: the game plays this action, so its clip must end (not loop or hold on its last frame)`);
+           const nJ = this.clip(cJ.clip, `${JJ}.clip`);
+           if (WJ.n.has(sJ) && nJ.clip.loop !== qJ.d.Once) throw new xJ(`${JJ}: the game plays this action, so its clip must end (not loop or hold on its last frame)`);
```

#### 4519. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37268-L37271` → after: `L37704-L37707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37704-L37707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37704-L37707) · [Before (L37268-L37271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37268-L37271)

```diff
-             mode: void 0 === bt.mode ? Wt.d.Override : Vt(bt.mode, `${tt}.mode`),
-             bones: pt(bt.bones, `${tt}.bones`),
-             fadeInSeconds: It(bt.fadeIn, .1, 0, 10, `${tt}.fadeIn`),
-             fadeOutSeconds: It(bt.fadeOut, .1, 0, 10, `${tt}.fadeOut`)
+             mode: void 0 === cJ.mode ? WJ.k.Override : hJ(cJ.mode, `${JJ}.mode`),
+             bones: SJ(cJ.bones, `${JJ}.bones`),
+             fadeInSeconds: RJ(cJ.fadeIn, .1, 0, 10, `${JJ}.fadeIn`),
+             fadeOutSeconds: RJ(cJ.fadeOut, .1, 0, 10, `${JJ}.fadeOut`)
```

#### 4520. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37277-L37280` → after: `L37713-L37716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37713-L37716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37713-L37716) · [Before (L37277-L37280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37277-L37280)

```diff
-         if ("string" !== typeof tt || 0 === tt.length) throw new Qt(`${jt} must name a clip`);
-         const bt = (0, ot.g)(this.options.pools, tt);
-         if ("ambiguous" === bt) throw new Qt(`${jt}: several clips are called "${tt}"; use the full animation name`);
-         if ("noClip" === bt) throw new Qt(`${jt}: no clip named "${tt}"`);
+         if ("string" !== typeof JJ || 0 === JJ.length) throw new xJ(`${ZJ} must name a clip`);
+         const cJ = (0, gJ.i)(this.options.pools, JJ);
+         if ("ambiguous" === cJ) throw new xJ(`${ZJ}: several clips are called "${JJ}"; use the full animation name`);
+         if ("noClip" === cJ) throw new xJ(`${ZJ}: no clip named "${JJ}"`);
```

#### 4521. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37284-L37285` → after: `L37720-L37721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37720-L37721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37720-L37721) · [Before (L37284-L37285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37284-L37285)

```diff
-         const bt = "string" === typeof tt ? Rt.f.get(tt) : void 0;
-         if (void 0 === bt) throw new Qt(`${jt} must be one of ${[...Rt.f.keys()].join(", ")}`);
+         const cJ = "string" === typeof JJ ? jJ.e.get(JJ) : void 0;
+         if (void 0 === cJ) throw new xJ(`${ZJ} must be one of ${[...jJ.e.keys()].join(", ")}`);
```

#### 4522. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37290` → after: `L37726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37726) · [Before (L37290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37290)

```diff
-         if (void 0 === bt) throw new Qt(`${jt} must name an engine input or one of the binding's inputs`);
+         if (void 0 === cJ) throw new xJ(`${ZJ} must name an engine input or one of the binding's inputs`);
```

#### 4523. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37304` → after: `L37740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37740) · [Before (L37304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37304)

```diff
-     var Mt = bt(39055);
+     var vJ = cJ(39087);
```

#### 4524. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37311` → after: `L37747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37747) · [Before (L37311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37311)

```diff
-       Gt = new Set([...dt.m, ...qt.q, Ut]),
+       MJ = new Set([...eJ.m, ...sJ.m, dJ]),
```

#### 4525. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37315-L37316` → after: `L37751-L37752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37751-L37752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37751-L37752) · [Before (L37315-L37316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37315-L37316)

```diff
-       Pt = new Set(Kt.e),
-       ut = new Set([...dt.n.filter((tt => !et.has(tt))), ...Pt]),
+       KJ = new Set(nJ.c),
+       lJ = new Set([...eJ.o.filter((JJ => !kJ.has(JJ))), ...KJ]),
```

#### 4526. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37324` → after: `L37760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37760) · [Before (L37324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37324)

```diff
-       return Xt(tt) ? Zt : Gt
+       return yJ(JJ) ? OJ : MJ
```

#### 4527. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37330` → after: `L37766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37766) · [Before (L37330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37330)

```diff
-         dt = bt ? gt : ut,
+         eJ = cJ ? NJ : lJ,
```

#### 4528. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37342-L37343` → after: `L37778-L37779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37778-L37779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37778-L37779) · [Before (L37342-L37343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37342-L37343)

```diff
-       if (!bt && (Wt.length > Ht || Dt > ct)) return Kt("animations", `${Wt.length} files and ${Dt} characters, over the ${Ht} file or ${ct} character limit`), {
-         pool: new ot.c([]),
+       if (!cJ && (WJ.length > zJ || PJ > QJ)) return nJ("animations", `${WJ.length} files and ${PJ} characters, over the ${zJ} file or ${QJ} character limit`), {
+         pool: new gJ.e([]),
```

#### 4529. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37362` → after: `L37798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37798) · [Before (L37362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37362)

```diff
-           void 0 !== tt && (Jt.has(tt) ? Kt(nt, `${tt} already has a clip file, ${Jt.get(tt).name}`) : Jt.set(tt, {
+           void 0 !== JJ && (iJ.has(JJ) ? nJ(tJ, `${JJ} already has a clip file, ${iJ.get(JJ).name}`) : iJ.set(JJ, {
```

#### 4530. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37368` → after: `L37804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37804) · [Before (L37368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37368)

```diff
-           null === tt ? Kt(nt, 'has no target: set "target" to the mob or vehicle it animates') : et.has(tt) && !bt ? Kt(nt, `packs can't animate ${tt}`) : dt.has(tt) ? Ct.has(tt) ? Kt(nt, `${tt} already has a binding, in ${Ct.get(tt).name}`) : Ct.set(tt, {
+           null === JJ ? nJ(tJ, 'has no target: set "target" to the mob or vehicle it animates') : kJ.has(JJ) && !cJ ? nJ(tJ, `packs can't animate ${JJ}`) : eJ.has(JJ) ? FJ.has(JJ) ? nJ(tJ, `${JJ} already has a binding, in ${FJ.get(JJ).name}`) : FJ.set(JJ, {
```

#### 4531. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37371` → after: `L37807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37807) · [Before (L37371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37371)

```diff
-           }) : Kt(nt, `${tt} isn't a mob or vehicle packs can animate`)
+           }) : nJ(tJ, `${JJ} isn't a mob or vehicle packs can animate`)
```

#### 4532. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37380` → after: `L37816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37816) · [Before (L37380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37380)

```diff
-         It = new ot.c(Qt, (tt => pt.has(tt)));
+         RJ = new gJ.e(xJ, (JJ => SJ.has(JJ)));
```

#### 4533. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37385` → after: `L37821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37821) · [Before (L37385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37385)

```diff
-         pool: new ot.c([rt])
+         pool: new gJ.e([pJ])
```

#### 4534. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37425` → after: `L37861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37861) · [Before (L37425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37425)

```diff
-         diagnostics: [wt(qt.file, `${bt} has no built-in animation to play these clips: add a binding for it`)]
+         diagnostics: [UJ(sJ.file, `${cJ} has no built-in animation to play these clips: add a binding for it`)]
```

#### 4535. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37427` → after: `L37863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37863) · [Before (L37427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37427)

```diff
-       const Dt = Nt(Wt.text, `${qt.file} in the built-in ${bt} animation`, {
+       const PJ = bJ(WJ.text, `${sJ.file} in the built-in ${cJ} animation`, {
```

#### 4536. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37432` → after: `L37868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37868) · [Before (L37432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37432)

```diff
-       const Qt = [...(0, Mt.g)(Dt.binding)];
+       const xJ = [...(0, vJ.e)(PJ.binding)];
```

#### 4537. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37447` → after: `L37883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37883) · [Before (L37447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37447)

```diff
-           diagnostics: [...Dt.diagnostics, wt(qt.file, `none of its clips replaces one the ${bt} plays (${[...tt].join(", ")}): they play only by name`)]
+           diagnostics: [...PJ.diagnostics, UJ(sJ.file, `none of its clips replaces one the ${cJ} plays (${[...JJ].join(", ")}): they play only by name`)]
```

#### 4538. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37461` → after: `L37897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37897) · [Before (L37461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37461)

```diff
-   39055: (tt, jt, bt) => {
+   39087: (JJ, ZJ, cJ) => {
```

#### 4539. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37463-L37465` → after: `L37899-L37901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37899-L37901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37899-L37901) · [Before (L37463-L37465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37463-L37465)

```diff
-       c: () => qt,
-       g: () => Wt,
-       k: () => Kt
+       d: () => sJ,
+       e: () => WJ,
+       h: () => nJ
```

#### 4540. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37467` → after: `L37903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37903) · [Before (L37467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37467)

```diff
-     var dt = bt(39026);
+     var eJ = cJ(39056);
```

#### 4541. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37472` → after: `L37908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37908) · [Before (L37472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37472)

```diff
-           return this.mask(tt.bones, `layer "${tt.name}"`)
+           return this.mask(JJ.bones, `layer "${JJ.name}"`)
```

#### 4542. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37475` → after: `L37911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37911) · [Before (L37475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37475)

```diff
-         for (const dt of tt.actions.values()) this.boneIndices(dt.clip.clip), bt.set(dt.name, this.mask(dt.bones, `action "${dt.name}"`));
+         for (const eJ of JJ.actions.values()) this.boneIndices(eJ.clip.clip), cJ.set(eJ.name, this.mask(eJ.bones, `action "${eJ.name}"`));
```

#### 4543. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37490` → after: `L37926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37926) · [Before (L37490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37490)

```diff
-           this.animatesRig ||= tt.bones.some((tt => this.rig.namesBone(tt.name))), bt.length > 0 && this.warn(`${tt.id} animates bones ${this.rig.id} does not have: ${bt.map((tt=>tt.name)).join(", ")}`), this.boneIndicesByClip.set(tt, jt)
+           this.animatesRig ||= JJ.bones.some((JJ => this.rig.namesBone(JJ.name))), cJ.length > 0 && this.warn(`${JJ.id} animates bones ${this.rig.id} does not have: ${cJ.map((JJ=>JJ.name)).join(", ")}`), this.boneIndicesByClip.set(JJ, ZJ)
```

#### 4544. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37499` → after: `L37935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37935) · [Before (L37499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37499)

```diff
-           tt < 0 ? (this.missing.add(dt), this.warn(`${jt} masks bone ${dt}, which ${this.rig.id} does not have`)) : bt[tt] = 1
+           JJ < 0 ? (this.missing.add(eJ), this.warn(`${ZJ} masks bone ${eJ}, which ${this.rig.id} does not have`)) : cJ[JJ] = 1
```

#### 4545. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37538` → after: `L37974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37974) · [Before (L37538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37538)

```diff
-         for (const tt of null !== (jt = null === bt || void 0 === bt ? void 0 : bt.children) && void 0 !== jt ? jt : []) {
+         for (const JJ of null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.children) && void 0 !== ZJ ? ZJ : []) {
```

#### 4546. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37544` → after: `L37980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37980) · [Before (L37544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37544)

```diff
-   39019: (tt, jt, bt) => {
+   39049: (JJ, ZJ, cJ) => {
```

#### 4547. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37548-L37552` → after: `L37983-L37988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37983-L37988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37983-L37988) · [Before (L37548-L37552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37548-L37552)

```diff
-       h: () => lt,
-       l: () => Yt,
-       m: () => it,
-       o: () => ot,
-       p: () => rt
+       e: () => CJ,
+       f: () => wJ,
+       j: () => AJ,
+       n: () => qJ,
+       p: () => gJ,
+       q: () => pJ
```

#### 4548. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37554-L37555` → after: `L37990-L37991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37990-L37991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37990-L37991) · [Before (L37554-L37555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37554-L37555)

```diff
-     var dt = bt(39026),
-       qt = bt(39032);
+     var eJ = cJ(39056),
+       sJ = cJ(39065);
```

#### 4549. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37561` → after: `L37997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L37997) · [Before (L37561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37561)

```diff
-       return "" === tt || "0" === tt || tt.length > qt.c ? tt : Kt.test(tt) ? (-parseFloat(tt)).toString() : function(tt, jt) {
+       return "" === JJ || "0" === JJ || JJ.length > sJ.d ? JJ : nJ.test(JJ) ? (-parseFloat(JJ)).toString() : function(JJ, ZJ) {
```

#### 4550. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37582` → after: `L38018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38018) · [Before (L37582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37582)

```diff
-         if (-1 === dt) return tt.includes("=") ? `${tt};${jt("")}` : jt(tt);
+         if (-1 === eJ) return JJ.includes("=") ? `${JJ};${ZJ("")}` : ZJ(JJ);
```

#### 4551. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37585` → after: `L38021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38021) · [Before (L37585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37585)

```diff
-         return Kt.includes("=") ? `${tt};${jt("")}` : `${qt};${jt(Kt)}`
+         return nJ.includes("=") ? `${JJ};${ZJ("")}` : `${sJ};${ZJ(nJ)}`
```

#### 4552. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37639` → after: `L38075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38075) · [Before (L37639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37639)

```diff
-       if (!(bt >= 0 && bt <= Tt)) throw new It(`${jt}: keyframe time "${tt}" must be a number of seconds from 0 to ${Tt}`);
+       if (!(cJ >= 0 && cJ <= CJ)) throw new RJ(`${ZJ}: keyframe time "${JJ}" must be a number of seconds from 0 to ${CJ}`);
```

#### 4553. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37647` → after: `L38083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38083) · [Before (L37647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37647)

```diff
-       throw new It(`${jt}: lerp_mode ${JSON.stringify(bt)} is not supported (linear or catmullrom)`)
+       throw new RJ(`${ZJ}: lerp_mode ${JSON.stringify(cJ)} is not supported (linear or catmullrom)`)
```

#### 4554. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37657` → after: `L38093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38093) · [Before (L37657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37657)

```diff
-         if (qt && !Wt && Kt.push(Rt(qt, jt, bt)), 0 === Kt.length) throw new It(`${bt}: a keyframe needs "post" and optionally "pre"`);
+         if (sJ && !WJ && nJ.push(jJ(sJ, ZJ, cJ)), 0 === nJ.length) throw new RJ(`${cJ}: a keyframe needs "post" and optionally "pre"`);
```

#### 4555. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37667` → after: `L38103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38103) · [Before (L37667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37667)

```diff
-           case dt.e.Position:
+           case eJ.c.Position:
```

#### 4556. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37669` → after: `L38105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38105) · [Before (L37669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37669)

```diff
-           case dt.e.Rotation:
+           case eJ.c.Rotation:
```

#### 4557. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37671` → after: `L38107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38107) · [Before (L37671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37671)

```diff
-           case dt.e.Scale:
+           case eJ.c.Scale:
```

#### 4558. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37676` → after: `L38112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38112) · [Before (L37676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37676)

```diff
-           if ("number" !== typeof bt && "string" !== typeof bt) throw new It(`${jt}: vector elements must be numbers or Molang strings`);
+           if ("number" !== typeof cJ && "string" !== typeof cJ) throw new RJ(`${ZJ}: vector elements must be numbers or Molang strings`);
```

#### 4559. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37681` → after: `L38117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38117) · [Before (L37681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37681)

```diff
-         if (3 !== tt.length) throw new It(`${jt}: vectors must have 1 or 3 elements`);
+         if (3 !== JJ.length) throw new RJ(`${ZJ}: vectors must have 1 or 3 elements`);
```

#### 4560. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37684` → after: `L38120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38120) · [Before (L37684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37684)

```diff
-       throw new It(`${bt}: values must be numbers, Molang strings or [x, y, z]`)
+       throw new RJ(`${cJ}: values must be numbers, Molang strings or [x, y, z]`)
```

#### 4561. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37688` → after: `L38124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38124) · [Before (L37688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37688)

```diff
-       return "number" === typeof tt ? 0 === tt ? 0 : -tt : Qt(tt)
+       return "number" === typeof JJ ? 0 === JJ ? 0 : -JJ : xJ(JJ)
```

#### 4562. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37709` → after: `L38145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38145) · [Before (L37709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37709)

```diff
-   39003: (tt, jt, bt) => {
+   39038: (JJ, ZJ, cJ) => {
```

#### 4563. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37711` → after: `L38147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38147) · [Before (L37711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37711)

```diff
-       b: () => Aj
+       c: () => TZ
```

#### 4564. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37809` → after: `L38245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38245) · [Before (L37809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37809)

```diff
-     var kj = bt(39009);
+     var fZ = cJ(39042);
```

#### 4565. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37911` → after: `L38347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38347) · [Before (L37911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37911)

```diff
-       return wj ??= (0, kj.w)(fj, "builtIn"), wj
+       return UZ ??= (0, fZ.q)(XZ, "builtIn"), UZ
```

#### 4566. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37914` → after: `L38350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38350) · [Before (L37914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37914)

```diff
-   39032: (tt, jt, bt) => {
+   39065: (JJ, ZJ, cJ) => {
```

#### 4567. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37992` → after: `L38427-L38428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38427-L38428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38427-L38428) · [Before (L37992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37992)

```diff
-       k: () => Pt
+       i: () => DJ,
+       m: () => KJ
```

#### 4568. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37994` → after: `L38430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38430) · [Before (L37994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L37994)

```diff
-     var qt = bt(38599);
+     var sJ = cJ(38635);
```

#### 4569. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38021` → after: `L38457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38457) · [Before (L38021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38021)

```diff
-         in_out_quad: tt => tt < .5 ? 2 * tt * tt : (4 - 2 * tt) * tt - 1,
+         in_out_quad: JJ => JJ < .5 ? 2 * JJ * JJ : (4 - 2 * JJ) * JJ - 1,
```

#### 4570. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38024` → after: `L38460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38460) · [Before (L38024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38024)

```diff
-         in_out_cubic: tt => tt < .5 ? 4 * tt * tt * tt : (tt - 1) * (2 * tt - 2) * (2 * tt - 2) + 1,
+         in_out_cubic: JJ => JJ < .5 ? 4 * JJ * JJ * JJ : (JJ - 1) * (2 * JJ - 2) * (2 * JJ - 2) + 1,
```

#### 4571. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38027` → after: `L38463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38463) · [Before (L38027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38027)

```diff
-         in_out_quart: tt => tt < .5 ? 8 * tt * tt * tt * tt : 1 - 8 * (tt - 1) * (tt - 1) * (tt - 1) * (tt - 1),
+         in_out_quart: JJ => JJ < .5 ? 8 * JJ * JJ * JJ * JJ : 1 - 8 * (JJ - 1) * (JJ - 1) * (JJ - 1) * (JJ - 1),
```

#### 4572. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38030` → after: `L38466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38466) · [Before (L38030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38030)

```diff
-         in_out_quint: tt => tt < .5 ? 16 * tt * tt * tt * tt * tt : 1 + 16 * (tt - 1) * (tt - 1) * (tt - 1) * (tt - 1) * (tt - 1),
+         in_out_quint: JJ => JJ < .5 ? 16 * JJ * JJ * JJ * JJ * JJ : 1 + 16 * (JJ - 1) * (JJ - 1) * (JJ - 1) * (JJ - 1) * (JJ - 1),
```

#### 4573. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38033` → after: `L38469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38469) · [Before (L38033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38033)

```diff
-         in_out_expo: tt => 0 === tt || 1 === tt ? tt : 2 * tt < 1 ? .5 * 2 ** (10 * (2 * tt - 1)) : .5 * (2 - 2 ** (-10 * (2 * tt - 1))),
+         in_out_expo: JJ => 0 === JJ || 1 === JJ ? JJ : 2 * JJ < 1 ? .5 * 2 ** (10 * (2 * JJ - 1)) : .5 * (2 - 2 ** (-10 * (2 * JJ - 1))),
```

#### 4574. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38050-L38051` → after: `L38486-L38487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38486-L38487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38486-L38487) · [Before (L38050-L38051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38050-L38051)

```diff
-         in_elastic: tt => 0 === tt || 1 === tt ? tt : -(2 ** (10 * (tt - 1))) * Qt(tt - 1, .7),
-         out_elastic: tt => 0 === tt || 1 === tt ? tt : 2 ** (2 * tt * -10) * Qt(2 * tt, .7) + 1,
+         in_elastic: JJ => 0 === JJ || 1 === JJ ? JJ : -(2 ** (10 * (JJ - 1))) * xJ(JJ - 1, .7),
+         out_elastic: JJ => 0 === JJ || 1 === JJ ? JJ : 2 ** (2 * JJ * -10) * xJ(2 * JJ, .7) + 1,
```

#### 4575. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38093-L38094` → after: `L38529-L38530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38529-L38530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38529-L38530) · [Before (L38093-L38094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38093-L38094)

```diff
-           const dt = tt > bt ? bt : tt;
-           return dt < jt ? jt : dt
+           const eJ = JJ > cJ ? cJ : JJ;
+           return eJ < ZJ ? ZJ : eJ
```

#### 4576. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38123` → after: `L38559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38559) · [Before (L38123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38123)

```diff
-           return [`ease_${jt}`, jt.includes("elastic") || jt.includes("bounce") ? nt(dt, 2) : dt]
+           return [`ease_${ZJ}`, ZJ.includes("elastic") || ZJ.includes("bounce") ? tJ(eJ, 2) : eJ]
```

#### 4577. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38218` → after: `L38654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38654) · [Before (L38218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38218)

```diff
-             if (dt < tt.length && Mt.test(tt[dt])) throw new st(`malformed number '${tt.slice(bt,dt+1)}'`, bt);
+             if (eJ < JJ.length && vJ.test(JJ[eJ])) throw new VJ(`malformed number '${JJ.slice(cJ,eJ+1)}'`, cJ);
```

#### 4578. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38236` → after: `L38672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38672) · [Before (L38236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38236)

```diff
-           if (void 0 === Wt) throw new st(`unexpected character '${dt}'`, bt);
+           if (void 0 === WJ) throw new VJ(`unexpected character '${eJ}'`, cJ);
```

#### 4579. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38251` → after: `L38687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38687) · [Before (L38251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38251)

```diff
-       Ut = tt => tt.kind === ct.End ? "end of expression" : `'${tt.text}'`;
+       dJ = JJ => JJ.kind === QJ.End ? "end of expression" : `'${JJ.text}'`;
```

#### 4580. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38301` → after: `L38737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38737) · [Before (L38301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38301)

```diff
-         if (this.depth--, null !== tt.constant) return it(tt.constant) ? jt : bt;
+         if (this.depth--, null !== JJ.constant) return qJ(JJ.constant) ? ZJ : cJ;
```

#### 4581. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38316` → after: `L38752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38752) · [Before (L38316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38316)

```diff
-             Dt = null !== (bt = dt(qt.text, jt, Wt)) && void 0 !== bt ? bt : lt(qt.text, jt.evaluate, Wt.evaluate);
+             PJ = null !== (cJ = eJ(sJ.text, ZJ, WJ)) && void 0 !== cJ ? cJ : wJ(sJ.text, ZJ.evaluate, WJ.evaluate);
```

#### 4582. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38337` → after: `L38773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38773) · [Before (L38337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38337)

```diff
-         throw new st(`expected an expression but found ${Ut(tt)}`, tt.offset)
+         throw new VJ(`expected an expression but found ${dJ(JJ)}`, JJ.offset)
```

#### 4583. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38345` → after: `L38781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38781) · [Before (L38345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38345)

```diff
-         if (-1 === dt) throw new st(`unknown identifier '${tt.text}'`, tt.offset);
+         if (-1 === eJ) throw new VJ(`unknown identifier '${JJ.text}'`, JJ.offset);
```

#### 4584. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38352` → after: `L38788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38788) · [Before (L38352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38352)

```diff
-             if (void 0 === jt) throw new st(`unknown query '${tt.text}'`, tt.offset);
+             if (void 0 === ZJ) throw new VJ(`unknown query '${JJ.text}'`, JJ.offset);
```

#### 4585. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38362` → after: `L38798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38798) · [Before (L38362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38362)

```diff
-             if (void 0 === jt) throw new st(`unknown variable '${tt.text}'`, tt.offset);
+             if (void 0 === ZJ) throw new VJ(`unknown variable '${JJ.text}'`, JJ.offset);
```

#### 4586. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38372` → after: `L38808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38808) · [Before (L38372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38372)

```diff
-         throw new st(null !== (jt = vt.get(qt)) && void 0 !== jt ? jt : `unknown identifier '${tt.text}'`, tt.offset)
+         throw new VJ(null !== (ZJ = EJ.get(sJ)) && void 0 !== ZJ ? ZJ : `unknown identifier '${JJ.text}'`, JJ.offset)
```

#### 4587. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38376` → after: `L38812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38812) · [Before (L38376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38376)

```diff
-         if (tt.startsWith("random") || tt.startsWith("die_roll")) throw new st(`'${jt.text}' is non-deterministic and not supported`, jt.offset);
+         if (JJ.startsWith("random") || JJ.startsWith("die_roll")) throw new VJ(`'${ZJ.text}' is non-deterministic and not supported`, ZJ.offset);
```

#### 4588. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38378` → after: `L38814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38814) · [Before (L38378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38378)

```diff
-         if (void 0 === bt) throw new st(`unknown function '${jt.text}'`, jt.offset);
+         if (void 0 === cJ) throw new VJ(`unknown function '${ZJ.text}'`, ZJ.offset);
```

#### 4589. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38387` → after: `L38823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38823) · [Before (L38387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38387)

```diff
-         if (dt.length !== bt.arity) throw new st(`'${jt.text}' takes ${bt.arity} argument(s) but was given ${dt.length}`, jt.offset);
+         if (eJ.length !== cJ.arity) throw new VJ(`'${ZJ.text}' takes ${cJ.arity} argument(s) but was given ${eJ.length}`, ZJ.offset);
```

#### 4590. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38392` → after: `L38828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38828) · [Before (L38392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38392)

```diff
-           for (let Ct = 1; Ct < (null !== (Qt = bt.cost) && void 0 !== Qt ? Qt : 1); Ct++) {
+           for (let FJ = 1; FJ < (null !== (xJ = cJ.cost) && void 0 !== xJ ? xJ : 1); FJ++) {
```

#### 4591. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38429` → after: `L38865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38865) · [Before (L38429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38429)

```diff
-           throw new st(`expected '${tt}' but found ${Ut(jt)}`, jt.offset)
+           throw new VJ(`expected '${JJ}' but found ${dJ(ZJ)}`, ZJ.offset)
```

#### 4592. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38434` → after: `L38870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38870) · [Before (L38434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38434)

```diff
-         if (tt.kind !== ct.End) throw new st(`unexpected ${Ut(tt)}`, tt.offset)
+         if (JJ.kind !== QJ.End) throw new VJ(`unexpected ${dJ(JJ)}`, JJ.offset)
```

#### 4593. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38437` → after: `L38873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38873) · [Before (L38437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38437)

```diff
-     const gt = tt => Number.isFinite(tt) ? tt : 0;
+     const NJ = JJ => Number.isFinite(JJ) ? JJ : 0;
```

#### 4594. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38449` → after: `L38885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38885) · [Before (L38449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38449)

```diff
-         if (tt.length > xt) throw new st(`expression is longer than ${xt} characters`, xt);
+         if (JJ.length > YJ) throw new VJ(`expression is longer than ${YJ} characters`, YJ);
```

#### 4595. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38463` → after: `L38899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38899) · [Before (L38463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38463)

```diff
-           error: `${bt.message} at offset ${bt.offset}`
+           error: `${cJ.message} at offset ${cJ.offset}`
```

#### 4596. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38469` → after: `L38905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38905) · [Before (L38469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38469)

```diff
-   39873: (tt, jt, bt) => {
+   39906: (JJ, ZJ, cJ) => {
```

#### 4597. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38471-L38472` → after: `L38907-L38908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38907-L38908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38907-L38908) · [Before (L38471-L38472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38471-L38472)

```diff
-       e: () => mt,
-       h: () => et
+       b: () => GJ,
+       f: () => kJ
```

#### 4598. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38474-L38475` → after: `L38910-L38911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38910-L38911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38910-L38911) · [Before (L38474-L38475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38474-L38475)

```diff
-     var dt = bt(5751),
-       qt = bt(5781);
+     var eJ = cJ(5835),
+       sJ = cJ(5866);
```

#### 4599. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38484-L38486` → after: `L38920-L38922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38920-L38922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38920-L38922) · [Before (L38484-L38486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38484-L38486)

```diff
-     var Wt = bt(5800),
-       Dt = bt(39725),
-       Qt = bt(5798);
+     var WJ = cJ(5878),
+       PJ = cJ(39722),
+       xJ = cJ(5875);
```

#### 4600. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38512` → after: `L38948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38948) · [Before (L38512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38512)

```diff
-     var Tt = bt(5830);
+     var CJ = cJ(5910);
```

#### 4601. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38515` → after: `L38951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38951) · [Before (L38515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38515)

```diff
-       return jt < Tt.p || jt >= Tt.p + Tt.q || Math.floor(tt / Tt.x) === Math.floor(dt / Tt.x) && Math.floor(bt / Tt.x) === Math.floor(qt / Tt.x)
+       return ZJ < CJ.n || ZJ >= CJ.n + CJ.r || Math.floor(JJ / CJ.x) === Math.floor(eJ / CJ.x) && Math.floor(cJ / CJ.x) === Math.floor(sJ / CJ.x)
```

#### 4602. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38519-L38521` → after: `L38955-L38957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38955-L38957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38955-L38957) · [Before (L38519-L38521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38519-L38521)

```diff
-       it = new Set(Tt.O),
-       Rt = new Set([...Tt.O, "Belt Loader", "Fast Loader", rt]),
-       zt = new Set(Tt.t),
+       qJ = new Set(CJ.J),
+       jJ = new Set([...CJ.J, "Belt Loader", "Fast Loader", pJ]),
+       IJ = new Set(CJ.v),
```

#### 4603. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38533` → after: `L38969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38969) · [Before (L38533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38533)

```diff
-       return null !== (jt = null === (bt = dt.h[tt]) || void 0 === bt ? void 0 : bt.meta.rootName) && void 0 !== jt ? jt : ""
+       return null !== (ZJ = null === (cJ = eJ.k[JJ]) || void 0 === cJ ? void 0 : cJ.meta.rootName) && void 0 !== ZJ ? ZJ : ""
```

#### 4604. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38537` → after: `L38973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38973) · [Before (L38537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38537)

```diff
-       return Bt(tt) === Tt.i && (0, Tt._)(dt.h[tt].name)
+       return LJ(JJ) === CJ.g && (0, CJ.R)(eJ.k[JJ].name)
```

#### 4605. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38539-L38540` → after: `L38975-L38976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38975-L38976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38975-L38976) · [Before (L38539-L38540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38539-L38540)

```diff
-     var Nt = bt(5789),
-       vt = bt(5809);
+     var bJ = cJ(5870),
+       EJ = cJ(5890);
```

#### 4606. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38550-L38553` → after: `L38986-L38989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38986-L38989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L38986-L38989) · [Before (L38550-L38553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38550-L38553)

```diff
-       const qt = null === (jt = dt.h[tt]) || void 0 === jt ? void 0 : jt.meta;
-       return (null === qt || void 0 === qt ? void 0 : qt.rootName) !== vt.k ? null : {
-         rot: null !== (bt = qt.rot) && void 0 !== bt ? bt : 1,
-         half: (0, vt.c)(qt.rootName, qt.metaStr)
+       const sJ = null === (ZJ = eJ.k[JJ]) || void 0 === ZJ ? void 0 : ZJ.meta;
+       return (null === sJ || void 0 === sJ ? void 0 : sJ.rootName) !== EJ.n ? null : {
+         rot: null !== (cJ = sJ.rot) && void 0 !== cJ ? cJ : 1,
+         half: (0, EJ.d)(sJ.rootName, sJ.metaStr)
```

#### 4607. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38566-L38567` → after: `L39002-L39003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39002-L39003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39002-L39003) · [Before (L38566-L38567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38566-L38567)

```diff
-       const [Dt, Qt] = (0, vt.i)(Kt, Wt), Ct = Mt(tt, jt + Dt, bt, dt + Qt);
-       return null !== Ct && Ct.rot === Kt && Ct.half === vt.m[Wt]
+       const [PJ, xJ] = (0, EJ.j)(nJ, WJ), FJ = vJ(JJ, ZJ + PJ, cJ, eJ + xJ);
+       return null !== FJ && FJ.rot === nJ && FJ.half === EJ.r[WJ]
```

#### 4608. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38569` → after: `L39005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39005) · [Before (L38569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38569)

```diff
-     var ct = bt(39875);
+     var QJ = cJ(39914);
```

#### 4609. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38576` → after: `L39012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39012) · [Before (L38576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38576)

```diff
-         return "Stairs" === (null === (jt = dt.h[tt]) || void 0 === jt ? void 0 : jt.model)
+         return "Stairs" === (null === (ZJ = eJ.k[JJ]) || void 0 === ZJ ? void 0 : ZJ.model)
```

#### 4610. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38584-L38585` → after: `L39020-L39021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39020-L39021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39020-L39021) · [Before (L38584-L38585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38584-L38585)

```diff
-           Ct = Wt.half === Qt.b.top ? "top" : "bot";
-         return (0, dt.j)(`${dt.h[Kt].meta.rootName}|meta|rot${Wt.rot}|${Ct}${null===Dt?"":`|${Dt}`}`)
+           FJ = WJ.half === xJ.d.top ? "top" : "bot";
+         return (0, eJ.m)(`${eJ.k[nJ].meta.rootName}|meta|rot${WJ.rot}|${FJ}${null===PJ?"":`|${PJ}`}`)
```

#### 4611. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38591` → after: `L39027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39027) · [Before (L38591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38591)

```diff
-         } = dt.h[tt].meta;
+         } = eJ.k[JJ].meta;
```

#### 4612. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38626` → after: `L39062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39062) · [Before (L38626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38626)

```diff
-         this.reshapeOffsets = Kt, this.rootIds = new Set(qt.k.map((tt => (0, dt.j)(tt))))
+         this.reshapeOffsets = nJ, this.rootIds = new Set(sJ.d.map((JJ => (0, eJ.m)(JJ))))
```

#### 4613. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38630` → after: `L39066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39066) · [Before (L38630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38630)

```diff
-         const bt = null === (jt = dt.h[tt]) || void 0 === jt ? void 0 : jt.meta;
+         const cJ = null === (ZJ = eJ.k[JJ]) || void 0 === ZJ ? void 0 : ZJ.meta;
```

#### 4614. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38637` → after: `L39073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39073) · [Before (L38637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38637)

```diff
-         return dt.h[tt].meta.rootName === qt.t ? null : qt.t
+         return eJ.k[JJ].meta.rootName === sJ.l ? null : sJ.l
```

#### 4615. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38644` → after: `L39080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39080) · [Before (L38644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38644)

```diff
-         } = dt.h[Wt].meta;
+         } = eJ.k[WJ].meta;
```

#### 4616. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38646` → after: `L39082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39082) · [Before (L38646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38646)

```diff
-         return qt.z[Ct].forEach(((qt, Wt) => {
+         return sJ.r[FJ].forEach(((sJ, WJ) => {
```

#### 4617. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38649` → after: `L39085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39085) · [Before (L38649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38649)

```diff
-           const Tt = null === (Qt = dt.h[tt(jt + Vt, bt + pt, Kt + It)]) || void 0 === Qt ? void 0 : Qt.meta;
+           const CJ = null === (xJ = eJ.k[JJ(ZJ + hJ, cJ + SJ, nJ + RJ)]) || void 0 === xJ ? void 0 : xJ.meta;
```

#### 4618. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38651` → after: `L39087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39087) · [Before (L38651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38651)

```diff
-         })), (0, dt.j)((0, qt.h)(Qt, Ct, Jt))
+         })), (0, eJ.m)((0, sJ.c)(xJ, FJ, iJ))
```

#### 4619. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38653` → after: `L39089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39089) · [Before (L38653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38653)

```diff
-     }, ...Wt.c.map((tt => new Dt.c(tt))), new class {
+     }, ...WJ.d.map((JJ => new PJ.d(JJ))), new class {
```

#### 4620. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38659` → after: `L39095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39095) · [Before (L38659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38659)

```diff
-         return it.has(jt) || jt === Tt.i
+         return qJ.has(ZJ) || ZJ === CJ.g
```

#### 4621. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38663` → after: `L39099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39099) · [Before (L38663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38663)

```diff
-         return Rt.has(jt) || zt.has(jt) || jt === ot || jt === Tt.i || void 0 !== Tt.d[jt]
+         return jJ.has(ZJ) || IJ.has(ZJ) || ZJ === gJ || ZJ === CJ.g || void 0 !== CJ.b[ZJ]
```

#### 4622. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38669-L38672` → after: `L39105-L39108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39105-L39108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39105-L39108) · [Before (L38669-L38672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38669-L38672)

```diff
-         } = dt.h[Kt].meta;
-         return Dt === Tt.i ? Wt ? Kt : function(tt, jt, bt, qt, Kt) {
-           const [Wt, Dt] = Tt.f[Kt - 1];
-           for (let Qt = 1; Qt <= Tt.K; Qt++) {
+         } = eJ.k[nJ].meta;
+         return PJ === CJ.g ? WJ ? nJ : function(JJ, ZJ, cJ, sJ, nJ) {
+           const [WJ, PJ] = CJ.e[nJ - 1];
+           for (let xJ = 1; xJ <= CJ.I; xJ++) {
```

#### 4623. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38674` → after: `L39110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39110) · [Before (L38674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38674)

```diff
-             if (Bt(Vt) === Tt.i && dt.h[Vt].meta.rot === Kt && nt(jt, bt, qt, Ct, Jt)) return (0, dt.j)((0, Tt.hb)(Kt, !Yt(Vt)))
+             if (LJ(hJ) === CJ.g && eJ.k[hJ].meta.rot === nJ && tJ(ZJ, cJ, sJ, FJ, iJ)) return (0, eJ.m)((0, CJ.$)(nJ, !AJ(hJ)))
```

#### 4624. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38676-L38678` → after: `L39112-L39114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39112-L39114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39112-L39114) · [Before (L38676-L38678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38676-L38678)

```diff
-           return (0, dt.j)((0, Tt.hb)(Kt, !1))
-         }(tt, jt, bt, qt, Qt) : (0, dt.j)((0, Tt.R)(Dt, Qt, function(tt, jt, bt, qt, Kt) {
-           const [Wt, Dt] = Tt.f[Kt - 1], Qt = (Kt, Wt) => function(tt, jt, bt) {
+           return (0, eJ.m)((0, CJ.$)(nJ, !1))
+         }(JJ, ZJ, cJ, sJ, xJ) : (0, eJ.m)((0, CJ.K)(PJ, xJ, function(JJ, ZJ, cJ, sJ, nJ) {
+           const [WJ, PJ] = CJ.e[nJ - 1], xJ = (nJ, WJ) => function(JJ, ZJ, cJ) {
```

#### 4625. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38680` → after: `L39116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39116) · [Before (L38680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38680)

```diff
-             const Kt = null === (qt = dt.h[tt]) || void 0 === qt ? void 0 : qt.meta;
+             const nJ = null === (sJ = eJ.k[JJ]) || void 0 === sJ ? void 0 : sJ.meta;
```

#### 4626. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38685` → after: `L39121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39121) · [Before (L38685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38685)

```diff
-             const [Qt, Ct] = Tt.f[Kt.rot - 1];
+             const [xJ, FJ] = CJ.e[nJ.rot - 1];
```

#### 4627. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38688-L38689` → after: `L39124-L39125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39124-L39125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39124-L39125) · [Before (L38688-L38689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38688-L38689)

```diff
-             const Jt = dt.h[tt].name;
-             return (Wt === ot ? (0, Tt.eb)(Jt, Qt, Ct) : Wt === rt ? [(0, Tt.T)(Jt, Qt, Ct)] : []).some((tt => {
+             const iJ = eJ.k[JJ].name;
+             return (WJ === gJ ? (0, CJ.X)(iJ, xJ, FJ) : WJ === pJ ? [(0, CJ.M)(iJ, xJ, FJ)] : []).some((JJ => {
```

#### 4628. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38693` → after: `L39129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39129) · [Before (L38693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38693)

```diff
-           }(tt(jt + Kt, bt, qt + Wt), Kt, Wt), Ct = tt(jt - Wt, bt, qt - Dt), Jt = Bt(Ct) === ot && dt.h[Ct].meta.rot === Kt, Vt = 1 === Tt.d[Bt(tt(jt, bt - 1, qt))] || -1 === Tt.d[Bt(tt(jt, bt + 1, qt))];
+           }(JJ(ZJ + nJ, cJ, sJ + WJ), nJ, WJ), FJ = JJ(ZJ - WJ, cJ, sJ - PJ), iJ = LJ(FJ) === gJ && eJ.k[FJ].meta.rot === nJ, hJ = 1 === CJ.b[LJ(JJ(ZJ, cJ - 1, sJ))] || -1 === CJ.b[LJ(JJ(ZJ, cJ + 1, sJ))];
```

#### 4629. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38703` → after: `L39139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39139) · [Before (L38703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38703)

```diff
-         this.reshapeOffsets = Ot, this.rootId = (0, dt.j)(vt.k)
+         this.reshapeOffsets = HJ, this.rootId = (0, eJ.m)(EJ.n)
```

#### 4630. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38707` → after: `L39143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39143) · [Before (L38707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38707)

```diff
-         return (null === (jt = dt.h[tt]) || void 0 === jt ? void 0 : jt.meta.rootId) === this.rootId
+         return (null === (ZJ = eJ.k[JJ]) || void 0 === ZJ ? void 0 : ZJ.meta.rootId) === this.rootId
```

#### 4631. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38714` → after: `L39150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39150) · [Before (L38714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38714)

```diff
-         return (0, dt.j)((Qt = Dt.rot, null !== (Ct = Wt ? this.reshapedHalf(tt, jt, bt, qt, Dt) : this.placedHalf(tt, jt, bt, qt, Dt.rot)) ? (0, vt.b)(vt.k, Qt, Ct) : 1 === Qt ? vt.k : `${vt.k}|meta|rot${Qt}`));
+         return (0, eJ.m)((xJ = PJ.rot, null !== (FJ = WJ ? this.reshapedHalf(JJ, ZJ, cJ, sJ, PJ) : this.placedHalf(JJ, ZJ, cJ, sJ, PJ.rot)) ? (0, EJ.b)(EJ.n, xJ, FJ) : 1 === xJ ? EJ.n : `${EJ.n}|meta|rot${xJ}`));
```

#### 4632. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38718` → after: `L39154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39154) · [Before (L38718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38718)

```diff
-         const [Kt, Wt] = Nt.b[qt];
+         const [nJ, WJ] = bJ.c[sJ];
```

#### 4633. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38733-L38734` → after: `L39169-L39170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39169-L39170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39169-L39170) · [Before (L38733-L38734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38733-L38734)

```diff
-           const [Wt, Dt] = (0, vt.i)(qt.rot, Kt), Qt = Mt(tt, jt + Wt, bt, dt + Dt);
-           if (null !== Qt && Qt.rot === qt.rot && Qt.half === vt.m[Kt]) return Kt
+           const [WJ, PJ] = (0, EJ.j)(sJ.rot, nJ), xJ = vJ(JJ, ZJ + WJ, cJ, eJ + PJ);
+           if (null !== xJ && xJ.rot === sJ.rot && xJ.half === EJ.r[nJ]) return nJ
```

#### 4634. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38738` → after: `L39174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39174) · [Before (L38738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38738)

```diff
-     }, new ct.e];
+     }, new QJ.d];
```

#### 4635. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38750` → after: `L39186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39186) · [Before (L38750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38750)

```diff
-         if (dt.handles(tt)) return null !== (jt = null === (bt = dt.placedBy) || void 0 === bt ? void 0 : bt.call(dt, tt)) && void 0 !== jt ? jt : null
+         if (eJ.handles(JJ)) return null !== (ZJ = null === (cJ = eJ.placedBy) || void 0 === cJ ? void 0 : cJ.call(eJ, JJ)) && void 0 !== ZJ ? ZJ : null
```

#### 4636. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38755` → after: `L39191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39191) · [Before (L38755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38755)

```diff
-   39875: (tt, jt, bt) => {
+   39914: (JJ, ZJ, cJ) => {
```

#### 4637. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38757-L38759` → after: `L39193-L39195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39193-L39195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39193-L39195) · [Before (L38757-L38759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38757-L38759)

```diff
-       e: () => vt,
-       i: () => zt,
-       l: () => Rt
+       d: () => EJ,
+       g: () => IJ,
+       j: () => jJ
```

#### 4638. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38761-L38768` → after: `L39197-L39204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39197-L39204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39197-L39204) · [Before (L38761-L38768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38761-L38768)

```diff
-     var dt = bt(5751),
-       qt = bt(5770),
-       Kt = bt(5835),
-       Wt = bt(39880),
-       Dt = bt(5830);
-     const Qt = (0, Wt.L)("pipe"),
-       Ct = (0, Wt.L)("tank"),
-       Jt = (0, Wt.L)("port"),
+     var eJ = cJ(5835),
+       sJ = cJ(5851),
+       nJ = cJ(5919),
+       WJ = cJ(39916),
+       PJ = cJ(5910);
+     const xJ = (0, WJ.J)("pipe"),
+       FJ = (0, WJ.J)("tank"),
+       iJ = (0, WJ.J)("port"),
```

#### 4639. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38772` → after: `L39208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39208) · [Before (L38772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38772)

```diff
-       const dt = new Set([Kt.d, Kt.c, Vt, ...jt, ...bt, ...tt ? [Wt.n] : []]);
+       const eJ = new Set([nJ.h, nJ.e, hJ, ...ZJ, ...cJ, ...JJ ? [WJ.h] : []]);
```

#### 4640. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38779-L38780` → after: `L39215-L39216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39215-L39216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39215-L39216) · [Before (L38779-L38780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38779-L38780)

```diff
-         water: pt(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Wt.d]),
-         cryo: pt(!1, [Wt.d], [])
+         water: SJ(!0, ["Condenser"], ["Centrifuge", "Synthesizer", WJ.c]),
+         cryo: SJ(!1, [WJ.c], [])
```

#### 4641. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38794` → after: `L39230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39230) · [Before (L38794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38794)

```diff
-         return Wt.z.findIndex((tt => {
+         return WJ.t.findIndex((JJ => {
```

#### 4642. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38802` → after: `L39238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39238) · [Before (L38802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38802)

```diff
-       const bt = dt.h[tt],
+       const cJ = eJ.k[JJ],
```

#### 4643. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38806-L38810` → after: `L39242-L39246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39242-L39246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39242-L39246) · [Before (L38806-L38810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38806-L38810)

```diff
-       if ((0, Kt.i)(qt)) return (0, Wt.K)(bt.name) === jt ? Qt : null;
-       if (qt === Wt.n) return Ct;
-       if (qt === Vt) return bt.name.endsWith("|Water") ? Jt : null;
-       const [Tt, nt] = Dt.f[(bt.meta.rot || 1) - 1];
-       return (0, Wt.L)(pt.makers.has(qt) ? "maker" : "user", [-Tt, 0, -nt])
+       if ((0, nJ.m)(sJ)) return (0, WJ.G)(cJ.name) === ZJ ? xJ : null;
+       if (sJ === WJ.h) return FJ;
+       if (sJ === hJ) return cJ.name.endsWith("|Water") ? iJ : null;
+       const [CJ, tJ] = PJ.e[(cJ.meta.rot || 1) - 1];
+       return (0, WJ.J)(SJ.makers.has(sJ) ? "maker" : "user", [-CJ, 0, -tJ])
```

#### 4644. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38823` → after: `L39259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39259) · [Before (L38823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38823)

```diff
-         return null !== Rt && Dt.has(null !== (Vt = null === (pt = dt.h[ot]) || void 0 === pt ? void 0 : pt.meta.rootName) && void 0 !== Vt ? Vt : "") && !(0, Wt.M)(Qt, Rt, rt[Jt])
+         return null !== jJ && PJ.has(null !== (hJ = null === (SJ = eJ.k[gJ]) || void 0 === SJ ? void 0 : SJ.meta.rootName) && void 0 !== hJ ? hJ : "") && !(0, WJ.K)(xJ, jJ, pJ[iJ])
```

#### 4645. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38828-L38829` → after: `L39264-L39265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39264-L39265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39264-L39265) · [Before (L38828-L38829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38828-L38829)

```diff
-       const jt = dt.h[tt];
-       return jt ? (0, Wt.K)(jt.name) : null
+       const ZJ = eJ.k[JJ];
+       return ZJ ? (0, WJ.G)(ZJ.name) : null
```

#### 4646. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38838-L38839` → after: `L39274-L39275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39274-L39275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39274-L39275) · [Before (L38838-L38839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38838-L38839)

```diff
-             for (const bt of [!1, !0]) lt.set((0, Kt.l)(tt, jt, bt), {
-               zp: tt,
+             for (const cJ of [!1, !0]) wJ.set((0, nJ.o)(JJ, ZJ, cJ), {
+               BR: JJ,
```

#### 4647. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38847-L38848` → after: `L39283-L39284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39283-L39284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39283-L39284) · [Before (L38847-L38848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38847-L38848)

```diff
-       length: Kt.h + 1
-     }, ((tt, jt) => [(0, Kt.o)(jt), jt])));
+       length: nJ.j + 1
+     }, ((JJ, ZJ) => [(0, nJ.q)(ZJ), ZJ])));
```

#### 4648. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38855` → after: `L39291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39291) · [Before (L38855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38855)

```diff
-         const nt = null !== (Ct = null === (Jt = dt.h[tt(jt + pt, bt + It, qt + Tt)]) || void 0 === Jt ? void 0 : Jt.name) && void 0 !== Ct ? Ct : "",
+         const tJ = null !== (FJ = null === (iJ = eJ.k[JJ(ZJ + SJ, cJ + RJ, sJ + CJ)]) || void 0 === iJ ? void 0 : iJ.name) && void 0 !== FJ ? FJ : "",
```

#### 4649. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38857` → after: `L39293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39293) · [Before (L38857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38857)

```diff
-         return ot ? ot.zp === Kt && ot.full : (null !== (Vt = function(tt) {
+         return gJ ? gJ.BR === nJ && gJ.full : (null !== (hJ = function(JJ) {
```

#### 4650. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38859-L38860` → after: `L39295-L39296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39295-L39296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39295-L39296) · [Before (L38859-L38860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38859-L38860)

```diff
-           return null !== (jt = Yt.get(tt)) && void 0 !== jt ? jt : null
-         }(nt)) && void 0 !== Vt ? Vt : 0) > 0
+           return null !== (ZJ = AJ.get(JJ)) && void 0 !== ZJ ? ZJ : null
+         }(tJ)) && void 0 !== hJ ? hJ : 0) > 0
```

#### 4651. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38872` → after: `L39308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39308) · [Before (L38872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38872)

```diff
-         return Tt.has(null !== (jt = null === (bt = dt.h[tt]) || void 0 === bt ? void 0 : bt.meta.rootName) && void 0 !== jt ? jt : "")
+         return CJ.has(null !== (ZJ = null === (cJ = eJ.k[JJ]) || void 0 === cJ ? void 0 : cJ.meta.rootName) && void 0 !== ZJ ? ZJ : "")
```

#### 4652. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38876` → after: `L39312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39312) · [Before (L38876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38876)

```diff
-         return (null === (jt = dt.h[tt]) || void 0 === jt ? void 0 : jt.meta.rootName) === Kt.c ? Kt.d : null
+         return (null === (ZJ = eJ.k[JJ]) || void 0 === ZJ ? void 0 : ZJ.meta.rootName) === nJ.e ? nJ.h : null
```

#### 4653. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38880-L38881` → after: `L39316-L39317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39316-L39317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39316-L39317) · [Before (L38880-L38881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38880-L38881)

```diff
-         const It = null !== (Jt = null === (Vt = dt.h[Dt]) || void 0 === Vt ? void 0 : Vt.name) && void 0 !== Jt ? Jt : "",
-           Tt = Ct || It !== Kt.d ? null !== (pt = (0, Wt.K)(It)) && void 0 !== pt ? pt : "water" : function(tt, jt, bt, dt) {
+         const RJ = null !== (iJ = null === (hJ = eJ.k[PJ]) || void 0 === hJ ? void 0 : hJ.name) && void 0 !== iJ ? iJ : "",
+           CJ = FJ || RJ !== nJ.h ? null !== (SJ = (0, WJ.G)(RJ)) && void 0 !== SJ ? SJ : "water" : function(JJ, ZJ, cJ, eJ) {
```

#### 4654. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38885` → after: `L39321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39321) · [Before (L38885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38885)

```diff
-               return null !== Vt && "port" !== Vt.kind && (0, Wt.M)(Qt, Vt, rt[Kt])
+               return null !== hJ && "port" !== hJ.kind && (0, WJ.K)(xJ, hJ, pJ[nJ])
```

#### 4655. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38894` → after: `L39330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39330) · [Before (L38894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38894)

```diff
-               It && (0, Wt.M)(Qt, It, rt[Ct]) && (Kt |= 1 << Ct)
+               RJ && (0, WJ.K)(xJ, RJ, pJ[FJ]) && (nJ |= 1 << FJ)
```

#### 4656. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38901` → after: `L39337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39337) · [Before (L38901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38901)

```diff
-         return (0, dt.j)((0, Kt.l)(Tt, nt, Rt))
+         return (0, eJ.m)((0, nJ.o)(CJ, tJ, jJ))
```

#### 4657. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38905` → after: `L39341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39341) · [Before (L38905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38905)

```diff
-   39904: (tt, jt, bt) => {
+   39937: (JJ, ZJ, cJ) => {
```

#### 4658. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38908` → after: `L39344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39344) · [Before (L38908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38908)

```diff
-       d: () => Qt
+       c: () => xJ
```

#### 4659. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38910` → after: `L39346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39346) · [Before (L38910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38910)

```diff
-     var dt = bt(365),
+     var eJ = cJ(387),
```

#### 4660. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38912` → after: `L39348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39348) · [Before (L38912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38912)

```diff
-       Kt = bt(39912),
+       nJ = cJ(39940),
```

#### 4661. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38923-L38924` → after: `L39359-L39360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39359-L39360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39359-L39360) · [Before (L38923-L38924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38923-L38924)

```diff
-         zN: function(tt, jt) {},
-         PU: null,
+         qE: function(JJ, ZJ) {},
+         wG: null,
```

#### 4662. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38927` → after: `L39363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39363) · [Before (L38927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38927)

```diff
-             const jt = tt.lN.xZ("collideEntitiesProjectile");
+             const ZJ = JJ.aE.bY("collideEntitiesProjectile");
```

#### 4663. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38939-L38942` → after: `L39375-L39378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39375-L39378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39375-L39378) · [Before (L38939-L38942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38939-L38942)

```diff
-         Kt = tt.lN.Dk(jt),
-         Wt = tt.lN.W8(jt),
-         Dt = [Kt.TV.base[0] + Wt.width / 2, Kt.TV.base[1] + Wt.height / 2, Kt.TV.base[2] + Wt.width / 2];
-       qt().add(Dt, Dt, null !== (bt = Wt.ZV) && void 0 !== bt ? bt : tt.ZV), Vt(tt, tt.lN.getState(jt, "collideEntitiesProjectile"), dt, Dt)
+         nJ = JJ.aE.PD(ZJ),
+         WJ = JJ.aE.WU(ZJ),
+         PJ = [nJ.OS.base[0] + WJ.width / 2, nJ.OS.base[1] + WJ.height / 2, nJ.OS.base[2] + WJ.width / 2];
+       sJ().add(PJ, PJ, null !== (cJ = WJ.hR) && void 0 !== cJ ? cJ : JJ.hR), hJ(JJ, JJ.aE.getState(ZJ, "collideEntitiesProjectile"), eJ, PJ)
```

#### 4664. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38948` → after: `L39384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39384) · [Before (L38948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38948)

```diff
-       let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.lN.zB(jt.uZ);
+       let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JJ.aE.vI(ZJ.EY);
```

#### 4665. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38955-L38956` → after: `L39391-L39392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39391-L39392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39391-L39392) · [Before (L38955-L38956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38955-L38956)

```diff
-         if (!tt.lN.Vbt(dt.uZ, "collideEntities")) continue;
-         if (!dt.Sqt) continue;
+         if (!JJ.aE.wZJ(eJ.EY, "collideEntities")) continue;
+         if (!eJ.beJ) continue;
```

#### 4666. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38958` → after: `L39394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39394) · [Before (L38958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38958)

```diff
-         if (Dt = jt._lastPos, Qt = Jt[qt], (Dt[0] >= Qt[0][0] && Dt[0] <= Qt[1][0] && Dt[1] >= Qt[0][1] && Dt[1] <= Qt[1][1] && Dt[2] >= Qt[0][2] && Dt[2] <= Qt[1][2] || Math.abs(Vt) <= Kt) && (jt.callback(dt.uZ), !tt.lN.Vbt(jt.uZ, "collideEntitiesProjectile"))) break
+         if (PJ = ZJ._lastPos, xJ = iJ[sJ], (PJ[0] >= xJ[0][0] && PJ[0] <= xJ[1][0] && PJ[1] >= xJ[0][1] && PJ[1] <= xJ[1][1] && PJ[2] >= xJ[0][2] && PJ[2] <= xJ[1][2] || Math.abs(hJ) <= nJ) && (ZJ.callback(eJ.EY), !JJ.aE.wZJ(ZJ.EY, "collideEntitiesProjectile"))) break
```

#### 4667. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38965` → after: `L39401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39401) · [Before (L38965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38965)

```diff
-       const jt = tt.lN.xZ("collideEntities");
+       const ZJ = JJ.aE.bY("collideEntities");
```

#### 4668. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38968-L38970` → after: `L39404-L39406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39404-L39406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39404-L39406) · [Before (L38968-L38970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38968-L38970)

```diff
-         const Wt = tt.lN.W8(jt[Kt].uZ),
-           Dt = jt[Kt].vqt / 2,
-           Qt = jt[Kt].Oqt / 2;
+         const WJ = JJ.aE.WU(ZJ[nJ].EY),
+           PJ = ZJ[nJ].LeJ / 2,
+           xJ = ZJ[nJ].AeJ / 2;
```

#### 4669. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38972-L38974` → after: `L39408-L39410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39408-L39410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39408-L39410) · [Before (L38972-L38974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38972-L38974)

```diff
-           [Wt.Jqt[0] - Dt, Wt.Jqt[1] - Qt, Wt.Jqt[2] - Dt],
-           [Wt.Jqt[3] + Dt, Wt.Jqt[4] + Qt, Wt.Jqt[5] + Dt]
-         ], qt().add(Jt[Kt][0], Jt[Kt][0], null !== (bt = Wt.ZV) && void 0 !== bt ? bt : tt.ZV), qt().add(Jt[Kt][1], Jt[Kt][1], null !== (dt = Wt.ZV) && void 0 !== dt ? dt : tt.ZV)
+           [WJ.PeJ[0] - PJ, WJ.PeJ[1] - xJ, WJ.PeJ[2] - PJ],
+           [WJ.PeJ[3] + PJ, WJ.PeJ[4] + xJ, WJ.PeJ[5] + PJ]
+         ], sJ().add(iJ[nJ][0], iJ[nJ][0], null !== (cJ = WJ.hR) && void 0 !== cJ ? cJ : JJ.hR), sJ().add(iJ[nJ][1], iJ[nJ][1], null !== (eJ = WJ.hR) && void 0 !== eJ ? eJ : JJ.hR)
```

#### 4670. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38979` → after: `L39415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39415) · [Before (L38979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38979)

```diff
-   39168: (tt, jt, bt) => {
+   39184: (JJ, ZJ, cJ) => {
```

#### 4671. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38982` → after: `L39418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39418) · [Before (L38982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38982)

```diff
-       h: () => Jt
+       g: () => iJ
```

#### 4672. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38984-L38986` → after: `L39420-L39422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39420-L39422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39420-L39422) · [Before (L38984-L38986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38984-L38986)

```diff
-     var dt = bt(39147),
-       qt = bt(7407),
-       Kt = bt(7405);
+     var eJ = cJ(39166),
+       sJ = cJ(7537),
+       nJ = cJ(7535);
```

#### 4673. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38989-L38990` → after: `L39425-L39426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39425-L39426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39425-L39426) · [Before (L38989-L38990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38989-L38990)

```diff
-         this.uZ = void 0, this.maxSpeed = 4, this.moveForce = 80, this.responsiveness = 20, this.movingFriction = 0, this.standingFriction = 5, this.boatStandingFriction = .4, this.gliderFriction = 0, this.airMoveMult = 1, this.jumpForce = 0, this.jumpTime = 500, this.isGliding = … [truncated]
-           type: qt.t.DEFAULT,
+         this.EY = void 0, this.maxSpeed = 4, this.moveForce = 80, this.responsiveness = 20, this.movingFriction = 0, this.standingFriction = 5, this.boatStandingFriction = .4, this.gliderFriction = 0, this.airMoveMult = 1, this.jumpForce = 0, this.jumpTime = 500, this.isGliding = … [truncated]
+           type: sJ.o.DEFAULT,
```

#### 4674. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38996` → after: `L39432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39432) · [Before (L38996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L38996)

```diff
-         }, this.fb = 0, this.steeringHeading = 0, this._steeringHeadingPrevTick = 0, this._steeringActiveLastTick = !1, this._lastTickVelocity = [0, 0, 0], this._beenOnSolidGroundSinceBhopBounce = !0, this.movementType = qt.p.NORMAL, this.movementTypeLastTick = qt.p.NORMAL, this. … [truncated]
+         }, this.fb = 0, this.steeringHeading = 0, this._steeringHeadingPrevTick = 0, this._steeringActiveLastTick = !1, this._lastTickVelocity = [0, 0, 0], this._beenOnSolidGroundSinceBhopBounce = !0, this.movementType = sJ.k.NORMAL, this.movementTypeLastTick = sJ.k.NORMAL, this. … [truncated]
```

#### 4675. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39005` → after: `L39441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39441) · [Before (L39005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39005)

```diff
-         return this.BV.lN.Dk(this.uZ).atRestY() < 0
+         return this.mS.aE.PD(this.EY).atRestY() < 0
```

#### 4676. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39011` → after: `L39447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39447) · [Before (L39011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39011)

```diff
-         return (0, dt.i)(this.BV, this.uZ, !1)
+         return (0, eJ.g)(this.mS, this.EY, !1)
```

#### 4677. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39014` → after: `L39450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39450) · [Before (L39014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39014)

```diff
-         return tt === qt.p.GLIDING ? this.hitWhilstGliding : this.hitWhilstFloating
+         return JJ === sJ.k.GLIDING ? this.hitWhilstGliding : this.hitWhilstFloating
```

#### 4678. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39017` → after: `L39453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39453) · [Before (L39017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39017)

```diff
-         tt === qt.p.GLIDING ? this.hitWhilstGliding = jt : this.hitWhilstFloating = jt
+         JJ === sJ.k.GLIDING ? this.hitWhilstGliding = ZJ : this.hitWhilstFloating = ZJ
```

#### 4679. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39023` → after: `L39459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39459) · [Before (L39023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39023)

```diff
-       const jt = tt.lN.sbt(tt.xG);
+       const ZJ = JJ.aE.YZJ(JJ.Yk);
```

#### 4680. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39032-L39033` → after: `L39468-L39469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39468-L39469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39468-L39469) · [Before (L39032-L39033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39032-L39033)

```diff
-         zN: (jt, bt) => {
-           bt.BV = tt, Dt = bt.isInCobweb, Qt = bt.isInFluid
+         qE: (ZJ, cJ) => {
+           cJ.mS = JJ, PJ = cJ.isInCobweb, xJ = cJ.isInFluid
```

#### 4681. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39035` → after: `L39471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39471) · [Before (L39035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39035)

```diff
-         PU: null,
+         wG: null,
```

#### 4682. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39040` → after: `L39476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39476) · [Before (L39040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39040)

```diff
-   38648: (tt, jt, bt) => {
+   38689: (JJ, ZJ, cJ) => {
```

#### 4683. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39042` → after: `L39478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39478) · [Before (L39042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39042)

```diff
-       b: () => dt
+       c: () => eJ
```

#### 4684. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39076` → after: `L39512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39512) · [Before (L39076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39076)

```diff
-   39288: (tt, jt, bt) => {
+   39306: (JJ, ZJ, cJ) => {
```

#### 4685. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39078-L39082` → after: `L39514-L39519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39514-L39519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39514-L39519) · [Before (L39078-L39082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39078-L39082)

```diff
-       e: () => ot,
-       h: () => Wt,
-       k: () => It,
-       l: () => Vt,
-       p: () => Jt,
+       B: () => CJ,
+       d: () => gJ,
+       g: () => WJ,
+       j: () => RJ,
+       m: () => hJ,
+       o: () => iJ,
```

#### 4686. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39086` → after: `L39522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39522) · [Before (L39086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39086)

```diff
-       y: () => Tt
+       z: () => tJ
```

#### 4687. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39088-L39090` → after: `L39524-L39526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39524-L39526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39524-L39526) · [Before (L39088-L39090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39088-L39090)

```diff
-     var dt = bt(182),
-       qt = bt(5751),
-       Kt = bt(39297);
+     var eJ = cJ(186),
+       sJ = cJ(5835),
+       nJ = cJ(39314);
```

#### 4688. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39093` → after: `L39529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39529) · [Before (L39093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39093)

```diff
-       return null !== jt && void 0 !== jt ? jt : tt ? 0 : dt.e.ezBridgeGrowMs
+       return null !== ZJ && void 0 !== ZJ ? ZJ : JJ ? 0 : eJ.h.ezBridgeGrowMs
```

#### 4689. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39118-L39119` → after: `L39554-L39555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39554-L39555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39554-L39555) · [Before (L39118-L39119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39118-L39119)

```diff
-       const jt = qt.h[tt];
-       return !!jt && (!(tt in Kt.g) && (jt.model ? "Slab" === jt.model : !jt.twoDBlockItem))
+       const ZJ = sJ.k[JJ];
+       return !!ZJ && (!(JJ in nJ.f) && (ZJ.model ? "Slab" === ZJ.model : !ZJ.twoDBlockItem))
```

#### 4690. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39131` → after: `L39567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39567) · [Before (L39131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39131)

```diff
-       return It(jt.startedAtMs, jt.endsAtMs, bt) >= dt ? jt : tt
+       return RJ(ZJ.startedAtMs, ZJ.endsAtMs, cJ) >= eJ ? ZJ : JJ
```

#### 4691. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39145` → after: `L39581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39581) · [Before (L39145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39145)

```diff
-   39216: (tt, jt, bt) => {
+   39235: (JJ, ZJ, cJ) => {
```

#### 4692. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39150-L39151` → after: `L39586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39586) · [Before (L39150-L39151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39150-L39151)

```diff
-       A: () => rt,
-       E: () => nt,
+       c: () => gJ,
```

#### 4693. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39154-L39155` → after: `L39590-L39592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39590-L39592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39590-L39592) · [Before (L39154-L39155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39154-L39155)

```diff
-       k: () => lt,
-       o: () => Yt,
+       i: () => PJ,
+       j: () => WJ,
+       n: () => nJ,
```

#### 4694. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39157-L39159` → after: `L39594-L39595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39594-L39595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39594-L39595) · [Before (L39157-L39159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39157-L39159)

```diff
-       u: () => Wt,
-       v: () => Kt,
-       y: () => Qt
+       t: () => pJ,
+       u: () => tJ
```

#### 4695. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39183` → after: `L39619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39619) · [Before (L39183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39183)

```diff
-       return `~${function(tt){return tt.length<2?tt:":"===tt[1]?tt[0]:tt[0]+tt[1]}(jt)}~${tt}`
+       return `~${function(JJ){return JJ.length<2?JJ:":"===JJ[1]?JJ[0]:JJ[0]+JJ[1]}(ZJ)}~${JJ}`
```

#### 4696. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39229` → after: `L39665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39665) · [Before (L39229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39229)

```diff
-       if (bt <= jt) return `t ${tt}`;
+       if (cJ <= ZJ) return `t ${JJ}`;
```

#### 4697. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39263` → after: `L39699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39699) · [Before (L39263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39263)

```diff
-   39697: (tt, jt, bt) => {
+   39680: (JJ, ZJ, cJ) => {
```

#### 4698. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39267` → after: `L39702-L39703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39702-L39703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39702-L39703) · [Before (L39267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39267)

```diff
-       i: () => Ct
+       i: () => PJ,
+       k: () => FJ
```

#### 4699. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39269-L39271` → after: `L39705-L39707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39705-L39707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39705-L39707) · [Before (L39269-L39271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39269-L39271)

```diff
-     var dt = bt(7407),
-       qt = bt(348),
-       Kt = bt(645);
+     var eJ = cJ(7537),
+       sJ = cJ(378),
+       nJ = cJ(640);
```

#### 4700. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39289` → after: `L39725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39725) · [Before (L39289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39289)

```diff
-         if (Wt(qt)) jt += null !== (bt = qt.amount) && void 0 !== bt ? bt : 1
+         if (WJ(sJ)) ZJ += null !== (cJ = sJ.amount) && void 0 !== cJ ? cJ : 1
```

#### 4701. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39295-L39297` → after: `L39731-L39733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39731-L39733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39731-L39733) · [Before (L39295-L39297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39295-L39297)

```diff
-       if (bt !== dt.p.GLIDING && Kt !== dt.p.GLIDING) return;
-       const Wt = tt.lN.sbt(jt);
-       if (Wt.gliderFuelCooldownEnd = 0, bt === dt.p.GLIDING) {
+       if (cJ !== eJ.k.GLIDING && nJ !== eJ.k.GLIDING) return;
+       const WJ = JJ.aE.YZJ(ZJ);
+       if (WJ.gliderFuelCooldownEnd = 0, cJ === eJ.k.GLIDING) {
```

#### 4702. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39299-L39300` → after: `L39735-L39736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39735-L39736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39735-L39736) · [Before (L39299-L39300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39299-L39300)

```diff
-         const bt = null === (Qt = tt.lN.jdt(jt)) || void 0 === Qt ? void 0 : Qt.inventory;
-         bt && null !== Dt(bt) && tt.bloxd.startGliderFuelCooldown(jt, Wt, qt.h.getFirecrackerCooldownMultiplier(bt.getItemAtSelectedSlot()))
+         const cJ = null === (xJ = JJ.aE.scJ(ZJ)) || void 0 === xJ ? void 0 : xJ.inventory;
+         cJ && null !== PJ(cJ) && JJ.bloxd.startGliderFuelCooldown(ZJ, WJ, sJ.f.getFirecrackerCooldownMultiplier(cJ.getItemAtSelectedSlot()))
```

#### 4703. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39304` → after: `L39740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39740) · [Before (L39304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39304)

```diff
-   38291: (tt, jt, bt) => {
+   38313: (JJ, ZJ, cJ) => {
```

#### 4704. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39313` → after: `L39749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39749) · [Before (L39313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39313)

```diff
-   39518: (tt, jt, bt) => {
+   39487: (JJ, ZJ, cJ) => {
```

#### 4705. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39321` → after: `L39756-L39757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39756-L39757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39756-L39757) · [Before (L39321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39321)

```diff
-       p: () => qt
+       p: () => iJ,
+       s: () => sJ
```

#### 4706. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39323` → after: `L39759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39759) · [Before (L39323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39323)

```diff
-     var dt = bt(2966);
+     var eJ = cJ(3056);
```

#### 4707. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39326` → after: `L39762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39762) · [Before (L39326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39326)

```diff
-       const jt = new dt.i(`blockBreakDrop|${tt}`);
+       const ZJ = new eJ.h(`blockBreakDrop|${JJ}`);
```

#### 4708. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39331` → after: `L39767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39767) · [Before (L39331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39331)

```diff
-       tt.gravityMultiplier = 2, tt.friction = 4, tt.AW = .02, tt.GV = 0, tt.fluidDrag = .2
+       JJ.gravityMultiplier = 2, JJ.friction = 4, JJ.RP = .02, JJ.xR = 0, JJ.fluidDrag = .2
```

#### 4709. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39356` → after: `L39792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39792) · [Before (L39356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39356)

```diff
-   39692: (tt, jt, bt) => {
+   39671: (JJ, ZJ, cJ) => {
```

#### 4710. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39359` → after: `L39795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39795) · [Before (L39359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39359)

```diff
-       f: () => Kt
+       d: () => nJ
```

#### 4711. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39386` → after: `L39822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39822) · [Before (L39386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39386)

```diff
-   38399: (tt, jt, bt) => {
+   38413: (JJ, ZJ, cJ) => {
```

#### 4712. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39403-L39406` → after: `L39839-L39842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39839-L39842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39839-L39842) · [Before (L39403-L39406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39403-L39406)

```diff
-       e: () => Wt,
-       h: () => dt,
-       k: () => Kt,
-       o: () => qt
+       d: () => WJ,
+       f: () => eJ,
+       g: () => nJ,
+       j: () => sJ
```

#### 4713. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39409` → after: `L39845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39845) · [Before (L39409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39409)

```diff
-   38391: (tt, jt, bt) => {
+   38407: (JJ, ZJ, cJ) => {
```

#### 4714. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39411` → after: `L39847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39847) · [Before (L39411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39411)

```diff
-       b: () => Ct
+       c: () => FJ
```

#### 4715. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39413-L39414` → after: `L39849-L39850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39849-L39850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39849-L39850) · [Before (L39413-L39414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39413-L39414)

```diff
-     var dt = bt(38399),
-       qt = bt(5751);
+     var eJ = cJ(38413),
+       sJ = cJ(5835);
```

#### 4716. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39419` → after: `L39855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39855) · [Before (L39419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39419)

```diff
-     for (const Jt of Object.keys(qt.l))(0, dt.h)(Jt) ? Kt.push(Jt) : (0, dt.o)(Jt) && Wt.push(Jt), (0, dt.k)(Jt) && Dt.push(Jt), (Jt.includes(" Bed Head") || Jt.includes(" Strongbed Head")) && Qt.push(Jt);
+     for (const iJ of Object.keys(sJ.q))(0, eJ.f)(iJ) ? nJ.push(iJ) : (0, eJ.j)(iJ) && WJ.push(iJ), (0, eJ.g)(iJ) && PJ.push(iJ), (iJ.includes(" Bed Head") || iJ.includes(" Strongbed Head")) && xJ.push(iJ);
```

#### 4717. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39429` → after: `L39865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39865) · [Before (L39429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39429)

```diff
-   39940: (tt, jt, bt) => {
+   39970: (JJ, ZJ, cJ) => {
```

#### 4718. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39432` → after: `L39868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39868) · [Before (L39432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39432)

```diff
-       g: () => Jt
+       h: () => iJ
```

#### 4719. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39434-L39435` → after: `L39870-L39871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39870-L39871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39870-L39871) · [Before (L39434-L39435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39434-L39435)

```diff
-     var dt = bt(39931),
-       qt = bt(39946);
+     var eJ = cJ(39962),
+       sJ = cJ(39973);
```

#### 4720. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39444` → after: `L39880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39880) · [Before (L39444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39444)

```diff
-       const Jt = (0, dt.d)(jt),
+       const iJ = (0, eJ.b)(ZJ),
```

#### 4721. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39449-L39452` → after: `L39885-L39888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39885-L39888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39885-L39888) · [Before (L39449-L39452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39449-L39452)

```diff
-         nt = Math.min(Math.max(Vt * tt, Wt), qt.f),
-         ot = Math.min(Math.max(pt * tt, Dt), qt.c),
-         rt = Math.max(It * Math.min(tt, qt.f / Vt), Qt),
-         it = Math.max(Tt * Math.min(tt, qt.c / pt), Ct);
+         tJ = Math.min(Math.max(hJ * JJ, WJ), sJ.g),
+         gJ = Math.min(Math.max(SJ * JJ, PJ), sJ.e),
+         pJ = Math.max(RJ * Math.min(JJ, sJ.g / hJ), xJ),
+         qJ = Math.max(CJ * Math.min(JJ, sJ.e / SJ), FJ);
```

#### 4722. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39458` → after: `L39894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39894) · [Before (L39458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39458)

```diff
-         shadowSize: Kt * tt * (null !== (bt = Jt.modelScale) && void 0 !== bt ? bt : 1)
+         shadowSize: nJ * JJ * (null !== (cJ = iJ.modelScale) && void 0 !== cJ ? cJ : 1)
```

#### 4723. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39462` → after: `L39898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39898) · [Before (L39462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39462)

```diff
-   39204: (tt, jt, bt) => {
+   39228: (JJ, ZJ, cJ) => {
```

#### 4724. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39466` → after: `L39901-L39902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39901-L39902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39901-L39902) · [Before (L39466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39466)

```diff
-       f: () => Dt
+       f: () => FJ,
+       i: () => PJ
```

#### 4725. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39468-L39469` → after: `L39904-L39905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39904-L39905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39904-L39905) · [Before (L39468-L39469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39468-L39469)

```diff
-     var dt = bt(39206),
-       qt = bt(3966),
+     var eJ = cJ(39230),
+       sJ = cJ(4039),
```

#### 4726. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39473` → after: `L39909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39909) · [Before (L39473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39473)

```diff
-       return `${tt}|${jt}|${bt}`
+       return `${JJ}|${ZJ}|${cJ}`
```

#### 4727. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39480` → after: `L39916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/90.js#L39916) · [Before (L39480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/90.js#L39480)

```diff
-     const Qt = bt(182).e.VJ;
+     const xJ = cJ(186).h.kh;
```
