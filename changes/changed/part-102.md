# Changed — Bundle Modifications Report (Part 102 / 154)

- **Updated at**: `2026-11-29T02:01 JST`
- **Part**: `102 / 154` (**423** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 101](part-101.md) · [Part 103 →](part-103.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/90.js` (welxxc.ffac0572 → 2ftl9.b431fc5e · continued)

- **File**: `bundles/bloxd.io/chunks/js/90.js` (4845 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20)

#### 4292. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L33910` → after: `L33823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R33823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L33823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L33823) · [Before (L33910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L33910)

```diff
-         let wb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eb.c.length;
+         let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dt.e.length;
```

#### 4293. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L33917-L33918` → after: `L33830-L33831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R33830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L33830-L33831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L33830-L33831) · [Before (L33917-L33918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L33917-L33918)

```diff
-           if (bb.typeObj.stackable && (0 === bb.amount || null === bb.amount)) return console.error(new Error(`Stackable object ${bb.name} is being picked up with amount ${bb.amount}. Nothing will be added to inventory.`).stack), Mb;
-           if (bb.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${bb.name} ${bb.amount}`).stack), Mb
+           if (tt.typeObj.stackable && (0 === tt.amount || null === tt.amount)) return console.error(new Error(`Stackable object ${tt.name} is being picked up with amount ${tt.amount}. Nothing will be added to inventory.`).stack), bt;
+           if (tt.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${tt.name} ${tt.amount}`).stack), bt
```

#### 4294. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L33927-L33928` → after: `L33840-L33841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R33840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L33840-L33841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L33840-L33841) · [Before (L33927-L33928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L33927-L33928)

```diff
-             if (wb && (0, tb.b)(wb, bb)) {
-               if (wb.amount <= 0 || null === wb.amount) return console.error(new Error(`Found item with different amount type to current item ${bb.name} ${wb.name} ${bb.amount} ${wb.amount}`).stack), Mb;
+             if (jt && (0, It.c)(jt, tt)) {
+               if (jt.amount <= 0 || null === jt.amount) return console.error(new Error(`Found item with different amount type to current item ${tt.name} ${jt.name} ${tt.amount} ${jt.amount}`).stack), bt;
```

#### 4295. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L33967` → after: `L33880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R33880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L33880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L33880) · [Before (L33967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L33967)

```diff
-         return null !== this.items[bb] && (null === this.items[bb].amount ? this.items[bb] = null : (this.items[bb].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[bb].name} ${this.items[bb].amount}`)), this.items[bb].amount  … [truncated]
+         return null !== this.items[tt] && (null === this.items[tt].amount ? this.items[tt] = null : (this.items[tt].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[tt].name} ${this.items[tt].amount}`)), this.items[tt].amount  … [truncated]
```

#### 4296. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L33996` → after: `L33909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R33909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L33909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L33909) · [Before (L33996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L33996)

```diff
-           const Hb = this.hU.bloxd.getItemTypeObj(wb);
+           const qt = this.BV.bloxd.getItemTypeObj(jt);
```

#### 4297. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34008` → after: `L33921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R33921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L33921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L33921) · [Before (L34008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34008)

```diff
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eb.c.length;
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dt.e.length;
```

#### 4298. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34012` → after: `L33925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R33925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L33925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L33925) · [Before (L34012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34012)

```diff
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eb.c.length,
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dt.e.length,
```

#### 4299. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34018` → after: `L33931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R33931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L33931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L33931) · [Before (L34018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34018)

```diff
-         let wb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length - eb.c.length;
+         let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length - dt.e.length;
```

#### 4300. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34036` → after: `L33949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R33949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L33949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L33949) · [Before (L34036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34036)

```diff
-         this.state.selectedItem = this.items[this._selectedSlotI], eb && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || bb : null === (wb = (Mb = this.state).onInventoryUpdate) || void 0 === wb || wb.call(Mb, bb))
+         this.state.selectedItem = this.items[this._selectedSlotI], dt && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || tt : null === (jt = (bt = this.state).onInventoryUpdate) || void 0 === jt || jt.call(bt, tt))
```

#### 4301. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34061` → after: `L33974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R33974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L33974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L33974) · [Before (L34061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34061)

```diff
-               console.error(new Error(`Found item ${Mb.name} with amount ${Mb.amount}`).stack);
+               console.error(new Error(`Found item ${bt.name} with amount ${bt.amount}`).stack);
```

#### 4302. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34074` → after: `L33987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R33987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L33987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L33987) · [Before (L34074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34074)

```diff
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eb.c.length,
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dt.e.length,
```

#### 4303. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34082-L34084` → after: `L33995-L33997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R33995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L33995-L33997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L33995-L33997) · [Before (L34082-L34084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34082-L34084)

```diff
-         if (!this.hU.bloxd.MO.metadatas[bb.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${bb.name}`).stack), !1;
-         const wb = this.hU.bloxd.getItemTypeObj(bb.name);
-         return wb.stackable && null === bb.amount ? (console.error(new Error(`Checked stackable item ${bb.name} with null amount`).stack), !1) : wb.stackable || null === bb.amount ? wb.stackable && bb.amount <= 0 ? (console.error(new Error(`Checked stackable item ${bb.name} with  … [truncated]
+         if (!this.BV.bloxd.DJ.metadatas[tt.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${tt.name}`).stack), !1;
+         const jt = this.BV.bloxd.getItemTypeObj(tt.name);
+         return jt.stackable && null === tt.amount ? (console.error(new Error(`Checked stackable item ${tt.name} with null amount`).stack), !1) : jt.stackable || null === tt.amount ? jt.stackable && tt.amount <= 0 ? (console.error(new Error(`Checked stackable item ${tt.name} with  … [truncated]
```

#### 4304. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34091` → after: `L34004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34004) · [Before (L34091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34091)

```diff
-         eb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hb.j;
+         dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qt.h;
```

#### 4305. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34099` → after: `L34012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34012) · [Before (L34099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34099)

```diff
-         bS: bb,
+         uZ: tt,
```

#### 4306. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34107` → after: `L34020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34020) · [Before (L34107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34107)

```diff
-   39426: (bb, wb, Mb) => {
+   39710: (tt, jt, bt) => {
```

#### 4307. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34111-L34117` → after: `L34024-L34030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34024-L34030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34024-L34030) · [Before (L34111-L34117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34111-L34117)

```diff
-     var eb = Mb(648),
-       Hb = Mb(225),
-       pb = Mb(39435),
-       Vb = Mb(661),
-       gb = Mb(39235),
-       lb = Mb(38055),
-       Lb = Mb(382);
+     var dt = bt(635),
+       qt = bt(182),
+       Kt = bt(39712),
+       Wt = bt(645),
+       Dt = bt(39505),
+       Qt = bt(38291),
+       Ct = bt(348);
```

#### 4308. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34120` → after: `L34033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34033) · [Before (L34120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34120)

```diff
-         this.callbacks = Mb, this.hU = void 0, this.playerInventory = void 0, this.HM = null, this.pM = null, this.VM = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.hU = bb, this.playerInventory = wb
+         this.callbacks = bt, this.BV = void 0, this.playerInventory = void 0, this.Db = null, this.ab = null, this.Qb = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.BV = tt, this.playerInventory = jt
```

#### 4309. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34123-L34124` → after: `L34036-L34037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34036-L34037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34036-L34037) · [Before (L34123-L34124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34123-L34124)

```diff
-         let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Vb.j;
-         this.loadOpenChestFromStr(bb, Hb), this.chestOpenedWithExistingInventory(this.HM, wb, Mb, eb)
+         let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Wt.h;
+         this.loadOpenChestFromStr(tt, qt), this.chestOpenedWithExistingInventory(this.Db, jt, bt, dt)
```

#### 4310. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34127` → after: `L34040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34040) · [Before (L34127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34127)

```diff
-         this.HM = bb, this.pM = wb, this.VM = Mb, this.holdChestUpdates()
+         this.Db = tt, this.ab = jt, this.Qb = bt, this.holdChestUpdates()
```

#### 4311. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34130` → after: `L34043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34043) · [Before (L34130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34130)

```diff
-         this.HM = null, this.pM = null, this.VM = null
+         this.Db = null, this.ab = null, this.Qb = null
```

#### 4312. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34133` → after: `L34046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34046) · [Before (L34133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34133)

```diff
-         this.playerInventory.loadFromString(Hb), this.HM ? this.HM.loadFromString(bb) : this.chestOpened(bb, wb, Mb, null, eb)
+         this.playerInventory.loadFromString(qt), this.Db ? this.Db.loadFromString(tt) : this.chestOpened(tt, jt, bt, null, dt)
```

#### 4313. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34136` → after: `L34049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34049) · [Before (L34136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34136)

```diff
-         return !(bb >= this.playerInventory.numSlots && !this.HM && !this.inCreative) && (bb < this.playerInventory.numSlots ? this.playerInventory.removeItem(bb, wb) : this.HM ? this.HM.removeItem(bb - this.playerInventory.numSlots, wb) : (console.assert(this.inCreative, "Must b … [truncated]
+         return !(tt >= this.playerInventory.numSlots && !this.Db && !this.inCreative) && (tt < this.playerInventory.numSlots ? this.playerInventory.removeItem(tt, jt) : this.Db ? this.Db.removeItem(tt - this.playerInventory.numSlots, jt) : (console.assert(this.inCreative, "Must b … [truncated]
```

#### 4314. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34139` → after: `L34052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34052) · [Before (L34139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34139)

```diff
-         if (!this.HM && !this.inCreative && (bb >= this.playerInventory.numSlots || wb >= this.playerInventory.numSlots)) return !1;
+         if (!this.Db && !this.inCreative && (tt >= this.playerInventory.numSlots || jt >= this.playerInventory.numSlots)) return !1;
```

#### 4315. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34144` → after: `L34057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34057) · [Before (L34144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34144)

```diff
-         if (gb && eb && (0, Lb.Jb)(eb.name) !== gb || Vb && pb && (0, Lb.Jb)(pb.name) !== Vb) return !1;
+         if (Dt && dt && (0, Ct.Gb)(dt.name) !== Dt || Wt && Kt && (0, Ct.Gb)(Kt.name) !== Wt) return !1;
```

#### 4316. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34146-L34147` → after: `L34059-L34060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34059-L34060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34059-L34060) · [Before (L34146-L34147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34146-L34147)

```diff
-           if ("Name Tag" === eb.name && eb.attributes.customAttributes.text && null === pb.amount && !Hb.e.nonRenameableItems.includes(pb.name)) return this.hU.bloxd.renameItem(pb, eb, Mb), this.setItemAtIdx(bb, pb), this.removeItem(wb, 1), this.update(), !0;
-           if ("Name Tag" === pb.name && pb.attributes.customAttributes.text && null === eb.amount && !Hb.e.nonRenameableItems.includes(eb.name)) return this.hU.bloxd.renameItem(eb, pb, Mb), this.setItemAtIdx(wb, eb), this.removeItem(bb, 1), this.update(), !0
+           if ("Name Tag" === dt.name && dt.attributes.customAttributes.text && null === Kt.amount && !qt.e.nonRenameableItems.includes(Kt.name)) return this.BV.bloxd.renameItem(Kt, dt, bt), this.setItemAtIdx(tt, Kt), this.removeItem(jt, 1), this.update(), !0;
+           if ("Name Tag" === Kt.name && Kt.attributes.customAttributes.text && null === dt.amount && !qt.e.nonRenameableItems.includes(dt.name)) return this.BV.bloxd.renameItem(dt, Kt, bt), this.setItemAtIdx(jt, dt), this.removeItem(tt, 1), this.update(), !0
```

#### 4317. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34152` → after: `L34065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34065) · [Before (L34152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34152)

```diff
-         return this.inCreative && !this.HM && bb >= this.playerInventory.numSlots
+         return this.inCreative && !this.Db && tt >= this.playerInventory.numSlots
```

#### 4318. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34155` → after: `L34068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34068) · [Before (L34155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34155)

```diff
-         if (!this.HM && !this.inCreative && (bb >= this.playerInventory.numSlots || wb >= this.playerInventory.numSlots)) return !1;
+         if (!this.Db && !this.inCreative && (tt >= this.playerInventory.numSlots || jt >= this.playerInventory.numSlots)) return !1;
```

#### 4319. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34160` → after: `L34073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34073) · [Before (L34160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34160)

```diff
-         if (pb && (!(0, lb.b)(eb, pb) || pb.amount + Mb > Hb.e.maxItemStackSize)) return !1;
+         if (Kt && (!(0, Qt.c)(dt, Kt) || Kt.amount + bt > qt.e.maxItemStackSize)) return !1;
```

#### 4320. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34162` → after: `L34075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34075) · [Before (L34162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34162)

```diff
-         if (eb.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${eb.name} with amount ${eb.amount}`).stack), !1;
+         if (dt.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${dt.name} with amount ${dt.amount}`).stack), !1;
```

#### 4321. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34165-L34166` → after: `L34078-L34079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34078-L34079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34078-L34079) · [Before (L34165-L34166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34165-L34166)

```diff
-         if (Vb && (0, Lb.Jb)(eb.name) !== Vb) return !1;
-         const Ob = (0, gb.g)(eb.attributes);
+         if (Wt && (0, Ct.Gb)(dt.name) !== Wt) return !1;
+         const Vt = (0, Dt.f)(dt.attributes);
```

#### 4322. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34178` → after: `L34091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34091) · [Before (L34178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34178)

```diff
-         if (null !== Vb.amount && Vb.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${Vb.name} with amount ${Vb.amount}`).stack), pb;
+         if (null !== Wt.amount && Wt.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${Wt.name} with amount ${Wt.amount}`).stack), Kt;
```

#### 4323. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34186` → after: `L34099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34099) · [Before (L34186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34186)

```diff
-             if (bb && (0, lb.b)(bb, Vb)) {
+             if (tt && (0, Qt.c)(tt, Wt)) {
```

#### 4324. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34188` → after: `L34101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34101) · [Before (L34188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34188)

```diff
-                 console.error(new Error(`moveItemIntoIdxs found item ${bb.name} with amount ${bb.amount}`).stack);
+                 console.error(new Error(`moveItemIntoIdxs found item ${tt.name} with amount ${tt.amount}`).stack);
```

#### 4325. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34192` → after: `L34105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34105) · [Before (L34192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34192)

```diff
-               if (bb.amount + Ib <= Hb.e.maxItemStackSize) return bb.amount += Ib, Vb.amount -= Ib, Vb.amount <= 0 && (this.setItemAtIdx(Mb, null), Vb.amount < 0 && !(this.inCreative && !this.HM && Mb >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
+               if (tt.amount + Jt <= qt.e.maxItemStackSize) return tt.amount += Jt, Wt.amount -= Jt, Wt.amount <= 0 && (this.setItemAtIdx(bt, null), Wt.amount < 0 && !(this.inCreative && !this.Db && bt >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
```

#### 4326. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34209-L34210` → after: `L34122-L34123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34122-L34123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34122-L34123) · [Before (L34209-L34210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34209-L34210)

```diff
-             attributes: (0, gb.g)(Vb.attributes)
-           }), Vb.amount -= Ib, Vb.amount <= 0 && (this.setItemAtIdx(Mb, null), Vb.amount < 0 && !(this.inCreative && !this.HM && Mb >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${Ib} ${Vb.name} from slot ${Mb} that had ${bb} ${V … [truncated]
+             attributes: (0, Dt.f)(Wt.attributes)
+           }), Wt.amount -= Jt, Wt.amount <= 0 && (this.setItemAtIdx(bt, null), Wt.amount < 0 && !(this.inCreative && !this.Db && bt >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${Jt} ${Wt.name} from slot ${bt} that had ${tt} ${W … [truncated]
```

#### 4327. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34215` → after: `L34128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34128) · [Before (L34215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34215)

```diff
-         return this.update(), null === Lb ? pb : {
+         return this.update(), null === Ct ? Kt : {
```

#### 4328. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34221` → after: `L34134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34134) · [Before (L34221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34221)

```diff
-         const Mb = this.playerInventory.numSlots + (this.HM ? this.HM.numSlots : 0);
+         const bt = this.playerInventory.numSlots + (this.Db ? this.Db.numSlots : 0);
```

#### 4329. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34228` → after: `L34141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34141) · [Before (L34228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34228)

```diff
-           if (this.HM) this.HM.setItemSlot(bb - this.playerInventory.numSlots, wb, Mb, Hb);
+           if (this.Db) this.Db.setItemSlot(tt - this.playerInventory.numSlots, jt, bt, qt);
```

#### 4330. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34230-L34232` → after: `L34143-L34145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34143-L34145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34143-L34145) · [Before (L34230-L34232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34230-L34232)

```diff
-         } else if (bb >= this.playerInventory.numSlots - eb.c.length) {
-           const pb = bb - this.playerInventory.numSlots + eb.c.length;
-           if ("Air" !== wb && (0, Lb.Jb)(wb) !== eb.c[pb]) throw new Error(`Attempting to put invalid item ${wb} ${Mb} ${Hb} \t\t\t\t\tinto armour inven slot idx ${bb}`);
+         } else if (tt >= this.playerInventory.numSlots - dt.e.length) {
+           const Kt = tt - this.playerInventory.numSlots + dt.e.length;
+           if ("Air" !== jt && (0, Ct.Gb)(jt) !== dt.e[Kt]) throw new Error(`Attempting to put invalid item ${jt} ${bt} ${qt} \t\t\t\t\tinto armour inven slot idx ${tt}`);
```

#### 4331. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34238-L34239` → after: `L34151-L34152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34151-L34152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34151-L34152) · [Before (L34238-L34239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34238-L34239)

```diff
-         if (wb && null !== wb.amount && (wb.amount < 0 || wb.amount > Hb.e.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${bb} with invalid amount ${wb.amount}. Slot will be set to null instead`).stack), wb = null), bb >= this.playerInventory.numSlots) {
-           if (this.HM) this.HM.items[bb - this.playerInventory.numSlots] = wb;
+         if (jt && null !== jt.amount && (jt.amount < 0 || jt.amount > qt.e.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${tt} with invalid amount ${jt.amount}. Slot will be set to null instead`).stack), jt = null), tt >= this.playerInventory.numSlots) {
+           if (this.Db) this.Db.items[tt - this.playerInventory.numSlots] = jt;
```

#### 4332. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34241-L34242` → after: `L34154-L34155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34154-L34155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34154-L34155) · [Before (L34241-L34242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34241-L34242)

```diff
-         } else if (bb >= this.playerInventory.numSlots - eb.c.length) {
-           const Hb = bb - this.playerInventory.numSlots + eb.c.length;
+         } else if (tt >= this.playerInventory.numSlots - dt.e.length) {
+           const qt = tt - this.playerInventory.numSlots + dt.e.length;
```

#### 4333. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34244` → after: `L34157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34157) · [Before (L34244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34244)

```diff
-           if (wb && (0, Lb.Jb)(wb.name) !== eb.c[Hb]) throw new Error(`Attempting to put invalid item ${null===(Mb=wb)||void 0===Mb?void 0:Mb.name} ${null===(pb=wb)||void 0===pb?void 0:pb.amount} ${JSON.stringify(null!==(Vb=null===(gb=wb)||void 0===gb?void 0:gb.attributes)&&void  … [truncated]
+           if (jt && (0, Ct.Gb)(jt.name) !== dt.e[qt]) throw new Error(`Attempting to put invalid item ${null===(bt=jt)||void 0===bt?void 0:bt.name} ${null===(Kt=jt)||void 0===Kt?void 0:Kt.amount} ${JSON.stringify(null!==(Wt=null===(Dt=jt)||void 0===Dt?void 0:Dt.attributes)&&void  … [truncated]
```

#### 4334. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34250` → after: `L34163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34163) · [Before (L34250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34250)

```diff
-           if (this.HM) return this.HM.items[bb - this.playerInventory.numSlots];
+           if (this.Db) return this.Db.items[tt - this.playerInventory.numSlots];
```

#### 4335. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34252-L34254` → after: `L34165-L34167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34165-L34167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34165-L34167) · [Before (L34252-L34254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34252-L34254)

```diff
-             const wb = pb.e[bb - this.playerInventory.numSlots],
-               Mb = this.hU.bloxd.getItemTypeObj(wb);
-             if (!Mb) throw new Error(`item ${wb} defined in creativeItems but not elsewhere`);
+             const jt = Kt.c[tt - this.playerInventory.numSlots],
+               bt = this.BV.bloxd.getItemTypeObj(jt);
+             if (!bt) throw new Error(`item ${jt} defined in creativeItems but not elsewhere`);
```

#### 4336. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34258` → after: `L34171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34171) · [Before (L34258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34258)

```diff
-               attributes: (0, gb.j)(wb),
+               attributes: (0, Dt.g)(jt),
```

#### 4337. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34262` → after: `L34175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34175) · [Before (L34262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34262)

```diff
-           return this.hU.sE(`Attempting to get item in high idx ${bb} when not in chest or creative`, new Error(`Attempting to get item in high idx ${bb} when not in chest or creative`)), null
+           return this.BV.RT(`Attempting to get item in high idx ${tt} when not in chest or creative`, new Error(`Attempting to get item in high idx ${tt} when not in chest or creative`)), null
```

#### 4338. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34267-L34268` → after: `L34180-L34181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34180-L34181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34180-L34181) · [Before (L34267-L34268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34267-L34268)

```diff
-         const wb = bb - Vb.s + eb.c.length;
-         return wb < 0 || wb >= eb.c.length ? null : eb.c[wb]
+         const jt = tt - Wt.o + dt.e.length;
+         return jt < 0 || jt >= dt.e.length ? null : dt.e[jt]
```

#### 4339. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34272` → after: `L34185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34185) · [Before (L34272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34272)

```diff
-         this.playerInventory.update(!0), null === (bb = this.HM) || void 0 === bb || bb.update(!0)
+         this.playerInventory.update(!0), null === (tt = this.Db) || void 0 === tt || tt.update(!0)
```

#### 4340. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34285` → after: `L34198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34198) · [Before (L34285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34285)

```diff
-         this.HM && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.HM) && (this.HM.holdUpdates(), this.chestsWithUpdatesHeld.add(this.HM))
+         this.Db && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.Db) && (this.Db.holdUpdates(), this.chestsWithUpdatesHeld.add(this.Db))
```

#### 4341. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34289-L34293` → after: `L34202-L34206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34202-L34206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34202-L34206) · [Before (L34289-L34293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34289-L34293)

```diff
-           eM: this.playerInventory.stringify(),
-           HM: this.HM ? this.HM.stringify() : null,
-           pM: this.pM,
-           VM: JSON.stringify(this.VM),
-           gM: this.HM ? this.HM.numSlots : null
+           Wb: this.playerInventory.stringify(),
+           Db: this.Db ? this.Db.stringify() : null,
+           ab: this.ab,
+           Qb: JSON.stringify(this.Qb),
+           Cb: this.Db ? this.Db.numSlots : null
```

#### 4342. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34298-L34302` → after: `L34211-L34215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34211-L34215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34211-L34215) · [Before (L34298-L34302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34298-L34302)

```diff
-           eM: wb,
-           HM: Mb,
-           pM: eb,
-           VM: Hb,
-           gM: pb
+           Wb: jt,
+           Db: bt,
+           ab: dt,
+           Qb: qt,
+           Cb: Kt
```

#### 4343. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34304` → after: `L34217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34217) · [Before (L34304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34304)

```diff
-         this.playerInventory.loadFromString(wb), Mb ? (this.loadOpenChestFromStr(Mb, null !== pb && void 0 !== pb ? pb : Vb.j), this.pM = eb || null, this.VM = JSON.parse(Hb) || null) : (this.HM = null, this.pM = null, this.VM = null)
+         this.playerInventory.loadFromString(jt), bt ? (this.loadOpenChestFromStr(bt, null !== Kt && void 0 !== Kt ? Kt : Wt.h), this.ab = dt || null, this.Qb = JSON.parse(qt) || null) : (this.Db = null, this.ab = null, this.Qb = null)
```

#### 4344. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34307-L34308` → after: `L34220-L34221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34220-L34221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34220-L34221) · [Before (L34307-L34308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34307-L34308)

```diff
-         let wb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb.j;
-         return this.HM = (0, gb.n)(this.hU, this.playerInventory.state.bS, (bb => {
+         let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wt.h;
+         return this.Db = (0, Dt.k)(this.BV, this.playerInventory.state.uZ, (tt => {
```

#### 4345. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34311` → after: `L34224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34224) · [Before (L34311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34311)

```diff
-         }), wb), this.holdChestUpdates(), this.HM.loadFromString(bb), this.HM
+         }), jt), this.holdChestUpdates(), this.Db.loadFromString(tt), this.Db
```

#### 4346. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34315` → after: `L34228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34228) · [Before (L34315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34315)

```diff
-   39683: (bb, wb, Mb) => {
+   39927: (tt, jt, bt) => {
```

#### 4347. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34318-L34321` → after: `L34231-L34234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34231-L34234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34231-L34234) · [Before (L34318-L34321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34318-L34321)

```diff
-       d: () => Cb,
-       g: () => tb,
-       k: () => Ib,
-       o: () => Ub,
+       f: () => Tt,
+       i: () => It,
+       m: () => Jt,
+       n: () => pt,
```

#### 4348. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34323` → after: `L34236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34236) · [Before (L34323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34323)

```diff
-       u: () => Vb
+       t: () => Wt
```

#### 4349. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34325-L34327` → after: `L34238-L34240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34238-L34240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34238-L34240) · [Before (L34325-L34327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34325-L34327)

```diff
-     var eb = Mb(2107),
-       Hb = Mb(4563),
-       pb = Mb(3217);
+     var dt = bt(2031),
+       qt = bt(4416),
+       Kt = bt(3099);
```

#### 4350. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34330` → after: `L34243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34243) · [Before (L34330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34330)

```diff
-       lb = (0, eb.o)(20),
+       Qt = (0, dt.k)(20),
```

#### 4351. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34336-L34340` → after: `L34249-L34253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34249-L34253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34249-L34253) · [Before (L34336-L34340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34336-L34340)

```diff
-       Ib = (0, eb.o)(40),
-       Ob = (0, eb.o)(0),
-       Ub = (0, eb.o)(20),
-       tb = (0, eb.o)(35),
-       Cb = (0, eb.o)(40),
+       Jt = (0, dt.k)(40),
+       Vt = (0, dt.k)(0),
+       pt = (0, dt.k)(20),
+       It = (0, dt.k)(35),
+       Tt = (0, dt.k)(40),
```

#### 4352. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34343` → after: `L34256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34256) · [Before (L34343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34343)

```diff
-         numTexturesInAtlas: Hb.b,
+         numTexturesInAtlas: qt.d,
```

#### 4353. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34543` → after: `L34456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34456) · [Before (L34543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34543)

```diff
-               softTolerance: (0, eb.o)(60),
+               softTolerance: (0, dt.k)(60),
```

#### 4354. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34559` → after: `L34472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34472) · [Before (L34559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34559)

```diff
-               softTolerance: (0, eb.o)(60),
+               softTolerance: (0, dt.k)(60),
```

#### 4355. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34574` → after: `L34487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34487) · [Before (L34574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34574)

```diff
-               softTolerance: (0, eb.o)(60),
+               softTolerance: (0, dt.k)(60),
```

#### 4356. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34804` → after: `L34717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34717) · [Before (L34804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34804)

```diff
-               softTolerance: (0, eb.o)(60),
+               softTolerance: (0, dt.k)(60),
```

#### 4357. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34879` → after: `L34792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34792) · [Before (L34879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34879)

```diff
-             softTolerance: (0, eb.o)(60),
+             softTolerance: (0, dt.k)(60),
```

#### 4358. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L34884` → after: `L34797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34797) · [Before (L34884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L34884)

```diff
-             softTolerance: (0, eb.o)(60),
+             softTolerance: (0, dt.k)(60),
```

#### 4359. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35020` → after: `L34933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34933) · [Before (L35020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35020)

```diff
-   38366: (bb, wb, Mb) => {
+   38625: (tt, jt, bt) => {
```

#### 4360. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35022` → after: `L34935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34935) · [Before (L35022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35022)

```diff
-       b: () => Hb
+       e: () => qt
```

#### 4361. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35046` → after: `L34959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R34959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L34959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L34959) · [Before (L35046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35046)

```diff
-       return null !== (wb = Vb[bb]) && void 0 !== wb ? wb : null
+       return null !== (jt = Wt[tt]) && void 0 !== jt ? jt : null
```

#### 4362. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35118` → after: `L35031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35031) · [Before (L35118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35118)

```diff
-   39676: (bb, wb, Mb) => {
+   39918: (tt, jt, bt) => {
```

#### 4363. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35906` → after: `L35819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35819) · [Before (L35906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35906)

```diff
-   39369: (bb, wb, Mb) => {
+   39666: (tt, jt, bt) => {
```

#### 4364. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35908` → after: `L35821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35821) · [Before (L35908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35908)

```diff
-       e: () => eb
+       d: () => dt
```

#### 4365. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35912` → after: `L35825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35825) · [Before (L35912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35912)

```diff
-   38896: (bb, wb, Mb) => {
+   39147: (tt, jt, bt) => {
```

#### 4366. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35915-L35916` → after: `L35828-L35829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35828-L35829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35828-L35829) · [Before (L35915-L35916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35915-L35916)

```diff
-       g: () => yb,
-       h: () => Qb
+       i: () => ft,
+       k: () => Pt
```

#### 4367. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35918-L35922` → after: `L35831-L35835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35831-L35835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35831-L35835) · [Before (L35918-L35922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35918-L35922)

```diff
-     var eb = Mb(225),
-       Hb = Mb(5868),
-       pb = Mb(5890),
-       Vb = Mb(38900),
-       gb = Mb(382);
+     var dt = bt(182),
+       qt = bt(5751),
+       Kt = bt(5770),
+       Wt = bt(39155),
+       Dt = bt(348);
```

#### 4368. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35926` → after: `L35839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35839) · [Before (L35926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35926)

```diff
-       return (0, Vb.j)((eb => {
+       return (0, Wt.h)((dt => {
```

#### 4369. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35929` → after: `L35842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35842) · [Before (L35929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35929)

```diff
-         return eb === pb.pR.fn(pb.VJ) ? function(bb, wb) {
+         return dt === Kt.lN.Dk(Kt.xG) ? function(tt, jt) {
```

#### 4370. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35933` → after: `L35846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35846) · [Before (L35933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35933)

```diff
-             if (!bb.zk(wb[0], wb[1], wb[2])) return !0
+             if (!tt.o5(jt[0], jt[1], jt[2])) return !0
```

#### 4371. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35936` → after: `L35849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35849) · [Before (L35936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35936)

```diff
-         }(Hb, eb) : (Mb[0] = Math.floor((eb.UU.base[0] + eb.UU.max[0]) / 2), Mb[1] = Math.floor(eb.UU.base[1]), Mb[2] = Math.floor((eb.UU.base[2] + eb.UU.max[2]) / 2), Hb.Y_(Mb, Mb), !Hb.zk(Mb[0], Mb[1], Mb[2]))
+         }(qt, dt) : (bt[0] = Math.floor((dt.TV.base[0] + dt.TV.max[0]) / 2), bt[1] = Math.floor(dt.TV.base[1]), bt[2] = Math.floor((dt.TV.base[2] + dt.TV.max[2]) / 2), qt.m_(bt, bt), !qt.o5(bt[0], bt[1], bt[2]))
```

#### 4372. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35941-L35944` → after: `L35854-L35857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35854-L35857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35854-L35857) · [Before (L35941-L35944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35941-L35944)

```diff
-       Ob = [...gb._c.map((bb => Hb.g[bb].id)), Hb.g.Vines.id, Hb.g["Maple Trapdoor"].id, Hb.g["Pine Trapdoor"].id, Hb.g["Plum Trapdoor"].id, Hb.g["Cedar Trapdoor"].id, Hb.g["Aspen Trapdoor"].id, Hb.g["Jungle Trapdoor"].id, Hb.g["Palm Trapdoor"].id, Hb.g["Pear Trapdoor"].id, Hb.g[ … [truncated]
-       Ub = [Hb.g.Cobweb.id, Hb.g.Net.id],
-       tb = [Hb.g["Fat Brown Mushroom"].id, Hb.g["Fat Red Mushroom"].id],
-       Cb = Object.keys(Hb.g).filter((bb => Hb.g[bb].ht)).map((bb => Hb.g[bb].id)),
+       Vt = [...Dt.Vc.map((tt => qt.h[tt].id)), qt.h.Vines.id, qt.h["Maple Trapdoor"].id, qt.h["Pine Trapdoor"].id, qt.h["Plum Trapdoor"].id, qt.h["Cedar Trapdoor"].id, qt.h["Aspen Trapdoor"].id, qt.h["Jungle Trapdoor"].id, qt.h["Palm Trapdoor"].id, qt.h["Pear Trapdoor"].id, qt.h[ … [truncated]
+       pt = [qt.h.Cobweb.id, qt.h.Net.id],
+       It = [qt.h["Fat Brown Mushroom"].id, qt.h["Fat Red Mushroom"].id],
+       Tt = Object.keys(qt.h).filter((tt => qt.h[tt].zp)).map((tt => qt.h[tt].id)),
```

#### 4373. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35947-L35949` → after: `L35860-L35862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35860-L35862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35860-L35862) · [Before (L35947-L35949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35947-L35949)

```diff
-     for (const [Mw, ew] of Object.entries(pb.bc)) {
-       const bb = Hb.g[Mw];
-       if (!bb) throw new Error(`Jump pad "${Mw}" not found in blockMetadata`);
+     for (const [dj, qj] of Object.entries(Kt._b)) {
+       const tt = qt.h[dj];
+       if (!tt) throw new Error(`Jump pad "${dj}" not found in blockMetadata`);
```

#### 4374. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35957-L35958` → after: `L35870-L35871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35870-L35871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35870-L35871) · [Before (L35957-L35958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35957-L35958)

```diff
-     for (const Mw of Object.keys(Hb.g)) {
-       const bb = Hb.g[Mw],
+     for (const dj of Object.keys(qt.h)) {
+       const tt = qt.h[dj],
```

#### 4375. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35962-L35963` → after: `L35875-L35876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35875-L35876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35875-L35876) · [Before (L35962-L35963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35962-L35963)

```diff
-       let Mb = bb.lF ? 0 : 1;
-       for (let eb = 4; bb.lF && eb < bb.lF.length; eb += 6) Mb = Math.max(Mb, bb.lF[eb]);
+       let bt = tt.Qn ? 0 : 1;
+       for (let dt = 4; tt.Qn && dt < tt.Qn.length; dt += 6) bt = Math.max(bt, tt.Qn[dt]);
```

#### 4376. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35968` → after: `L35881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35881) · [Before (L35968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35968)

```diff
-       return bb[bb.bounceable = 1] = "bounceable", bb[bb.wallClimbable = 2] = "wallClimbable", bb[bb.ceilingClimbable = 4] = "ceilingClimbable", bb[bb.cobweb = 8] = "cobweb", bb[bb.ht = 16] = "ht", bb[bb.jumpPad = 32] = "jumpPad", bb[bb.conveyor = 64] = "conveyor", bb
+       return tt[tt.bounceable = 1] = "bounceable", tt[tt.wallClimbable = 2] = "wallClimbable", tt[tt.ceilingClimbable = 4] = "ceilingClimbable", tt[tt.cobweb = 8] = "cobweb", tt[tt.zp = 16] = "zp", tt[tt.jumpPad = 32] = "jumpPad", tt[tt.conveyor = 64] = "conveyor", tt
```

#### 4377. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35970` → after: `L35883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35883) · [Before (L35970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35970)

```diff
-     const jb = (0, gb.hb)(Hb.g, (bb => {
+     const Nt = (0, Dt.bb)(qt.h, (tt => {
```

#### 4378. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35973` → after: `L35886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35886) · [Before (L35973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35973)

```diff
-       return tb.includes(bb) && (Mb |= xb.bounceable), Ob.includes(bb) && (Mb |= xb.wallClimbable), null !== (wb = Hb.g[bb]) && void 0 !== wb && wb.climbableInside && (Mb |= xb.ceilingClimbable), Ub.includes(bb) && (Mb |= xb.cobweb), Cb.includes(bb) && (Mb |= xb.ht), Eb.includes( … [truncated]
+       return It.includes(tt) && (bt |= Yt.bounceable), Vt.includes(tt) && (bt |= Yt.wallClimbable), null !== (jt = qt.h[tt]) && void 0 !== jt && jt.climbableInside && (bt |= Yt.ceilingClimbable), pt.includes(tt) && (bt |= Yt.cobweb), Tt.includes(tt) && (bt |= Yt.zp), nt.includes( … [truncated]
```

#### 4379. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35980-L35981` → after: `L35893-L35894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35893-L35894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35893-L35894) · [Before (L35980-L35981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35980-L35981)

```diff
-     const Yb = (0, gb.hb)(Hb.g, (bb => {
-       const wb = Hb.g[bb];
+     const ct = (0, Dt.bb)(qt.h, (tt => {
+       const jt = qt.h[tt];
```

#### 4380. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35987` → after: `L35900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35900) · [Before (L35987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35987)

```diff
-       return 1 === wb || 2 === wb ? 1 === wb : "trapdoor" === Hb.g[bb].model
+       return 1 === jt || 2 === jt ? 1 === jt : "trapdoor" === qt.h[tt].model
```

#### 4381. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35991` → after: `L35904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35904) · [Before (L35991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35991)

```diff
-       const wb = bb.MO;
+       const jt = tt.DJ;
```

#### 4382. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L35999` → after: `L35912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35912) · [Before (L35999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L35999)

```diff
-         Mb && Number.isInteger(Mb.rootId) && !(Math.abs(Mb.rootId) > 2147483647) && (null == Hb || Number.isInteger(Hb) && Hb >= 0 && Hb <= 127) && (rb[eb] = 1, Rb[eb] = Mb.rootId, Db[eb] = null !== Hb && void 0 !== Hb ? Hb : 0, cb[eb] = Mb.open ? 1 : 0)
+         bt && Number.isInteger(bt.rootId) && !(Math.abs(bt.rootId) > 2147483647) && (null == qt || Number.isInteger(qt) && qt >= 0 && qt <= 127) && (Ot[dt] = 1, St[dt] = bt.rootId, Mt[dt] = null !== qt && void 0 !== qt ? qt : 0, Ht[dt] = bt.open ? 1 : 0)
```

#### 4383. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36022-L36023` → after: `L35935-L35936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35935-L35936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35935-L35936) · [Before (L36022-L36023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36022-L36023)

```diff
-       bb.MO !== Kb && fb(bb);
-       const Hb = bb.hU.pR.Z2(wb).FMb,
+       tt.DJ !== vt && mt(tt);
+       const qt = tt.BV.lN.W8(jt).Mbt,
```

#### 4384. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36026` → after: `L35939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35939) · [Before (L36026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36026)

```diff
-         gb = bb.Y_(Hb, Sb),
+         Dt = tt.m_(qt, xt),
```

#### 4385. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36030-L36031` → after: `L35943-L35944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R35943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L35943-L35944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L35943-L35944) · [Before (L36030-L36031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36030-L36031)

```diff
-         tb = Ob + eb.e.oF,
-         Cb = .5 * (Mb.UU.max[0] - Mb.UU.base[0]),
+         It = Vt + dt.e.ao,
+         Tt = .5 * (bt.TV.max[0] - bt.TV.base[0]),
```

#### 4386. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36090` → after: `L36003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36003) · [Before (L36090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36090)

```diff
-             1 === eb || 3 === eb ? (bb = 2, pb = 0, Vb = Lb + .5, Hb = 1 === eb ? mb : mb + 1) : (bb = 0, pb = 2, Vb = mb + .5, Hb = 2 === eb ? Lb : Lb + 1), Math.abs(gb[bb] - Hb) < Qb && Math.abs(gb[pb] - Vb) - .499 < Cb && (ub = !0, 0 !== Mb.resting[bb] && (Jb[bb] = wb))
+             1 === dt || 3 === dt ? (tt = 2, Kt = 0, Wt = Ct + .5, qt = 1 === dt ? Rt : Rt + 1) : (tt = 0, Kt = 2, Wt = Rt + .5, qt = 2 === dt ? Ct : Ct + 1), Math.abs(Dt[tt] - qt) < Pt && Math.abs(Dt[Kt] - Wt) - .499 < Tt && (Ft = !0, 0 !== bt.resting[tt] && (Gt[tt] = jt))
```

#### 4387. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36093` → after: `L36006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36006) · [Before (L36093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36093)

```diff
-             !(lb - sb > Lb + 1 || lb + sb < Lb || Ub - sb > mb + 1 || Ub + sb < mb) && (nb || (nb = !!(Kb & xb.cobweb)), yb || (yb = !!(Kb & xb.ht)))
+             !(Qt - it > Ct + 1 || Qt + it < Ct || pt - it > Rt + 1 || pt + it < Rt) && (kt || (kt = !!(vt & Yt.cobweb)), ft || (ft = !!(vt & Yt.zp)))
```

#### 4388. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36104-L36105` → after: `L36017-L36018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36017-L36018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36017-L36018) · [Before (L36104-L36105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36104-L36105)

```diff
-       const Hb = wb.UU.base,
-         pb = wb.UU.max,
+       const qt = jt.TV.base,
+         Kt = jt.TV.max,
```

#### 4389. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36107` → after: `L36020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36020) · [Before (L36107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36107)

```diff
-       return Vb[0] = Hb[0] - Mb, Vb[1] = Hb[1] - eb, Vb[2] = Hb[2] - Mb, Vb[3] = pb[0] + Mb, Vb[4] = pb[1] + eb, Vb[5] = pb[2] + Mb, Pb(bb.hU, Vb)
+       return Wt[0] = qt[0] - bt, Wt[1] = qt[1] - dt, Wt[2] = qt[2] - bt, Wt[3] = Kt[0] + bt, Wt[4] = Kt[1] + dt, Wt[5] = Kt[2] + bt, Lt(tt.BV, Wt)
```

#### 4390. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36115` → after: `L36028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36028) · [Before (L36115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36115)

```diff
-       const Mb = bb.SU;
+       const bt = tt.ZV;
```

#### 4391. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36144-L36145` → after: `L36057-L36058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36057-L36058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36057-L36058) · [Before (L36144-L36145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36144-L36145)

```diff
-         const pb = bb.pR.Z2(wb),
-           Vb = bb.pR.fn(wb);
+         const Kt = tt.lN.W8(jt),
+           Wt = tt.lN.Dk(jt);
```

#### 4392. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36147-L36148` → after: `L36060-L36061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36060-L36061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36060-L36061) · [Before (L36147-L36148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36147-L36148)

```diff
-         const gb = pb.oeb,
-           lb = null !== (Hb = pb.SU) && void 0 !== Hb ? Hb : bb.SU,
+         const Dt = Kt.Jqt,
+           Qt = null !== (qt = Kt.ZV) && void 0 !== qt ? qt : tt.ZV,
```

#### 4393. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36159-L36160` → after: `L36072-L36073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36072-L36073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36072-L36073) · [Before (L36159-L36160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36159-L36160)

```diff
-           const Ub = bb.Am(wb);
-           if (bb.MO.Lk(Ub)) {
+           const pt = tt.pB(jt);
+           if (tt.DJ.U1(pt)) {
```

#### 4394. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36196` → after: `L36109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36109) · [Before (L36196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36196)

```diff
-   39637: (bb, wb, Mb) => {
+   39880: (tt, jt, bt) => {
```

#### 4395. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36201` → after: `L36113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36113) · [Before (L36201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36201)

```diff
-       I: () => zb,
+       H: () => lt,
```

#### 4396. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36204-L36207` → after: `L36118-L36119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36118-L36119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36118-L36119) · [Before (L36204-L36207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36204-L36207)

```diff
-       Q: () => Eb,
-       R: () => Bb,
-       T: () => Hb,
-       c: () => Ib,
+       P: () => qt,
+       d: () => Jt,
```

#### 4397. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36209-L36214` → after: `L36121-L36127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36121-L36127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36121-L36127) · [Before (L36209-L36214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36209-L36214)

```diff
-       i: () => mb,
-       l: () => Lb,
-       o: () => gb,
-       q: () => Vb,
-       u: () => pb,
-       w: () => xb
+       k: () => Rt,
+       n: () => Ct,
+       p: () => Dt,
+       r: () => Wt,
+       t: () => Kt,
+       x: () => Yt,
+       z: () => It
```

#### 4398. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36216` → after: `L36129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36129) · [Before (L36216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36216)

```diff
-     var eb = Mb(5953);
+     var dt = bt(5835);
```

#### 4399. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36231` → after: `L36144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36144) · [Before (L36231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36231)

```diff
-       return (0, eb.j)(wb) ? wb === eb.e ? "cryo" : "water" : null
+       return (0, dt.i)(jt) ? jt === dt.c ? "cryo" : "water" : null
```

#### 4400. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36327` → after: `L36240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36240) · [Before (L36327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36327)

```diff
-       return 1e3 * (null !== wb && void 0 !== wb ? wb : 0) / bb.opMs
+       return 1e3 * (null !== jt && void 0 !== jt ? jt : 0) / tt.opMs
```

#### 4401. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36339` → after: `L36252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36252) · [Before (L36339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36339)

```diff
-   39230: (bb, wb, Mb) => {
+   39499: (tt, jt, bt) => {
```

#### 4402. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36344` → after: `L36257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36257) · [Before (L36344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36344)

```diff
-     var eb = Mb(5868);
+     var dt = bt(5751);
```

#### 4403. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36357` → after: `L36270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36270) · [Before (L36357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36357)

```diff
-         Hb = eb.g[bb].soundType,
+         qt = dt.h[tt].soundType,
```

#### 4404. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36361-L36362` → after: `L36274-L36275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36274-L36275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36274-L36275) · [Before (L36361-L36362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36361-L36362)

```diff
-         const Hb = eb.g[bb].harvestType;
-         return void 0 === Hb ? (console.error("no harvest type for block", eb.g[bb], eb.g[bb].name, wb), "stone") : Mb[Hb]
+         const qt = dt.h[tt].harvestType;
+         return void 0 === qt ? (console.error("no harvest type for block", dt.h[tt], dt.h[tt].name, jt), "stone") : bt[qt]
```

#### 4405. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36373` → after: `L36286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36286) · [Before (L36373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36373)

```diff
-   38776: (bb, wb, Mb) => {
+   39013: (tt, jt, bt) => {
```

#### 4406. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36377-L36380` → after: `L36292-L36293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36292-L36293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36292-L36293) · [Before (L36377-L36380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36377-L36380)

```diff
-       h: () => lb,
-       l: () => gb,
-       m: () => Vb,
-       p: () => pb
+       g: () => Wt,
+       h: () => Kt
```

#### 4407. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36391` → after: `L36304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36304) · [Before (L36391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36391)

```diff
-   38793: (bb, wb, Mb) => {
+   39037: (tt, jt, bt) => {
```

#### 4408. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36394-L36395` → after: `L36307-L36308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36307-L36308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36307-L36308) · [Before (L36394-L36395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36394-L36395)

```diff
-       g: () => Yb,
-       i: () => cb
+       f: () => ct,
+       g: () => Ht
```

#### 4409. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36397` → after: `L36310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36310) · [Before (L36397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36397)

```diff
-     var eb = Mb(38783);
+     var dt = bt(39026);
```

#### 4410. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36447-L36448` → after: `L36360-L36361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36360-L36361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36360-L36361) · [Before (L36447-L36448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36447-L36448)

```diff
-       if (bb.loop === eb.h.Loop || null !== bb.animTimeUpdate) return 1 / 0;
-       if (bb.loop === eb.h.Hold && bb.lengthSeconds > 0) return bb.startDelaySeconds + bb.lengthSeconds;
+       if (tt.loop === dt.g.Loop || null !== tt.animTimeUpdate) return 1 / 0;
+       if (tt.loop === dt.g.Hold && tt.lengthSeconds > 0) return tt.startDelaySeconds + tt.lengthSeconds;
```

#### 4411. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36450` → after: `L36363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36363) · [Before (L36450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36450)

```diff
-       return Mb ? 1 / 0 : bb.startDelaySeconds + wb + 2 * eb.j
+       return bt ? 1 / 0 : tt.startDelaySeconds + jt + 2 * dt.h
```

#### 4412. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36472` → after: `L36385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36385) · [Before (L36472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36472)

```diff
-       return "number" === typeof bb ? bb : bb.constant
+       return "number" === typeof tt ? tt : tt.constant
```

#### 4413. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36474-L36476` → after: `L36387-L36389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36387-L36389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36387-L36389) · [Before (L36474-L36476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36474-L36476)

```diff
-     var tb = Mb(38796),
-       Cb = Mb(38779),
-       Eb = Mb(38787);
+     var It = bt(39039),
+       Tt = bt(39019),
+       nt = bt(39032);
```

#### 4414. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36482-L36484` → after: `L36395-L36397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36395-L36397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36395-L36397) · [Before (L36482-L36484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36482-L36484)

```diff
-         ["rotation", eb.f.Rotation],
-         ["position", eb.f.Position],
-         ["scale", eb.f.Scale]
+         ["rotation", dt.e.Rotation],
+         ["position", dt.e.Position],
+         ["scale", dt.e.Scale]
```

#### 4415. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36490` → after: `L36403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36403) · [Before (L36490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36490)

```diff
-       if (bb.length > Bb) return jb(wb, `file is ${bb.length} characters, over the 524288 limit`);
+       if (tt.length > rt) return Nt(jt, `file is ${tt.length} characters, over the 524288 limit`);
```

#### 4416. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36495` → after: `L36408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36408) · [Before (L36495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36495)

```diff
-         return jb(wb, `invalid JSON: ${Hb.message}`)
+         return Nt(jt, `invalid JSON: ${qt.message}`)
```

#### 4417. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36500` → after: `L36413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36413) · [Before (L36500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36500)

```diff
-         return jb(wb, `could not be loaded: ${Hb.message}`)
+         return Nt(jt, `could not be loaded: ${qt.message}`)
```

#### 4418. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36508` → after: `L36421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36421) · [Before (L36508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36508)

```diff
-           severity: eb.c.Error,
+           severity: dt.b.Error,
```

#### 4419. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36521` → after: `L36434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36434) · [Before (L36521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36521)

```diff
-         if ("string" !== typeof wb || !Fb.includes(wb)) return jb(this.source, `unsupported format_version ${JSON.stringify(wb)}; expected one of ${Fb.join(", ")}`);
+         if ("string" !== typeof jt || !ot.includes(jt)) return Nt(this.source, `unsupported format_version ${JSON.stringify(jt)}; expected one of ${ot.join(", ")}`);
```

#### 4420. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36525` → after: `L36438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36438) · [Before (L36525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36525)

```diff
-         if (Hb.length > 128) return jb(this.source, `${Hb.length} animations, over the 128 limit`);
+         if (qt.length > 128) return Nt(this.source, `${qt.length} animations, over the 128 limit`);
```

#### 4421. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36530-L36531` → after: `L36443-L36444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36443-L36444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36443-L36444) · [Before (L36530-L36531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36530-L36531)

```diff
-           if (!(Vb instanceof Cb.c)) throw Vb;
-           this.bO(eb.c.Error, `${gb}: ${Vb.message}`)
+           if (!(Wt instanceof Tt.b)) throw Wt;
+           this.KJ(dt.b.Error, `${Dt}: ${Wt.message}`)
```

#### 4422. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36534` → after: `L36447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36447) · [Before (L36534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36534)

```diff
-           severity: eb.c.Warning,
+           severity: dt.b.Warning,
```

#### 4423. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36544-L36545` → after: `L36457-L36458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36457-L36458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36457-L36458) · [Before (L36544-L36545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36544-L36545)

```diff
-         if (0 === bb.length || bb.length > mb) throw new Cb.c("animation names must be 1-128 characters");
-         if (!(0, Cb.l)(wb)) throw new Cb.c("is not an object");
+         if (0 === tt.length || tt.length > Rt) throw new Tt.b("animation names must be 1-128 characters");
+         if (!(0, Tt.l)(jt)) throw new Tt.b("is not an object");
```

#### 4424. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36549-L36551` → after: `L36462-L36464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36462-L36464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36462-L36464) · [Before (L36549-L36551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36549-L36551)

```diff
-         gb.length > 0 && this.bO(eb.c.Warning, `${bb}: ${gb.join(", ")} not supported and ignored`), lb.length > 0 && this.bO(eb.c.Warning, `${bb}: unknown keys ignored: ${lb.slice(0,5).join(", ")}${lb.length>5?", ...":""}`);
-         const Lb = null !== (Mb = wb.bones) && void 0 !== Mb ? Mb : {};
-         if (!(0, Cb.l)(Lb)) throw new Cb.c('"bones" is not an object');
+         Dt.length > 0 && this.KJ(dt.b.Warning, `${tt}: ${Dt.join(", ")} not supported and ignored`), Qt.length > 0 && this.KJ(dt.b.Warning, `${tt}: unknown keys ignored: ${Qt.slice(0,5).join(", ")}${Qt.length>5?", ...":""}`);
+         const Ct = null !== (bt = jt.bones) && void 0 !== bt ? bt : {};
+         if (!(0, Tt.l)(Ct)) throw new Tt.b('"bones" is not an object');
```

#### 4425. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36553` → after: `L36466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36466) · [Before (L36553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36553)

```diff
-         if (Ib.length > 128) throw new Cb.c(`${Ib.length} bones, over the 128 limit`);
+         if (Jt.length > 128) throw new Tt.b(`${Jt.length} bones, over the 128 limit`);
```

#### 4426. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36559-L36560` → after: `L36472-L36473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36472-L36473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36472-L36473) · [Before (L36559-L36560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36559-L36560)

```diff
-           if (0 === eb.length || eb.length > mb) throw new Cb.c("bone names must be 1-128 characters");
-           if (Ub.has(bb)) throw new Cb.c(`bone "${eb}" appears twice (bone names are case-insensitive)`);
+           if (0 === dt.length || dt.length > Rt) throw new Tt.b("bone names must be 1-128 characters");
+           if (pt.has(tt)) throw new Tt.b(`bone "${dt}" appears twice (bone names are case-insensitive)`);
```

#### 4427. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36571` → after: `L36484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36484) · [Before (L36571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36571)

```diff
-           if ("number" !== typeof Fb || !Number.isFinite(Fb) || Fb < 0 || Fb > Cb.d) throw new Cb.c(`animation_length must be a number from 0 to ${Cb.d}`);
+           if ("number" !== typeof ot || !Number.isFinite(ot) || ot < 0 || ot > Tt.d) throw new Tt.b(`animation_length must be a number from 0 to ${Tt.d}`);
```

#### 4428. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36575` → after: `L36488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36488) · [Before (L36575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36575)

```diff
-         if ("boolean" !== typeof sb) throw new Cb.c("override_previous_animation must be true or false");
+         if ("boolean" !== typeof it) throw new Tt.b("override_previous_animation must be true or false");
```

#### 4429. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36591-L36592` → after: `L36504-L36505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36504-L36505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36504-L36505) · [Before (L36591-L36592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36591-L36592)

```diff
-           jb = (0, tb.i)(xb);
-         if (jb > tb.e) throw new Cb.c(`costs ${jb} to play each frame, over the ${tb.e} limit: animate fewer bones or simplify its Molang`);
+           Nt = (0, It.m)(Yt);
+         if (Nt > It.h) throw new Tt.b(`costs ${Nt} to play each frame, over the ${It.h} limit: animate fewer bones or simplify its Molang`);
```

#### 4430. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36596` → after: `L36509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36509) · [Before (L36596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36596)

```diff
-         if (!(0, Cb.l)(wb)) throw new Cb.c(`bone "${bb}" is not an object`);
+         if (!(0, Tt.l)(jt)) throw new Tt.b(`bone "${tt}" is not an object`);
```

#### 4431. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36598-L36600` → after: `L36511-L36513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36511-L36513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36511-L36513) · [Before (L36598-L36600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36598-L36600)

```diff
-           [eb.f.Rotation]: null,
-           [eb.f.Position]: null,
-           [eb.f.Scale]: null
+           [dt.e.Rotation]: null,
+           [dt.e.Position]: null,
+           [dt.e.Scale]: null
```

#### 4432. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36604-L36605` → after: `L36517-L36518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36517-L36518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36517-L36518) · [Before (L36604-L36605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36604-L36605)

```diff
-           if (void 0 === Hb) throw new Cb.c(`bone "${bb}": "${eb}" is not supported (only rotation, position and scale)`);
-           Mb[Hb] = this.compileChannel(wb[eb], Hb, `${bb}.${eb}`)
+           if (void 0 === qt) throw new Tt.b(`bone "${tt}": "${dt}" is not supported (only rotation, position and scale)`);
+           bt[qt] = this.compileChannel(jt[dt], qt, `${tt}.${dt}`)
```

#### 4433. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36609-L36611` → after: `L36522-L36524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36522-L36524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36522-L36524) · [Before (L36609-L36611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36609-L36611)

```diff
-           rotation: Mb[eb.f.Rotation],
-           position: Mb[eb.f.Position],
-           scale: Mb[eb.f.Scale]
+           rotation: bt[dt.e.Rotation],
+           position: bt[dt.e.Position],
+           scale: bt[dt.e.Scale]
```

#### 4434. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36618` → after: `L36531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36531) · [Before (L36618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36618)

```diff
-           dataPoints: (0, Cb.o)(bb, wb, Mb),
+           dataPoints: (0, Tt.m)(tt, jt, bt),
```

#### 4435. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36624-L36625` → after: `L36537-L36538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36537-L36538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36537-L36538) · [Before (L36624-L36625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36624-L36625)

```diff
-           dataPoints: (0, Cb.o)(bb, wb, Mb),
-           catmullRom: (0, Cb.t)(bb, Mb),
+           dataPoints: (0, Tt.m)(tt, jt, bt),
+           catmullRom: (0, Tt.p)(tt, bt),
```

#### 4436. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36629` → after: `L36542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36542) · [Before (L36629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36629)

```diff
-           if (!(0, Cb.l)(bb)) throw new Cb.c(`${Mb} must be a value, an array or a map of keyframes`);
+           if (!(0, Tt.l)(tt)) throw new Tt.b(`${bt} must be a value, an array or a map of keyframes`);
```

#### 4437. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36632` → after: `L36545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36545) · [Before (L36632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36632)

```diff
-             if (eb.length > 2048) throw new Cb.c(`${Mb} has ${eb.length} keyframes, over the 2048 limit`);
+             if (dt.length > 2048) throw new Tt.b(`${bt} has ${dt.length} keyframes, over the 2048 limit`);
```

#### 4438. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36635` → after: `L36548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36548) · [Before (L36635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36635)

```diff
-                 Vb = `${Mb}@${pb}`;
+                 Wt = `${bt}@${Kt}`;
```

#### 4439. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36637-L36639` → after: `L36550-L36552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36550-L36552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36550-L36552) · [Before (L36637-L36639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36637-L36639)

```diff
-                 time: (0, Cb.s)(pb, Mb),
-                 dataPoints: (0, Cb.o)(eb, wb, Vb),
-                 catmullRom: !!(0, Cb.l)(eb) && (0, Cb.t)(eb, Vb),
+                 time: (0, Tt.o)(Kt, bt),
+                 dataPoints: (0, Tt.m)(dt, jt, Wt),
+                 catmullRom: !!(0, Tt.l)(dt) && (0, Tt.p)(dt, Wt),
```

#### 4440. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36645-L36646` → after: `L36558-L36559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36558-L36559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36558-L36559) · [Before (L36645-L36646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36645-L36646)

```diff
-         if (0 === Hb.length) throw new Cb.c(`${Mb} has no keyframes`);
-         if (this.keyframeCount += Hb.length, this.keyframeCount > 2e4) throw new Cb.c("the file has over 20000 keyframes");
+         if (0 === qt.length) throw new Tt.b(`${bt} has no keyframes`);
+         if (this.keyframeCount += qt.length, this.keyframeCount > 2e4) throw new Tt.b("the file has over 20000 keyframes");
```

#### 4441. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36649` → after: `L36562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36562) · [Before (L36649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36649)

```diff
-           if (Hb[pb].time - Hb[pb - 1].time < eb.j) throw new Cb.c(`${Mb} has two keyframes at ${Hb[pb].time}s`);
+           if (qt[Kt].time - qt[Kt - 1].time < dt.h) throw new Tt.b(`${bt} has two keyframes at ${qt[Kt].time}s`);
```

#### 4442. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36676` → after: `L36589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36589) · [Before (L36676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36676)

```diff
-         return null !== (Mb = eb.constant) && void 0 !== Mb ? Mb : eb
+         return null !== (bt = dt.constant) && void 0 !== bt ? bt : dt
```

#### 4443. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36680-L36683` → after: `L36593-L36596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36593-L36596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36593-L36596) · [Before (L36680-L36683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36680-L36683)

```diff
-         if ("string" !== typeof bb) throw new Cb.c(`${wb}: expected a number or a Molang string`);
-         if (this.molangChars += bb.length, this.molangChars > 65536) throw new Cb.c("the file has over 65536 characters of Molang");
-         if (!this.variables.reserve(bb)) throw new Cb.c(`${wb}: the pack reads too many different variables`);
-         const Mb = (0, Eb.g)(bb, {
+         if ("string" !== typeof tt) throw new Tt.b(`${jt}: expected a number or a Molang string`);
+         if (this.molangChars += tt.length, this.molangChars > 65536) throw new Tt.b("the file has over 65536 characters of Molang");
+         if (!this.variables.reserve(tt)) throw new Tt.b(`${jt}: the pack reads too many different variables`);
+         const bt = (0, nt.h)(tt, {
```

#### 4444. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36686` → after: `L36599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36599) · [Before (L36686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36686)

```diff
-         if (!Mb.ok) throw new Cb.c(`${wb}: ${Mb.error}`);
+         if (!bt.ok) throw new Tt.b(`${jt}: ${bt.error}`);
```

#### 4445. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36692` → after: `L36605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36605) · [Before (L36692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36692)

```diff
-         if (null === Mb || Mb < 0 || Mb > Cb.d) throw new Cb.c(`${wb} must be a constant number of seconds from 0 to ${Cb.d}`);
+         if (null === bt || bt < 0 || bt > Tt.d) throw new Tt.b(`${jt} must be a constant number of seconds from 0 to ${Tt.d}`);
```

#### 4446. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36705` → after: `L36618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36618) · [Before (L36705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36705)

```diff
-       if (!Number.isFinite(bb) || Math.abs(bb) > sb) throw new Cb.c(`${wb}: ${bb} is not a finite number within \xb11000000`);
+       if (!Number.isFinite(tt) || Math.abs(tt) > it) throw new Tt.b(`${jt}: ${tt} is not a finite number within \xb11000000`);
```

#### 4447. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36710-L36713` → after: `L36623-L36626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36623-L36626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36623-L36626) · [Before (L36710-L36713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36710-L36713)

```diff
-       if (void 0 === bb || !1 === bb) return eb.h.Once;
-       if (!0 === bb) return eb.h.Loop;
-       if ("hold_on_last_frame" === bb) return eb.h.Hold;
-       throw new Cb.c(`loop ${JSON.stringify(bb)} is not supported (true, false or "hold_on_last_frame")`)
+       if (void 0 === tt || !1 === tt) return dt.g.Once;
+       if (!0 === tt) return dt.g.Loop;
+       if ("hold_on_last_frame" === tt) return dt.g.Hold;
+       throw new Tt.b(`loop ${JSON.stringify(tt)} is not supported (true, false or "hold_on_last_frame")`)
```

#### 4448. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36727` → after: `L36640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36640) · [Before (L36727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36727)

```diff
-                 severity: eb.c.Error,
+                 severity: dt.b.Error,
```

#### 4449. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36729` → after: `L36642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36642) · [Before (L36729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36729)

```diff
-                 message: `${Hb.id} is already defined by another file; the first definition is kept`
+                 message: `${qt.id} is already defined by another file; the first definition is kept`
```

#### 4450. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36741` → after: `L36654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36654) · [Before (L36741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36741)

```diff
-         return null !== (wb = null !== (Mb = this.byId.get(bb)) && void 0 !== Mb ? Mb : this.byShortName.get(bb)) && void 0 !== wb ? wb : null
+         return null !== (jt = null !== (bt = this.byId.get(tt)) && void 0 !== bt ? bt : this.byShortName.get(tt)) && void 0 !== jt ? jt : null
```

#### 4451. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36764` → after: `L36677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36677) · [Before (L36764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36764)

```diff
-   38812: (bb, wb, Mb) => {
+   39060: (tt, jt, bt) => {
```

#### 4452. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36768` → after: `L36680-L36681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36680-L36681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36680-L36681) · [Before (L36768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36768)

```diff
-       h: () => Vb
+       g: () => Kt,
+       j: () => Wt
```

#### 4453. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36770` → after: `L36683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36683) · [Before (L36770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36770)

```diff
-     var eb = Mb(38783);
+     var dt = bt(39026);
```

#### 4454. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36779` → after: `L36692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36692) · [Before (L36779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36779)

```diff
-         case eb.h.Once:
+         case dt.g.Once:
```

#### 4455. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36781` → after: `L36694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36694) · [Before (L36781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36781)

```diff
-         case eb.h.Hold:
+         case dt.g.Hold:
```

#### 4456. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36783` → after: `L36696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36696) · [Before (L36783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36783)

```diff
-         case eb.h.Loop: {
+         case dt.g.Loop: {
```

#### 4457. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36806` → after: `L36719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36719) · [Before (L36806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36806)

```diff
-       if (null !== Ub && Math.abs(Ub.time - wb) < eb.j ? Cb = Ub : null !== tb && Math.abs(tb.time - wb) < eb.j ? Cb = tb : null === Ub || !Ub.step && null !== tb ? null !== tb && null === Ub && (Cb = tb) : Cb = Ub, null !== Cb) return void Lb(Cb, wb, Hb, pb);
+       if (null !== pt && Math.abs(pt.time - jt) < dt.h ? Tt = pt : null !== It && Math.abs(It.time - jt) < dt.h ? Tt = It : null === pt || !pt.step && null !== It ? null !== It && null === pt && (Tt = It) : Tt = pt, null !== Tt) return void Ct(Tt, jt, qt, Kt);
```

#### 4458. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36830` → after: `L36743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36743) · [Before (L36830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36830)

```diff
-           Vb = bb[0 === Hb ? Hb : Hb - 1],
+           Wt = tt[0 === qt ? qt : qt - 1],
```

#### 4459. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36844` → after: `L36757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36757) · [Before (L36844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36844)

```diff
-       }(bb.time > wb || Math.abs(bb.time - wb) < eb.j ? bb.pre : bb.post, Mb, Hb)
+       }(tt.time > jt || Math.abs(tt.time - jt) < dt.h ? tt.pre : tt.post, bt, qt)
```

#### 4460. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36848` → after: `L36761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36761) · [Before (L36848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36848)

```diff
-       return "number" === typeof bb ? bb : bb.evaluate(wb)
+       return "number" === typeof tt ? tt : tt.evaluate(jt)
```

#### 4461. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36851` → after: `L36764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36764) · [Before (L36851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36851)

```diff
-   38783: (bb, wb, Mb) => {
+   39026: (tt, jt, bt) => {
```

#### 4462. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36853-L36856` → after: `L36766-L36769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36766-L36769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36766-L36769) · [Before (L36853-L36856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36853-L36856)

```diff
-       c: () => Vb,
-       f: () => Hb,
-       h: () => pb,
-       j: () => eb
+       b: () => Wt,
+       e: () => qt,
+       g: () => Kt,
+       h: () => dt
```

#### 4463. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36869` → after: `L36782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36782) · [Before (L36869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36869)

```diff
-   38796: (bb, wb, Mb) => {
+   39039: (tt, jt, bt) => {
```

#### 4464. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36871-L36874` → after: `L36784-L36787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36784-L36787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36784-L36787) · [Before (L36871-L36874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36871-L36874)

```diff
-       c: () => Hb,
-       e: () => eb,
-       f: () => Eb,
-       i: () => Ob
+       d: () => qt,
+       h: () => dt,
+       j: () => nt,
+       m: () => Vt
```

#### 4465. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36889` → after: `L36802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36802) · [Before (L36889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36889)

```diff
-         wb = Cb(bb.blendWeight) + (null !== (Mb = null === (eb = bb.animTimeUpdate) || void 0 === eb ? void 0 : eb.cost) && void 0 !== Mb ? Mb : 0);
+         jt = Tt(tt.blendWeight) + (null !== (bt = null === (dt = tt.animTimeUpdate) || void 0 === dt ? void 0 : dt.cost) && void 0 !== bt ? bt : 0);
```

#### 4466. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36903` → after: `L36816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36816) · [Before (L36903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36903)

```diff
-       return Mb && eb > 1 ? Vb + Hb + (eb >= 3 ? lb : eb) * wb : pb + Hb + Math.min(gb, eb) * wb
+       return bt && dt > 1 ? Wt + qt + (dt >= 3 ? Qt : dt) * jt : Kt + qt + Math.min(Dt, dt) * jt
```

#### 4467. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36934` → after: `L36847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36847) · [Before (L36934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36934)

```diff
-   38805: (bb, wb, Mb) => {
+   39048: (tt, jt, bt) => {
```

#### 4468. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36936-L36937` → after: `L36849-L36850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36849-L36850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36849-L36850) · [Before (L36936-L36937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36936-L36937)

```diff
-       d: () => Vb,
-       h: () => pb,
+       b: () => Wt,
+       f: () => Kt,
```

#### 4469. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36940` → after: `L36853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36853) · [Before (L36940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36940)

```diff
-       m: () => lb
+       p: () => Qt
```

#### 4470. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36942` → after: `L36855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36855) · [Before (L36942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36942)

```diff
-     var eb = Mb(38787);
+     var dt = bt(39032);
```

#### 4471. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36964` → after: `L36877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36877) · [Before (L36964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36964)

```diff
-       lb[eb.e.LifeTime] = Mb, lb[eb.e.DeltaTime] = pb, lb[eb.e.GroundSpeed] = wb[Hb.GroundSpeed], lb[eb.e.ModifiedMoveSpeed] = wb[Hb.GroundSpeed], lb[eb.e.ModifiedDistanceMoved] = Vb, lb[eb.e.VerticalSpeed] = wb[Hb.VerticalSpeed], lb[eb.e.IsOnGround] = wb[Hb.OnGround], lb[eb.e.Is … [truncated]
+       Qt[dt.d.LifeTime] = bt, Qt[dt.d.DeltaTime] = Kt, Qt[dt.d.GroundSpeed] = jt[qt.GroundSpeed], Qt[dt.d.ModifiedMoveSpeed] = jt[qt.GroundSpeed], Qt[dt.d.ModifiedDistanceMoved] = Wt, Qt[dt.d.VerticalSpeed] = jt[qt.VerticalSpeed], Qt[dt.d.IsOnGround] = jt[qt.OnGround], Qt[dt.d.Is … [truncated]
```

#### 4472. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36973` → after: `L36886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36886) · [Before (L36973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36973)

```diff
-   38335: (bb, wb, Mb) => {
+   38599: (tt, jt, bt) => {
```

#### 4473. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L36980` → after: `L36891-L36893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36891-L36893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36891-L36893) · [Before (L36980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L36980)

```diff
-       m: () => Ob
+       o: () => Wt,
+       q: () => Kt,
+       s: () => Vt
```

#### 4474. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37034` → after: `L36947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36947) · [Before (L37034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37034)

```diff
-   38768: (bb, wb, Mb) => {
+   39009: (tt, jt, bt) => {
```

#### 4475. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37043` → after: `L36952-L36956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36952-L36956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36952-L36956) · [Before (L37043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37043)

```diff
-       k: () => db
+       m: () => xt,
+       n: () => Lt,
+       r: () => ft,
+       s: () => Xt,
+       w: () => yt
```

#### 4476. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37045-L37049` → after: `L36958-L36962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36958-L36962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36958-L36962) · [Before (L37045-L37049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37045-L37049)

```diff
-     var eb = Mb(655),
-       Hb = Mb(648),
-       pb = Mb(38244),
-       Vb = Mb(38776),
-       gb = Mb(38779);
+     var dt = bt(637),
+       qt = bt(635),
+       Kt = bt(38504),
+       Wt = bt(39013),
+       Dt = bt(39019);
```

#### 4477. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37064-L37066` → after: `L36977-L36979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36977-L36979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36977-L36979) · [Before (L37064-L37066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37064-L37066)

```diff
-       if (void 0 === bb || "add" === bb) return Vb.h.Add;
-       if ("override" === bb) return Vb.h.Override;
-       throw new lb(`${wb} must be "add" or "override"`)
+       if (void 0 === tt || "add" === tt) return Wt.d.Add;
+       if ("override" === tt) return Wt.d.Override;
+       throw new Qt(`${jt} must be "add" or "override"`)
```

#### 4478. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37071` → after: `L36984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36984) · [Before (L37071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37071)

```diff
-       if (!Array.isArray(bb) || 0 === bb.length || bb.length > 128) throw new lb(`${wb} must list 1-128 bone names`);
+       if (!Array.isArray(tt) || 0 === tt.length || tt.length > 128) throw new Qt(`${jt} must list 1-128 bone names`);
```

#### 4479. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37073` → after: `L36986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36986) · [Before (L37073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37073)

```diff
-         if ("string" !== typeof Mb || 0 === Mb.length || Mb.length > 128) throw new lb(`${wb} must list bone names`);
+         if ("string" !== typeof bt || 0 === bt.length || bt.length > 128) throw new Qt(`${jt} must list bone names`);
```

#### 4480. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37079` → after: `L36992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36992) · [Before (L37079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37079)

```diff
-       if ("number" !== typeof bb || !Number.isFinite(bb) || bb < Mb || bb > eb) throw new lb(`${Hb} must be a number from ${Mb} to ${eb}`);
+       if ("number" !== typeof tt || !Number.isFinite(tt) || tt < bt || tt > dt) throw new Qt(`${qt} must be a number from ${bt} to ${dt}`);
```

#### 4481. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37084` → after: `L36997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R36997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L36997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L36997) · [Before (L37084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37084)

```diff
-       if (!(0, gb.l)(bb)) throw new lb(`${wb} must be an object`);
+       if (!(0, Dt.l)(tt)) throw new Qt(`${jt} must be an object`);
```

#### 4482. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37090` → after: `L37003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37003) · [Before (L37090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37090)

```diff
-         if (!wb.includes(eb)) throw new lb(`${Mb}: unknown key "${eb}"`)
+         if (!jt.includes(dt)) throw new Qt(`${bt}: unknown key "${dt}"`)
```

#### 4483. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37092-L37095` → after: `L37005-L37008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37005-L37008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37005-L37008) · [Before (L37092-L37095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37092-L37095)

```diff
-     var Fb = Mb(38793),
-       Bb = Mb(38796),
-       sb = Mb(38783),
-       mb = Mb(38805);
+     var ot = bt(39037),
+       rt = bt(39039),
+       it = bt(39026),
+       Rt = bt(39048);
```

#### 4484. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37105` → after: `L37018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37018) · [Before (L37105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37105)

```diff
-           severity: sb.c.Error,
+           severity: it.b.Error,
```

#### 4485. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37110` → after: `L37023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37023) · [Before (L37110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37110)

```diff
-       if (bb.length > hb) return eb(`file is ${bb.length} characters, over the ${hb} limit`);
+       if (tt.length > zt) return dt(`file is ${tt.length} characters, over the ${zt} limit`);
```

#### 4486. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37115` → after: `L37028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37028) · [Before (L37115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37115)

```diff
-         return eb(`invalid JSON: ${pb.message}`)
+         return dt(`invalid JSON: ${Kt.message}`)
```

#### 4487. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37140` → after: `L37053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37053) · [Before (L37140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37140)

```diff
-         for (const [Mb, eb] of mb.h) this.inputIndexByName.set(Mb, eb)
+         for (const [bt, dt] of Rt.f) this.inputIndexByName.set(bt, dt)
```

#### 4488. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37144` → after: `L37057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37057) · [Before (L37144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37144)

```diff
-         if (Eb(wb, ["format_version", "target", "inputs", "variables", "layers", "actions"], "the file"), wb.format_version !== Vb.b) throw new lb(`format_version must be "${Vb.b}"`);
+         if (nt(jt, ["format_version", "target", "inputs", "variables", "layers", "actions"], "the file"), jt.format_version !== Wt.b) throw new Qt(`format_version must be "${Wt.b}"`);
```

#### 4489. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37156-L37157` → after: `L37069-L37070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37069-L37070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37069-L37070) · [Before (L37156-L37157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37156-L37157)

```diff
-             const Mb = this.compileLayer(bb, `layers[${wb}]`);
-             if (Lb.has(Mb.name)) throw new lb(`two layers are named "${Mb.name}"`);
+             const bt = this.compileLayer(tt, `layers[${jt}]`);
+             if (Ct.has(bt.name)) throw new Qt(`two layers are named "${bt.name}"`);
```

#### 4490. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37170-L37171` → after: `L37083-L37084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37083-L37084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37083-L37084) · [Before (L37170-L37171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37170-L37171)

```diff
-           Ub = (0, Bb.f)(Ob);
-         if (Ub > Bb.c) throw new lb(`its layers cost ${Ub} to play each frame, over the ${Bb.c} limit: use fewer layers or lighter clips`);
+           pt = (0, rt.j)(Vt);
+         if (pt > rt.d) throw new Qt(`its layers cost ${pt} to play each frame, over the ${rt.d} limit: use fewer layers or lighter clips`);
```

#### 4491. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37179-L37180` → after: `L37092-L37093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37092-L37093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37092-L37093) · [Before (L37179-L37180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37179-L37180)

```diff
-           const eb = `inputs.${bb}`;
-           if (!xb.test(bb) || this.inputIndexByName.has(bb)) throw new lb(`${eb}: input names must be identifiers distinct from the engine inputs`);
+           const dt = `inputs.${tt}`;
+           if (!Yt.test(tt) || this.inputIndexByName.has(tt)) throw new Qt(`${dt}: input names must be identifiers distinct from the engine inputs`);
```

#### 4492. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37183` → after: `L37096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37096) · [Before (L37183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37183)

```diff
-           const pb = tb(Hb.rise, 0, 0, 1e3, `${eb}.rise`),
+           const Kt = It(qt.rise, 0, 0, 1e3, `${dt}.rise`),
```

#### 4493. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37186-L37191` → after: `L37099-L37104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37099-L37104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37099-L37104) · [Before (L37186-L37191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37186-L37191)

```diff
-               from: this.engineInput(Hb.from, `${eb}.from`),
-               gate: void 0 === Hb.gate ? -1 : this.engineInput(Hb.gate, `${eb}.gate`),
-               scale: tb(Hb.scale, 1, -1e6, zb, `${eb}.scale`),
-               offset: tb(Hb.offset, 0, -1e6, zb, `${eb}.offset`),
-               min: tb(Hb.min, -1e6, -1e6, zb, `${eb}.min`),
-               max: tb(Hb.max, zb, -1e6, zb, `${eb}.max`),
+               from: this.engineInput(qt.from, `${dt}.from`),
+               gate: void 0 === qt.gate ? -1 : this.engineInput(qt.gate, `${dt}.gate`),
+               scale: It(qt.scale, 1, -1e6, lt, `${dt}.scale`),
+               offset: It(qt.offset, 0, -1e6, lt, `${dt}.offset`),
+               min: It(qt.min, -1e6, -1e6, lt, `${dt}.min`),
+               max: It(qt.max, lt, -1e6, lt, `${dt}.max`),
```

#### 4494. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37193` → after: `L37106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37106) · [Before (L37193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37193)

```diff
-               fall: tb(Hb.fall, pb, 0, 1e3, `${eb}.fall`)
+               fall: It(qt.fall, Kt, 0, 1e3, `${dt}.fall`)
```

#### 4495. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37195` → after: `L37108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37108) · [Before (L37195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37195)

```diff
-           if (Vb.min > Vb.max) throw new lb(`${eb}: min is above max`);
+           if (Wt.min > Wt.max) throw new Qt(`${dt}: min is above max`);
```

#### 4496. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37207` → after: `L37120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37120) · [Before (L37207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37207)

```diff
-           if (!xb.test(Vb)) throw new lb(`variables.${Vb}: variable names must be identifiers`);
+           if (!Yt.test(Wt)) throw new Qt(`variables.${Wt}: variable names must be identifiers`);
```

#### 4497. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37209` → after: `L37122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37122) · [Before (L37209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37209)

```diff
-           if (pb.has(bb)) throw new lb(`variables.${Vb}: another variable has this name in a different case`);
+           if (Kt.has(tt)) throw new Qt(`variables.${Wt}: another variable has this name in a different case`);
```

#### 4498. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37215` → after: `L37128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37128) · [Before (L37215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37215)

```diff
-               value: tb(Mb, 0, -1e6, zb, `variables.${Vb}`)
+               value: It(bt, 0, -1e6, lt, `variables.${Wt}`)
```

#### 4499. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37220` → after: `L37133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37133) · [Before (L37220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37220)

```diff
-           if (void 0 === gb) throw new lb(`variables.${Vb} must be a number or name an engine input or one of the binding's inputs`);
+           if (void 0 === Dt) throw new Qt(`variables.${Wt} must be a number or name an engine input or one of the binding's inputs`);
```

#### 4500. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37235-L37236` → after: `L37148-L37149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37148-L37149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37148-L37149) · [Before (L37235-L37236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37235-L37236)

```diff
-         if ("string" !== typeof eb || !xb.test(eb)) throw new lb(`${wb}.name must be an identifier`);
-         wb = `layer "${eb}"`;
+         if ("string" !== typeof dt || !Yt.test(dt)) throw new Qt(`${jt}.name must be an identifier`);
+         jt = `layer "${dt}"`;
```

#### 4501. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37241-L37242` → after: `L37154-L37155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37154-L37155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37154-L37155) · [Before (L37241-L37242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37241-L37242)

```diff
-           if (Xb.some((bb => void 0 !== Mb[bb]))) throw new lb(`${wb}: use either "states" or a single "clip"/"blend", not both`);
-           this.compileStates(Cb(Mb.states, `${wb}.states`), wb, Hb), pb = null !== (gb = Hb.get(Vb.f)) && void 0 !== gb ? gb : null, Hb.delete(Vb.f)
+           if (Bt.some((tt => void 0 !== bt[tt]))) throw new Qt(`${jt}: use either "states" or a single "clip"/"blend", not both`);
+           this.compileStates(Tt(bt.states, `${jt}.states`), jt, qt), Kt = null !== (Dt = qt.get(Wt.c)) && void 0 !== Dt ? Dt : null, qt.delete(Wt.c)
```

#### 4502. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37249-L37252` → after: `L37162-L37165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37162-L37165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37162-L37165) · [Before (L37249-L37252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37249-L37252)

```diff
-           mode: Ob(Mb.mode, `${wb}.mode`),
-           bones: Ub(Mb.bones, `${wb}.bones`),
-           weight: void 0 === Mb.weight ? Lb(1) : this.valueSource(Mb.weight, `${wb}.weight`),
-           transitionSeconds: tb(Mb.transition, .2, 0, 10, `${wb}.transition`),
+           mode: Vt(bt.mode, `${jt}.mode`),
+           bones: pt(bt.bones, `${jt}.bones`),
+           weight: void 0 === bt.weight ? Ct(1) : this.valueSource(bt.weight, `${jt}.weight`),
+           transitionSeconds: It(bt.transition, .2, 0, 10, `${jt}.transition`),
```

#### 4503. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37259` → after: `L37172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37172) · [Before (L37259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37259)

```diff
-         if (0 === eb.length || eb.length > 64) throw new lb(`${wb}.states must list 1-64 states`);
+         if (0 === dt.length || dt.length > 64) throw new Qt(`${jt}.states must list 1-64 states`);
```

#### 4504. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37261` → after: `L37174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37174) · [Before (L37261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37261)

```diff
-           if (gb !== Vb.f && !this.options.stateNames.has(gb)) throw new lb(`${wb}: "${gb}" is not a state of this target`);
+           if (Dt !== Wt.c && !this.options.stateNames.has(Dt)) throw new Qt(`${jt}: "${Dt}" is not a state of this target`);
```

#### 4505. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37268-L37269` → after: `L37181-L37182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37181-L37182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37181-L37182) · [Before (L37268-L37269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37268-L37269)

```diff
-               if (!Object.prototype.hasOwnProperty.call(bb, gb)) throw new lb(`${wb}: "${eb}" shares "${gb}", which the layer does not define`);
-               if (Hb.has(eb)) throw new lb(`${wb}: "${eb}" shares itself through a cycle`);
+               if (!Object.prototype.hasOwnProperty.call(tt, Dt)) throw new Qt(`${jt}: "${dt}" shares "${Dt}", which the layer does not define`);
+               if (qt.has(dt)) throw new Qt(`${jt}: "${dt}" shares itself through a cycle`);
```

#### 4506. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37274` → after: `L37187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37187) · [Before (L37274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37274)

```diff
-             const Lb = this.compileState(gb, eb, `${wb} state "${eb}"`);
+             const Ct = this.compileState(Dt, dt, `${jt} state "${dt}"`);
```

#### 4507. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37282-L37283` → after: `L37195-L37196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37195-L37196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37195-L37196) · [Before (L37282-L37283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37282-L37283)

```diff
-         const Hb = void 0 === eb.rate ? Lb(1) : this.valueSource(eb.rate, `${Mb}.rate`);
-         if (Hb.input < 0 && Hb.constant < 0) throw new lb(`${Mb}.rate must not be negative`);
+         const qt = void 0 === dt.rate ? Ct(1) : this.valueSource(dt.rate, `${bt}.rate`);
+         if (qt.input < 0 && qt.constant < 0) throw new Qt(`${bt}.rate must not be negative`);
```

#### 4508. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37288` → after: `L37201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37201) · [Before (L37288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37288)

```diff
-             if (eb > 32 || Math.abs(Mb - 1 / eb) > 5e-4) throw new lb(`${wb} must divide a cycle evenly into at most 32 parts (1, 0.5, 0.333, 0.25, ...)`);
+             if (dt > 32 || Math.abs(bt - 1 / dt) > 5e-4) throw new Qt(`${jt} must divide a cycle evenly into at most 32 parts (1, 0.5, 0.333, 0.25, ...)`);
```

#### 4509. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37290` → after: `L37203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37203) · [Before (L37290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37290)

```diff
-           }(eb.rest, `${Mb}.rest`),
+           }(dt.rest, `${bt}.rest`),
```

#### 4510. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37292` → after: `L37205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37205) · [Before (L37292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37292)

```diff
-             if (pb > 0 && !bb.some((bb => bb.strideBlocks > 0))) throw new lb(`${Mb}.rest needs a clip with a stride, as only a gait comes to rest`);
+             if (Kt > 0 && !tt.some((tt => tt.strideBlocks > 0))) throw new Qt(`${bt}.rest needs a clip with a stride, as only a gait comes to rest`);
```

#### 4511. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37296` → after: `L37209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37209) · [Before (L37296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37296)

```diff
-           if (void 0 !== eb.blend) throw new lb(`${Mb}: use either "clip" or "blend"`);
+           if (void 0 !== dt.blend) throw new Qt(`${bt}: use either "clip" or "blend"`);
```

#### 4512. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37300` → after: `L37213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37213) · [Before (L37300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37300)

```diff
-               clip: this.clip(eb.clip, `${Mb}.clip`),
+               clip: this.clip(dt.clip, `${bt}.clip`),
```

#### 4513. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37302` → after: `L37215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37215) · [Before (L37302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37302)

```diff
-               strideBlocks: Ib(eb.stride, `${Mb}.stride`)
+               strideBlocks: Jt(dt.stride, `${bt}.stride`)
```

#### 4514. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37309-L37312` → after: `L37222-L37225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37222-L37225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37222-L37225) · [Before (L37309-L37312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37309-L37312)

```diff
-         if (void 0 !== eb.stride) throw new lb(`${Mb}: give each blend clip its own stride`);
-         if (void 0 === eb.blend) throw new lb(`${Mb}: needs a "clip" or a "blend"`);
-         const gb = Cb(eb.blend, `${Mb}.blend`);
-         Eb(gb, ["input", "clips"], `${Mb}.blend`);
+         if (void 0 !== dt.stride) throw new Qt(`${bt}: give each blend clip its own stride`);
+         if (void 0 === dt.blend) throw new Qt(`${bt}: needs a "clip" or a "blend"`);
+         const Dt = Tt(dt.blend, `${bt}.blend`);
+         nt(Dt, ["input", "clips"], `${bt}.blend`);
```

#### 4515. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37314-L37315` → after: `L37227-L37228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37227-L37228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37227-L37228) · [Before (L37314-L37315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37314-L37315)

```diff
-         if (!Array.isArray(Ob) || 0 === Ob.length || Ob.length > 16) throw new lb(`${Mb}.blend.clips must list 1-16 clips`);
-         const Ub = Ob.map(((bb, wb) => this.compileBlendChild(bb, `${Mb}.blend.clips[${wb}]`)));
+         if (!Array.isArray(Vt) || 0 === Vt.length || Vt.length > 16) throw new Qt(`${bt}.blend.clips must list 1-16 clips`);
+         const pt = Vt.map(((tt, jt) => this.compileBlendChild(tt, `${bt}.blend.clips[${jt}]`)));
```

#### 4516. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37317` → after: `L37230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37230) · [Before (L37317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37317)

```diff
-           if (Ub[Lb].at <= Ub[Lb - 1].at) throw new lb(`${Mb}.blend.clips must be in increasing "at" order`);
+           if (pt[Ct].at <= pt[Ct - 1].at) throw new Qt(`${bt}.blend.clips must be in increasing "at" order`);
```

#### 4517. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37321` → after: `L37234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37234) · [Before (L37321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37321)

```diff
-           blendInput: this.input(gb.input, `${Mb}.blend.input`),
+           blendInput: this.input(Dt.input, `${bt}.blend.input`),
```

#### 4518. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37332-L37333` → after: `L37245-L37246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37245-L37246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37245-L37246) · [Before (L37332-L37333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37332-L37333)

```diff
-         if (Array.isArray(bb) && (bb.length < 2 || bb.length > 3)) throw new lb(`${wb} must be [clip, at] or [clip, at, stride]`);
-         if (Eb(Mb, ["clip", "at", "stride"], wb), "number" !== typeof Mb.at) throw new lb(`${wb}.at must be a number`);
+         if (Array.isArray(tt) && (tt.length < 2 || tt.length > 3)) throw new Qt(`${jt} must be [clip, at] or [clip, at, stride]`);
+         if (nt(bt, ["clip", "at", "stride"], jt), "number" !== typeof bt.at) throw new Qt(`${jt}.at must be a number`);
```

#### 4519. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37335-L37337` → after: `L37248-L37250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37248-L37250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37248-L37250) · [Before (L37335-L37337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37335-L37337)

```diff
-           clip: this.clip(Mb.clip, `${wb}.clip`),
-           at: tb(Mb.at, 0, -1e6, zb, `${wb}.at`),
-           strideBlocks: Ib(Mb.stride, `${wb}.stride`)
+           clip: this.clip(bt.clip, `${jt}.clip`),
+           at: It(bt.at, 0, -1e6, lt, `${jt}.at`),
+           strideBlocks: Jt(bt.stride, `${jt}.stride`)
```

#### 4520. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37346-L37347` → after: `L37259-L37260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37259-L37260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37259-L37260) · [Before (L37346-L37347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37346-L37347)

```diff
-           const bb = `actions.${Hb}`;
-           if (!xb.test(Hb)) throw new lb(`${bb}: action names must be identifiers`);
+           const tt = `actions.${qt}`;
+           if (!Yt.test(qt)) throw new Qt(`${tt}: action names must be identifiers`);
```

#### 4521. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37350-L37351` → after: `L37263-L37264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37263-L37264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37263-L37264) · [Before (L37350-L37351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37350-L37351)

```diff
-           const pb = this.clip(Mb.clip, `${bb}.clip`);
-           if (Vb.l.has(Hb) && pb.clip.loop !== sb.h.Once) throw new lb(`${bb}: the game plays this action, so its clip must end (not loop or hold on its last frame)`);
+           const Kt = this.clip(bt.clip, `${tt}.clip`);
+           if (Wt.f.has(qt) && Kt.clip.loop !== it.g.Once) throw new Qt(`${tt}: the game plays this action, so its clip must end (not loop or hold on its last frame)`);
```

#### 4522. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37355-L37358` → after: `L37268-L37271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37268-L37271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37268-L37271) · [Before (L37355-L37358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37355-L37358)

```diff
-             mode: void 0 === Mb.mode ? Vb.h.Override : Ob(Mb.mode, `${bb}.mode`),
-             bones: Ub(Mb.bones, `${bb}.bones`),
-             fadeInSeconds: tb(Mb.fadeIn, .1, 0, 10, `${bb}.fadeIn`),
-             fadeOutSeconds: tb(Mb.fadeOut, .1, 0, 10, `${bb}.fadeOut`)
+             mode: void 0 === bt.mode ? Wt.d.Override : Vt(bt.mode, `${tt}.mode`),
+             bones: pt(bt.bones, `${tt}.bones`),
+             fadeInSeconds: It(bt.fadeIn, .1, 0, 10, `${tt}.fadeIn`),
+             fadeOutSeconds: It(bt.fadeOut, .1, 0, 10, `${tt}.fadeOut`)
```

#### 4523. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37364-L37367` → after: `L37277-L37280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37277-L37280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37277-L37280) · [Before (L37364-L37367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37364-L37367)

```diff
-         if ("string" !== typeof bb || 0 === bb.length) throw new lb(`${wb} must name a clip`);
-         const Mb = (0, Fb.i)(this.options.pools, bb);
-         if ("ambiguous" === Mb) throw new lb(`${wb}: several clips are called "${bb}"; use the full animation name`);
-         if ("noClip" === Mb) throw new lb(`${wb}: no clip named "${bb}"`);
+         if ("string" !== typeof tt || 0 === tt.length) throw new Qt(`${jt} must name a clip`);
+         const bt = (0, ot.g)(this.options.pools, tt);
+         if ("ambiguous" === bt) throw new Qt(`${jt}: several clips are called "${tt}"; use the full animation name`);
+         if ("noClip" === bt) throw new Qt(`${jt}: no clip named "${tt}"`);
```

#### 4524. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37371-L37372` → after: `L37284-L37285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37284-L37285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37284-L37285) · [Before (L37371-L37372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37371-L37372)

```diff
-         const Mb = "string" === typeof bb ? mb.h.get(bb) : void 0;
-         if (void 0 === Mb) throw new lb(`${wb} must be one of ${[...mb.h.keys()].join(", ")}`);
+         const bt = "string" === typeof tt ? Rt.f.get(tt) : void 0;
+         if (void 0 === bt) throw new Qt(`${jt} must be one of ${[...Rt.f.keys()].join(", ")}`);
```

#### 4525. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37377` → after: `L37290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37290) · [Before (L37377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37377)

```diff
-         if (void 0 === Mb) throw new lb(`${wb} must name an engine input or one of the binding's inputs`);
+         if (void 0 === bt) throw new Qt(`${jt} must name an engine input or one of the binding's inputs`);
```

#### 4526. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37391` → after: `L37304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37304) · [Before (L37391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37391)

```diff
-     var Db = Mb(38810);
+     var Mt = bt(39055);
```

#### 4527. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37398` → after: `L37311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37311) · [Before (L37398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37398)

```diff
-       Jb = new Set([...eb.j, ...Hb.p, Wb]),
+       Gt = new Set([...dt.m, ...qt.q, Ut]),
```

#### 4528. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37411` → after: `L37324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37324) · [Before (L37411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37411)

```diff
-       return ab(bb) ? vb : Jb
+       return Xt(tt) ? Zt : Gt
```

#### 4529. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37417` → after: `L37330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37330) · [Before (L37417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37417)

```diff
-         eb = Mb ? qb : Gb,
+         dt = bt ? gt : ut,
```

#### 4530. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37421` → after: `L37334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37334) · [Before (L37421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37421)

```diff
-             severity: sb.c.Error,
+             severity: it.b.Error,
```

#### 4531. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37429` → after: `L37342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37342) · [Before (L37429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37429)

```diff
-       if (!Mb && (Vb.length > cb || gb > Yb)) return pb("animations", `${Vb.length} files and ${gb} characters, over the ${cb} file or ${Yb} character limit`), {
+       if (!bt && (Wt.length > Ht || Dt > ct)) return Kt("animations", `${Wt.length} files and ${Dt} characters, over the ${Ht} file or ${ct} character limit`), {
```

#### 4532. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37449` → after: `L37362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37362) · [Before (L37449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37449)

```diff
-           void 0 !== bb && (Ib.has(bb) ? pb(Eb, `${bb} already has a clip file, ${Ib.get(bb).name}`) : Ib.set(bb, {
+           void 0 !== tt && (Jt.has(tt) ? Kt(nt, `${tt} already has a clip file, ${Jt.get(tt).name}`) : Jt.set(tt, {
```

#### 4533. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37455` → after: `L37368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37368) · [Before (L37455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37455)

```diff
-           null === bb ? pb(Eb, 'has no target: set "target" to the mob or vehicle it animates') : Ab.has(bb) && !Mb ? pb(Eb, `packs can't animate ${bb}`) : eb.has(bb) ? Lb.has(bb) ? pb(Eb, `${bb} already has a binding, in ${Lb.get(bb).name}`) : Lb.set(bb, {
+           null === tt ? Kt(nt, 'has no target: set "target" to the mob or vehicle it animates') : et.has(tt) && !bt ? Kt(nt, `packs can't animate ${tt}`) : dt.has(tt) ? Ct.has(tt) ? Kt(nt, `${tt} already has a binding, in ${Ct.get(tt).name}`) : Ct.set(tt, {
```

#### 4534. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37458` → after: `L37371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37371) · [Before (L37458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37458)

```diff
-           }) : pb(Eb, `${bb} isn't a mob or vehicle packs can animate`)
+           }) : Kt(nt, `${tt} isn't a mob or vehicle packs can animate`)
```

#### 4535. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37512` → after: `L37425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37425) · [Before (L37512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37512)

```diff
-         diagnostics: [ob(Hb.file, `${Mb} has no built-in animation to play these clips: add a binding for it`)]
+         diagnostics: [wt(qt.file, `${bt} has no built-in animation to play these clips: add a binding for it`)]
```

#### 4536. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37514` → after: `L37427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37427) · [Before (L37514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37514)

```diff
-       const gb = jb(Vb.text, `${Hb.file} in the built-in ${Mb} animation`, {
+       const Dt = Nt(Wt.text, `${qt.file} in the built-in ${bt} animation`, {
```

#### 4537. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37530` → after: `L37443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37443) · [Before (L37530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37530)

```diff
-           return (0, Fb.g)(wb.id)
+           return (0, ot.f)(jt.id)
```

#### 4538. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37534` → after: `L37447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37447) · [Before (L37534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37534)

```diff
-           diagnostics: [...gb.diagnostics, ob(Hb.file, `none of its clips replaces one the ${Mb} plays (${[...bb].join(", ")}): they play only by name`)]
+           diagnostics: [...Dt.diagnostics, wt(qt.file, `none of its clips replaces one the ${bt} plays (${[...tt].join(", ")}): they play only by name`)]
```

#### 4539. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37542` → after: `L37455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37455) · [Before (L37542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37542)

```diff
-         severity: sb.c.Warning,
+         severity: it.b.Warning,
```

#### 4540. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37548` → after: `L37461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37461) · [Before (L37548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37548)

```diff
-   38810: (bb, wb, Mb) => {
+   39055: (tt, jt, bt) => {
```

#### 4541. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37550` → after: `L37463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37463) · [Before (L37550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37550)

```diff
-       d: () => Hb,
+       c: () => qt,
```

#### 4542. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37554` → after: `L37467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37467) · [Before (L37554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37554)

```diff
-     var eb = Mb(38783);
+     var dt = bt(39026);
```

#### 4543. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37559` → after: `L37472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37472) · [Before (L37559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37559)

```diff
-           return this.mask(bb.bones, `layer "${bb.name}"`)
+           return this.mask(tt.bones, `layer "${tt.name}"`)
```

#### 4544. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37562` → after: `L37475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37475) · [Before (L37562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37562)

```diff
-         for (const eb of bb.actions.values()) this.boneIndices(eb.clip.clip), Mb.set(eb.name, this.mask(eb.bones, `action "${eb.name}"`));
+         for (const dt of tt.actions.values()) this.boneIndices(dt.clip.clip), bt.set(dt.name, this.mask(dt.bones, `action "${dt.name}"`));
```

#### 4545. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37577` → after: `L37490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37490) · [Before (L37577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37577)

```diff
-           this.animatesRig ||= bb.bones.some((bb => this.rig.namesBone(bb.name))), Mb.length > 0 && this.warn(`${bb.id} animates bones ${this.rig.id} does not have: ${Mb.map((bb=>bb.name)).join(", ")}`), this.boneIndicesByClip.set(bb, wb)
+           this.animatesRig ||= tt.bones.some((tt => this.rig.namesBone(tt.name))), bt.length > 0 && this.warn(`${tt.id} animates bones ${this.rig.id} does not have: ${bt.map((tt=>tt.name)).join(", ")}`), this.boneIndicesByClip.set(tt, jt)
```

#### 4546. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37586` → after: `L37499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37499) · [Before (L37586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37586)

```diff
-           bb < 0 ? (this.missing.add(eb), this.warn(`${wb} masks bone ${eb}, which ${this.rig.id} does not have`)) : Mb[bb] = 1
+           tt < 0 ? (this.missing.add(dt), this.warn(`${jt} masks bone ${dt}, which ${this.rig.id} does not have`)) : bt[tt] = 1
```

#### 4547. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37592` → after: `L37505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37505) · [Before (L37592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37592)

```diff
-           severity: eb.c.Warning,
+           severity: dt.b.Warning,
```

#### 4548. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37625` → after: `L37538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37538) · [Before (L37625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37625)

```diff
-         for (const bb of null !== (wb = null === Mb || void 0 === Mb ? void 0 : Mb.children) && void 0 !== wb ? wb : []) {
+         for (const tt of null !== (jt = null === bt || void 0 === bt ? void 0 : bt.children) && void 0 !== jt ? jt : []) {
```

#### 4549. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37631` → after: `L37544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37544) · [Before (L37631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37631)

```diff
-   38779: (bb, wb, Mb) => {
+   39019: (tt, jt, bt) => {
```

#### 4550. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37633` → after: `L37546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37546) · [Before (L37633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37633)

```diff
-       c: () => tb,
+       b: () => It,
```

#### 4551. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37638-L37639` → after: `L37552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37552) · [Before (L37638-L37639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37638-L37639)

```diff
-       s: () => Fb,
-       t: () => Bb
+       p: () => rt
```

#### 4552. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37641-L37642` → after: `L37554-L37555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37554-L37555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37554-L37555) · [Before (L37641-L37642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37641-L37642)

```diff
-     var eb = Mb(38783),
-       Hb = Mb(38787);
+     var dt = bt(39026),
+       qt = bt(39032);
```

#### 4553. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37648` → after: `L37561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37561) · [Before (L37648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37648)

```diff
-       return "" === bb || "0" === bb || bb.length > Hb.d ? bb : pb.test(bb) ? (-parseFloat(bb)).toString() : function(bb, wb) {
+       return "" === tt || "0" === tt || tt.length > qt.c ? tt : Kt.test(tt) ? (-parseFloat(tt)).toString() : function(tt, jt) {
```

#### 4554. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37669` → after: `L37582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37582) · [Before (L37669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37669)

```diff
-         if (-1 === eb) return bb.includes("=") ? `${bb};${wb("")}` : wb(bb);
+         if (-1 === dt) return tt.includes("=") ? `${tt};${jt("")}` : jt(tt);
```

#### 4555. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37672` → after: `L37585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37585) · [Before (L37672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37672)

```diff
-         return pb.includes("=") ? `${bb};${wb("")}` : `${Hb};${wb(pb)}`
+         return Kt.includes("=") ? `${tt};${jt("")}` : `${qt};${jt(Kt)}`
```

#### 4556. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37726` → after: `L37639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37639) · [Before (L37726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37726)

```diff
-       if (!(Mb >= 0 && Mb <= Cb)) throw new tb(`${wb}: keyframe time "${bb}" must be a number of seconds from 0 to ${Cb}`);
+       if (!(bt >= 0 && bt <= Tt)) throw new It(`${jt}: keyframe time "${tt}" must be a number of seconds from 0 to ${Tt}`);
```

#### 4557. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37734` → after: `L37647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37647) · [Before (L37734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37734)

```diff
-       throw new tb(`${wb}: lerp_mode ${JSON.stringify(Mb)} is not supported (linear or catmullrom)`)
+       throw new It(`${jt}: lerp_mode ${JSON.stringify(bt)} is not supported (linear or catmullrom)`)
```

#### 4558. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37744` → after: `L37657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37657) · [Before (L37744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37744)

```diff
-         if (Hb && !Vb && pb.push(mb(Hb, wb, Mb)), 0 === pb.length) throw new tb(`${Mb}: a keyframe needs "post" and optionally "pre"`);
+         if (qt && !Wt && Kt.push(Rt(qt, jt, bt)), 0 === Kt.length) throw new It(`${bt}: a keyframe needs "post" and optionally "pre"`);
```

#### 4559. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37754` → after: `L37667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37667) · [Before (L37754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37754)

```diff
-           case eb.f.Position:
+           case dt.e.Position:
```

#### 4560. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37756` → after: `L37669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37669) · [Before (L37756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37756)

```diff
-           case eb.f.Rotation:
+           case dt.e.Rotation:
```

#### 4561. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37758` → after: `L37671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37671) · [Before (L37758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37758)

```diff
-           case eb.f.Scale:
+           case dt.e.Scale:
```

#### 4562. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37763` → after: `L37676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37676) · [Before (L37763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37763)

```diff
-           if ("number" !== typeof Mb && "string" !== typeof Mb) throw new tb(`${wb}: vector elements must be numbers or Molang strings`);
+           if ("number" !== typeof bt && "string" !== typeof bt) throw new It(`${jt}: vector elements must be numbers or Molang strings`);
```

#### 4563. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37768` → after: `L37681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37681) · [Before (L37768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37768)

```diff
-         if (3 !== bb.length) throw new tb(`${wb}: vectors must have 1 or 3 elements`);
+         if (3 !== tt.length) throw new It(`${jt}: vectors must have 1 or 3 elements`);
```

#### 4564. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37771` → after: `L37684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37684) · [Before (L37771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37771)

```diff
-       throw new tb(`${Mb}: values must be numbers, Molang strings or [x, y, z]`)
+       throw new It(`${bt}: values must be numbers, Molang strings or [x, y, z]`)
```

#### 4565. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37775` → after: `L37688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37688) · [Before (L37775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37775)

```diff
-       return "number" === typeof bb ? 0 === bb ? 0 : -bb : lb(bb)
+       return "number" === typeof tt ? 0 === tt ? 0 : -tt : Qt(tt)
```

#### 4566. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37796` → after: `L37709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37709) · [Before (L37796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37796)

```diff
-   38766: (bb, wb, Mb) => {
+   39003: (tt, jt, bt) => {
```

#### 4567. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37798` → after: `L37711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37711) · [Before (L37798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37798)

```diff
-       e: () => kw
+       b: () => Aj
```

#### 4568. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37896` → after: `L37809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37809) · [Before (L37896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37896)

```diff
-     var yw = Mb(38768);
+     var kj = bt(39009);
```

#### 4569. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37998` → after: `L37911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37911) · [Before (L37998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L37998)

```diff
-       return Tw ??= (0, yw.k)(ow, "builtIn"), Tw
+       return wj ??= (0, kj.w)(fj, "builtIn"), wj
```

#### 4570. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38001` → after: `L37914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37914) · [Before (L38001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38001)

```diff
-   38787: (bb, wb, Mb) => {
+   39032: (tt, jt, bt) => {
```

#### 4571. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38077-L38078` → after: `L37991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37991) · [Before (L38077-L38078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38077-L38078)

```diff
-       e: () => Jb,
-       g: () => ib,
+       h: () => Et,
```

#### 4572. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38081` → after: `L37994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R37994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L37994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L37994) · [Before (L38081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38081)

```diff
-     var Hb = Mb(38335);
+     var qt = bt(38599);
```

#### 4573. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38108` → after: `L38021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38021) · [Before (L38108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38108)

```diff
-         in_out_quad: bb => bb < .5 ? 2 * bb * bb : (4 - 2 * bb) * bb - 1,
+         in_out_quad: tt => tt < .5 ? 2 * tt * tt : (4 - 2 * tt) * tt - 1,
```

#### 4574. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38111` → after: `L38024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38024) · [Before (L38111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38111)

```diff
-         in_out_cubic: bb => bb < .5 ? 4 * bb * bb * bb : (bb - 1) * (2 * bb - 2) * (2 * bb - 2) + 1,
+         in_out_cubic: tt => tt < .5 ? 4 * tt * tt * tt : (tt - 1) * (2 * tt - 2) * (2 * tt - 2) + 1,
```

#### 4575. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38114` → after: `L38027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38027) · [Before (L38114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38114)

```diff
-         in_out_quart: bb => bb < .5 ? 8 * bb * bb * bb * bb : 1 - 8 * (bb - 1) * (bb - 1) * (bb - 1) * (bb - 1),
+         in_out_quart: tt => tt < .5 ? 8 * tt * tt * tt * tt : 1 - 8 * (tt - 1) * (tt - 1) * (tt - 1) * (tt - 1),
```

#### 4576. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38117` → after: `L38030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38030) · [Before (L38117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38117)

```diff
-         in_out_quint: bb => bb < .5 ? 16 * bb * bb * bb * bb * bb : 1 + 16 * (bb - 1) * (bb - 1) * (bb - 1) * (bb - 1) * (bb - 1),
+         in_out_quint: tt => tt < .5 ? 16 * tt * tt * tt * tt * tt : 1 + 16 * (tt - 1) * (tt - 1) * (tt - 1) * (tt - 1) * (tt - 1),
```

#### 4577. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38120` → after: `L38033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38033) · [Before (L38120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38120)

```diff
-         in_out_expo: bb => 0 === bb || 1 === bb ? bb : 2 * bb < 1 ? .5 * 2 ** (10 * (2 * bb - 1)) : .5 * (2 - 2 ** (-10 * (2 * bb - 1))),
+         in_out_expo: tt => 0 === tt || 1 === tt ? tt : 2 * tt < 1 ? .5 * 2 ** (10 * (2 * tt - 1)) : .5 * (2 - 2 ** (-10 * (2 * tt - 1))),
```

#### 4578. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38137-L38138` → after: `L38050-L38051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38050-L38051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38050-L38051) · [Before (L38137-L38138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38137-L38138)

```diff
-         in_elastic: bb => 0 === bb || 1 === bb ? bb : -(2 ** (10 * (bb - 1))) * lb(bb - 1, .7),
-         out_elastic: bb => 0 === bb || 1 === bb ? bb : 2 ** (2 * bb * -10) * lb(2 * bb, .7) + 1,
+         in_elastic: tt => 0 === tt || 1 === tt ? tt : -(2 ** (10 * (tt - 1))) * Qt(tt - 1, .7),
+         out_elastic: tt => 0 === tt || 1 === tt ? tt : 2 ** (2 * tt * -10) * Qt(2 * tt, .7) + 1,
```

#### 4579. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38160` → after: `L38073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38073) · [Before (L38160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38160)

```diff
-         apply: wb => bb(wb * Hb.c)
+         apply: jt => tt(jt * qt.e)
```

#### 4580. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38168` → after: `L38081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38081) · [Before (L38168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38168)

```diff
-         apply: wb => bb(wb) / Hb.c
+         apply: jt => tt(jt) / qt.e
```

#### 4581. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38177` → after: `L38090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38090) · [Before (L38177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38177)

```diff
-         ["atan2", Ub(((bb, wb) => Math.atan2(bb, wb) / Hb.c))],
+         ["atan2", pt(((tt, jt) => Math.atan2(tt, jt) / qt.e))],
```

#### 4582. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38180-L38181` → after: `L38093-L38094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38093-L38094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38093-L38094) · [Before (L38180-L38181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38180-L38181)

```diff
-           const eb = bb > Mb ? Mb : bb;
-           return eb < wb ? wb : eb
+           const dt = tt > bt ? bt : tt;
+           return dt < jt ? jt : dt
```

#### 4583. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38210` → after: `L38123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38123) · [Before (L38210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38210)

```diff
-           return [`ease_${wb}`, wb.includes("elastic") || wb.includes("bounce") ? Eb(eb, 2) : eb]
+           return [`ease_${jt}`, jt.includes("elastic") || jt.includes("bounce") ? nt(dt, 2) : dt]
```

#### 4584. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38305` → after: `L38218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38218) · [Before (L38305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38305)

```diff
-             if (eb < bb.length && Db.test(bb[eb])) throw new Zb(`malformed number '${bb.slice(Mb,eb+1)}'`, Mb);
+             if (dt < tt.length && Mt.test(tt[dt])) throw new st(`malformed number '${tt.slice(bt,dt+1)}'`, bt);
```

#### 4585. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38323` → after: `L38236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38236) · [Before (L38323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38323)

```diff
-           if (void 0 === Vb) throw new Zb(`unexpected character '${eb}'`, Mb);
+           if (void 0 === Wt) throw new st(`unexpected character '${dt}'`, bt);
```

#### 4586. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38338` → after: `L38251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38251) · [Before (L38338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38338)

```diff
-       Wb = bb => bb.kind === Yb.End ? "end of expression" : `'${bb.text}'`;
+       Ut = tt => tt.kind === ct.End ? "end of expression" : `'${tt.text}'`;
```

#### 4587. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38388` → after: `L38301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38301) · [Before (L38388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38388)

```diff
-         if (this.depth--, null !== bb.constant) return sb(bb.constant) ? wb : Mb;
+         if (this.depth--, null !== tt.constant) return it(tt.constant) ? jt : bt;
```

#### 4588. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38403` → after: `L38316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38316) · [Before (L38403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38403)

```diff
-             gb = null !== (Mb = eb(Hb.text, wb, Vb)) && void 0 !== Mb ? Mb : zb(Hb.text, wb.evaluate, Vb.evaluate);
+             Dt = null !== (bt = dt(qt.text, jt, Wt)) && void 0 !== bt ? bt : lt(qt.text, jt.evaluate, Wt.evaluate);
```

#### 4589. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38424` → after: `L38337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38337) · [Before (L38424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38424)

```diff
-         throw new Zb(`expected an expression but found ${Wb(bb)}`, bb.offset)
+         throw new st(`expected an expression but found ${Ut(tt)}`, tt.offset)
```

#### 4590. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38432` → after: `L38345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38345) · [Before (L38432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38432)

```diff
-         if (-1 === eb) throw new Zb(`unknown identifier '${bb.text}'`, bb.offset);
+         if (-1 === dt) throw new st(`unknown identifier '${tt.text}'`, tt.offset);
```

#### 4591. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38439` → after: `L38352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38352) · [Before (L38439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38439)

```diff
-             if (void 0 === wb) throw new Zb(`unknown query '${bb.text}'`, bb.offset);
+             if (void 0 === jt) throw new st(`unknown query '${tt.text}'`, tt.offset);
```

#### 4592. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38449` → after: `L38362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38362) · [Before (L38449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38449)

```diff
-             if (void 0 === wb) throw new Zb(`unknown variable '${bb.text}'`, bb.offset);
+             if (void 0 === jt) throw new st(`unknown variable '${tt.text}'`, tt.offset);
```

#### 4593. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38459` → after: `L38372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38372) · [Before (L38459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38459)

```diff
-         throw new Zb(null !== (wb = Kb.get(Hb)) && void 0 !== wb ? wb : `unknown identifier '${bb.text}'`, bb.offset)
+         throw new st(null !== (jt = vt.get(qt)) && void 0 !== jt ? jt : `unknown identifier '${tt.text}'`, tt.offset)
```

#### 4594. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38463` → after: `L38376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38376) · [Before (L38463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38463)

```diff
-         if (bb.startsWith("random") || bb.startsWith("die_roll")) throw new Zb(`'${wb.text}' is non-deterministic and not supported`, wb.offset);
+         if (tt.startsWith("random") || tt.startsWith("die_roll")) throw new st(`'${jt.text}' is non-deterministic and not supported`, jt.offset);
```

#### 4595. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38465` → after: `L38378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38378) · [Before (L38465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38465)

```diff
-         if (void 0 === Mb) throw new Zb(`unknown function '${wb.text}'`, wb.offset);
+         if (void 0 === bt) throw new st(`unknown function '${jt.text}'`, jt.offset);
```

#### 4596. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38474` → after: `L38387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38387) · [Before (L38474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38474)

```diff
-         if (eb.length !== Mb.arity) throw new Zb(`'${wb.text}' takes ${Mb.arity} argument(s) but was given ${eb.length}`, wb.offset);
+         if (dt.length !== bt.arity) throw new st(`'${jt.text}' takes ${bt.arity} argument(s) but was given ${dt.length}`, jt.offset);
```

#### 4597. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38479` → after: `L38392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38392) · [Before (L38479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38479)

```diff
-           for (let Lb = 1; Lb < (null !== (lb = Mb.cost) && void 0 !== lb ? lb : 1); Lb++) {
+           for (let Ct = 1; Ct < (null !== (Qt = bt.cost) && void 0 !== Qt ? Qt : 1); Ct++) {
```

#### 4598. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38516` → after: `L38429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38429) · [Before (L38516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38516)

```diff
-           throw new Zb(`expected '${bb}' but found ${Wb(wb)}`, wb.offset)
+           throw new st(`expected '${tt}' but found ${Ut(jt)}`, jt.offset)
```

#### 4599. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38521` → after: `L38434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38434) · [Before (L38521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38521)

```diff
-         if (bb.kind !== Yb.End) throw new Zb(`unexpected ${Wb(bb)}`, bb.offset)
+         if (tt.kind !== ct.End) throw new st(`unexpected ${Ut(tt)}`, tt.offset)
```

#### 4600. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38524` → after: `L38437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38437) · [Before (L38524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38524)

```diff
-     const qb = bb => Number.isFinite(bb) ? bb : 0;
+     const gt = tt => Number.isFinite(tt) ? tt : 0;
```

#### 4601. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38536` → after: `L38449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38449) · [Before (L38536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38536)

```diff
-         if (bb.length > Sb) throw new Zb(`expression is longer than ${Sb} characters`, Sb);
+         if (tt.length > xt) throw new st(`expression is longer than ${xt} characters`, xt);
```

#### 4602. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38550` → after: `L38463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38463) · [Before (L38550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38550)

```diff
-           error: `${Mb.message} at offset ${Mb.offset}`
+           error: `${bt.message} at offset ${bt.offset}`
```

#### 4603. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38556` → after: `L38469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38469) · [Before (L38556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38556)

```diff
-   39633: (bb, wb, Mb) => {
+   39873: (tt, jt, bt) => {
```

#### 4604. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38559` → after: `L38472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38472) · [Before (L38559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38559)

```diff
-       g: () => Ab
+       h: () => et
```

#### 4605. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38561-L38562` → after: `L38474-L38475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38474-L38475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38474-L38475) · [Before (L38561-L38562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38561-L38562)

```diff
-     var eb = Mb(5868),
-       Hb = Mb(5901);
+     var dt = bt(5751),
+       qt = bt(5781);
```

#### 4606. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38571-L38573` → after: `L38484-L38486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38484-L38486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38484-L38486) · [Before (L38571-L38573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38571-L38573)

```diff
-     var Vb = Mb(5923),
-       gb = Mb(39455),
-       lb = Mb(5914);
+     var Wt = bt(5800),
+       Dt = bt(39725),
+       Qt = bt(5798);
```

#### 4607. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38599` → after: `L38512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38512) · [Before (L38599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38599)

```diff
-     var Cb = Mb(5945);
+     var Tt = bt(5830);
```

#### 4608. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38602` → after: `L38515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38515) · [Before (L38602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38602)

```diff
-       return wb < Cb.n || wb >= Cb.n + Cb.o || Math.floor(bb / Cb.v) === Math.floor(eb / Cb.v) && Math.floor(Mb / Cb.v) === Math.floor(Hb / Cb.v)
+       return jt < Tt.p || jt >= Tt.p + Tt.q || Math.floor(tt / Tt.x) === Math.floor(dt / Tt.x) && Math.floor(bt / Tt.x) === Math.floor(qt / Tt.x)
```

#### 4609. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38606-L38608` → after: `L38519-L38521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38519-L38521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38519-L38521) · [Before (L38606-L38608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38606-L38608)

```diff
-       sb = new Set(Cb.H),
-       mb = new Set([...Cb.H, "Belt Loader", "Fast Loader", Bb]),
-       hb = new Set(Cb.r),
+       it = new Set(Tt.O),
+       Rt = new Set([...Tt.O, "Belt Loader", "Fast Loader", rt]),
+       zt = new Set(Tt.t),
```

#### 4610. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38620` → after: `L38533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38533) · [Before (L38620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38620)

```diff
-       return null !== (wb = null === (Mb = eb.g[bb]) || void 0 === Mb ? void 0 : Mb.meta.rootName) && void 0 !== wb ? wb : ""
+       return null !== (jt = null === (bt = dt.h[tt]) || void 0 === bt ? void 0 : bt.meta.rootName) && void 0 !== jt ? jt : ""
```

#### 4611. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38624` → after: `L38537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38537) · [Before (L38624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38624)

```diff
-       return Xb(bb) === Cb.g && (0, Cb.P)(eb.g[bb].name)
+       return Bt(tt) === Tt.i && (0, Tt._)(dt.h[tt].name)
```

#### 4612. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38626-L38627` → after: `L38539-L38540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38539-L38540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38539-L38540) · [Before (L38626-L38627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38626-L38627)

```diff
-     var jb = Mb(5908),
-       Kb = Mb(5933);
+     var Nt = bt(5789),
+       vt = bt(5809);
```

#### 4613. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38637-L38640` → after: `L38550-L38553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38550-L38553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38550-L38553) · [Before (L38637-L38640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38637-L38640)

```diff
-       const Hb = null === (wb = eb.g[bb]) || void 0 === wb ? void 0 : wb.meta;
-       return (null === Hb || void 0 === Hb ? void 0 : Hb.rootName) !== Kb.n ? null : {
-         rot: null !== (Mb = Hb.rot) && void 0 !== Mb ? Mb : 1,
-         half: (0, Kb.e)(Hb.rootName, Hb.metaStr)
+       const qt = null === (jt = dt.h[tt]) || void 0 === jt ? void 0 : jt.meta;
+       return (null === qt || void 0 === qt ? void 0 : qt.rootName) !== vt.k ? null : {
+         rot: null !== (bt = qt.rot) && void 0 !== bt ? bt : 1,
+         half: (0, vt.c)(qt.rootName, qt.metaStr)
```

#### 4614. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38653-L38654` → after: `L38566-L38567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38566-L38567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38566-L38567) · [Before (L38653-L38654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38653-L38654)

```diff
-       const [gb, lb] = (0, Kb.j)(pb, Vb), Lb = Db(bb, wb + gb, Mb, eb + lb);
-       return null !== Lb && Lb.rot === pb && Lb.half === Kb.o[Vb]
+       const [Dt, Qt] = (0, vt.i)(Kt, Wt), Ct = Mt(tt, jt + Dt, bt, dt + Qt);
+       return null !== Ct && Ct.rot === Kt && Ct.half === vt.m[Wt]
```

#### 4615. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38656` → after: `L38569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38569) · [Before (L38656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38656)

```diff
-     var Yb = Mb(39635);
+     var ct = bt(39875);
```

#### 4616. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38663` → after: `L38576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38576) · [Before (L38663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38663)

```diff
-         return "Stairs" === (null === (wb = eb.g[bb]) || void 0 === wb ? void 0 : wb.model)
+         return "Stairs" === (null === (jt = dt.h[tt]) || void 0 === jt ? void 0 : jt.model)
```

#### 4617. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38671-L38672` → after: `L38584-L38585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38584-L38585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38584-L38585) · [Before (L38671-L38672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38671-L38672)

```diff
-           Lb = Vb.half === lb.c.top ? "top" : "bot";
-         return (0, eb.i)(`${eb.g[pb].meta.rootName}|meta|rot${Vb.rot}|${Lb}${null===gb?"":`|${gb}`}`)
+           Ct = Wt.half === Qt.b.top ? "top" : "bot";
+         return (0, dt.j)(`${dt.h[Kt].meta.rootName}|meta|rot${Wt.rot}|${Ct}${null===Dt?"":`|${Dt}`}`)
```

#### 4618. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38678` → after: `L38591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38591) · [Before (L38678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38678)

```diff
-         } = eb.g[bb].meta;
+         } = dt.h[tt].meta;
```

#### 4619. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38713` → after: `L38626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38626) · [Before (L38713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38713)

```diff
-         this.reshapeOffsets = pb, this.rootIds = new Set(Hb.i.map((bb => (0, eb.i)(bb))))
+         this.reshapeOffsets = Kt, this.rootIds = new Set(qt.k.map((tt => (0, dt.j)(tt))))
```

#### 4620. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38717` → after: `L38630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38630) · [Before (L38717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38717)

```diff
-         const Mb = null === (wb = eb.g[bb]) || void 0 === wb ? void 0 : wb.meta;
+         const bt = null === (jt = dt.h[tt]) || void 0 === jt ? void 0 : jt.meta;
```

#### 4621. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38724` → after: `L38637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38637) · [Before (L38724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38724)

```diff
-         return eb.g[bb].meta.rootName === Hb.m ? null : Hb.m
+         return dt.h[tt].meta.rootName === qt.t ? null : qt.t
```

#### 4622. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38731` → after: `L38644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38644) · [Before (L38731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38731)

```diff
-         } = eb.g[Vb].meta;
+         } = dt.h[Wt].meta;
```

#### 4623. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38733` → after: `L38646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38646) · [Before (L38733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38733)

```diff
-         return Hb.s[Lb].forEach(((Hb, Vb) => {
+         return qt.z[Ct].forEach(((qt, Wt) => {
```

#### 4624. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38736` → after: `L38649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38649) · [Before (L38736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38736)

```diff
-           const Cb = null === (lb = eb.g[bb(wb + Ob, Mb + Ub, pb + tb)]) || void 0 === lb ? void 0 : lb.meta;
+           const Tt = null === (Qt = dt.h[tt(jt + Vt, bt + pt, Kt + It)]) || void 0 === Qt ? void 0 : Qt.meta;
```

#### 4625. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38738` → after: `L38651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38651) · [Before (L38738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38738)

```diff
-         })), (0, eb.i)((0, Hb.e)(lb, Lb, Ib))
+         })), (0, dt.j)((0, qt.h)(Qt, Ct, Jt))
```

#### 4626. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38740` → after: `L38653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38653) · [Before (L38740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38740)

```diff
-     }, ...Vb.c.map((bb => new gb.e(bb))), new class {
+     }, ...Wt.c.map((tt => new Dt.c(tt))), new class {
```

#### 4627. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38746` → after: `L38659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38659) · [Before (L38746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38746)

```diff
-         return sb.has(wb) || wb === Cb.g
+         return it.has(jt) || jt === Tt.i
```

#### 4628. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38750` → after: `L38663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38663) · [Before (L38750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38750)

```diff
-         return mb.has(wb) || hb.has(wb) || wb === Fb || wb === Cb.g || void 0 !== Cb.c[wb]
+         return Rt.has(jt) || zt.has(jt) || jt === ot || jt === Tt.i || void 0 !== Tt.d[jt]
```

#### 4629. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38756-L38759` → after: `L38669-L38672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38669-L38672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38669-L38672) · [Before (L38756-L38759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38756-L38759)

```diff
-         } = eb.g[pb].meta;
-         return gb === Cb.g ? Vb ? pb : function(bb, wb, Mb, Hb, pb) {
-           const [Vb, gb] = Cb.d[pb - 1];
-           for (let lb = 1; lb <= Cb.F; lb++) {
+         } = dt.h[Kt].meta;
+         return Dt === Tt.i ? Wt ? Kt : function(tt, jt, bt, qt, Kt) {
+           const [Wt, Dt] = Tt.f[Kt - 1];
+           for (let Qt = 1; Qt <= Tt.K; Qt++) {
```

#### 4630. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38761` → after: `L38674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38674) · [Before (L38761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38761)

```diff
-             if (Xb(Ob) === Cb.g && eb.g[Ob].meta.rot === pb && Eb(wb, Mb, Hb, Lb, Ib)) return (0, eb.i)((0, Cb.W)(pb, !xb(Ob)))
+             if (Bt(Vt) === Tt.i && dt.h[Vt].meta.rot === Kt && nt(jt, bt, qt, Ct, Jt)) return (0, dt.j)((0, Tt.hb)(Kt, !Yt(Vt)))
```

#### 4631. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38763-L38765` → after: `L38676-L38678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38676-L38678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38676-L38678) · [Before (L38763-L38765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38763-L38765)

```diff
-           return (0, eb.i)((0, Cb.W)(pb, !1))
-         }(bb, wb, Mb, Hb, lb) : (0, eb.i)((0, Cb.I)(gb, lb, function(bb, wb, Mb, Hb, pb) {
-           const [Vb, gb] = Cb.d[pb - 1], lb = (pb, Vb) => function(bb, wb, Mb) {
+           return (0, dt.j)((0, Tt.hb)(Kt, !1))
+         }(tt, jt, bt, qt, Qt) : (0, dt.j)((0, Tt.R)(Dt, Qt, function(tt, jt, bt, qt, Kt) {
+           const [Wt, Dt] = Tt.f[Kt - 1], Qt = (Kt, Wt) => function(tt, jt, bt) {
```

#### 4632. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38767` → after: `L38680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38680) · [Before (L38767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38767)

```diff
-             const pb = null === (Hb = eb.g[bb]) || void 0 === Hb ? void 0 : Hb.meta;
+             const Kt = null === (qt = dt.h[tt]) || void 0 === qt ? void 0 : qt.meta;
```

#### 4633. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38772` → after: `L38685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38685) · [Before (L38772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38772)

```diff
-             const [lb, Lb] = Cb.d[pb.rot - 1];
+             const [Qt, Ct] = Tt.f[Kt.rot - 1];
```

#### 4634. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38775-L38776` → after: `L38688-L38689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38688-L38689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38688-L38689) · [Before (L38775-L38776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38775-L38776)

```diff
-             const Ib = eb.g[bb].name;
-             return (Vb === Fb ? (0, Cb.V)(Ib, lb, Lb) : Vb === Bb ? [(0, Cb.K)(Ib, lb, Lb)] : []).some((bb => {
+             const Jt = dt.h[tt].name;
+             return (Wt === ot ? (0, Tt.eb)(Jt, Qt, Ct) : Wt === rt ? [(0, Tt.T)(Jt, Qt, Ct)] : []).some((tt => {
```

#### 4635. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38780` → after: `L38693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38693) · [Before (L38780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38780)

```diff
-           }(bb(wb + pb, Mb, Hb + Vb), pb, Vb), Lb = bb(wb - Vb, Mb, Hb - gb), Ib = Xb(Lb) === Fb && eb.g[Lb].meta.rot === pb, Ob = 1 === Cb.c[Xb(bb(wb, Mb - 1, Hb))] || -1 === Cb.c[Xb(bb(wb, Mb + 1, Hb))];
+           }(tt(jt + Kt, bt, qt + Wt), Kt, Wt), Ct = tt(jt - Wt, bt, qt - Dt), Jt = Bt(Ct) === ot && dt.h[Ct].meta.rot === Kt, Vt = 1 === Tt.d[Bt(tt(jt, bt - 1, qt))] || -1 === Tt.d[Bt(tt(jt, bt + 1, qt))];
```

#### 4636. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38790` → after: `L38703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38703) · [Before (L38790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38790)

```diff
-         this.reshapeOffsets = rb, this.rootId = (0, eb.i)(Kb.n)
+         this.reshapeOffsets = Ot, this.rootId = (0, dt.j)(vt.k)
```

#### 4637. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38794` → after: `L38707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38707) · [Before (L38794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38794)

```diff
-         return (null === (wb = eb.g[bb]) || void 0 === wb ? void 0 : wb.meta.rootId) === this.rootId
+         return (null === (jt = dt.h[tt]) || void 0 === jt ? void 0 : jt.meta.rootId) === this.rootId
```

#### 4638. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38801` → after: `L38714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38714) · [Before (L38801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38801)

```diff
-         return (0, eb.i)((lb = gb.rot, null !== (Lb = Vb ? this.reshapedHalf(bb, wb, Mb, Hb, gb) : this.placedHalf(bb, wb, Mb, Hb, gb.rot)) ? (0, Kb.b)(Kb.n, lb, Lb) : 1 === lb ? Kb.n : `${Kb.n}|meta|rot${lb}`));
+         return (0, dt.j)((Qt = Dt.rot, null !== (Ct = Wt ? this.reshapedHalf(tt, jt, bt, qt, Dt) : this.placedHalf(tt, jt, bt, qt, Dt.rot)) ? (0, vt.b)(vt.k, Qt, Ct) : 1 === Qt ? vt.k : `${vt.k}|meta|rot${Qt}`));
```

#### 4639. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38805` → after: `L38718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38718) · [Before (L38805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38805)

```diff
-         const [pb, Vb] = jb.c[Hb];
+         const [Kt, Wt] = Nt.b[qt];
```

#### 4640. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38820-L38821` → after: `L38733-L38734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38733-L38734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38733-L38734) · [Before (L38820-L38821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38820-L38821)

```diff
-           const [Vb, gb] = (0, Kb.j)(Hb.rot, pb), lb = Db(bb, wb + Vb, Mb, eb + gb);
-           if (null !== lb && lb.rot === Hb.rot && lb.half === Kb.o[pb]) return pb
+           const [Wt, Dt] = (0, vt.i)(qt.rot, Kt), Qt = Mt(tt, jt + Wt, bt, dt + Dt);
+           if (null !== Qt && Qt.rot === qt.rot && Qt.half === vt.m[Kt]) return Kt
```

#### 4641. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38825` → after: `L38738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38738) · [Before (L38825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38825)

```diff
-     }, new Yb.d];
+     }, new ct.e];
```

#### 4642. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38837` → after: `L38750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38750) · [Before (L38837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38837)

```diff
-         if (eb.handles(bb)) return null !== (wb = null === (Mb = eb.placedBy) || void 0 === Mb ? void 0 : Mb.call(eb, bb)) && void 0 !== wb ? wb : null
+         if (dt.handles(tt)) return null !== (jt = null === (bt = dt.placedBy) || void 0 === bt ? void 0 : bt.call(dt, tt)) && void 0 !== jt ? jt : null
```

#### 4643. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38842` → after: `L38755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38755) · [Before (L38842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38842)

```diff
-   39635: (bb, wb, Mb) => {
+   39875: (tt, jt, bt) => {
```

#### 4644. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38844-L38846` → after: `L38757-L38759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38757-L38759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38757-L38759) · [Before (L38844-L38846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38844-L38846)

```diff
-       d: () => Kb,
-       f: () => hb,
-       j: () => mb
+       e: () => vt,
+       i: () => zt,
+       l: () => Rt
```

#### 4645. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38848-L38855` → after: `L38761-L38768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38761-L38768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38761-L38768) · [Before (L38848-L38855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38848-L38855)

```diff
-     var eb = Mb(5868),
-       Hb = Mb(5890),
-       pb = Mb(5953),
-       Vb = Mb(39637),
-       gb = Mb(5945);
-     const lb = (0, Vb.Q)("pipe"),
-       Lb = (0, Vb.Q)("tank"),
-       Ib = (0, Vb.Q)("port"),
+     var dt = bt(5751),
+       qt = bt(5770),
+       Kt = bt(5835),
+       Wt = bt(39880),
+       Dt = bt(5830);
+     const Qt = (0, Wt.L)("pipe"),
+       Ct = (0, Wt.L)("tank"),
+       Jt = (0, Wt.L)("port"),
```

#### 4646. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38859` → after: `L38772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38772) · [Before (L38859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38859)

```diff
-       const eb = new Set([pb.f, pb.e, Ob, ...wb, ...Mb, ...bb ? [Vb.l] : []]);
+       const dt = new Set([Kt.d, Kt.c, Vt, ...jt, ...bt, ...tt ? [Wt.n] : []]);
```

#### 4647. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38866-L38867` → after: `L38779-L38780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38779-L38780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38779-L38780) · [Before (L38866-L38867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38866-L38867)

```diff
-         water: Ub(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Vb.c]),
-         cryo: Ub(!1, [Vb.c], [])
+         water: pt(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Wt.d]),
+         cryo: pt(!1, [Wt.d], [])
```

#### 4648. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38878` → after: `L38791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38791) · [Before (L38878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38878)

```diff
-       Fb = Hb.g.map((bb => Eb[bb])),
+       ot = qt.d.map((tt => nt[tt])),
```

#### 4649. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38881` → after: `L38794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38794) · [Before (L38881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38881)

```diff
-         return Vb.A.findIndex((bb => {
+         return Wt.z.findIndex((tt => {
```

#### 4650. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38889` → after: `L38802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38802) · [Before (L38889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38889)

```diff
-       const Mb = eb.g[bb],
+       const bt = dt.h[tt],
```

#### 4651. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38893-L38897` → after: `L38806-L38810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38806-L38810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38806-L38810) · [Before (L38893-L38897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38893-L38897)

```diff
-       if ((0, pb.j)(Hb)) return (0, Vb.M)(Mb.name) === wb ? lb : null;
-       if (Hb === Vb.l) return Lb;
-       if (Hb === Ob) return Mb.name.endsWith("|Water") ? Ib : null;
-       const [Cb, Eb] = gb.d[(Mb.meta.rot || 1) - 1];
-       return (0, Vb.Q)(Ub.makers.has(Hb) ? "maker" : "user", [-Cb, 0, -Eb])
+       if ((0, Kt.i)(qt)) return (0, Wt.K)(bt.name) === jt ? Qt : null;
+       if (qt === Wt.n) return Ct;
+       if (qt === Vt) return bt.name.endsWith("|Water") ? Jt : null;
+       const [Tt, nt] = Dt.f[(bt.meta.rot || 1) - 1];
+       return (0, Wt.L)(pt.makers.has(qt) ? "maker" : "user", [-Tt, 0, -nt])
```

#### 4652. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38910` → after: `L38823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38823) · [Before (L38910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38910)

```diff
-         return null !== mb && gb.has(null !== (Ob = null === (Ub = eb.g[Fb]) || void 0 === Ub ? void 0 : Ub.meta.rootName) && void 0 !== Ob ? Ob : "") && !(0, Vb.R)(lb, mb, Bb[Ib])
+         return null !== Rt && Dt.has(null !== (Vt = null === (pt = dt.h[ot]) || void 0 === pt ? void 0 : pt.meta.rootName) && void 0 !== Vt ? Vt : "") && !(0, Wt.M)(Qt, Rt, rt[Jt])
```

#### 4653. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38915-L38916` → after: `L38828-L38829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38828-L38829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38828-L38829) · [Before (L38915-L38916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38915-L38916)

```diff
-       const wb = eb.g[bb];
-       return wb ? (0, Vb.M)(wb.name) : null
+       const jt = dt.h[tt];
+       return jt ? (0, Wt.K)(jt.name) : null
```

#### 4654. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38926` → after: `L38839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38839) · [Before (L38926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38926)

```diff
-               ht: bb,
+               zp: tt,
```

#### 4655. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38935` → after: `L38848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38848) · [Before (L38935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38935)

```diff
-     }, ((bb, wb) => [(0, pb.n)(wb), wb])));
+     }, ((tt, jt) => [(0, Kt.o)(jt), jt])));
```

#### 4656. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38942` → after: `L38855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38855) · [Before (L38942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38942)

```diff
-         const Eb = null !== (Lb = null === (Ib = eb.g[bb(wb + Ub, Mb + tb, Hb + Cb)]) || void 0 === Ib ? void 0 : Ib.name) && void 0 !== Lb ? Lb : "",
+         const nt = null !== (Ct = null === (Jt = dt.h[tt(jt + pt, bt + It, qt + Tt)]) || void 0 === Jt ? void 0 : Jt.name) && void 0 !== Ct ? Ct : "",
```

#### 4657. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38944` → after: `L38857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38857) · [Before (L38944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38944)

```diff
-         return Fb ? Fb.ht === pb && Fb.full : (null !== (Ob = function(bb) {
+         return ot ? ot.zp === Kt && ot.full : (null !== (Vt = function(tt) {
```

#### 4658. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38946-L38947` → after: `L38859-L38860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38859-L38860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38859-L38860) · [Before (L38946-L38947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38946-L38947)

```diff
-           return null !== (wb = xb.get(bb)) && void 0 !== wb ? wb : null
-         }(Eb)) && void 0 !== Ob ? Ob : 0) > 0
+           return null !== (jt = Yt.get(tt)) && void 0 !== jt ? jt : null
+         }(nt)) && void 0 !== Vt ? Vt : 0) > 0
```

#### 4659. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38959` → after: `L38872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38872) · [Before (L38959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38959)

```diff
-         return Cb.has(null !== (wb = null === (Mb = eb.g[bb]) || void 0 === Mb ? void 0 : Mb.meta.rootName) && void 0 !== wb ? wb : "")
+         return Tt.has(null !== (jt = null === (bt = dt.h[tt]) || void 0 === bt ? void 0 : bt.meta.rootName) && void 0 !== jt ? jt : "")
```

#### 4660. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38963` → after: `L38876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38876) · [Before (L38963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38963)

```diff
-         return (null === (wb = eb.g[bb]) || void 0 === wb ? void 0 : wb.meta.rootName) === pb.e ? pb.f : null
+         return (null === (jt = dt.h[tt]) || void 0 === jt ? void 0 : jt.meta.rootName) === Kt.c ? Kt.d : null
```

#### 4661. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38967-L38968` → after: `L38880-L38881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38880-L38881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38880-L38881) · [Before (L38967-L38968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38967-L38968)

```diff
-         const tb = null !== (Ib = null === (Ob = eb.g[gb]) || void 0 === Ob ? void 0 : Ob.name) && void 0 !== Ib ? Ib : "",
-           Cb = Lb || tb !== pb.f ? null !== (Ub = (0, Vb.M)(tb)) && void 0 !== Ub ? Ub : "water" : function(bb, wb, Mb, eb) {
+         const It = null !== (Jt = null === (Vt = dt.h[Dt]) || void 0 === Vt ? void 0 : Vt.name) && void 0 !== Jt ? Jt : "",
+           Tt = Ct || It !== Kt.d ? null !== (pt = (0, Wt.K)(It)) && void 0 !== pt ? pt : "water" : function(tt, jt, bt, dt) {
```

#### 4662. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38972` → after: `L38885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38885) · [Before (L38972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38972)

```diff
-               return null !== Ob && "port" !== Ob.kind && (0, Vb.R)(lb, Ob, Bb[pb])
+               return null !== Vt && "port" !== Vt.kind && (0, Wt.M)(Qt, Vt, rt[Kt])
```

#### 4663. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38981` → after: `L38894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38894) · [Before (L38981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38981)

```diff
-               tb && (0, Vb.R)(lb, tb, Bb[Lb]) && (pb |= 1 << Lb)
+               It && (0, Wt.M)(Qt, It, rt[Ct]) && (Kt |= 1 << Ct)
```

#### 4664. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38988` → after: `L38901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38901) · [Before (L38988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38988)

```diff
-         return (0, eb.i)((0, pb.l)(Cb, Eb, mb))
+         return (0, dt.j)((0, Kt.l)(Tt, nt, Rt))
```

#### 4665. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38992` → after: `L38905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38905) · [Before (L38992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38992)

```diff
-   39661: (bb, wb, Mb) => {
+   39904: (tt, jt, bt) => {
```

#### 4666. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38994-L38995` → after: `L38907-L38908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38907-L38908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38907-L38908) · [Before (L38994-L38995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38994-L38995)

```diff
-       c: () => gb,
-       g: () => lb
+       b: () => Dt,
+       d: () => Qt
```

#### 4667. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38997` → after: `L38910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38910) · [Before (L38997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38997)

```diff
-     var eb = Mb(398),
+     var dt = bt(365),
```

#### 4668. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L38999` → after: `L38912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38912) · [Before (L38999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L38999)

```diff
-       pb = Mb(39667),
+       Kt = bt(39912),
```

#### 4669. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39010-L39011` → after: `L38923-L38924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38923-L38924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38923-L38924) · [Before (L39010-L39011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39010-L39011)

```diff
-         bR: function(bb, wb) {},
-         FW: null,
+         zN: function(tt, jt) {},
+         PU: null,
```

#### 4670. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39014` → after: `L38927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38927) · [Before (L39014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39014)

```diff
-             const wb = bb.pR.yJ("collideEntitiesProjectile");
+             const jt = tt.lN.xZ("collideEntitiesProjectile");
```

#### 4671. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39026-L39029` → after: `L38939-L38942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38939-L38942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38939-L38942) · [Before (L39026-L39029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39026-L39029)

```diff
-         pb = bb.pR.fn(wb),
-         Vb = bb.pR.Z2(wb),
-         gb = [pb.UU.base[0] + Vb.width / 2, pb.UU.base[1] + Vb.height / 2, pb.UU.base[2] + Vb.width / 2];
-       Hb().add(gb, gb, null !== (Mb = Vb.SU) && void 0 !== Mb ? Mb : bb.SU), Ob(bb, bb.pR.getState(wb, "collideEntitiesProjectile"), eb, gb)
+         Kt = tt.lN.Dk(jt),
+         Wt = tt.lN.W8(jt),
+         Dt = [Kt.TV.base[0] + Wt.width / 2, Kt.TV.base[1] + Wt.height / 2, Kt.TV.base[2] + Wt.width / 2];
+       qt().add(Dt, Dt, null !== (bt = Wt.ZV) && void 0 !== bt ? bt : tt.ZV), Vt(tt, tt.lN.getState(jt, "collideEntitiesProjectile"), dt, Dt)
```

#### 4672. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39035` → after: `L38948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38948) · [Before (L39035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39035)

```diff
-       let eb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bb.pR.Qm(wb.bS);
+       let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.lN.zB(jt.uZ);
```

#### 4673. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39042-L39043` → after: `L38955-L38956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38955-L38956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38955-L38956) · [Before (L39042-L39043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39042-L39043)

```diff
-         if (!bb.pR.eMb(eb.bS, "collideEntities")) continue;
-         if (!eb.CHb) continue;
+         if (!tt.lN.Vbt(dt.uZ, "collideEntities")) continue;
+         if (!dt.Sqt) continue;
```

#### 4674. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39045` → after: `L38958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38958) · [Before (L39045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39045)

```diff
-         if (gb = wb._lastPos, lb = Ib[Hb], (gb[0] >= lb[0][0] && gb[0] <= lb[1][0] && gb[1] >= lb[0][1] && gb[1] <= lb[1][1] && gb[2] >= lb[0][2] && gb[2] <= lb[1][2] || Math.abs(Ob) <= pb) && (wb.callback(eb.bS), !bb.pR.eMb(wb.bS, "collideEntitiesProjectile"))) break
+         if (Dt = jt._lastPos, Qt = Jt[qt], (Dt[0] >= Qt[0][0] && Dt[0] <= Qt[1][0] && Dt[1] >= Qt[0][1] && Dt[1] <= Qt[1][1] && Dt[2] >= Qt[0][2] && Dt[2] <= Qt[1][2] || Math.abs(Vt) <= Kt) && (jt.callback(dt.uZ), !tt.lN.Vbt(jt.uZ, "collideEntitiesProjectile"))) break
```

#### 4675. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39052` → after: `L38965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38965) · [Before (L39052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39052)

```diff
-       const wb = bb.pR.yJ("collideEntities");
+       const jt = tt.lN.xZ("collideEntities");
```

#### 4676. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39055-L39057` → after: `L38968-L38970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38968-L38970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38968-L38970) · [Before (L39055-L39057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39055-L39057)

```diff
-         const Vb = bb.pR.Z2(wb[pb].bS),
-           gb = wb[pb].UHb / 2,
-           lb = wb[pb].tHb / 2;
+         const Wt = tt.lN.W8(jt[Kt].uZ),
+           Dt = jt[Kt].vqt / 2,
+           Qt = jt[Kt].Oqt / 2;
```

#### 4677. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39059-L39061` → after: `L38972-L38974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38972-L38974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38972-L38974) · [Before (L39059-L39061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39059-L39061)

```diff
-           [Vb.oeb[0] - gb, Vb.oeb[1] - lb, Vb.oeb[2] - gb],
-           [Vb.oeb[3] + gb, Vb.oeb[4] + lb, Vb.oeb[5] + gb]
-         ], Hb().add(Ib[pb][0], Ib[pb][0], null !== (Mb = Vb.SU) && void 0 !== Mb ? Mb : bb.SU), Hb().add(Ib[pb][1], Ib[pb][1], null !== (eb = Vb.SU) && void 0 !== eb ? eb : bb.SU)
+           [Wt.Jqt[0] - Dt, Wt.Jqt[1] - Qt, Wt.Jqt[2] - Dt],
+           [Wt.Jqt[3] + Dt, Wt.Jqt[4] + Qt, Wt.Jqt[5] + Dt]
+         ], qt().add(Jt[Kt][0], Jt[Kt][0], null !== (bt = Wt.ZV) && void 0 !== bt ? bt : tt.ZV), qt().add(Jt[Kt][1], Jt[Kt][1], null !== (dt = Wt.ZV) && void 0 !== dt ? dt : tt.ZV)
```

#### 4678. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39066` → after: `L38979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38979) · [Before (L39066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39066)

```diff
-   38914: (bb, wb, Mb) => {
+   39168: (tt, jt, bt) => {
```

#### 4679. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39069` → after: `L38982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38982) · [Before (L39069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39069)

```diff
-       e: () => Ib
+       h: () => Jt
```

#### 4680. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39071-L39073` → after: `L38984-L38986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38984-L38986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38984-L38986) · [Before (L39071-L39073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39071-L39073)

```diff
-     var eb = Mb(38896),
-       Hb = Mb(7634),
-       pb = Mb(7632);
+     var dt = bt(39147),
+       qt = bt(7407),
+       Kt = bt(7405);
```

#### 4681. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39076-L39077` → after: `L38989-L38990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38989-L38990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38989-L38990) · [Before (L39076-L39077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39076-L39077)

```diff
-         this.bS = void 0, this.maxSpeed = 4, this.moveForce = 80, this.responsiveness = 20, this.movingFriction = 0, this.standingFriction = 5, this.boatStandingFriction = .4, this.gliderFriction = 0, this.airMoveMult = 1, this.jumpForce = 0, this.jumpTime = 500, this.isGliding = … [truncated]
-           type: Hb.r.DEFAULT,
+         this.uZ = void 0, this.maxSpeed = 4, this.moveForce = 80, this.responsiveness = 20, this.movingFriction = 0, this.standingFriction = 5, this.boatStandingFriction = .4, this.gliderFriction = 0, this.airMoveMult = 1, this.jumpForce = 0, this.jumpTime = 500, this.isGliding = … [truncated]
+           type: qt.t.DEFAULT,
```

#### 4682. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39083` → after: `L38996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R38996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L38996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L38996) · [Before (L39083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39083)

```diff
-         }, this.fb = 0, this.steeringHeading = 0, this._steeringHeadingPrevTick = 0, this._steeringActiveLastTick = !1, this._lastTickVelocity = [0, 0, 0], this._beenOnSolidGroundSinceBhopBounce = !0, this.movementType = Hb.p.NORMAL, this.movementTypeLastTick = Hb.p.NORMAL, this. … [truncated]
+         }, this.fb = 0, this.steeringHeading = 0, this._steeringHeadingPrevTick = 0, this._steeringActiveLastTick = !1, this._lastTickVelocity = [0, 0, 0], this._beenOnSolidGroundSinceBhopBounce = !0, this.movementType = qt.p.NORMAL, this.movementTypeLastTick = qt.p.NORMAL, this. … [truncated]
```

#### 4683. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39092` → after: `L39005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39005) · [Before (L39092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39092)

```diff
-         return this.hU.pR.fn(this.bS).atRestY() < 0
+         return this.BV.lN.Dk(this.uZ).atRestY() < 0
```

#### 4684. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39098` → after: `L39011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39011) · [Before (L39098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39098)

```diff
-         return (0, eb.g)(this.hU, this.bS, !1)
+         return (0, dt.i)(this.BV, this.uZ, !1)
```

#### 4685. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39104` → after: `L39017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39017) · [Before (L39104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39104)

```diff
-         bb === Hb.p.GLIDING ? this.hitWhilstGliding = wb : this.hitWhilstFloating = wb
+         tt === qt.p.GLIDING ? this.hitWhilstGliding = jt : this.hitWhilstFloating = jt
```

#### 4686. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39110` → after: `L39023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39023) · [Before (L39110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39110)

```diff
-       const wb = bb.pR.sMb(bb.VJ);
+       const jt = tt.lN.sbt(tt.xG);
```

#### 4687. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39119-L39120` → after: `L39032-L39033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39032-L39033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39032-L39033) · [Before (L39119-L39120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39119-L39120)

```diff
-         bR: (wb, Mb) => {
-           Mb.hU = bb, gb = Mb.isInCobweb, lb = Mb.isInFluid
+         zN: (jt, bt) => {
+           bt.BV = tt, Dt = bt.isInCobweb, Qt = bt.isInFluid
```

#### 4688. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39122` → after: `L39035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39035) · [Before (L39122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39122)

```diff
-         FW: null,
+         PU: null,
```

#### 4689. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39127` → after: `L39040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39040) · [Before (L39127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39127)

```diff
-   38392: (bb, wb, Mb) => {
+   38648: (tt, jt, bt) => {
```

#### 4690. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39163` → after: `L39076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39076) · [Before (L39163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39163)

```diff
-   39039: (bb, wb, Mb) => {
+   39288: (tt, jt, bt) => {
```

#### 4691. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39165-L39168` → after: `L39078-L39081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39078-L39081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39078-L39081) · [Before (L39165-L39168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39165-L39168)

```diff
-       d: () => Fb,
-       f: () => Vb,
-       j: () => tb,
-       n: () => Ob,
+       e: () => ot,
+       h: () => Wt,
+       k: () => It,
+       l: () => Vt,
```

#### 4692. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39172-L39173` → after: `L39086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39086) · [Before (L39172-L39173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39172-L39173)

```diff
-       x: () => Eb,
-       z: () => Cb
+       y: () => Tt
```

#### 4693. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39175-L39177` → after: `L39088-L39090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39088-L39090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39088-L39090) · [Before (L39175-L39177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39175-L39177)

```diff
-     var eb = Mb(225),
-       Hb = Mb(5868),
-       pb = Mb(39047);
+     var dt = bt(182),
+       qt = bt(5751),
+       Kt = bt(39297);
```

#### 4694. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39180` → after: `L39093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39093) · [Before (L39180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39180)

```diff
-       return null !== wb && void 0 !== wb ? wb : bb ? 0 : eb.e.ezBridgeGrowMs
+       return null !== jt && void 0 !== jt ? jt : tt ? 0 : dt.e.ezBridgeGrowMs
```

#### 4695. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39205-L39206` → after: `L39118-L39119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39118-L39119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39118-L39119) · [Before (L39205-L39206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39205-L39206)

```diff
-       const wb = Hb.g[bb];
-       return !!wb && (!(bb in pb.h) && (wb.model ? "Slab" === wb.model : !wb.twoDBlockItem))
+       const jt = qt.h[tt];
+       return !!jt && (!(tt in Kt.g) && (jt.model ? "Slab" === jt.model : !jt.twoDBlockItem))
```

#### 4696. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39218` → after: `L39131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39131) · [Before (L39218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39218)

```diff
-       return tb(wb.startedAtMs, wb.endsAtMs, Mb) >= eb ? wb : bb
+       return It(jt.startedAtMs, jt.endsAtMs, bt) >= dt ? jt : tt
```

#### 4697. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39232` → after: `L39145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39145) · [Before (L39232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39232)

```diff
-   38971: (bb, wb, Mb) => {
+   39216: (tt, jt, bt) => {
```

#### 4698. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39241-L39245` → after: `L39155-L39158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39155-L39158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39155-L39158) · [Before (L39241-L39245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39241-L39245)

```diff
-       m: () => gb,
-       n: () => Vb,
-       p: () => pb,
-       t: () => lb,
-       w: () => Bb,
+       o: () => Yt,
+       q: () => Dt,
+       u: () => Wt,
+       v: () => Kt,
```

#### 4699. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39270` → after: `L39183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39183) · [Before (L39270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39270)

```diff
-       return `~${function(bb){return bb.length<2?bb:":"===bb[1]?bb[0]:bb[0]+bb[1]}(wb)}~${bb}`
+       return `~${function(tt){return tt.length<2?tt:":"===tt[1]?tt[0]:tt[0]+tt[1]}(jt)}~${tt}`
```

#### 4700. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39316` → after: `L39229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39229) · [Before (L39316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39316)

```diff
-       if (Mb <= wb) return `t ${bb}`;
+       if (bt <= jt) return `t ${tt}`;
```

#### 4701. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39350` → after: `L39263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39263) · [Before (L39350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39350)

```diff
-   39408: (bb, wb, Mb) => {
+   39697: (tt, jt, bt) => {
```

#### 4702. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39353-L39354` → after: `L39267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39267) · [Before (L39353-L39354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39353-L39354)

```diff
-       f: () => gb,
-       g: () => Lb
+       i: () => Ct
```

#### 4703. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39356-L39358` → after: `L39269-L39271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39269-L39271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39269-L39271) · [Before (L39356-L39358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39356-L39358)

```diff
-     var eb = Mb(7634),
-       Hb = Mb(382),
-       pb = Mb(661);
+     var dt = bt(7407),
+       qt = bt(348),
+       Kt = bt(645);
```

#### 4704. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39366` → after: `L39279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39279) · [Before (L39366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39366)

```diff
-       for (let wb = 0; wb < pb.o; wb++)
+       for (let jt = 0; jt < Kt.m; jt++)
```

#### 4705. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39373` → after: `L39286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39286) · [Before (L39373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39373)

```diff
-       for (let eb = 0; eb < pb.o; eb++) {
+       for (let dt = 0; dt < Kt.m; dt++) {
```

#### 4706. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39376` → after: `L39289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39289) · [Before (L39376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39376)

```diff
-         if (Vb(Hb)) wb += null !== (Mb = Hb.amount) && void 0 !== Mb ? Mb : 1
+         if (Wt(qt)) jt += null !== (bt = qt.amount) && void 0 !== bt ? bt : 1
```

#### 4707. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39383` → after: `L39296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39296) · [Before (L39383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39383)

```diff
-       const Vb = bb.pR.sMb(wb);
+       const Wt = tt.lN.sbt(jt);
```

#### 4708. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39386-L39387` → after: `L39299-L39300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39299-L39300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39299-L39300) · [Before (L39386-L39387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39386-L39387)

```diff
-         const Mb = null === (lb = bb.pR.vMb(wb)) || void 0 === lb ? void 0 : lb.inventory;
-         Mb && null !== gb(Mb) && bb.bloxd.startGliderFuelCooldown(wb, Vb, Hb.i.getFirecrackerCooldownMultiplier(Mb.getItemAtSelectedSlot()))
+         const bt = null === (Qt = tt.lN.jdt(jt)) || void 0 === Qt ? void 0 : Qt.inventory;
+         bt && null !== Dt(bt) && tt.bloxd.startGliderFuelCooldown(jt, Wt, qt.h.getFirecrackerCooldownMultiplier(bt.getItemAtSelectedSlot()))
```

#### 4709. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39391` → after: `L39304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39304) · [Before (L39391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39391)

```diff
-   38055: (bb, wb, Mb) => {
+   38291: (tt, jt, bt) => {
```

#### 4710. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39397` → after: `L39310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39310) · [Before (L39397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39397)

```diff
-       b: () => eb
+       c: () => dt
```

#### 4711. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39400` → after: `L39313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39313) · [Before (L39400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39400)

```diff
-   39246: (bb, wb, Mb) => {
+   39518: (tt, jt, bt) => {
```

#### 4712. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39402` → after: `L39315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39315) · [Before (L39402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39402)

```diff
-       c: () => pb,
+       b: () => Kt,
```

#### 4713. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39404-L39408` → after: `L39317-L39321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39317-L39321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39317-L39321) · [Before (L39404-L39408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39404-L39408)

```diff
-       h: () => Vb,
-       j: () => Lb,
-       k: () => Ob,
-       n: () => Ib,
-       q: () => Hb
+       f: () => Wt,
+       g: () => Ct,
+       i: () => Vt,
+       m: () => Jt,
+       p: () => qt
```

#### 4714. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L39410` → after: `L39323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R39323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L39323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L39323) · [Before (L39410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L39410)

```diff
-     var eb = Mb(3078);
+     var dt = bt(2966);
```
