# Changed — Bundle Modifications Report (Part 121 / 175)

- **Updated at**: `2026-12-05T00:12 JST`
- **Part**: `121 / 175` (**406** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 120](part-120.md) · [Part 122 →](part-122.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/98.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/98.js` (4890 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec)

#### 4284. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L34960-L34961` → after: `L34825-L34826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34825-L34826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L34825-L34826) · [Before (L34960-L34961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L34960-L34961)

```diff
-           if (II.typeObj.stackable && (0 === II.amount || null === II.amount)) return console.error(new Error(`Stackable object ${II.name} is being picked up with amount ${II.amount}. Nothing will be added to inventory.`).stack), sI;
-           if (II.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${II.name} ${II.amount}`).stack), sI
+           if (ss.typeObj.stackable && (0 === ss.amount || null === ss.amount)) return console.error(new Error(`Stackable object ${ss.name} is being picked up with amount ${ss.amount}. Nothing will be added to inventory.`).stack), xs;
+           if (ss.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${ss.name} ${ss.amount}`).stack), xs
```

#### 4285. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L34970-L34972` → after: `L34835-L34837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34835-L34837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L34835-L34837) · [Before (L34970-L34972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L34970-L34972)

```diff
-             if (RI && (0, zI.d)(RI, II)) {
-               if (RI.amount <= 0 || null === RI.amount) return console.error(new Error(`Found item with different amount type to current item ${II.name} ${RI.name} ${II.amount} ${RI.amount}`).stack), sI;
-               if (RI.amount + QI <= JI.i.maxItemStackSize) return RI.amount += QI, this.update(!0), {
+             if (ds && (0, ws.c)(ds, ss)) {
+               if (ds.amount <= 0 || null === ds.amount) return console.error(new Error(`Found item with different amount type to current item ${ss.name} ${ds.name} ${ss.amount} ${ds.amount}`).stack), xs;
+               if (ds.amount + Bs <= Ls.e.maxItemStackSize) return ds.amount += Bs, this.update(!0), {
```

#### 4286. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L34977-L34978` → after: `L34842-L34843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34842-L34843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L34842-L34843) · [Before (L34977-L34978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L34977-L34978)

```diff
-               if (RI.amount < JI.i.maxItemStackSize) {
-                 const II = JI.i.maxItemStackSize - RI.amount;
+               if (ds.amount < Ls.e.maxItemStackSize) {
+                 const ss = Ls.e.maxItemStackSize - ds.amount;
```

#### 4287. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L34986` → after: `L34851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L34851) · [Before (L34986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L34986)

```diff
-           const WI = null === QI ? null : Math.min(QI, JI.i.maxItemStackSize);
+           const fs = null === Bs ? null : Math.min(Bs, Ls.e.maxItemStackSize);
```

#### 4288. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L34997` → after: `L34862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L34862) · [Before (L34997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L34997)

```diff
-           QI -= Math.min(QI, JI.i.maxItemStackSize)
+           Bs -= Math.min(Bs, Ls.e.maxItemStackSize)
```

#### 4289. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35010` → after: `L34875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L34875) · [Before (L35010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35010)

```diff
-         return null !== this.items[II] && (null === this.items[II].amount ? this.items[II] = null : (this.items[II].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[II].name} ${this.items[II].amount}`)), this.items[II].amount  … [truncated]
+         return null !== this.items[ss] && (null === this.items[ss].amount ? this.items[ss] = null : (this.items[ss].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[ss].name} ${this.items[ss].amount}`)), this.items[ss].amount  … [truncated]
```

#### 4290. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35039` → after: `L34904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L34904) · [Before (L35039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35039)

```diff
-           const QI = this.dc.bloxd.getItemTypeObj(RI);
+           const Bs = this.lq.bloxd.getItemTypeObj(ds);
```

#### 4291. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35051` → after: `L34916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L34916) · [Before (L35051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35051)

```diff
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WI.e.length;
+         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fs.d.length;
```

#### 4292. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35055` → after: `L34920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L34920) · [Before (L35055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35055)

```diff
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WI.e.length,
+         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fs.d.length,
```

#### 4293. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35061` → after: `L34926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L34926) · [Before (L35061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35061)

```diff
-         let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length - WI.e.length;
+         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length - fs.d.length;
```

#### 4294. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35079` → after: `L34944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L34944) · [Before (L35079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35079)

```diff
-         this.state.selectedItem = this.items[this._selectedSlotI], WI && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || II : null === (RI = (sI = this.state).onInventoryUpdate) || void 0 === RI || RI.call(sI, II))
+         this.state.selectedItem = this.items[this._selectedSlotI], fs && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || ss : null === (ds = (xs = this.state).onInventoryUpdate) || void 0 === ds || ds.call(xs, ss))
```

#### 4295. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35104` → after: `L34969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L34969) · [Before (L35104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35104)

```diff
-               console.error(new Error(`Found item ${sI.name} with amount ${sI.amount}`).stack);
+               console.error(new Error(`Found item ${xs.name} with amount ${xs.amount}`).stack);
```

#### 4296. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35117` → after: `L34982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L34982) · [Before (L35117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35117)

```diff
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WI.e.length,
+         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fs.d.length,
```

#### 4297. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35125-L35127` → after: `L34990-L34992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34990-L34992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L34990-L34992) · [Before (L35125-L35127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35125-L35127)

```diff
-         if (!this.dc.bloxd.JA.metadatas[II.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${II.name}`).stack), !1;
-         const RI = this.dc.bloxd.getItemTypeObj(II.name);
-         return RI.stackable && null === II.amount ? (console.error(new Error(`Checked stackable item ${II.name} with null amount`).stack), !1) : RI.stackable || null === II.amount ? RI.stackable && II.amount <= 0 ? (console.error(new Error(`Checked stackable item ${II.name} with  … [truncated]
+         if (!this.lq.bloxd.pE.metadatas[ss.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${ss.name}`).stack), !1;
+         const ds = this.lq.bloxd.getItemTypeObj(ss.name);
+         return ds.stackable && null === ss.amount ? (console.error(new Error(`Checked stackable item ${ss.name} with null amount`).stack), !1) : ds.stackable || null === ss.amount ? ds.stackable && ss.amount <= 0 ? (console.error(new Error(`Checked stackable item ${ss.name} with  … [truncated]
```

#### 4298. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35142` → after: `L35007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35007) · [Before (L35142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35142)

```diff
-         pG: II,
+         e_: ss,
```

#### 4299. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35150` → after: `L35015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35015) · [Before (L35150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35150)

```diff
-   41379: (II, RI, sI) => {
+   41449: (ss, ds, xs) => {
```

#### 4300. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35152` → after: `L35017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35017) · [Before (L35152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35152)

```diff
-       c: () => lI
+       e: () => qs
```

#### 4301. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35154-L35156` → after: `L35019-L35021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35019-L35021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35019-L35021) · [Before (L35154-L35156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35154-L35156)

```diff
-     var WI = sI(727),
-       QI = sI(237),
-       TI = sI(41388),
+     var fs = xs(726),
+       Bs = xs(856),
+       Gs = xs(41453),
```

#### 4302. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35158-L35160` → after: `L35023-L35025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35023-L35025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35023-L35025) · [Before (L35158-L35160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35158-L35160)

```diff
-       gI = sI(41168),
-       MI = sI(39956),
-       OI = sI(421);
+       Xs = xs(41237),
+       rs = xs(39990),
+       Es = xs(456);
```

#### 4303. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35163` → after: `L35028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35028) · [Before (L35163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35163)

```diff
-         this.callbacks = sI, this.dc = void 0, this.playerInventory = void 0, this.VT = null, this.DT = null, this.tT = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.dc = II, this.playerInventory = RI
+         this.callbacks = xs, this.lq = void 0, this.playerInventory = void 0, this.pd = null, this.ud = null, this.gd = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.lq = ss, this.playerInventory = ds
```

#### 4304. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35167` → after: `L35032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35032) · [Before (L35167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35167)

```diff
-         this.loadOpenChestFromStr(II, QI), this.chestOpenedWithExistingInventory(this.VT, RI, sI, WI)
+         this.loadOpenChestFromStr(ss, Bs), this.chestOpenedWithExistingInventory(this.pd, ds, xs, fs)
```

#### 4305. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35170` → after: `L35035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35035) · [Before (L35170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35170)

```diff
-         this.VT = II, this.DT = RI, this.tT = sI, this.holdChestUpdates()
+         this.pd = ss, this.ud = ds, this.gd = xs, this.holdChestUpdates()
```

#### 4306. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35173` → after: `L35038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35038) · [Before (L35173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35173)

```diff
-         this.VT = null, this.DT = null, this.tT = null
+         this.pd = null, this.ud = null, this.gd = null
```

#### 4307. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35176` → after: `L35041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35041) · [Before (L35176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35176)

```diff
-         this.playerInventory.loadFromString(QI), this.VT ? this.VT.loadFromString(II) : this.chestOpened(II, RI, sI, null, WI)
+         this.playerInventory.loadFromString(Bs), this.pd ? this.pd.loadFromString(ss) : this.chestOpened(ss, ds, xs, null, fs)
```

#### 4308. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35179` → after: `L35044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35044) · [Before (L35179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35179)

```diff
-         return !(II >= this.playerInventory.numSlots && !this.VT && !this.inCreative) && (II < this.playerInventory.numSlots ? this.playerInventory.removeItem(II, RI) : this.VT ? this.VT.removeItem(II - this.playerInventory.numSlots, RI) : (console.assert(this.inCreative, "Must b … [truncated]
+         return !(ss >= this.playerInventory.numSlots && !this.pd && !this.inCreative) && (ss < this.playerInventory.numSlots ? this.playerInventory.removeItem(ss, ds) : this.pd ? this.pd.removeItem(ss - this.playerInventory.numSlots, ds) : (console.assert(this.inCreative, "Must b … [truncated]
```

#### 4309. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35182` → after: `L35047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35047) · [Before (L35182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35182)

```diff
-         if (!this.VT && !this.inCreative && (II >= this.playerInventory.numSlots || RI >= this.playerInventory.numSlots)) return !1;
+         if (!this.pd && !this.inCreative && (ss >= this.playerInventory.numSlots || ds >= this.playerInventory.numSlots)) return !1;
```

#### 4310. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35187` → after: `L35052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35052) · [Before (L35187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35187)

```diff
-         if (gI && WI && (0, OI.Qb)(WI.name) !== gI || eI && TI && (0, OI.Qb)(TI.name) !== eI) return !1;
+         if (Xs && fs && (0, Es.Xb)(fs.name) !== Xs || Ys && Gs && (0, Es.Xb)(Gs.name) !== Ys) return !1;
```

#### 4311. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35189-L35190` → after: `L35054-L35055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35054-L35055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35054-L35055) · [Before (L35189-L35190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35189-L35190)

```diff
-           if ("Name Tag" === WI.name && WI.attributes.customAttributes.text && null === TI.amount && !QI.i.nonRenameableItems.includes(TI.name)) return this.dc.bloxd.renameItem(TI, WI, sI), this.setItemAtIdx(II, TI), this.removeItem(RI, 1), this.update(), !0;
-           if ("Name Tag" === TI.name && TI.attributes.customAttributes.text && null === WI.amount && !QI.i.nonRenameableItems.includes(WI.name)) return this.dc.bloxd.renameItem(WI, TI, sI), this.setItemAtIdx(RI, WI), this.removeItem(II, 1), this.update(), !0
+           if ("Name Tag" === fs.name && fs.attributes.customAttributes.text && null === Gs.amount && !Bs.e.nonRenameableItems.includes(Gs.name)) return this.lq.bloxd.renameItem(Gs, fs, xs), this.setItemAtIdx(ss, Gs), this.removeItem(ds, 1), this.update(), !0;
+           if ("Name Tag" === Gs.name && Gs.attributes.customAttributes.text && null === fs.amount && !Bs.e.nonRenameableItems.includes(fs.name)) return this.lq.bloxd.renameItem(fs, Gs, xs), this.setItemAtIdx(ds, fs), this.removeItem(ss, 1), this.update(), !0
```

#### 4312. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35195` → after: `L35060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35060) · [Before (L35195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35195)

```diff
-         return this.inCreative && !this.VT && II >= this.playerInventory.numSlots
+         return this.inCreative && !this.pd && ss >= this.playerInventory.numSlots
```

#### 4313. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35198` → after: `L35063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35063) · [Before (L35198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35198)

```diff
-         if (!this.VT && !this.inCreative && (II >= this.playerInventory.numSlots || RI >= this.playerInventory.numSlots)) return !1;
+         if (!this.pd && !this.inCreative && (ss >= this.playerInventory.numSlots || ds >= this.playerInventory.numSlots)) return !1;
```

#### 4314. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35203` → after: `L35068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35068) · [Before (L35203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35203)

```diff
-         if (TI && (!(0, MI.d)(WI, TI) || TI.amount + sI > QI.i.maxItemStackSize)) return !1;
+         if (Gs && (!(0, rs.c)(fs, Gs) || Gs.amount + xs > Bs.e.maxItemStackSize)) return !1;
```

#### 4315. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35205` → after: `L35070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35070) · [Before (L35205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35205)

```diff
-         if (WI.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${WI.name} with amount ${WI.amount}`).stack), !1;
+         if (fs.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${fs.name} with amount ${fs.amount}`).stack), !1;
```

#### 4316. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35208-L35209` → after: `L35073-L35074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35073-L35074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35073-L35074) · [Before (L35208-L35209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35208-L35209)

```diff
-         if (eI && (0, OI.Qb)(WI.name) !== eI) return !1;
-         const AI = (0, gI.d)(WI.attributes);
+         if (Ys && (0, Es.Xb)(fs.name) !== Ys) return !1;
+         const Ns = (0, Xs.f)(fs.attributes);
```

#### 4317. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35221` → after: `L35086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35086) · [Before (L35221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35221)

```diff
-         if (null !== eI.amount && eI.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${eI.name} with amount ${eI.amount}`).stack), TI;
+         if (null !== Ys.amount && Ys.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${Ys.name} with amount ${Ys.amount}`).stack), Gs;
```

#### 4318. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35229` → after: `L35094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35094) · [Before (L35229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35229)

```diff
-             if (II && (0, MI.d)(II, eI)) {
+             if (ss && (0, rs.c)(ss, Ys)) {
```

#### 4319. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35231` → after: `L35096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35096) · [Before (L35231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35231)

```diff
-                 console.error(new Error(`moveItemIntoIdxs found item ${II.name} with amount ${II.amount}`).stack);
+                 console.error(new Error(`moveItemIntoIdxs found item ${ss.name} with amount ${ss.amount}`).stack);
```

#### 4320. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35235` → after: `L35100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35100) · [Before (L35235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35235)

```diff
-               if (II.amount + lI <= QI.i.maxItemStackSize) return II.amount += lI, eI.amount -= lI, eI.amount <= 0 && (this.setItemAtIdx(sI, null), eI.amount < 0 && !(this.inCreative && !this.VT && sI >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
+               if (ss.amount + qs <= Bs.e.maxItemStackSize) return ss.amount += qs, Ys.amount -= qs, Ys.amount <= 0 && (this.setItemAtIdx(xs, null), Ys.amount < 0 && !(this.inCreative && !this.pd && xs >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
```

#### 4321. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35239-L35240` → after: `L35104-L35105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35104-L35105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35104-L35105) · [Before (L35239-L35240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35239-L35240)

```diff
-               if (II.amount < QI.i.maxItemStackSize) {
-                 const RI = QI.i.maxItemStackSize - II.amount;
+               if (ss.amount < Bs.e.maxItemStackSize) {
+                 const ds = Bs.e.maxItemStackSize - ss.amount;
```

#### 4322. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35252-L35253` → after: `L35117-L35118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35117-L35118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35117-L35118) · [Before (L35252-L35253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35252-L35253)

```diff
-             attributes: (0, gI.d)(eI.attributes)
-           }), eI.amount -= lI, eI.amount <= 0 && (this.setItemAtIdx(sI, null), eI.amount < 0 && !(this.inCreative && !this.VT && sI >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${lI} ${eI.name} from slot ${sI} that had ${II} ${e … [truncated]
+             attributes: (0, Xs.f)(Ys.attributes)
+           }), Ys.amount -= qs, Ys.amount <= 0 && (this.setItemAtIdx(xs, null), Ys.amount < 0 && !(this.inCreative && !this.pd && xs >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${qs} ${Ys.name} from slot ${xs} that had ${ss} ${Y … [truncated]
```

#### 4323. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35258` → after: `L35123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35123) · [Before (L35258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35258)

```diff
-         return this.update(), null === OI ? TI : {
+         return this.update(), null === Es ? Gs : {
```

#### 4324. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35264` → after: `L35129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35129) · [Before (L35264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35264)

```diff
-         const sI = this.playerInventory.numSlots + (this.VT ? this.VT.numSlots : 0);
+         const xs = this.playerInventory.numSlots + (this.pd ? this.pd.numSlots : 0);
```

#### 4325. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35271` → after: `L35136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35136) · [Before (L35271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35271)

```diff
-           if (this.VT) this.VT.setItemSlot(II - this.playerInventory.numSlots, RI, sI, QI);
+           if (this.pd) this.pd.setItemSlot(ss - this.playerInventory.numSlots, ds, xs, Bs);
```

#### 4326. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35273-L35275` → after: `L35138-L35140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35138-L35140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35138-L35140) · [Before (L35273-L35275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35273-L35275)

```diff
-         } else if (II >= this.playerInventory.numSlots - WI.e.length) {
-           const TI = II - this.playerInventory.numSlots + WI.e.length;
-           if ("Air" !== RI && (0, OI.Qb)(RI) !== WI.e[TI]) throw new Error(`Attempting to put invalid item ${RI} ${sI} ${QI} \t\t\t\t\tinto armour inven slot idx ${II}`);
+         } else if (ss >= this.playerInventory.numSlots - fs.d.length) {
+           const Gs = ss - this.playerInventory.numSlots + fs.d.length;
+           if ("Air" !== ds && (0, Es.Xb)(ds) !== fs.d[Gs]) throw new Error(`Attempting to put invalid item ${ds} ${xs} ${Bs} \t\t\t\t\tinto armour inven slot idx ${ss}`);
```

#### 4327. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35281-L35282` → after: `L35146-L35147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35146-L35147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35146-L35147) · [Before (L35281-L35282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35281-L35282)

```diff
-         if (RI && null !== RI.amount && (RI.amount < 0 || RI.amount > QI.i.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${II} with invalid amount ${RI.amount}. Slot will be set to null instead`).stack), RI = null), II >= this.playerInventory.numSlots) {
-           if (this.VT) this.VT.items[II - this.playerInventory.numSlots] = RI;
+         if (ds && null !== ds.amount && (ds.amount < 0 || ds.amount > Bs.e.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${ss} with invalid amount ${ds.amount}. Slot will be set to null instead`).stack), ds = null), ss >= this.playerInventory.numSlots) {
+           if (this.pd) this.pd.items[ss - this.playerInventory.numSlots] = ds;
```

#### 4328. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35284-L35285` → after: `L35149-L35150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35149-L35150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35149-L35150) · [Before (L35284-L35285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35284-L35285)

```diff
-         } else if (II >= this.playerInventory.numSlots - WI.e.length) {
-           const QI = II - this.playerInventory.numSlots + WI.e.length;
+         } else if (ss >= this.playerInventory.numSlots - fs.d.length) {
+           const Bs = ss - this.playerInventory.numSlots + fs.d.length;
```

#### 4329. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35287` → after: `L35152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35152) · [Before (L35287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35287)

```diff
-           if (RI && (0, OI.Qb)(RI.name) !== WI.e[QI]) throw new Error(`Attempting to put invalid item ${null===(sI=RI)||void 0===sI?void 0:sI.name} ${null===(TI=RI)||void 0===TI?void 0:TI.amount} ${JSON.stringify(null!==(eI=null===(gI=RI)||void 0===gI?void 0:gI.attributes)&&void  … [truncated]
+           if (ds && (0, Es.Xb)(ds.name) !== fs.d[Bs]) throw new Error(`Attempting to put invalid item ${null===(xs=ds)||void 0===xs?void 0:xs.name} ${null===(Gs=ds)||void 0===Gs?void 0:Gs.amount} ${JSON.stringify(null!==(Ys=null===(Xs=ds)||void 0===Xs?void 0:Xs.attributes)&&void  … [truncated]
```

#### 4330. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35293` → after: `L35158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35158) · [Before (L35293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35293)

```diff
-           if (this.VT) return this.VT.items[II - this.playerInventory.numSlots];
+           if (this.pd) return this.pd.items[ss - this.playerInventory.numSlots];
```

#### 4331. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35296-L35297` → after: `L35161-L35162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35161-L35162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35161-L35162) · [Before (L35296-L35297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35296-L35297)

```diff
-               sI = this.dc.bloxd.getItemTypeObj(RI);
-             if (!sI) throw new Error(`item ${RI} defined in creativeItems but not elsewhere`);
+               xs = this.lq.bloxd.getItemTypeObj(ds);
+             if (!xs) throw new Error(`item ${ds} defined in creativeItems but not elsewhere`);
```

#### 4332. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35301` → after: `L35166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35166) · [Before (L35301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35301)

```diff
-               attributes: (0, gI.h)(RI),
+               attributes: (0, Xs.j)(ds),
```

#### 4333. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35305` → after: `L35170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35170) · [Before (L35305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35305)

```diff
-           return this.dc.Kq(`Attempting to get item in high idx ${II} when not in chest or creative`, new Error(`Attempting to get item in high idx ${II} when not in chest or creative`)), null
+           return this.lq.yw(`Attempting to get item in high idx ${ss} when not in chest or creative`, new Error(`Attempting to get item in high idx ${ss} when not in chest or creative`)), null
```

#### 4334. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35310-L35311` → after: `L35175-L35176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35175-L35176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35175-L35176) · [Before (L35310-L35311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35310-L35311)

```diff
-         const RI = II - eI.t + WI.e.length;
-         return RI < 0 || RI >= WI.e.length ? null : WI.e[RI]
+         const ds = ss - Ys.u + fs.d.length;
+         return ds < 0 || ds >= fs.d.length ? null : fs.d[ds]
```

#### 4335. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35315` → after: `L35180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35180) · [Before (L35315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35315)

```diff
-         this.playerInventory.update(!0), null === (II = this.VT) || void 0 === II || II.update(!0)
+         this.playerInventory.update(!0), null === (ss = this.pd) || void 0 === ss || ss.update(!0)
```

#### 4336. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35328` → after: `L35193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35193) · [Before (L35328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35328)

```diff
-         this.VT && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.VT) && (this.VT.holdUpdates(), this.chestsWithUpdatesHeld.add(this.VT))
+         this.pd && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.pd) && (this.pd.holdUpdates(), this.chestsWithUpdatesHeld.add(this.pd))
```

#### 4337. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35332-L35336` → after: `L35197-L35201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35197-L35201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35197-L35201) · [Before (L35332-L35336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35332-L35336)

```diff
-           FT: this.playerInventory.stringify(),
-           VT: this.VT ? this.VT.stringify() : null,
-           DT: this.DT,
-           tT: JSON.stringify(this.tT),
-           fT: this.VT ? this.VT.numSlots : null
+           Od: this.playerInventory.stringify(),
+           pd: this.pd ? this.pd.stringify() : null,
+           ud: this.ud,
+           gd: JSON.stringify(this.gd),
+           ed: this.pd ? this.pd.numSlots : null
```

#### 4338. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35341-L35345` → after: `L35206-L35210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35206-L35210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35206-L35210) · [Before (L35341-L35345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35341-L35345)

```diff
-           FT: RI,
-           VT: sI,
-           DT: WI,
-           tT: QI,
-           fT: TI
+           Od: ds,
+           pd: xs,
+           ud: fs,
+           gd: Bs,
+           ed: Gs
```

#### 4339. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35347` → after: `L35212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35212) · [Before (L35347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35347)

```diff
-         this.playerInventory.loadFromString(RI), sI ? (this.loadOpenChestFromStr(sI, null !== TI && void 0 !== TI ? TI : eI.m), this.DT = WI || null, this.tT = JSON.parse(QI) || null) : (this.VT = null, this.DT = null, this.tT = null)
+         this.playerInventory.loadFromString(ds), xs ? (this.loadOpenChestFromStr(xs, null !== Gs && void 0 !== Gs ? Gs : Ys.m), this.ud = fs || null, this.gd = JSON.parse(Bs) || null) : (this.pd = null, this.ud = null, this.gd = null)
```

#### 4340. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35351` → after: `L35216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35216) · [Before (L35351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35351)

```diff
-         return this.VT = (0, gI.l)(this.dc, this.playerInventory.state.pG, (II => {
+         return this.pd = (0, Xs.n)(this.lq, this.playerInventory.state.e_, (ss => {
```

#### 4341. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35354` → after: `L35219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35219) · [Before (L35354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35354)

```diff
-         }), RI), this.holdChestUpdates(), this.VT.loadFromString(II), this.VT
+         }), ds), this.holdChestUpdates(), this.pd.loadFromString(ss), this.pd
```

#### 4342. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35358` → after: `L35223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35223) · [Before (L35358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35358)

```diff
-   41653: (II, RI, sI) => {
+   41714: (ss, ds, xs) => {
```

#### 4343. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35364-L35366` → after: `L35230-L35231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35230-L35231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35230-L35231) · [Before (L35364-L35366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35364-L35366)

```diff
-       q: () => cI,
-       t: () => AI,
-       w: () => eI
+       r: () => Ns,
+       t: () => Ys
```

#### 4344. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35368-L35370` → after: `L35233-L35235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35233-L35235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35233-L35235) · [Before (L35368-L35370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35368-L35370)

```diff
-     var WI = sI(2399),
-       QI = sI(5136),
-       TI = sI(3506);
+     var fs = xs(2304),
+       Bs = xs(5075),
+       Gs = xs(3499);
```

#### 4345. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35373` → after: `L35238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35238) · [Before (L35373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35373)

```diff
-       MI = (0, WI.l)(20),
+       rs = (0, fs.o)(20),
```

#### 4346. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35379-L35383` → after: `L35244-L35248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35244-L35248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35244-L35248) · [Before (L35379-L35383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35379-L35383)

```diff
-       lI = (0, WI.l)(40),
-       AI = (0, WI.l)(0),
-       cI = (0, WI.l)(20),
-       zI = (0, WI.l)(35),
-       JI = (0, WI.l)(40),
+       qs = (0, fs.o)(40),
+       Ns = (0, fs.o)(0),
+       Ks = (0, fs.o)(20),
+       ws = (0, fs.o)(35),
+       Ls = (0, fs.o)(40),
```

#### 4347. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35387` → after: `L35252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35252) · [Before (L35387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35387)

```diff
-         textureOffsets: TI.d,
+         textureOffsets: Gs.e,
```

#### 4348. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35586` → after: `L35451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35451) · [Before (L35586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35586)

```diff
-               softTolerance: (0, WI.l)(60),
+               softTolerance: (0, fs.o)(60),
```

#### 4349. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35602` → after: `L35467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35467) · [Before (L35602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35602)

```diff
-               softTolerance: (0, WI.l)(60),
+               softTolerance: (0, fs.o)(60),
```

#### 4350. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35617` → after: `L35482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35482) · [Before (L35617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35617)

```diff
-               softTolerance: (0, WI.l)(60),
+               softTolerance: (0, fs.o)(60),
```

#### 4351. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35847` → after: `L35712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35712) · [Before (L35847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35847)

```diff
-               softTolerance: (0, WI.l)(60),
+               softTolerance: (0, fs.o)(60),
```

#### 4352. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35922` → after: `L35787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35787) · [Before (L35922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35922)

```diff
-             softTolerance: (0, WI.l)(60),
+             softTolerance: (0, fs.o)(60),
```

#### 4353. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L35927` → after: `L35792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35792) · [Before (L35927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L35927)

```diff
-             softTolerance: (0, WI.l)(60),
+             softTolerance: (0, fs.o)(60),
```

#### 4354. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36063` → after: `L35928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35928) · [Before (L36063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36063)

```diff
-   41656: (II, RI, sI) => {
+   41722: (ss, ds, xs) => {
```

#### 4355. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36067-L36068` → after: `L35932-L35933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35932-L35933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35932-L35933) · [Before (L36067-L36068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36067-L36068)

```diff
-     var WI = sI(237),
-       QI = sI(40815);
+     var fs = xs(856),
+       Bs = xs(40871);
```

#### 4356. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36082-L36083` → after: `L35947-L35948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35947-L35948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35947-L35948) · [Before (L36082-L36083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36082-L36083)

```diff
-         yl: .5,
-         EQI: !1
+         BX: .5,
+         ZJs: !1
```

#### 4357. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36096-L36097` → after: `L35961-L35962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35961-L35962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35961-L35962) · [Before (L36096-L36097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36096-L36097)

```diff
-         yl: .5,
-         EQI: !1
+         BX: .5,
+         ZJs: !1
```

#### 4358. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36101-L36102` → after: `L35966-L35967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35966-L35967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35966-L35967) · [Before (L36101-L36102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36101-L36102)

```diff
-           width: WI.i.ew,
-           height: WI.i.gw
+           width: fs.e.uV,
+           height: fs.e.gV
```

#### 4359. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36105-L36106` → after: `L35970-L35971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35970-L35971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35970-L35971) · [Before (L36105-L36106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36105-L36106)

```diff
-           width: WI.i.ew + .4,
-           height: WI.i.gw + .6
+           width: fs.e.uV + .4,
+           height: fs.e.gV + .6
```

#### 4360. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36108-L36111` → after: `L35973-L35976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35973-L35976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35973-L35976) · [Before (L36108-L36111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36108-L36111)

```diff
-         eyeHeight: WI.i.gw * WI.i.playerEyeToHeightRatio,
-         rideHeight: WI.i.gw - .3,
-         yl: .5,
-         EQI: !1
+         eyeHeight: fs.e.gV * fs.e.playerEyeToHeightRatio,
+         rideHeight: fs.e.gV - .3,
+         BX: .5,
+         ZJs: !1
```

#### 4361. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36124-L36125` → after: `L35989-L35990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35989-L35990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L35989-L35990) · [Before (L36124-L36125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36124-L36125)

```diff
-         yl: .5,
-         EQI: !1
+         BX: .5,
+         ZJs: !1
```

#### 4362. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36138-L36139` → after: `L36003-L36004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36003-L36004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36003-L36004) · [Before (L36138-L36139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36138-L36139)

```diff
-         yl: .5,
-         EQI: !1
+         BX: .5,
+         ZJs: !1
```

#### 4363. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36152-L36153` → after: `L36017-L36018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36017-L36018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36017-L36018) · [Before (L36152-L36153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36152-L36153)

```diff
-         yl: .5,
-         EQI: !1
+         BX: .5,
+         ZJs: !1
```

#### 4364. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36166-L36167` → after: `L36031-L36032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36031-L36032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36031-L36032) · [Before (L36166-L36167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36166-L36167)

```diff
-         yl: .5,
-         EQI: !1
+         BX: .5,
+         ZJs: !1
```

#### 4365. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36173-L36174` → after: `L36038-L36039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36038-L36039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36038-L36039) · [Before (L36173-L36174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36173-L36174)

```diff
-             width: WI.i.ew,
-             height: WI.i.gw
+             width: fs.e.uV,
+             height: fs.e.gV
```

#### 4366. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36177-L36178` → after: `L36042-L36043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36042-L36043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36042-L36043) · [Before (L36177-L36178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36177-L36178)

```diff
-             width: WI.i.ew + .4,
-             height: WI.i.gw + .6
+             width: fs.e.uV + .4,
+             height: fs.e.gV + .6
```

#### 4367. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36180-L36183` → after: `L36045-L36048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36045-L36048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36045-L36048) · [Before (L36180-L36183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36180-L36183)

```diff
-           eyeHeight: WI.i.gw * WI.i.playerEyeToHeightRatio,
-           rideHeight: WI.i.gw - .1,
-           yl: QI.d.yl,
-           EQI: !0
+           eyeHeight: fs.e.gV * fs.e.playerEyeToHeightRatio,
+           rideHeight: fs.e.gV - .1,
+           BX: Bs.g.BX,
+           ZJs: !0
```

#### 4368. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36199-L36200` → after: `L36064-L36065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36064-L36065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36064-L36065) · [Before (L36199-L36200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36199-L36200)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4369. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36213-L36214` → after: `L36078-L36079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36078-L36079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36078-L36079) · [Before (L36213-L36214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36213-L36214)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4370. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36227-L36228` → after: `L36092-L36093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36092-L36093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36092-L36093) · [Before (L36227-L36228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36227-L36228)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4371. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36241-L36242` → after: `L36106-L36107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36106-L36107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36106-L36107) · [Before (L36241-L36242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36241-L36242)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4372. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36256-L36257` → after: `L36121-L36122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36121-L36122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36121-L36122) · [Before (L36256-L36257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36256-L36257)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4373. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36270-L36271` → after: `L36135-L36136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36135-L36136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36135-L36136) · [Before (L36270-L36271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36270-L36271)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4374. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36287-L36288` → after: `L36152-L36153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36152-L36153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36152-L36153) · [Before (L36287-L36288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36287-L36288)

```diff
-             width: WI.i.ew,
-             height: WI.i.gw
+             width: fs.e.uV,
+             height: fs.e.gV
```

#### 4375. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36291` → after: `L36156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36156) · [Before (L36291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36291)

```diff
-             width: WI.i.ew + .4,
+             width: fs.e.uV + .4,
```

#### 4376. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36296-L36297` → after: `L36161-L36162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36161-L36162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36161-L36162) · [Before (L36296-L36297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36296-L36297)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4377. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36312-L36313` → after: `L36177-L36178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36177-L36178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36177-L36178) · [Before (L36312-L36313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36312-L36313)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4378. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36327-L36328` → after: `L36192-L36193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36192-L36193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36192-L36193) · [Before (L36327-L36328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36327-L36328)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4379. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36342-L36343` → after: `L36207-L36208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36207-L36208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36207-L36208) · [Before (L36342-L36343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36342-L36343)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4380. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36363-L36364` → after: `L36228-L36229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36228-L36229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36228-L36229) · [Before (L36363-L36364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36363-L36364)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4381. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36378-L36379` → after: `L36243-L36244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36243-L36244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36243-L36244) · [Before (L36378-L36379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36378-L36379)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4382. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36392-L36393` → after: `L36257-L36258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36257-L36258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36257-L36258) · [Before (L36392-L36393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36392-L36393)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4383. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36397-L36398` → after: `L36262-L36263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36262-L36263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36262-L36263) · [Before (L36397-L36398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36397-L36398)

```diff
-             width: WI.i.ew,
-             height: WI.i.gw
+             width: fs.e.uV,
+             height: fs.e.gV
```

#### 4384. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36401-L36402` → after: `L36266-L36267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36266-L36267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36266-L36267) · [Before (L36401-L36402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36401-L36402)

```diff
-             width: WI.i.ew + .4,
-             height: WI.i.gw + .6
+             width: fs.e.uV + .4,
+             height: fs.e.gV + .6
```

#### 4385. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36404-L36407` → after: `L36269-L36272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36269-L36272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36269-L36272) · [Before (L36404-L36407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36404-L36407)

```diff
-           eyeHeight: WI.i.gw * WI.i.playerEyeToHeightRatio,
-           rideHeight: WI.i.gw - .1,
-           yl: .5,
-           EQI: !1
+           eyeHeight: fs.e.gV * fs.e.playerEyeToHeightRatio,
+           rideHeight: fs.e.gV - .1,
+           BX: .5,
+           ZJs: !1
```

#### 4386. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36420-L36421` → after: `L36285-L36286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36285-L36286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36285-L36286) · [Before (L36420-L36421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36420-L36421)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4387. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36425-L36426` → after: `L36290-L36291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36290-L36291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36290-L36291) · [Before (L36425-L36426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36425-L36426)

```diff
-             width: WI.i.ew,
-             height: WI.i.gw
+             width: fs.e.uV,
+             height: fs.e.gV
```

#### 4388. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36429-L36430` → after: `L36294-L36295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36294-L36295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36294-L36295) · [Before (L36429-L36430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36429-L36430)

```diff
-             width: WI.i.ew + .4,
-             height: WI.i.gw + .6
+             width: fs.e.uV + .4,
+             height: fs.e.gV + .6
```

#### 4389. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36432-L36435` → after: `L36297-L36300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36297-L36300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36297-L36300) · [Before (L36432-L36435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36432-L36435)

```diff
-           eyeHeight: WI.i.gw * WI.i.playerEyeToHeightRatio,
-           rideHeight: WI.i.gw - .1,
-           yl: .5,
-           EQI: !1
+           eyeHeight: fs.e.gV * fs.e.playerEyeToHeightRatio,
+           rideHeight: fs.e.gV - .1,
+           BX: .5,
+           ZJs: !1
```

#### 4390. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36448-L36449` → after: `L36313-L36314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36313-L36314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36313-L36314) · [Before (L36448-L36449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36448-L36449)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4391. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36462-L36463` → after: `L36327-L36328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36327-L36328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36327-L36328) · [Before (L36462-L36463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36462-L36463)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4392. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36476-L36477` → after: `L36341-L36342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36341-L36342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36341-L36342) · [Before (L36476-L36477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36476-L36477)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4393. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36490-L36491` → after: `L36355-L36356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36355-L36356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36355-L36356) · [Before (L36490-L36491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36490-L36491)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4394. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36504-L36505` → after: `L36369-L36370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36369-L36370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36369-L36370) · [Before (L36504-L36505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36504-L36505)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4395. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36518-L36519` → after: `L36383-L36384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36383-L36384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36383-L36384) · [Before (L36518-L36519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36518-L36519)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4396. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36532-L36533` → after: `L36397-L36398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36397-L36398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36397-L36398) · [Before (L36532-L36533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36532-L36533)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4397. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36546-L36547` → after: `L36411-L36412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36411-L36412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36411-L36412) · [Before (L36546-L36547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36546-L36547)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4398. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36569-L36570` → after: `L36434-L36435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36434-L36435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36434-L36435) · [Before (L36569-L36570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36569-L36570)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4399. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36583-L36584` → after: `L36448-L36449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36448-L36449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36448-L36449) · [Before (L36583-L36584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36583-L36584)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4400. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36597-L36598` → after: `L36462-L36463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36462-L36463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36462-L36463) · [Before (L36597-L36598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36597-L36598)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4401. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36611-L36612` → after: `L36476-L36477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36476-L36477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36476-L36477) · [Before (L36611-L36612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36611-L36612)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4402. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36625-L36626` → after: `L36490-L36491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36490-L36491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36490-L36491) · [Before (L36625-L36626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36625-L36626)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4403. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36640-L36641` → after: `L36505-L36506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36505-L36506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36505-L36506) · [Before (L36640-L36641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36640-L36641)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4404. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36663-L36664` → after: `L36528-L36529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36528-L36529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36528-L36529) · [Before (L36663-L36664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36663-L36664)

```diff
-           yl: .5,
-           EQI: !1
+           BX: .5,
+           ZJs: !1
```

#### 4405. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36672` → after: `L36537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36537) · [Before (L36672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36672)

```diff
-   40311: (II, RI, sI) => {
+   40344: (ss, ds, xs) => {
```

#### 4406. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36674` → after: `L36539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36539) · [Before (L36674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36674)

```diff
-       b: () => QI
+       e: () => Bs
```

#### 4407. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36698` → after: `L36563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36563) · [Before (L36698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36698)

```diff
-       return null !== (RI = eI[II]) && void 0 !== RI ? RI : null
+       return null !== (ds = Ys[ss]) && void 0 !== ds ? ds : null
```

#### 4408. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36770` → after: `L36635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36635) · [Before (L36770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36770)

```diff
-   41644: (II, RI, sI) => {
+   41706: (ss, ds, xs) => {
```

#### 4409. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L36772` → after: `L36637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L36637) · [Before (L36772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L36772)

```diff
-       c: () => QI
+       d: () => Bs
```

#### 4410. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37558` → after: `L37423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37423) · [Before (L37558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37558)

```diff
-   41316: (II, RI, sI) => {
+   41381: (ss, ds, xs) => {
```

#### 4411. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37564` → after: `L37429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37429) · [Before (L37564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37564)

```diff
-   40830: (II, RI, sI) => {
+   40886: (ss, ds, xs) => {
```

#### 4412. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37566-L37568` → after: `L37431-L37433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37431-L37433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37431-L37433) · [Before (L37566-L37568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37566-L37568)

```diff
-       b: () => MI,
-       d: () => oI,
-       f: () => BI
+       e: () => rs,
+       h: () => hs,
+       k: () => os
```

#### 4413. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37570-L37574` → after: `L37435-L37439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37435-L37439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37435-L37439) · [Before (L37570-L37574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37570-L37574)

```diff
-     var WI = sI(237),
-       QI = sI(11309),
-       TI = sI(11334),
-       eI = sI(40839),
-       gI = sI(421);
+     var fs = xs(856),
+       Bs = xs(11351),
+       Gs = xs(11372),
+       Ys = xs(40894),
+       Xs = xs(456);
```

#### 4414. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37578` → after: `L37443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37443) · [Before (L37578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37578)

```diff
-       return (0, eI.h)((WI => {
+       return (0, Ys.g)((fs => {
```

#### 4415. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37581` → after: `L37446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37446) · [Before (L37581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37581)

```diff
-         return WI === TI.zK.Y5(TI.pU) ? function(II, RI) {
+         return fs === Gs.uH.Uss(Gs.I5) ? function(ss, ds) {
```

#### 4416. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37585` → after: `L37450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37450) · [Before (L37585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37585)

```diff
-             if (!II.QII(RI[0], RI[1], RI[2])) return !0
+             if (!ss.Yjs(ds[0], ds[1], ds[2])) return !0
```

#### 4417. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37588` → after: `L37453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37453) · [Before (L37588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37588)

```diff
-         }(QI, WI) : (sI[0] = Math.floor((WI.Ec.base[0] + WI.Ec.max[0]) / 2), sI[1] = Math.floor(WI.Ec.base[1]), sI[2] = Math.floor((WI.Ec.base[2] + WI.Ec.max[2]) / 2), QI.GII(sI, sI), !QI.QII(sI[0], sI[1], sI[2]))
+         }(Bs, fs) : (xs[0] = Math.floor((fs.Uq.base[0] + fs.Uq.max[0]) / 2), xs[1] = Math.floor(fs.Uq.base[1]), xs[2] = Math.floor((fs.Uq.base[2] + fs.Uq.max[2]) / 2), Bs.xds(xs, xs), !Bs.Yjs(xs[0], xs[1], xs[2]))
```

#### 4418. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37593-L37596` → after: `L37458-L37461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37458-L37461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37458-L37461) · [Before (L37593-L37596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37593-L37596)

```diff
-       AI = [...gI.id.map((II => QI.l[II].id)), QI.l.Vines.id, QI.l["Maple Trapdoor"].id, QI.l["Pine Trapdoor"].id, QI.l["Plum Trapdoor"].id, QI.l["Cedar Trapdoor"].id, QI.l["Aspen Trapdoor"].id, QI.l["Jungle Trapdoor"].id, QI.l["Palm Trapdoor"].id, QI.l["Pear Trapdoor"].id, QI.l[ … [truncated]
-       cI = [QI.l.Cobweb.id, QI.l.Net.id],
-       zI = [QI.l["Fat Brown Mushroom"].id, QI.l["Fat Red Mushroom"].id],
-       JI = Object.keys(QI.l).filter((II => QI.l[II].Sz)).map((II => QI.l[II].id)),
+       Ns = [...Xs.qd.map((ss => Bs.f[ss].id)), Bs.f.Vines.id, Bs.f["Maple Trapdoor"].id, Bs.f["Pine Trapdoor"].id, Bs.f["Plum Trapdoor"].id, Bs.f["Cedar Trapdoor"].id, Bs.f["Aspen Trapdoor"].id, Bs.f["Jungle Trapdoor"].id, Bs.f["Palm Trapdoor"].id, Bs.f["Pear Trapdoor"].id, Bs.f[ … [truncated]
+       Ks = [Bs.f.Cobweb.id, Bs.f.Net.id],
+       ws = [Bs.f["Fat Brown Mushroom"].id, Bs.f["Fat Red Mushroom"].id],
+       Ls = Object.keys(Bs.f).filter((ss => Bs.f[ss].UN)).map((ss => Bs.f[ss].id)),
```

#### 4419. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37599-L37601` → after: `L37464-L37466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37464-L37466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37464-L37466) · [Before (L37599-L37601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37599-L37601)

```diff
-     for (const [sR, WR] of Object.entries(TI.Tb)) {
-       const II = QI.l[sR];
-       if (!II) throw new Error(`Jump pad "${sR}" not found in blockMetadata`);
+     for (const [fj, Jj] of Object.entries(Gs.fc)) {
+       const ss = Bs.f[fj];
+       if (!ss) throw new Error(`Jump pad "${fj}" not found in blockMetadata`);
```

#### 4420. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37609-L37610` → after: `L37474-L37475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37474-L37475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37474-L37475) · [Before (L37609-L37610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37609-L37610)

```diff
-     for (const sR of Object.keys(QI.l)) {
-       const II = QI.l[sR],
+     for (const fj of Object.keys(Bs.f)) {
+       const ss = Bs.f[fj],
```

#### 4421. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37614-L37615` → after: `L37479-L37480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37479-L37480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37479-L37480) · [Before (L37614-L37615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37614-L37615)

```diff
-       let sI = II.cX ? 0 : 1;
-       for (let WI = 4; II.cX && WI < II.cX.length; WI += 6) sI = Math.max(sI, II.cX[WI]);
+       let xs = ss.uL ? 0 : 1;
+       for (let fs = 4; ss.uL && fs < ss.uL.length; fs += 6) xs = Math.max(xs, ss.uL[fs]);
```

#### 4422. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37620` → after: `L37485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37485) · [Before (L37620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37620)

```diff
-       return II[II.bounceable = 1] = "bounceable", II[II.wallClimbable = 2] = "wallClimbable", II[II.ceilingClimbable = 4] = "ceilingClimbable", II[II.cobweb = 8] = "cobweb", II[II.Sz = 16] = "Sz", II[II.jumpPad = 32] = "jumpPad", II[II.conveyor = 64] = "conveyor", II
+       return ss[ss.bounceable = 1] = "bounceable", ss[ss.wallClimbable = 2] = "wallClimbable", ss[ss.ceilingClimbable = 4] = "ceilingClimbable", ss[ss.cobweb = 8] = "cobweb", ss[ss.UN = 16] = "UN", ss[ss.jumpPad = 32] = "jumpPad", ss[ss.conveyor = 64] = "conveyor", ss
```

#### 4423. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37622` → after: `L37487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37487) · [Before (L37622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37622)

```diff
-     const pI = (0, gI.ib)(QI.l, (II => {
+     const Ss = (0, Xs.nb)(Bs.f, (ss => {
```

#### 4424. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37625` → after: `L37490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37490) · [Before (L37625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37625)

```diff
-       return zI.includes(II) && (sI |= HI.bounceable), AI.includes(II) && (sI |= HI.wallClimbable), null !== (RI = QI.l[II]) && void 0 !== RI && RI.climbableInside && (sI |= HI.ceilingClimbable), cI.includes(II) && (sI |= HI.cobweb), JI.includes(II) && (sI |= HI.Sz), qI.includes( … [truncated]
+       return ws.includes(ss) && (xs |= Rs.bounceable), Ns.includes(ss) && (xs |= Rs.wallClimbable), null !== (ds = Bs.f[ss]) && void 0 !== ds && ds.climbableInside && (xs |= Rs.ceilingClimbable), Ks.includes(ss) && (xs |= Rs.cobweb), Ls.includes(ss) && (xs |= Rs.UN), Vs.includes( … [truncated]
```

#### 4425. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37632-L37633` → after: `L37497-L37498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37497-L37498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37497-L37498) · [Before (L37632-L37633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37632-L37633)

```diff
-     const nI = (0, gI.ib)(QI.l, (II => {
-       const RI = QI.l[II];
+     const Us = (0, Xs.nb)(Bs.f, (ss => {
+       const ds = Bs.f[ss];
```

#### 4426. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37639` → after: `L37504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37504) · [Before (L37639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37639)

```diff
-       return 1 === RI || 2 === RI ? 1 === RI : "trapdoor" === QI.l[II].model
+       return 1 === ds || 2 === ds ? 1 === ds : "trapdoor" === Bs.f[ss].model
```

#### 4427. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37643` → after: `L37508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37508) · [Before (L37643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37643)

```diff
-       const RI = II.JA;
+       const ds = ss.pE;
```

#### 4428. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37651` → after: `L37516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37516) · [Before (L37651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37651)

```diff
-         sI && Number.isInteger(sI.rootId) && !(Math.abs(sI.rootId) > 2147483647) && (null == QI || Number.isInteger(QI) && QI >= 0 && QI <= 127) && (KI[WI] = 1, rI[WI] = sI.rootId, dI[WI] = null !== QI && void 0 !== QI ? QI : 0, jI[WI] = sI.open ? 1 : 0)
+         xs && Number.isInteger(xs.rootId) && !(Math.abs(xs.rootId) > 2147483647) && (null == Bs || Number.isInteger(Bs) && Bs >= 0 && Bs <= 127) && (Ws[fs] = 1, cs[fs] = xs.rootId, Hs[fs] = null !== Bs && void 0 !== Bs ? Bs : 0, vs[fs] = xs.open ? 1 : 0)
```

#### 4429. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37658` → after: `L37523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37523) · [Before (L37658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37658)

```diff
-       VI = [0, 0, 0],
+       as = [0, 0, 0],
```

#### 4430. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37670` → after: `L37535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37535) · [Before (L37670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37670)

```diff
-         conveyorVelocity: VI
+         conveyorVelocity: as
```

#### 4431. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37674-L37675` → after: `L37539-L37540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37539-L37540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37539-L37540) · [Before (L37674-L37675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37674-L37675)

```diff
-       II.JA !== vI && LI(II);
-       const QI = II.dc.zK.bII(RI).uWI,
+       ss.pE !== bs && ys(ss);
+       const Bs = ss.lq.uH.gjs(ds).rJs,
```

#### 4432. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37678` → after: `L37543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37543) · [Before (L37678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37678)

```diff
-         gI = II.GII(QI, mI),
+         Xs = ss.xds(Bs, zs),
```

#### 4433. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37682-L37683` → after: `L37547-L37548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37547-L37548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37547-L37548) · [Before (L37682-L37683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37682-L37683)

```diff
-         zI = AI + WI.i.gw,
-         JI = .5 * (sI.Ec.max[0] - sI.Ec.base[0]),
+         ws = Ns + fs.e.gV,
+         Ls = .5 * (xs.Uq.max[0] - xs.Uq.base[0]),
```

#### 4434. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37711-L37713` → after: `L37576-L37578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37576-L37578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37576-L37578) · [Before (L37711-L37713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37711-L37713)

```diff
-           VI = !LI;
-         if (FI || VI || mI) {
-           II.getBlockSolidityWith(TI, RI, OI, lI, kI, bI) && (FI && (CI[0] = !0, vI & HI.bounceable && (tI = bI)), VI && (CI[1] = !0, vI & HI.bounceable && (YI = bI)), mI && (CI[2] = !0, vI & HI.bounceable && (UI = bI)))
+           as = !ys;
+         if (Cs || as || zs) {
+           ss.getBlockSolidityWith(Gs, ds, Es, qs, ps, us) && (Cs && (Zs[0] = !0, bs & Rs.bounceable && (ms = us)), as && (Zs[1] = !0, bs & Rs.bounceable && (Qs = us)), zs && (Zs[2] = !0, bs & Rs.bounceable && (ks = us)))
```

#### 4435. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37742` → after: `L37607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37607) · [Before (L37742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37742)

```diff
-             1 === WI || 3 === WI ? (II = 2, TI = 0, eI = OI + .5, QI = 1 === WI ? kI : kI + 1) : (II = 0, TI = 2, eI = kI + .5, QI = 2 === WI ? OI : OI + 1), Math.abs(gI[II] - QI) < BI && Math.abs(gI[TI] - eI) - .499 < JI && (GI = !0, 0 !== sI.resting[II] && (iI[II] = RI))
+             1 === fs || 3 === fs ? (ss = 2, Gs = 0, Ys = Es + .5, Bs = 1 === fs ? ps : ps + 1) : (ss = 0, Gs = 2, Ys = ps + .5, Bs = 2 === fs ? Es : Es + 1), Math.abs(Xs[ss] - Bs) < os && Math.abs(Xs[Gs] - Ys) - .499 < Ls && (Ps = !0, 0 !== xs.resting[ss] && (As[ss] = ds))
```

#### 4436. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37745` → after: `L37610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37610) · [Before (L37745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37745)

```diff
-             !(MI - EI > OI + 1 || MI + EI < OI || cI - EI > kI + 1 || cI + EI < kI) && (aI || (aI = !!(vI & HI.cobweb)), oI || (oI = !!(vI & HI.Sz)))
+             !(rs - Os > Es + 1 || rs + Os < Es || Ks - Os > ps + 1 || Ks + Os < ps) && (ts || (ts = !!(bs & Rs.cobweb)), hs || (hs = !!(bs & Rs.UN)))
```

#### 4437. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37749` → after: `L37614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37614) · [Before (L37749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37749)

```diff
-       return FI[0] = tI, FI[1] = YI, FI[2] = UI, DI.onLadder = GI, DI.currentCeilingClimbable = uI, DI.inCobweb = aI, DI.inFluid = oI, DI.inJumpPad = PI, DI.jumpPadLaunchVelocity = yI, DI.onConveyor = 0 !== hI, VI[0] = 0 !== hI ? kI[hI] : 0, VI[2] = 0 !== hI ? bI[hI] : 0, DI
+       return Cs[0] = ms, Cs[1] = Qs, Cs[2] = ks, ls.onLadder = Ps, ls.currentCeilingClimbable = ns, ls.inCobweb = ts, ls.inFluid = hs, ls.inJumpPad = Ds, ls.jumpPadLaunchVelocity = sj, ls.onConveyor = 0 !== jj, as[0] = 0 !== jj ? ps[jj] : 0, as[2] = 0 !== jj ? us[jj] : 0, ls
```

#### 4438. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37756-L37757` → after: `L37621-L37622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37621-L37622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37621-L37622) · [Before (L37756-L37757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37756-L37757)

```diff
-       const QI = RI.Ec.base,
-         TI = RI.Ec.max,
+       const Bs = ds.Uq.base,
+         Gs = ds.Uq.max,
```

#### 4439. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37759` → after: `L37624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37624) · [Before (L37759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37759)

```diff
-       return eI[0] = QI[0] - sI, eI[1] = QI[1] - WI, eI[2] = QI[2] - sI, eI[3] = TI[0] + sI, eI[4] = TI[1] + WI, eI[5] = TI[2] + sI, NI(II.dc, eI)
+       return Ys[0] = Bs[0] - xs, Ys[1] = Bs[1] - fs, Ys[2] = Bs[2] - xs, Ys[3] = Gs[0] + xs, Ys[4] = Gs[1] + fs, Ys[5] = Gs[2] + xs, Ms(ss.lq, Ys)
```

#### 4440. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37767` → after: `L37632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37632) · [Before (L37767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37767)

```diff
-       const sI = II.uc;
+       const xs = ss.fN;
```

#### 4441. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37796-L37797` → after: `L37661-L37662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37661-L37662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37661-L37662) · [Before (L37796-L37797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37796-L37797)

```diff
-         const TI = II.zK.bII(RI),
-           eI = II.zK.Y5(RI);
+         const Gs = ss.uH.gjs(ds),
+           Ys = ss.uH.Uss(ds);
```

#### 4442. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37799-L37800` → after: `L37664-L37665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37664-L37665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37664-L37665) · [Before (L37799-L37800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37799-L37800)

```diff
-         const gI = TI.bTI,
-           MI = null !== (QI = TI.uc) && void 0 !== QI ? QI : II.uc,
+         const Xs = Gs.CBs,
+           rs = null !== (Bs = Gs.fN) && void 0 !== Bs ? Bs : ss.fN,
```

#### 4443. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37811-L37812` → after: `L37676-L37677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37676-L37677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37676-L37677) · [Before (L37811-L37812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37811-L37812)

```diff
-           const cI = II.Wk(RI);
-           if (II.JA.sII(cI)) {
+           const Ks = ss.kF(ds);
+           if (ss.pE.Bjs(Ks)) {
```

#### 4444. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37848` → after: `L37713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37713) · [Before (L37848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37848)

```diff
-   41612: (II, RI, sI) => {
+   41677: (ss, ds, xs) => {
```

#### 4445. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37850-L37854` → after: `L37715-L37719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37715-L37719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37715-L37719) · [Before (L37850-L37854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37850-L37854)

```diff
-       A: () => SI,
-       D: () => HI,
-       G: () => xI,
-       K: () => bI,
-       O: () => cI,
+       C: () => es,
+       E: () => Rs,
+       F: () => gs,
+       J: () => us,
+       N: () => Ks,
```

#### 4446. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37857` → after: `L37722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37722) · [Before (L37857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37857)

```diff
-       X: () => QI,
+       V: () => Bs,
```

#### 4447. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37859-L37862` → after: `L37724-L37727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37724-L37727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37724-L37727) · [Before (L37859-L37862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37859-L37862)

```diff
-       f: () => MI,
-       j: () => kI,
-       m: () => OI,
-       q: () => gI,
+       g: () => rs,
+       k: () => ps,
+       l: () => Es,
+       n: () => Xs,
```

#### 4448. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37865` → after: `L37730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37730) · [Before (L37865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37865)

```diff
-       w: () => zI
+       y: () => ws
```

#### 4449. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37867` → after: `L37732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37732) · [Before (L37867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37867)

```diff
-     var WI = sI(11381);
+     var fs = xs(11425);
```

#### 4450. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37882` → after: `L37747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37747) · [Before (L37882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37882)

```diff
-       return (0, WI.j)(RI) ? RI === WI.c ? "cryo" : "water" : null
+       return (0, fs.n)(ds) ? ds === fs.c ? "cryo" : "water" : null
```

#### 4451. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37978` → after: `L37843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37843) · [Before (L37978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37978)

```diff
-       return 1e3 * (null !== RI && void 0 !== RI ? RI : 0) / II.opMs
+       return 1e3 * (null !== ds && void 0 !== ds ? ds : 0) / ss.opMs
```

#### 4452. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37989` → after: `L37854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37854) · [Before (L37989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37989)

```diff
-   40211: (II, RI, sI) => {
+   40224: (ss, ds, xs) => {
```

#### 4453. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L37991` → after: `L37856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L37856) · [Before (L37991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L37991)

```diff
-       c: () => WI
+       e: () => fs
```

#### 4454. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38153` → after: `L38018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38018) · [Before (L38153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38153)

```diff
-   41159: (II, RI, sI) => {
+   41235: (ss, ds, xs) => {
```

#### 4455. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38158` → after: `L38023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38023) · [Before (L38158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38158)

```diff
-     var WI = sI(11309);
+     var fs = xs(11351);
```

#### 4456. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38171` → after: `L38036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38036) · [Before (L38171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38171)

```diff
-         QI = WI.l[II].soundType,
+         Bs = fs.f[ss].soundType,
```

#### 4457. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38175-L38176` → after: `L38040-L38041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38040-L38041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38040-L38041) · [Before (L38175-L38176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38175-L38176)

```diff
-         const QI = WI.l[II].harvestType;
-         return void 0 === QI ? (console.error("no harvest type for block", WI.l[II], WI.l[II].name, RI), "stone") : sI[QI]
+         const Bs = fs.f[ss].harvestType;
+         return void 0 === Bs ? (console.error("no harvest type for block", fs.f[ss], fs.f[ss].name, ds), "stone") : xs[Bs]
```

#### 4458. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38187` → after: `L38052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38052) · [Before (L38187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38187)

```diff
-   40707: (II, RI, sI) => {
+   40764: (ss, ds, xs) => {
```

#### 4459. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38192-L38194` → after: `L38059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38059) · [Before (L38192-L38194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38192-L38194)

```diff
-       o: () => gI,
-       p: () => eI,
-       q: () => TI
+       n: () => Gs
```

#### 4460. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38205` → after: `L38070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38070) · [Before (L38205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38205)

```diff
-   40733: (II, RI, sI) => {
+   40781: (ss, ds, xs) => {
```

#### 4461. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38209` → after: `L38074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38074) · [Before (L38209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38209)

```diff
-       j: () => jI
+       i: () => vs
```

#### 4462. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38211` → after: `L38076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38076) · [Before (L38211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38211)

```diff
-     var WI = sI(40718);
+     var fs = xs(40772);
```

#### 4463. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38261-L38262` → after: `L38126-L38127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38126-L38127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38126-L38127) · [Before (L38261-L38262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38261-L38262)

```diff
-       if (II.loop === WI.f.Loop || null !== II.animTimeUpdate) return 1 / 0;
-       if (II.loop === WI.f.Hold && II.lengthSeconds > 0) return II.startDelaySeconds + II.lengthSeconds;
+       if (ss.loop === fs.l.Loop || null !== ss.animTimeUpdate) return 1 / 0;
+       if (ss.loop === fs.l.Hold && ss.lengthSeconds > 0) return ss.startDelaySeconds + ss.lengthSeconds;
```

#### 4464. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38264` → after: `L38129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38129) · [Before (L38264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38264)

```diff
-       return sI ? 1 / 0 : II.startDelaySeconds + RI + 2 * WI.j
+       return xs ? 1 / 0 : ss.startDelaySeconds + ds + 2 * fs.n
```

#### 4465. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38286` → after: `L38151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38151) · [Before (L38286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38286)

```diff
-       return "number" === typeof II ? II : II.constant
+       return "number" === typeof ss ? ss : ss.constant
```

#### 4466. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38288-L38290` → after: `L38153-L38155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38153-L38155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38153-L38155) · [Before (L38288-L38290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38288-L38290)

```diff
-     var zI = sI(40735),
-       JI = sI(40715),
-       qI = sI(40724);
+     var ws = xs(40787),
+       Ls = xs(40769),
+       Vs = xs(40779);
```

#### 4467. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38296-L38298` → after: `L38161-L38163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38161-L38163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38161-L38163) · [Before (L38296-L38298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38296-L38298)

```diff
-         ["rotation", WI.d.Rotation],
-         ["position", WI.d.Position],
-         ["scale", WI.d.Scale]
+         ["rotation", fs.i.Rotation],
+         ["position", fs.i.Position],
+         ["scale", fs.i.Scale]
```

#### 4468. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38304` → after: `L38169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38169) · [Before (L38304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38304)

```diff
-       if (II.length > wI) return pI(RI, `file is ${II.length} characters, over the 524288 limit`);
+       if (ss.length > is) return Ss(ds, `file is ${ss.length} characters, over the 524288 limit`);
```

#### 4469. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38309` → after: `L38174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38174) · [Before (L38309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38309)

```diff
-         return pI(RI, `invalid JSON: ${QI.message}`)
+         return Ss(ds, `invalid JSON: ${Bs.message}`)
```

#### 4470. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38314` → after: `L38179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38179) · [Before (L38314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38314)

```diff
-         return pI(RI, `could not be loaded: ${QI.message}`)
+         return Ss(ds, `could not be loaded: ${Bs.message}`)
```

#### 4471. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38322` → after: `L38187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38187) · [Before (L38322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38322)

```diff
-           severity: WI.b.Error,
+           severity: fs.e.Error,
```

#### 4472. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38333` → after: `L38198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38198) · [Before (L38333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38333)

```diff
-         if (!(0, JI.g)(II)) return pI(this.source, "the file is not a JSON object");
+         if (!(0, Ls.l)(ss)) return Ss(this.source, "the file is not a JSON object");
```

#### 4473. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38335` → after: `L38200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38200) · [Before (L38335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38335)

```diff
-         if ("string" !== typeof RI || !XI.includes(RI)) return pI(this.source, `unsupported format_version ${JSON.stringify(RI)}; expected one of ${XI.join(", ")}`);
+         if ("string" !== typeof ds || !Fs.includes(ds)) return Ss(this.source, `unsupported format_version ${JSON.stringify(ds)}; expected one of ${Fs.join(", ")}`);
```

#### 4474. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38337` → after: `L38202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38202) · [Before (L38337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38337)

```diff
-         if (!(0, JI.g)(sI)) return pI(this.source, 'missing "animations" object');
+         if (!(0, Ls.l)(xs)) return Ss(this.source, 'missing "animations" object');
```

#### 4475. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38339` → after: `L38204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38204) · [Before (L38339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38339)

```diff
-         if (QI.length > 128) return pI(this.source, `${QI.length} animations, over the 128 limit`);
+         if (Bs.length > 128) return Ss(this.source, `${Bs.length} animations, over the 128 limit`);
```

#### 4476. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38344-L38345` → after: `L38209-L38210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38209-L38210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38209-L38210) · [Before (L38344-L38345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38344-L38345)

```diff
-           if (!(eI instanceof JI.c)) throw eI;
-           this.cA(WI.b.Error, `${gI}: ${eI.message}`)
+           if (!(Ys instanceof Ls.e)) throw Ys;
+           this.iE(fs.e.Error, `${Xs}: ${Ys.message}`)
```

#### 4477. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38348` → after: `L38213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38213) · [Before (L38348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38348)

```diff
-           severity: WI.b.Warning,
+           severity: fs.e.Warning,
```

#### 4478. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38358-L38359` → after: `L38223-L38224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38223-L38224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38223-L38224) · [Before (L38358-L38359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38358-L38359)

```diff
-         if (0 === II.length || II.length > kI) throw new JI.c("animation names must be 1-128 characters");
-         if (!(0, JI.g)(RI)) throw new JI.c("is not an object");
+         if (0 === ss.length || ss.length > ps) throw new Ls.e("animation names must be 1-128 characters");
+         if (!(0, Ls.l)(ds)) throw new Ls.e("is not an object");
```

#### 4479. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38363-L38365` → after: `L38228-L38230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38228-L38230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38228-L38230) · [Before (L38363-L38365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38363-L38365)

```diff
-         gI.length > 0 && this.cA(WI.b.Warning, `${II}: ${gI.join(", ")} not supported and ignored`), MI.length > 0 && this.cA(WI.b.Warning, `${II}: unknown keys ignored: ${MI.slice(0,5).join(", ")}${MI.length>5?", ...":""}`);
-         const OI = null !== (sI = RI.bones) && void 0 !== sI ? sI : {};
-         if (!(0, JI.g)(OI)) throw new JI.c('"bones" is not an object');
+         Xs.length > 0 && this.iE(fs.e.Warning, `${ss}: ${Xs.join(", ")} not supported and ignored`), rs.length > 0 && this.iE(fs.e.Warning, `${ss}: unknown keys ignored: ${rs.slice(0,5).join(", ")}${rs.length>5?", ...":""}`);
+         const Es = null !== (xs = ds.bones) && void 0 !== xs ? xs : {};
+         if (!(0, Ls.l)(Es)) throw new Ls.e('"bones" is not an object');
```

#### 4480. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38367` → after: `L38232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38232) · [Before (L38367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38367)

```diff
-         if (lI.length > 128) throw new JI.c(`${lI.length} bones, over the 128 limit`);
+         if (qs.length > 128) throw new Ls.e(`${qs.length} bones, over the 128 limit`);
```

#### 4481. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38373-L38374` → after: `L38238-L38239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38238-L38239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38238-L38239) · [Before (L38373-L38374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38373-L38374)

```diff
-           if (0 === WI.length || WI.length > kI) throw new JI.c("bone names must be 1-128 characters");
-           if (cI.has(II)) throw new JI.c(`bone "${WI}" appears twice (bone names are case-insensitive)`);
+           if (0 === fs.length || fs.length > ps) throw new Ls.e("bone names must be 1-128 characters");
+           if (Ks.has(ss)) throw new Ls.e(`bone "${fs}" appears twice (bone names are case-insensitive)`);
```

#### 4482. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38385` → after: `L38250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38250) · [Before (L38385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38385)

```diff
-           if ("number" !== typeof XI || !Number.isFinite(XI) || XI < 0 || XI > JI.d) throw new JI.c(`animation_length must be a number from 0 to ${JI.d}`);
+           if ("number" !== typeof Fs || !Number.isFinite(Fs) || Fs < 0 || Fs > Ls.i) throw new Ls.e(`animation_length must be a number from 0 to ${Ls.i}`);
```

#### 4483. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38389` → after: `L38254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38254) · [Before (L38389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38389)

```diff
-         if ("boolean" !== typeof EI) throw new JI.c("override_previous_animation must be true or false");
+         if ("boolean" !== typeof Os) throw new Ls.e("override_previous_animation must be true or false");
```

#### 4484. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38405-L38406` → after: `L38270-L38271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38270-L38271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38270-L38271) · [Before (L38405-L38406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38405-L38406)

```diff
-           pI = (0, zI.o)(HI);
-         if (pI > zI.h) throw new JI.c(`costs ${pI} to play each frame, over the ${zI.h} limit: animate fewer bones or simplify its Molang`);
+           Ss = (0, ws.n)(Rs);
+         if (Ss > ws.h) throw new Ls.e(`costs ${Ss} to play each frame, over the ${ws.h} limit: animate fewer bones or simplify its Molang`);
```

#### 4485. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38410` → after: `L38275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38275) · [Before (L38410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38410)

```diff
-         if (!(0, JI.g)(RI)) throw new JI.c(`bone "${II}" is not an object`);
+         if (!(0, Ls.l)(ds)) throw new Ls.e(`bone "${ss}" is not an object`);
```

#### 4486. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38412-L38414` → after: `L38277-L38279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38277-L38279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38277-L38279) · [Before (L38412-L38414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38412-L38414)

```diff
-           [WI.d.Rotation]: null,
-           [WI.d.Position]: null,
-           [WI.d.Scale]: null
+           [fs.i.Rotation]: null,
+           [fs.i.Position]: null,
+           [fs.i.Scale]: null
```

#### 4487. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38418-L38419` → after: `L38283-L38284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38283-L38284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38283-L38284) · [Before (L38418-L38419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38418-L38419)

```diff
-           if (void 0 === QI) throw new JI.c(`bone "${II}": "${WI}" is not supported (only rotation, position and scale)`);
-           sI[QI] = this.compileChannel(RI[WI], QI, `${II}.${WI}`)
+           if (void 0 === Bs) throw new Ls.e(`bone "${ss}": "${fs}" is not supported (only rotation, position and scale)`);
+           xs[Bs] = this.compileChannel(ds[fs], Bs, `${ss}.${fs}`)
```

#### 4488. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38423-L38425` → after: `L38288-L38290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38288-L38290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38288-L38290) · [Before (L38423-L38425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38423-L38425)

```diff
-           rotation: sI[WI.d.Rotation],
-           position: sI[WI.d.Position],
-           scale: sI[WI.d.Scale]
+           rotation: xs[fs.i.Rotation],
+           position: xs[fs.i.Position],
+           scale: xs[fs.i.Scale]
```

#### 4489. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38432` → after: `L38297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38297) · [Before (L38432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38432)

```diff
-           dataPoints: (0, JI.h)(II, RI, sI),
+           dataPoints: (0, Ls.o)(ss, ds, xs),
```

#### 4490. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38436` → after: `L38301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38301) · [Before (L38436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38436)

```diff
-         else if ((0, JI.g)(II) && II.post) QI.push({
+         else if ((0, Ls.l)(ss) && ss.post) Bs.push({
```

#### 4491. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38438-L38439` → after: `L38303-L38304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38303-L38304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38303-L38304) · [Before (L38438-L38439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38438-L38439)

```diff
-           dataPoints: (0, JI.h)(II, RI, sI),
-           catmullRom: (0, JI.m)(II, sI),
+           dataPoints: (0, Ls.o)(ss, ds, xs),
+           catmullRom: (0, Ls.u)(ss, xs),
```

#### 4492. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38443` → after: `L38308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38308) · [Before (L38443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38443)

```diff
-           if (!(0, JI.g)(II)) throw new JI.c(`${sI} must be a value, an array or a map of keyframes`);
+           if (!(0, Ls.l)(ss)) throw new Ls.e(`${xs} must be a value, an array or a map of keyframes`);
```

#### 4493. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38446` → after: `L38311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38311) · [Before (L38446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38446)

```diff
-             if (WI.length > 2048) throw new JI.c(`${sI} has ${WI.length} keyframes, over the 2048 limit`);
+             if (fs.length > 2048) throw new Ls.e(`${xs} has ${fs.length} keyframes, over the 2048 limit`);
```

#### 4494. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38449` → after: `L38314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38314) · [Before (L38449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38449)

```diff
-                 eI = `${sI}@${TI}`;
+                 Ys = `${xs}@${Gs}`;
```

#### 4495. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38451-L38453` → after: `L38316-L38318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38316-L38318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38316-L38318) · [Before (L38451-L38453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38451-L38453)

```diff
-                 time: (0, JI.i)(TI, sI),
-                 dataPoints: (0, JI.h)(WI, RI, eI),
-                 catmullRom: !!(0, JI.g)(WI) && (0, JI.m)(WI, eI),
+                 time: (0, Ls.q)(Gs, xs),
+                 dataPoints: (0, Ls.o)(fs, ds, Ys),
+                 catmullRom: !!(0, Ls.l)(fs) && (0, Ls.u)(fs, Ys),
```

#### 4496. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38459-L38460` → after: `L38324-L38325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38324-L38325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38324-L38325) · [Before (L38459-L38460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38459-L38460)

```diff
-         if (0 === QI.length) throw new JI.c(`${sI} has no keyframes`);
-         if (this.keyframeCount += QI.length, this.keyframeCount > 2e4) throw new JI.c("the file has over 20000 keyframes");
+         if (0 === Bs.length) throw new Ls.e(`${xs} has no keyframes`);
+         if (this.keyframeCount += Bs.length, this.keyframeCount > 2e4) throw new Ls.e("the file has over 20000 keyframes");
```

#### 4497. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38463-L38464` → after: `L38328-L38329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38328-L38329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38328-L38329) · [Before (L38463-L38464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38463-L38464)

```diff
-           if (QI[TI].time - QI[TI - 1].time < WI.j) throw new JI.c(`${sI} has two keyframes at ${QI[TI].time}s`);
-         return (0, JI.e)(QI), {
+           if (Bs[Gs].time - Bs[Gs - 1].time < fs.n) throw new Ls.e(`${xs} has two keyframes at ${Bs[Gs].time}s`);
+         return (0, Ls.j)(Bs), {
```

#### 4498. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38490` → after: `L38355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38355) · [Before (L38490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38490)

```diff
-         return null !== (sI = WI.constant) && void 0 !== sI ? sI : WI
+         return null !== (xs = fs.constant) && void 0 !== xs ? xs : fs
```

#### 4499. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38493-L38497` → after: `L38358-L38362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38358-L38362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38358-L38362) · [Before (L38493-L38497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38493-L38497)

```diff
-         if ("number" === typeof II) return (0, qI.i)(KI(II, RI));
-         if ("string" !== typeof II) throw new JI.c(`${RI}: expected a number or a Molang string`);
-         if (this.molangChars += II.length, this.molangChars > 65536) throw new JI.c("the file has over 65536 characters of Molang");
-         if (!this.variables.reserve(II)) throw new JI.c(`${RI}: the pack reads too many different variables`);
-         const sI = (0, qI.g)(II, {
+         if ("number" === typeof ss) return (0, Vs.h)(Ws(ss, ds));
+         if ("string" !== typeof ss) throw new Ls.e(`${ds}: expected a number or a Molang string`);
+         if (this.molangChars += ss.length, this.molangChars > 65536) throw new Ls.e("the file has over 65536 characters of Molang");
+         if (!this.variables.reserve(ss)) throw new Ls.e(`${ds}: the pack reads too many different variables`);
+         const xs = (0, Vs.e)(ss, {
```

#### 4500. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38500-L38501` → after: `L38365-L38366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38365-L38366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38365-L38366) · [Before (L38500-L38501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38500-L38501)

```diff
-         if (!sI.ok) throw new JI.c(`${RI}: ${sI.error}`);
-         return null === sI.value.constant ? sI.value : (0, qI.i)(KI(sI.value.constant, RI))
+         if (!xs.ok) throw new Ls.e(`${ds}: ${xs.error}`);
+         return null === xs.value.constant ? xs.value : (0, Vs.h)(Ws(xs.value.constant, ds))
```

#### 4501. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38506` → after: `L38371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38371) · [Before (L38506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38506)

```diff
-         if (null === sI || sI < 0 || sI > JI.d) throw new JI.c(`${RI} must be a constant number of seconds from 0 to ${JI.d}`);
+         if (null === xs || xs < 0 || xs > Ls.i) throw new Ls.e(`${ds} must be a constant number of seconds from 0 to ${Ls.i}`);
```

#### 4502. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38519` → after: `L38384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38384) · [Before (L38519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38519)

```diff
-       if (!Number.isFinite(II) || Math.abs(II) > EI) throw new JI.c(`${RI}: ${II} is not a finite number within \xb11000000`);
+       if (!Number.isFinite(ss) || Math.abs(ss) > Os) throw new Ls.e(`${ds}: ${ss} is not a finite number within \xb11000000`);
```

#### 4503. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38524-L38527` → after: `L38389-L38392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38389-L38392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38389-L38392) · [Before (L38524-L38527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38524-L38527)

```diff
-       if (void 0 === II || !1 === II) return WI.f.Once;
-       if (!0 === II) return WI.f.Loop;
-       if ("hold_on_last_frame" === II) return WI.f.Hold;
-       throw new JI.c(`loop ${JSON.stringify(II)} is not supported (true, false or "hold_on_last_frame")`)
+       if (void 0 === ss || !1 === ss) return fs.l.Once;
+       if (!0 === ss) return fs.l.Loop;
+       if ("hold_on_last_frame" === ss) return fs.l.Hold;
+       throw new Ls.e(`loop ${JSON.stringify(ss)} is not supported (true, false or "hold_on_last_frame")`)
```

#### 4504. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38541` → after: `L38406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38406) · [Before (L38541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38541)

```diff
-                 severity: WI.b.Error,
+                 severity: fs.e.Error,
```

#### 4505. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38543` → after: `L38408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38408) · [Before (L38543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38543)

```diff
-                 message: `${QI.id} is already defined by another file; the first definition is kept`
+                 message: `${Bs.id} is already defined by another file; the first definition is kept`
```

#### 4506. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38555` → after: `L38420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38420) · [Before (L38555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38555)

```diff
-         return null !== (RI = null !== (sI = this.byId.get(II)) && void 0 !== sI ? sI : this.byShortName.get(II)) && void 0 !== RI ? RI : null
+         return null !== (ds = null !== (xs = this.byId.get(ss)) && void 0 !== xs ? xs : this.byShortName.get(ss)) && void 0 !== ds ? ds : null
```

#### 4507. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38578` → after: `L38443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38443) · [Before (L38578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38578)

```diff
-   40755: (II, RI, sI) => {
+   40804: (ss, ds, xs) => {
```

#### 4508. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38580-L38582` → after: `L38445-L38447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38445-L38447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38445-L38447) · [Before (L38580-L38582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38580-L38582)

```diff
-       b: () => lI,
-       e: () => TI,
-       f: () => eI
+       c: () => qs,
+       f: () => Gs,
+       h: () => Ys
```

#### 4509. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38584` → after: `L38449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38449) · [Before (L38584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38584)

```diff
-     var WI = sI(40718);
+     var fs = xs(40772);
```

#### 4510. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38593` → after: `L38458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38458) · [Before (L38593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38593)

```diff
-         case WI.f.Once:
+         case fs.l.Once:
```

#### 4511. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38595` → after: `L38460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38460) · [Before (L38595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38595)

```diff
-         case WI.f.Hold:
+         case fs.l.Hold:
```

#### 4512. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38597` → after: `L38462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38462) · [Before (L38597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38597)

```diff
-         case WI.f.Loop: {
+         case fs.l.Loop: {
```

#### 4513. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38620` → after: `L38485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38485) · [Before (L38620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38620)

```diff
-       if (null !== cI && Math.abs(cI.time - RI) < WI.j ? JI = cI : null !== zI && Math.abs(zI.time - RI) < WI.j ? JI = zI : null === cI || !cI.step && null !== zI ? null !== zI && null === cI && (JI = zI) : JI = cI, null !== JI) return void OI(JI, RI, QI, TI);
+       if (null !== Ks && Math.abs(Ks.time - ds) < fs.n ? Ls = Ks : null !== ws && Math.abs(ws.time - ds) < fs.n ? Ls = ws : null === Ks || !Ks.step && null !== ws ? null !== ws && null === Ks && (Ls = ws) : Ls = Ks, null !== Ls) return void Es(Ls, ds, Bs, Gs);
```

#### 4514. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38644` → after: `L38509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38509) · [Before (L38644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38644)

```diff
-           eI = II[0 === QI ? QI : QI - 1],
+           Ys = ss[0 === Bs ? Bs : Bs - 1],
```

#### 4515. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38658` → after: `L38523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38523) · [Before (L38658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38658)

```diff
-       }(II.time > RI || Math.abs(II.time - RI) < WI.j ? II.pre : II.post, sI, QI)
+       }(ss.time > ds || Math.abs(ss.time - ds) < fs.n ? ss.pre : ss.post, xs, Bs)
```

#### 4516. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38662` → after: `L38527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38527) · [Before (L38662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38662)

```diff
-       return "number" === typeof II ? II : II.evaluate(RI)
+       return "number" === typeof ss ? ss : ss.evaluate(ds)
```

#### 4517. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38665` → after: `L38530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38530) · [Before (L38665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38665)

```diff
-   40718: (II, RI, sI) => {
+   40772: (ss, ds, xs) => {
```

#### 4518. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38667-L38670` → after: `L38532-L38535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38532-L38535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38532-L38535) · [Before (L38667-L38670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38667-L38670)

```diff
-       b: () => eI,
-       d: () => QI,
-       f: () => TI,
-       j: () => WI
+       e: () => Ys,
+       i: () => Bs,
+       l: () => Gs,
+       n: () => fs
```

#### 4519. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38683` → after: `L38548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38548) · [Before (L38683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38683)

```diff
-   40735: (II, RI, sI) => {
+   40787: (ss, ds, xs) => {
```

#### 4520. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38685` → after: `L38550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38550) · [Before (L38685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38685)

```diff
-       d: () => QI,
+       e: () => Bs,
```

#### 4521. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38688` → after: `L38553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38553) · [Before (L38688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38688)

```diff
-       o: () => AI
+       n: () => Ns
```

#### 4522. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38703` → after: `L38568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38568) · [Before (L38703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38703)

```diff
-         RI = JI(II.blendWeight) + (null !== (sI = null === (WI = II.animTimeUpdate) || void 0 === WI ? void 0 : WI.cost) && void 0 !== sI ? sI : 0);
+         ds = Ls(ss.blendWeight) + (null !== (xs = null === (fs = ss.animTimeUpdate) || void 0 === fs ? void 0 : fs.cost) && void 0 !== xs ? xs : 0);
```

#### 4523. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38717` → after: `L38582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38582) · [Before (L38717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38717)

```diff
-       return sI && WI > 1 ? eI + QI + (WI >= 3 ? MI : WI) * RI : TI + QI + Math.min(gI, WI) * RI
+       return xs && fs > 1 ? Ys + Bs + (fs >= 3 ? rs : fs) * ds : Gs + Bs + Math.min(Xs, fs) * ds
```

#### 4524. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38748` → after: `L38613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38613) · [Before (L38748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38748)

```diff
-   40743: (II, RI, sI) => {
+   40795: (ss, ds, xs) => {
```

#### 4525. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38750` → after: `L38615-L38616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38615-L38616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38615-L38616) · [Before (L38750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38750)

```diff
-       e: () => eI,
+       c: () => Ys,
+       f: () => Gs,
```

#### 4526. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38752-L38754` → after: `L38618-L38619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38618-L38619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38618-L38619) · [Before (L38752-L38754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38752-L38754)

```diff
-       k: () => QI,
-       l: () => OI,
-       n: () => MI
+       h: () => Es,
+       j: () => rs
```

#### 4527. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38756` → after: `L38621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38621) · [Before (L38756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38756)

```diff
-     var WI = sI(40724);
+     var fs = xs(40779);
```

#### 4528. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38787` → after: `L38652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38652) · [Before (L38787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38787)

```diff
-   40281: (II, RI, sI) => {
+   40323: (ss, ds, xs) => {
```

#### 4529. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38789-L38794` → after: `L38654-L38659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38654-L38659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38654-L38659) · [Before (L38789-L38794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38789-L38794)

```diff
-       c: () => WI,
-       f: () => OI,
-       j: () => lI,
-       l: () => eI,
-       o: () => TI,
-       p: () => AI
+       e: () => fs,
+       g: () => Es,
+       i: () => qs,
+       m: () => Ys,
+       q: () => Gs,
+       t: () => Ns
```

#### 4530. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38848` → after: `L38713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38713) · [Before (L38848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38848)

```diff
-   40699: (II, RI, sI) => {
+   40757: (ss, ds, xs) => {
```

#### 4531. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38850-L38852` → after: `L38715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38715) · [Before (L38850-L38852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38850-L38852)

```diff
-       b: () => FI,
-       c: () => CI,
-       d: () => VI,
+       e: () => Cs,
```

#### 4532. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38854-L38855` → after: `L38717-L38719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38717-L38719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38717-L38719) · [Before (L38854-L38855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38854-L38855)

```diff
-       l: () => NI,
-       o: () => oI,
+       l: () => as,
+       m: () => zs,
+       n: () => Ms,
```

#### 4533. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38857` → after: `L38721-L38722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38721-L38722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38721-L38722) · [Before (L38857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38857)

```diff
-       s: () => uI
+       s: () => Qs,
+       u: () => ns
```

#### 4534. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38860-L38863` → after: `L38725-L38728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38725-L38728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38725-L38728) · [Before (L38860-L38863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38860-L38863)

```diff
-       QI = sI(727),
-       TI = sI(40196),
-       eI = sI(40707),
-       gI = sI(40715);
+       Bs = xs(726),
+       Gs = xs(40206),
+       Ys = xs(40764),
+       Xs = xs(40769);
```

#### 4535. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38878-L38880` → after: `L38743-L38745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38743-L38745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38743-L38745) · [Before (L38878-L38880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38878-L38880)

```diff
-       if (void 0 === II || "add" === II) return eI.l.Add;
-       if ("override" === II) return eI.l.Override;
-       throw new MI(`${RI} must be "add" or "override"`)
+       if (void 0 === ss || "add" === ss) return Ys.e.Add;
+       if ("override" === ss) return Ys.e.Override;
+       throw new rs(`${ds} must be "add" or "override"`)
```

#### 4536. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38885` → after: `L38750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38750) · [Before (L38885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38885)

```diff
-       if (!Array.isArray(II) || 0 === II.length || II.length > 128) throw new MI(`${RI} must list 1-128 bone names`);
+       if (!Array.isArray(ss) || 0 === ss.length || ss.length > 128) throw new rs(`${ds} must list 1-128 bone names`);
```

#### 4537. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38887` → after: `L38752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38752) · [Before (L38887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38887)

```diff
-         if ("string" !== typeof sI || 0 === sI.length || sI.length > 128) throw new MI(`${RI} must list bone names`);
+         if ("string" !== typeof xs || 0 === xs.length || xs.length > 128) throw new rs(`${ds} must list bone names`);
```

#### 4538. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38893` → after: `L38758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38758) · [Before (L38893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38893)

```diff
-       if ("number" !== typeof II || !Number.isFinite(II) || II < sI || II > WI) throw new MI(`${QI} must be a number from ${sI} to ${WI}`);
+       if ("number" !== typeof ss || !Number.isFinite(ss) || ss < xs || ss > fs) throw new rs(`${Bs} must be a number from ${xs} to ${fs}`);
```

#### 4539. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38898` → after: `L38763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38763) · [Before (L38898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38898)

```diff
-       if (!(0, gI.g)(II)) throw new MI(`${RI} must be an object`);
+       if (!(0, Xs.l)(ss)) throw new rs(`${ds} must be an object`);
```

#### 4540. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38904` → after: `L38769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38769) · [Before (L38904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38904)

```diff
-         if (!RI.includes(WI)) throw new MI(`${sI}: unknown key "${WI}"`)
+         if (!ds.includes(fs)) throw new rs(`${xs}: unknown key "${fs}"`)
```

#### 4541. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38906-L38909` → after: `L38771-L38774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38771-L38774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38771-L38774) · [Before (L38906-L38909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38906-L38909)

```diff
-     var XI = sI(40733),
-       wI = sI(40735),
-       EI = sI(40718),
-       kI = sI(40743);
+     var Fs = xs(40781),
+       is = xs(40787),
+       Os = xs(40772),
+       ps = xs(40795);
```

#### 4542. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38919` → after: `L38784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38784) · [Before (L38919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38919)

```diff
-           severity: EI.b.Error,
+           severity: Os.e.Error,
```

#### 4543. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38924` → after: `L38789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38789) · [Before (L38924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38924)

```diff
-       if (II.length > bI) return WI(`file is ${II.length} characters, over the ${bI} limit`);
+       if (ss.length > us) return fs(`file is ${ss.length} characters, over the ${us} limit`);
```

#### 4544. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38929` → after: `L38794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38794) · [Before (L38929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38929)

```diff
-         return WI(`invalid JSON: ${TI.message}`)
+         return fs(`invalid JSON: ${Gs.message}`)
```

#### 4545. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38946` → after: `L38811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38811) · [Before (L38946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38946)

```diff
-         return (0, gI.g)(RI) && "string" === typeof RI.target ? RI.target : null
+         return (0, Xs.l)(ds) && "string" === typeof ds.target ? ds.target : null
```

#### 4546. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38954` → after: `L38819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38819) · [Before (L38954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38954)

```diff
-         for (const [sI, WI] of kI.g) this.inputIndexByName.set(sI, WI)
+         for (const [xs, fs] of ps.f) this.inputIndexByName.set(xs, fs)
```

#### 4547. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38958` → after: `L38823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38823) · [Before (L38958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38958)

```diff
-         if (qI(RI, ["format_version", "target", "inputs", "variables", "layers", "actions"], "the file"), RI.format_version !== eI.e) throw new MI(`format_version must be "${eI.e}"`);
+         if (Vs(ds, ["format_version", "target", "inputs", "variables", "layers", "actions"], "the file"), ds.format_version !== Ys.b) throw new rs(`format_version must be "${Ys.b}"`);
```

#### 4548. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38970-L38971` → after: `L38835-L38836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38835-L38836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38835-L38836) · [Before (L38970-L38971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38970-L38971)

```diff
-             const sI = this.compileLayer(II, `layers[${RI}]`);
-             if (OI.has(sI.name)) throw new MI(`two layers are named "${sI.name}"`);
+             const xs = this.compileLayer(ss, `layers[${ds}]`);
+             if (Es.has(xs.name)) throw new rs(`two layers are named "${xs.name}"`);
```

#### 4549. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38985` → after: `L38850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38850) · [Before (L38985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38985)

```diff
-         if (cI > wI.d) throw new MI(`its layers cost ${cI} to play each frame, over the ${wI.d} limit: use fewer layers or lighter clips`);
+         if (Ks > is.e) throw new rs(`its layers cost ${Ks} to play each frame, over the ${is.e} limit: use fewer layers or lighter clips`);
```

#### 4550. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38993-L38994` → after: `L38858-L38859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38858-L38859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38858-L38859) · [Before (L38993-L38994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38993-L38994)

```diff
-           const WI = `inputs.${II}`;
-           if (!HI.test(II) || this.inputIndexByName.has(II)) throw new MI(`${WI}: input names must be identifiers distinct from the engine inputs`);
+           const fs = `inputs.${ss}`;
+           if (!Rs.test(ss) || this.inputIndexByName.has(ss)) throw new rs(`${fs}: input names must be identifiers distinct from the engine inputs`);
```

#### 4551. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L38997` → after: `L38862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38862) · [Before (L38997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L38997)

```diff
-           const TI = zI(QI.rise, 0, 0, 1e3, `${WI}.rise`),
+           const Gs = ws(Bs.rise, 0, 0, 1e3, `${fs}.rise`),
```

#### 4552. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39000-L39005` → after: `L38865-L38870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38865-L38870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38865-L38870) · [Before (L39000-L39005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39000-L39005)

```diff
-               from: this.engineInput(QI.from, `${WI}.from`),
-               gate: void 0 === QI.gate ? -1 : this.engineInput(QI.gate, `${WI}.gate`),
-               scale: zI(QI.scale, 1, -1e6, xI, `${WI}.scale`),
-               offset: zI(QI.offset, 0, -1e6, xI, `${WI}.offset`),
-               min: zI(QI.min, -1e6, -1e6, xI, `${WI}.min`),
-               max: zI(QI.max, xI, -1e6, xI, `${WI}.max`),
+               from: this.engineInput(Bs.from, `${fs}.from`),
+               gate: void 0 === Bs.gate ? -1 : this.engineInput(Bs.gate, `${fs}.gate`),
+               scale: ws(Bs.scale, 1, -1e6, gs, `${fs}.scale`),
+               offset: ws(Bs.offset, 0, -1e6, gs, `${fs}.offset`),
+               min: ws(Bs.min, -1e6, -1e6, gs, `${fs}.min`),
+               max: ws(Bs.max, gs, -1e6, gs, `${fs}.max`),
```

#### 4553. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39007` → after: `L38872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38872) · [Before (L39007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39007)

```diff
-               fall: zI(QI.fall, TI, 0, 1e3, `${WI}.fall`)
+               fall: ws(Bs.fall, Gs, 0, 1e3, `${fs}.fall`)
```

#### 4554. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39009-L39010` → after: `L38874-L38875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38874-L38875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38874-L38875) · [Before (L39009-L39010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39009-L39010)

```diff
-           if (eI.min > eI.max) throw new MI(`${WI}: min is above max`);
-           return this.inputIndexByName.set(II, kI.k.Count + sI), eI
+           if (Ys.min > Ys.max) throw new rs(`${fs}: min is above max`);
+           return this.inputIndexByName.set(ss, ps.g.Count + xs), Ys
```

#### 4555. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39021` → after: `L38886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38886) · [Before (L39021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39021)

```diff
-           if (!HI.test(eI)) throw new MI(`variables.${eI}: variable names must be identifiers`);
+           if (!Rs.test(Ys)) throw new rs(`variables.${Ys}: variable names must be identifiers`);
```

#### 4556. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39023` → after: `L38888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38888) · [Before (L39023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39023)

```diff
-           if (TI.has(II)) throw new MI(`variables.${eI}: another variable has this name in a different case`);
+           if (Gs.has(ss)) throw new rs(`variables.${Ys}: another variable has this name in a different case`);
```

#### 4557. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39029` → after: `L38894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38894) · [Before (L39029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39029)

```diff
-               value: zI(sI, 0, -1e6, xI, `variables.${eI}`)
+               value: ws(xs, 0, -1e6, gs, `variables.${Ys}`)
```

#### 4558. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39034` → after: `L38899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38899) · [Before (L39034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39034)

```diff
-           if (void 0 === gI) throw new MI(`variables.${eI} must be a number or name an engine input or one of the binding's inputs`);
+           if (void 0 === Xs) throw new rs(`variables.${Ys} must be a number or name an engine input or one of the binding's inputs`);
```

#### 4559. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39049-L39050` → after: `L38914-L38915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38914-L38915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38914-L38915) · [Before (L39049-L39050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39049-L39050)

```diff
-         if ("string" !== typeof WI || !HI.test(WI)) throw new MI(`${RI}.name must be an identifier`);
-         RI = `layer "${WI}"`;
+         if ("string" !== typeof fs || !Rs.test(fs)) throw new rs(`${ds}.name must be an identifier`);
+         ds = `layer "${fs}"`;
```

#### 4560. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39055-L39056` → after: `L38920-L38921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38920-L38921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38920-L38921) · [Before (L39055-L39056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39055-L39056)

```diff
-           if (SI.some((II => void 0 !== sI[II]))) throw new MI(`${RI}: use either "states" or a single "clip"/"blend", not both`);
-           this.compileStates(JI(sI.states, `${RI}.states`), RI, QI), TI = null !== (gI = QI.get(eI.h)) && void 0 !== gI ? gI : null, QI.delete(eI.h)
+           if (es.some((ss => void 0 !== xs[ss]))) throw new rs(`${ds}: use either "states" or a single "clip"/"blend", not both`);
+           this.compileStates(Ls(xs.states, `${ds}.states`), ds, Bs), Gs = null !== (Xs = Bs.get(Ys.c)) && void 0 !== Xs ? Xs : null, Bs.delete(Ys.c)
```

#### 4561. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39063-L39066` → after: `L38928-L38931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38928-L38931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38928-L38931) · [Before (L39063-L39066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39063-L39066)

```diff
-           mode: AI(sI.mode, `${RI}.mode`),
-           bones: cI(sI.bones, `${RI}.bones`),
-           weight: void 0 === sI.weight ? OI(1) : this.valueSource(sI.weight, `${RI}.weight`),
-           transitionSeconds: zI(sI.transition, .2, 0, 10, `${RI}.transition`),
+           mode: Ns(xs.mode, `${ds}.mode`),
+           bones: Ks(xs.bones, `${ds}.bones`),
+           weight: void 0 === xs.weight ? Es(1) : this.valueSource(xs.weight, `${ds}.weight`),
+           transitionSeconds: ws(xs.transition, .2, 0, 10, `${ds}.transition`),
```

#### 4562. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39073` → after: `L38938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38938) · [Before (L39073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39073)

```diff
-         if (0 === WI.length || WI.length > 64) throw new MI(`${RI}.states must list 1-64 states`);
+         if (0 === fs.length || fs.length > 64) throw new rs(`${ds}.states must list 1-64 states`);
```

#### 4563. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39075` → after: `L38940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38940) · [Before (L39075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39075)

```diff
-           if (gI !== eI.h && !this.options.stateNames.has(gI)) throw new MI(`${RI}: "${gI}" is not a state of this target`);
+           if (Xs !== Ys.c && !this.options.stateNames.has(Xs)) throw new rs(`${ds}: "${Xs}" is not a state of this target`);
```

#### 4564. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39082-L39083` → after: `L38947-L38948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38947-L38948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38947-L38948) · [Before (L39082-L39083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39082-L39083)

```diff
-               if (!Object.prototype.hasOwnProperty.call(II, gI)) throw new MI(`${RI}: "${WI}" shares "${gI}", which the layer does not define`);
-               if (QI.has(WI)) throw new MI(`${RI}: "${WI}" shares itself through a cycle`);
+               if (!Object.prototype.hasOwnProperty.call(ss, Xs)) throw new rs(`${ds}: "${fs}" shares "${Xs}", which the layer does not define`);
+               if (Bs.has(fs)) throw new rs(`${ds}: "${fs}" shares itself through a cycle`);
```

#### 4565. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39088` → after: `L38953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38953) · [Before (L39088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39088)

```diff
-             const OI = this.compileState(gI, WI, `${RI} state "${WI}"`);
+             const Es = this.compileState(Xs, fs, `${ds} state "${fs}"`);
```

#### 4566. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39096-L39097` → after: `L38961-L38962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38961-L38962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38961-L38962) · [Before (L39096-L39097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39096-L39097)

```diff
-         const QI = void 0 === WI.rate ? OI(1) : this.valueSource(WI.rate, `${sI}.rate`);
-         if (QI.input < 0 && QI.constant < 0) throw new MI(`${sI}.rate must not be negative`);
+         const Bs = void 0 === fs.rate ? Es(1) : this.valueSource(fs.rate, `${xs}.rate`);
+         if (Bs.input < 0 && Bs.constant < 0) throw new rs(`${xs}.rate must not be negative`);
```

#### 4567. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39102` → after: `L38967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38967) · [Before (L39102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39102)

```diff
-             if (WI > 32 || Math.abs(sI - 1 / WI) > 5e-4) throw new MI(`${RI} must divide a cycle evenly into at most 32 parts (1, 0.5, 0.333, 0.25, ...)`);
+             if (fs > 32 || Math.abs(xs - 1 / fs) > 5e-4) throw new rs(`${ds} must divide a cycle evenly into at most 32 parts (1, 0.5, 0.333, 0.25, ...)`);
```

#### 4568. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39104` → after: `L38969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38969) · [Before (L39104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39104)

```diff
-           }(WI.rest, `${sI}.rest`),
+           }(fs.rest, `${xs}.rest`),
```

#### 4569. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39106` → after: `L38971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38971) · [Before (L39106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39106)

```diff
-             if (TI > 0 && !II.some((II => II.strideBlocks > 0))) throw new MI(`${sI}.rest needs a clip with a stride, as only a gait comes to rest`);
+             if (Gs > 0 && !ss.some((ss => ss.strideBlocks > 0))) throw new rs(`${xs}.rest needs a clip with a stride, as only a gait comes to rest`);
```

#### 4570. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39110` → after: `L38975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38975) · [Before (L39110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39110)

```diff
-           if (void 0 !== WI.blend) throw new MI(`${sI}: use either "clip" or "blend"`);
+           if (void 0 !== fs.blend) throw new rs(`${xs}: use either "clip" or "blend"`);
```

#### 4571. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39114` → after: `L38979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38979) · [Before (L39114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39114)

```diff
-               clip: this.clip(WI.clip, `${sI}.clip`),
+               clip: this.clip(fs.clip, `${xs}.clip`),
```

#### 4572. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39116` → after: `L38981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38981) · [Before (L39116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39116)

```diff
-               strideBlocks: lI(WI.stride, `${sI}.stride`)
+               strideBlocks: qs(fs.stride, `${xs}.stride`)
```

#### 4573. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39123-L39126` → after: `L38988-L38991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38988-L38991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38988-L38991) · [Before (L39123-L39126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39123-L39126)

```diff
-         if (void 0 !== WI.stride) throw new MI(`${sI}: give each blend clip its own stride`);
-         if (void 0 === WI.blend) throw new MI(`${sI}: needs a "clip" or a "blend"`);
-         const gI = JI(WI.blend, `${sI}.blend`);
-         qI(gI, ["input", "clips"], `${sI}.blend`);
+         if (void 0 !== fs.stride) throw new rs(`${xs}: give each blend clip its own stride`);
+         if (void 0 === fs.blend) throw new rs(`${xs}: needs a "clip" or a "blend"`);
+         const Xs = Ls(fs.blend, `${xs}.blend`);
+         Vs(Xs, ["input", "clips"], `${xs}.blend`);
```

#### 4574. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39128-L39129` → after: `L38993-L38994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38993-L38994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38993-L38994) · [Before (L39128-L39129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39128-L39129)

```diff
-         if (!Array.isArray(AI) || 0 === AI.length || AI.length > 16) throw new MI(`${sI}.blend.clips must list 1-16 clips`);
-         const cI = AI.map(((II, RI) => this.compileBlendChild(II, `${sI}.blend.clips[${RI}]`)));
+         if (!Array.isArray(Ns) || 0 === Ns.length || Ns.length > 16) throw new rs(`${xs}.blend.clips must list 1-16 clips`);
+         const Ks = Ns.map(((ss, ds) => this.compileBlendChild(ss, `${xs}.blend.clips[${ds}]`)));
```

#### 4575. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39131` → after: `L38996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L38996) · [Before (L39131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39131)

```diff
-           if (cI[OI].at <= cI[OI - 1].at) throw new MI(`${sI}.blend.clips must be in increasing "at" order`);
+           if (Ks[Es].at <= Ks[Es - 1].at) throw new rs(`${xs}.blend.clips must be in increasing "at" order`);
```

#### 4576. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39135` → after: `L39000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39000) · [Before (L39135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39135)

```diff
-           blendInput: this.input(gI.input, `${sI}.blend.input`),
+           blendInput: this.input(Xs.input, `${xs}.blend.input`),
```

#### 4577. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39146-L39147` → after: `L39011-L39012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39011-L39012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39011-L39012) · [Before (L39146-L39147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39146-L39147)

```diff
-         if (Array.isArray(II) && (II.length < 2 || II.length > 3)) throw new MI(`${RI} must be [clip, at] or [clip, at, stride]`);
-         if (qI(sI, ["clip", "at", "stride"], RI), "number" !== typeof sI.at) throw new MI(`${RI}.at must be a number`);
+         if (Array.isArray(ss) && (ss.length < 2 || ss.length > 3)) throw new rs(`${ds} must be [clip, at] or [clip, at, stride]`);
+         if (Vs(xs, ["clip", "at", "stride"], ds), "number" !== typeof xs.at) throw new rs(`${ds}.at must be a number`);
```

#### 4578. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39149-L39151` → after: `L39014-L39016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39014-L39016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39014-L39016) · [Before (L39149-L39151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39149-L39151)

```diff
-           clip: this.clip(sI.clip, `${RI}.clip`),
-           at: zI(sI.at, 0, -1e6, xI, `${RI}.at`),
-           strideBlocks: lI(sI.stride, `${RI}.stride`)
+           clip: this.clip(xs.clip, `${ds}.clip`),
+           at: ws(xs.at, 0, -1e6, gs, `${ds}.at`),
+           strideBlocks: qs(xs.stride, `${ds}.stride`)
```

#### 4579. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39160-L39161` → after: `L39025-L39026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39025-L39026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39025-L39026) · [Before (L39160-L39161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39160-L39161)

```diff
-           const II = `actions.${QI}`;
-           if (!HI.test(QI)) throw new MI(`${II}: action names must be identifiers`);
+           const ss = `actions.${Bs}`;
+           if (!Rs.test(Bs)) throw new rs(`${ss}: action names must be identifiers`);
```

#### 4580. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39164-L39165` → after: `L39029-L39030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39029-L39030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39029-L39030) · [Before (L39164-L39165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39164-L39165)

```diff
-           const TI = this.clip(sI.clip, `${II}.clip`);
-           if (eI.o.has(QI) && TI.clip.loop !== EI.f.Once) throw new MI(`${II}: the game plays this action, so its clip must end (not loop or hold on its last frame)`);
+           const Gs = this.clip(xs.clip, `${ss}.clip`);
+           if (Ys.h.has(Bs) && Gs.clip.loop !== Os.l.Once) throw new rs(`${ss}: the game plays this action, so its clip must end (not loop or hold on its last frame)`);
```

#### 4581. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39169-L39172` → after: `L39034-L39037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39034-L39037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39034-L39037) · [Before (L39169-L39172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39169-L39172)

```diff
-             mode: void 0 === sI.mode ? eI.l.Override : AI(sI.mode, `${II}.mode`),
-             bones: cI(sI.bones, `${II}.bones`),
-             fadeInSeconds: zI(sI.fadeIn, .1, 0, 10, `${II}.fadeIn`),
-             fadeOutSeconds: zI(sI.fadeOut, .1, 0, 10, `${II}.fadeOut`)
+             mode: void 0 === xs.mode ? Ys.e.Override : Ns(xs.mode, `${ss}.mode`),
+             bones: Ks(xs.bones, `${ss}.bones`),
+             fadeInSeconds: ws(xs.fadeIn, .1, 0, 10, `${ss}.fadeIn`),
+             fadeOutSeconds: ws(xs.fadeOut, .1, 0, 10, `${ss}.fadeOut`)
```

#### 4582. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39178-L39181` → after: `L39043-L39046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39043-L39046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39043-L39046) · [Before (L39178-L39181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39178-L39181)

```diff
-         if ("string" !== typeof II || 0 === II.length) throw new MI(`${RI} must name a clip`);
-         const sI = (0, XI.j)(this.options.pools, II);
-         if ("ambiguous" === sI) throw new MI(`${RI}: several clips are called "${II}"; use the full animation name`);
-         if ("noClip" === sI) throw new MI(`${RI}: no clip named "${II}"`);
+         if ("string" !== typeof ss || 0 === ss.length) throw new rs(`${ds} must name a clip`);
+         const xs = (0, Fs.i)(this.options.pools, ss);
+         if ("ambiguous" === xs) throw new rs(`${ds}: several clips are called "${ss}"; use the full animation name`);
+         if ("noClip" === xs) throw new rs(`${ds}: no clip named "${ss}"`);
```

#### 4583. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39185-L39186` → after: `L39050-L39051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39050-L39051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39050-L39051) · [Before (L39185-L39186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39185-L39186)

```diff
-         const sI = "string" === typeof II ? kI.g.get(II) : void 0;
-         if (void 0 === sI) throw new MI(`${RI} must be one of ${[...kI.g.keys()].join(", ")}`);
+         const xs = "string" === typeof ss ? ps.f.get(ss) : void 0;
+         if (void 0 === xs) throw new rs(`${ds} must be one of ${[...ps.f.keys()].join(", ")}`);
```

#### 4584. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39191` → after: `L39056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39056) · [Before (L39191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39191)

```diff
-         if (void 0 === sI) throw new MI(`${RI} must name an engine input or one of the binding's inputs`);
+         if (void 0 === xs) throw new rs(`${ds} must name an engine input or one of the binding's inputs`);
```

#### 4585. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39205` → after: `L39070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39070) · [Before (L39205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39205)

```diff
-     var dI = sI(40750);
+     var Hs = xs(40800);
```

#### 4586. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39212` → after: `L39077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39077) · [Before (L39212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39212)

```diff
-       iI = new Set([...WI.h, ...QI.r, FI]),
+       As = new Set([...fs.m, ...Bs.p, Cs]),
```

#### 4587. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39214-L39217` → after: `L39079-L39082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39079-L39082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39079-L39082) · [Before (L39214-L39217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39214-L39217)

```diff
-       VI = "occupied",
-       DI = new Set([mI, VI]),
-       BI = new Set(TI.b),
-       tI = new Set([...WI.j.filter((II => !CI.has(II))), ...BI]),
+       as = "occupied",
+       ls = new Set([zs, as]),
+       os = new Set(Gs.d),
+       ms = new Set([...fs.n.filter((ss => !Zs.has(ss))), ...os]),
```

#### 4588. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39225` → after: `L39090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39090) · [Before (L39225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39225)

```diff
-       return YI(II) ? DI : iI
+       return Qs(ss) ? ls : As
```

#### 4589. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39231` → after: `L39096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39096) · [Before (L39231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39231)

```diff
-         WI = sI ? fI : tI,
+         fs = xs ? Is : ms,
```

#### 4590. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39235` → after: `L39100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39100) · [Before (L39235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39235)

```diff
-             severity: EI.b.Error,
+             severity: Os.e.Error,
```

#### 4591. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39243` → after: `L39108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39108) · [Before (L39243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39243)

```diff
-       if (!sI && (eI.length > jI || gI > nI)) return TI("animations", `${eI.length} files and ${gI} characters, over the ${jI} file or ${nI} character limit`), {
+       if (!xs && (Ys.length > vs || Xs > Us)) return Gs("animations", `${Ys.length} files and ${Xs} characters, over the ${vs} file or ${Us} character limit`), {
```

#### 4592. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39263` → after: `L39128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39128) · [Before (L39263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39263)

```diff
-           void 0 !== II && (lI.has(II) ? TI(qI, `${II} already has a clip file, ${lI.get(II).name}`) : lI.set(II, {
+           void 0 !== ss && (qs.has(ss) ? Gs(Vs, `${ss} already has a clip file, ${qs.get(ss).name}`) : qs.set(ss, {
```

#### 4593. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39269` → after: `L39134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39134) · [Before (L39269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39269)

```diff
-           null === II ? TI(qI, 'has no target: set "target" to the mob or vehicle it animates') : CI.has(II) && !sI ? TI(qI, `packs can't animate ${II}`) : WI.has(II) ? OI.has(II) ? TI(qI, `${II} already has a binding, in ${OI.get(II).name}`) : OI.set(II, {
+           null === ss ? Gs(Vs, 'has no target: set "target" to the mob or vehicle it animates') : Zs.has(ss) && !xs ? Gs(Vs, `packs can't animate ${ss}`) : fs.has(ss) ? Es.has(ss) ? Gs(Vs, `${ss} already has a binding, in ${Es.get(ss).name}`) : Es.set(ss, {
```

#### 4594. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39272` → after: `L39137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39137) · [Before (L39272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39272)

```diff
-           }) : TI(qI, `${II} isn't a mob or vehicle packs can animate`)
+           }) : Gs(Vs, `${ss} isn't a mob or vehicle packs can animate`)
```

#### 4595. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39326` → after: `L39191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39191) · [Before (L39326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39326)

```diff
-         diagnostics: [PI(QI.file, `${sI} has no built-in animation to play these clips: add a binding for it`)]
+         diagnostics: [Ds(Bs.file, `${xs} has no built-in animation to play these clips: add a binding for it`)]
```

#### 4596. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39328` → after: `L39193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39193) · [Before (L39328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39328)

```diff
-       const gI = pI(eI.text, `${QI.file} in the built-in ${sI} animation`, {
+       const Xs = Ss(Ys.text, `${Bs.file} in the built-in ${xs} animation`, {
```

#### 4597. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39333` → after: `L39198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39198) · [Before (L39333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39333)

```diff
-       const MI = [...(0, dI.e)(gI.binding)];
+       const rs = [...(0, Hs.f)(Xs.binding)];
```

#### 4598. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39348` → after: `L39213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39213) · [Before (L39348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39348)

```diff
-           diagnostics: [...gI.diagnostics, PI(QI.file, `none of its clips replaces one the ${sI} plays (${[...II].join(", ")}): they play only by name`)]
+           diagnostics: [...Xs.diagnostics, Ds(Bs.file, `none of its clips replaces one the ${xs} plays (${[...ss].join(", ")}): they play only by name`)]
```

#### 4599. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39356` → after: `L39221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39221) · [Before (L39356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39356)

```diff
-         severity: EI.b.Warning,
+         severity: Os.e.Warning,
```

#### 4600. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39362` → after: `L39227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39227) · [Before (L39362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39362)

```diff
-   40750: (II, RI, sI) => {
+   40800: (ss, ds, xs) => {
```

#### 4601. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39364-L39366` → after: `L39229-L39231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39229-L39231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39229-L39231) · [Before (L39364-L39366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39364-L39366)

```diff
-       b: () => QI,
-       e: () => eI,
-       f: () => TI
+       c: () => Bs,
+       f: () => Ys,
+       g: () => Gs
```

#### 4602. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39368` → after: `L39233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39233) · [Before (L39368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39368)

```diff
-     var WI = sI(40718);
+     var fs = xs(40772);
```

#### 4603. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39373` → after: `L39238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39238) · [Before (L39373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39373)

```diff
-           return this.mask(II.bones, `layer "${II.name}"`)
+           return this.mask(ss.bones, `layer "${ss.name}"`)
```

#### 4604. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39376` → after: `L39241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39241) · [Before (L39376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39376)

```diff
-         for (const WI of II.actions.values()) this.boneIndices(WI.clip.clip), sI.set(WI.name, this.mask(WI.bones, `action "${WI.name}"`));
+         for (const fs of ss.actions.values()) this.boneIndices(fs.clip.clip), xs.set(fs.name, this.mask(fs.bones, `action "${fs.name}"`));
```

#### 4605. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39391` → after: `L39256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39256) · [Before (L39391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39391)

```diff
-           this.animatesRig ||= II.bones.some((II => this.rig.namesBone(II.name))), sI.length > 0 && this.warn(`${II.id} animates bones ${this.rig.id} does not have: ${sI.map((II=>II.name)).join(", ")}`), this.boneIndicesByClip.set(II, RI)
+           this.animatesRig ||= ss.bones.some((ss => this.rig.namesBone(ss.name))), xs.length > 0 && this.warn(`${ss.id} animates bones ${this.rig.id} does not have: ${xs.map((ss=>ss.name)).join(", ")}`), this.boneIndicesByClip.set(ss, ds)
```

#### 4606. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39400` → after: `L39265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39265) · [Before (L39400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39400)

```diff
-           II < 0 ? (this.missing.add(WI), this.warn(`${RI} masks bone ${WI}, which ${this.rig.id} does not have`)) : sI[II] = 1
+           ss < 0 ? (this.missing.add(fs), this.warn(`${ds} masks bone ${fs}, which ${this.rig.id} does not have`)) : xs[ss] = 1
```

#### 4607. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39406` → after: `L39271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39271) · [Before (L39406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39406)

```diff
-           severity: WI.b.Warning,
+           severity: fs.e.Warning,
```

#### 4608. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39439` → after: `L39304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39304) · [Before (L39439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39439)

```diff
-         for (const II of null !== (RI = null === sI || void 0 === sI ? void 0 : sI.children) && void 0 !== RI ? RI : []) {
+         for (const ss of null !== (ds = null === xs || void 0 === xs ? void 0 : xs.children) && void 0 !== ds ? ds : []) {
```

#### 4609. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39445` → after: `L39310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39310) · [Before (L39445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39445)

```diff
-   40715: (II, RI, sI) => {
+   40769: (ss, ds, xs) => {
```

#### 4610. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39453` → after: `L39314-L39318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39314-L39318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39314-L39318) · [Before (L39453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39453)

```diff
-       m: () => wI
+       j: () => gs,
+       l: () => Rs,
+       o: () => Os,
+       q: () => Fs,
+       u: () => is
```

#### 4611. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39455-L39456` → after: `L39320-L39321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39320-L39321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39320-L39321) · [Before (L39455-L39456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39455-L39456)

```diff
-     var WI = sI(40718),
-       QI = sI(40724);
+     var fs = xs(40772),
+       Bs = xs(40779);
```

#### 4612. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39462` → after: `L39327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39327) · [Before (L39462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39462)

```diff
-       return "" === II || "0" === II || II.length > QI.b ? II : TI.test(II) ? (-parseFloat(II)).toString() : function(II, RI) {
+       return "" === ss || "0" === ss || ss.length > Bs.b ? ss : Gs.test(ss) ? (-parseFloat(ss)).toString() : function(ss, ds) {
```

#### 4613. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39483` → after: `L39348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39348) · [Before (L39483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39483)

```diff
-         if (-1 === WI) return II.includes("=") ? `${II};${RI("")}` : RI(II);
+         if (-1 === fs) return ss.includes("=") ? `${ss};${ds("")}` : ds(ss);
```

#### 4614. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39486` → after: `L39351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39351) · [Before (L39486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39486)

```diff
-         return TI.includes("=") ? `${II};${RI("")}` : `${QI};${RI(TI)}`
+         return Gs.includes("=") ? `${ss};${ds("")}` : `${Bs};${ds(Gs)}`
```

#### 4615. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39540` → after: `L39405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39405) · [Before (L39540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39540)

```diff
-       if (!(sI >= 0 && sI <= JI)) throw new zI(`${RI}: keyframe time "${II}" must be a number of seconds from 0 to ${JI}`);
+       if (!(xs >= 0 && xs <= Ls)) throw new ws(`${ds}: keyframe time "${ss}" must be a number of seconds from 0 to ${Ls}`);
```

#### 4616. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39548` → after: `L39413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39413) · [Before (L39548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39548)

```diff
-       throw new zI(`${RI}: lerp_mode ${JSON.stringify(sI)} is not supported (linear or catmullrom)`)
+       throw new ws(`${ds}: lerp_mode ${JSON.stringify(xs)} is not supported (linear or catmullrom)`)
```

#### 4617. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39558` → after: `L39423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39423) · [Before (L39558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39558)

```diff
-         if (QI && !eI && TI.push(kI(QI, RI, sI)), 0 === TI.length) throw new zI(`${sI}: a keyframe needs "post" and optionally "pre"`);
+         if (Bs && !Ys && Gs.push(ps(Bs, ds, xs)), 0 === Gs.length) throw new ws(`${xs}: a keyframe needs "post" and optionally "pre"`);
```

#### 4618. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39568` → after: `L39433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39433) · [Before (L39568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39568)

```diff
-           case WI.d.Position:
+           case fs.i.Position:
```

#### 4619. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39570` → after: `L39435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39435) · [Before (L39570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39570)

```diff
-           case WI.d.Rotation:
+           case fs.i.Rotation:
```

#### 4620. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39572` → after: `L39437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39437) · [Before (L39572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39572)

```diff
-           case WI.d.Scale:
+           case fs.i.Scale:
```

#### 4621. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39577` → after: `L39442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39442) · [Before (L39577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39577)

```diff
-           if ("number" !== typeof sI && "string" !== typeof sI) throw new zI(`${RI}: vector elements must be numbers or Molang strings`);
+           if ("number" !== typeof xs && "string" !== typeof xs) throw new ws(`${ds}: vector elements must be numbers or Molang strings`);
```

#### 4622. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39582` → after: `L39447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39447) · [Before (L39582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39582)

```diff
-         if (3 !== II.length) throw new zI(`${RI}: vectors must have 1 or 3 elements`);
+         if (3 !== ss.length) throw new ws(`${ds}: vectors must have 1 or 3 elements`);
```

#### 4623. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39585` → after: `L39450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39450) · [Before (L39585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39585)

```diff
-       throw new zI(`${sI}: values must be numbers, Molang strings or [x, y, z]`)
+       throw new ws(`${xs}: values must be numbers, Molang strings or [x, y, z]`)
```

#### 4624. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39589` → after: `L39454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39454) · [Before (L39589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39589)

```diff
-       return "number" === typeof II ? 0 === II ? 0 : -II : MI(II)
+       return "number" === typeof ss ? 0 === ss ? 0 : -ss : rs(ss)
```

#### 4625. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39610` → after: `L39475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39475) · [Before (L39610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39610)

```diff
-   40692: (II, RI, sI) => {
+   40753: (ss, ds, xs) => {
```

#### 4626. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39612` → after: `L39477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39477) · [Before (L39612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39612)

```diff
-       d: () => es
+       e: () => Yd
```

#### 4627. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39628` → after: `L39493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39493) · [Before (L39628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39628)

```diff
-       wI = JSON.parse('{"format_version":"1.8.0","animations":{"animation.cosmetic.furry_kitsune_tails":{"loop":true,"animation_length":2,"bones":{"KitsuneTail":{"rotation":{"0.0":{"post":[0,22.5,0],"lerp_mode":"catmullrom"},"1.0":{"post":[0,-22.5,0],"lerp_mode":"catmullrom"},"2. … [truncated]
+       is = JSON.parse('{"format_version":"1.8.0","animations":{"animation.cosmetic.furry_kitsune_tails":{"loop":true,"animation_length":2,"bones":{"KitsuneTail":{"rotation":{"0.0":{"post":[0,22.5,0],"lerp_mode":"catmullrom"},"1.0":{"post":[0,-22.5,0],"lerp_mode":"catmullrom"},"2. … [truncated]
```

#### 4628. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39648` → after: `L39513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39513) · [Before (L39648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39648)

```diff
-       VI = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Frost Wraith","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"armsFree":{"from":"aiming","scale":-1,"offset":1,"rise":15,"fall":0}},"variables":{"swing":0,"hit_angle":"hitAngle"},"layers" … [truncated]
+       as = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Frost Wraith","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"armsFree":{"from":"aiming","scale":-1,"offset":1,"rise":15,"fall":0}},"variables":{"swing":0,"hit_angle":"hitAngle"},"layers" … [truncated]
```

#### 4629. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39718` → after: `L39583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39583) · [Before (L39718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39718)

```diff
-     var Ws = sI(40699);
+     var Jd = xs(40757);
```

#### 4630. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39754` → after: `L39619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39619) · [Before (L39754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39754)

```diff
-       "Frost Wraith.binding.json": JSON.stringify(VI),
+       "Frost Wraith.binding.json": JSON.stringify(as),
```

#### 4631. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39828` → after: `L39693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39693) · [Before (L39828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39828)

```diff
-       return Ts ??= (0, Ws.s)(Qs, "builtIn"), Ts
+       return Gd ??= (0, Jd.u)(Bd, "builtIn"), Gd
```

#### 4632. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39831` → after: `L39696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39696) · [Before (L39831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39831)

```diff
-   40724: (II, RI, sI) => {
+   40779: (ss, ds, xs) => {
```

#### 4633. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39908-L39909` → after: `L39773-L39774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39773-L39774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39773-L39774) · [Before (L39908-L39909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39908-L39909)

```diff
-       g: () => UI,
-       i: () => BI
+       e: () => ks,
+       h: () => os
```

#### 4634. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39911` → after: `L39776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39776) · [Before (L39911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39911)

```diff
-     var QI = sI(40281);
+     var Bs = xs(40323);
```

#### 4635. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39938` → after: `L39803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39803) · [Before (L39938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39938)

```diff
-         in_out_quad: II => II < .5 ? 2 * II * II : (4 - 2 * II) * II - 1,
+         in_out_quad: ss => ss < .5 ? 2 * ss * ss : (4 - 2 * ss) * ss - 1,
```

#### 4636. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39941` → after: `L39806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39806) · [Before (L39941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39941)

```diff
-         in_out_cubic: II => II < .5 ? 4 * II * II * II : (II - 1) * (2 * II - 2) * (2 * II - 2) + 1,
+         in_out_cubic: ss => ss < .5 ? 4 * ss * ss * ss : (ss - 1) * (2 * ss - 2) * (2 * ss - 2) + 1,
```

#### 4637. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39944` → after: `L39809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39809) · [Before (L39944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39944)

```diff
-         in_out_quart: II => II < .5 ? 8 * II * II * II * II : 1 - 8 * (II - 1) * (II - 1) * (II - 1) * (II - 1),
+         in_out_quart: ss => ss < .5 ? 8 * ss * ss * ss * ss : 1 - 8 * (ss - 1) * (ss - 1) * (ss - 1) * (ss - 1),
```

#### 4638. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39947` → after: `L39812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39812) · [Before (L39947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39947)

```diff
-         in_out_quint: II => II < .5 ? 16 * II * II * II * II * II : 1 + 16 * (II - 1) * (II - 1) * (II - 1) * (II - 1) * (II - 1),
+         in_out_quint: ss => ss < .5 ? 16 * ss * ss * ss * ss * ss : 1 + 16 * (ss - 1) * (ss - 1) * (ss - 1) * (ss - 1) * (ss - 1),
```

#### 4639. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39950` → after: `L39815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39815) · [Before (L39950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39950)

```diff
-         in_out_expo: II => 0 === II || 1 === II ? II : 2 * II < 1 ? .5 * 2 ** (10 * (2 * II - 1)) : .5 * (2 - 2 ** (-10 * (2 * II - 1))),
+         in_out_expo: ss => 0 === ss || 1 === ss ? ss : 2 * ss < 1 ? .5 * 2 ** (10 * (2 * ss - 1)) : .5 * (2 - 2 ** (-10 * (2 * ss - 1))),
```

#### 4640. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39967-L39968` → after: `L39832-L39833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39832-L39833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39832-L39833) · [Before (L39967-L39968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39967-L39968)

```diff
-         in_elastic: II => 0 === II || 1 === II ? II : -(2 ** (10 * (II - 1))) * MI(II - 1, .7),
-         out_elastic: II => 0 === II || 1 === II ? II : 2 ** (2 * II * -10) * MI(2 * II, .7) + 1,
+         in_elastic: ss => 0 === ss || 1 === ss ? ss : -(2 ** (10 * (ss - 1))) * rs(ss - 1, .7),
+         out_elastic: ss => 0 === ss || 1 === ss ? ss : 2 ** (2 * ss * -10) * rs(2 * ss, .7) + 1,
```

#### 4641. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39990` → after: `L39855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39855) · [Before (L39990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39990)

```diff
-         apply: RI => II(RI * QI.c)
+         apply: ds => ss(ds * Bs.e)
```

#### 4642. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39998` → after: `L39863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39863) · [Before (L39998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L39998)

```diff
-         apply: RI => II(RI) / QI.c
+         apply: ds => ss(ds) / Bs.e
```

#### 4643. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40007` → after: `L39872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39872) · [Before (L40007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40007)

```diff
-         ["atan2", cI(((II, RI) => Math.atan2(II, RI) / QI.c))],
+         ["atan2", Ks(((ss, ds) => Math.atan2(ss, ds) / Bs.e))],
```

#### 4644. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40010-L40011` → after: `L39875-L39876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39875-L39876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39875-L39876) · [Before (L40010-L40011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40010-L40011)

```diff
-           const WI = II > sI ? sI : II;
-           return WI < RI ? RI : WI
+           const fs = ss > xs ? xs : ss;
+           return fs < ds ? ds : fs
```

#### 4645. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40040` → after: `L39905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L39905) · [Before (L40040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40040)

```diff
-           return [`ease_${RI}`, RI.includes("elastic") || RI.includes("bounce") ? qI(WI, 2) : WI]
+           return [`ease_${ds}`, ds.includes("elastic") || ds.includes("bounce") ? Vs(fs, 2) : fs]
```

#### 4646. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40135` → after: `L40000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40000) · [Before (L40135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40135)

```diff
-             if (WI < II.length && dI.test(II[WI])) throw new ZI(`malformed number '${II.slice(sI,WI+1)}'`, sI);
+             if (fs < ss.length && Hs.test(ss[fs])) throw new Ts(`malformed number '${ss.slice(xs,fs+1)}'`, xs);
```

#### 4647. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40153` → after: `L40018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40018) · [Before (L40153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40153)

```diff
-           if (void 0 === eI) throw new ZI(`unexpected character '${WI}'`, sI);
+           if (void 0 === Ys) throw new Ts(`unexpected character '${fs}'`, xs);
```

#### 4648. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40168` → after: `L40033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40033) · [Before (L40168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40168)

```diff
-       FI = II => II.kind === nI.End ? "end of expression" : `'${II.text}'`;
+       Cs = ss => ss.kind === Us.End ? "end of expression" : `'${ss.text}'`;
```

#### 4649. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40173` → after: `L40038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40038) · [Before (L40173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40173)

```diff
-       VI = new Map([
+       as = new Map([
```

#### 4650. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40218` → after: `L40083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40083) · [Before (L40218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40218)

```diff
-         if (this.depth--, null !== II.constant) return EI(II.constant) ? RI : sI;
+         if (this.depth--, null !== ss.constant) return Os(ss.constant) ? ds : xs;
```

#### 4651. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40233` → after: `L40098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40098) · [Before (L40233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40233)

```diff
-             gI = null !== (sI = WI(QI.text, RI, eI)) && void 0 !== sI ? sI : xI(QI.text, RI.evaluate, eI.evaluate);
+             Xs = null !== (xs = fs(Bs.text, ds, Ys)) && void 0 !== xs ? xs : gs(Bs.text, ds.evaluate, Ys.evaluate);
```

#### 4652. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40254` → after: `L40119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40119) · [Before (L40254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40254)

```diff
-         throw new ZI(`expected an expression but found ${FI(II)}`, II.offset)
+         throw new Ts(`expected an expression but found ${Cs(ss)}`, ss.offset)
```

#### 4653. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40262` → after: `L40127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40127) · [Before (L40262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40262)

```diff
-         if (-1 === WI) throw new ZI(`unknown identifier '${II.text}'`, II.offset);
+         if (-1 === fs) throw new Ts(`unknown identifier '${ss.text}'`, ss.offset);
```

#### 4654. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40268-L40269` → after: `L40133-L40134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40133-L40134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40133-L40134) · [Before (L40268-L40269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40268-L40269)

```diff
-             const RI = VI.get(TI);
-             if (void 0 === RI) throw new ZI(`unknown query '${II.text}'`, II.offset);
+             const ds = as.get(Gs);
+             if (void 0 === ds) throw new Ts(`unknown query '${ss.text}'`, ss.offset);
```

#### 4655. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40279` → after: `L40144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40144) · [Before (L40279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40279)

```diff
-             if (void 0 === RI) throw new ZI(`unknown variable '${II.text}'`, II.offset);
+             if (void 0 === ds) throw new Ts(`unknown variable '${ss.text}'`, ss.offset);
```

#### 4656. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40289` → after: `L40154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40154) · [Before (L40289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40289)

```diff
-         throw new ZI(null !== (RI = vI.get(QI)) && void 0 !== RI ? RI : `unknown identifier '${II.text}'`, II.offset)
+         throw new Ts(null !== (ds = bs.get(Bs)) && void 0 !== ds ? ds : `unknown identifier '${ss.text}'`, ss.offset)
```

#### 4657. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40293` → after: `L40158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40158) · [Before (L40293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40293)

```diff
-         if (II.startsWith("random") || II.startsWith("die_roll")) throw new ZI(`'${RI.text}' is non-deterministic and not supported`, RI.offset);
+         if (ss.startsWith("random") || ss.startsWith("die_roll")) throw new Ts(`'${ds.text}' is non-deterministic and not supported`, ds.offset);
```

#### 4658. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40295` → after: `L40160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40160) · [Before (L40295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40295)

```diff
-         if (void 0 === sI) throw new ZI(`unknown function '${RI.text}'`, RI.offset);
+         if (void 0 === xs) throw new Ts(`unknown function '${ds.text}'`, ds.offset);
```

#### 4659. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40304` → after: `L40169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40169) · [Before (L40304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40304)

```diff
-         if (WI.length !== sI.arity) throw new ZI(`'${RI.text}' takes ${sI.arity} argument(s) but was given ${WI.length}`, RI.offset);
+         if (fs.length !== xs.arity) throw new Ts(`'${ds.text}' takes ${xs.arity} argument(s) but was given ${fs.length}`, ds.offset);
```

#### 4660. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40309` → after: `L40174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40174) · [Before (L40309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40309)

```diff
-           for (let OI = 1; OI < (null !== (MI = sI.cost) && void 0 !== MI ? MI : 1); OI++) {
+           for (let Es = 1; Es < (null !== (rs = xs.cost) && void 0 !== rs ? rs : 1); Es++) {
```

#### 4661. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40346` → after: `L40211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40211) · [Before (L40346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40346)

```diff
-           throw new ZI(`expected '${II}' but found ${FI(RI)}`, RI.offset)
+           throw new Ts(`expected '${ss}' but found ${Cs(ds)}`, ds.offset)
```

#### 4662. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40351` → after: `L40216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40216) · [Before (L40351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40351)

```diff
-         if (II.kind !== nI.End) throw new ZI(`unexpected ${FI(II)}`, II.offset)
+         if (ss.kind !== Us.End) throw new Ts(`unexpected ${Cs(ss)}`, ss.offset)
```

#### 4663. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40354` → after: `L40219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40219) · [Before (L40354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40354)

```diff
-     const fI = II => Number.isFinite(II) ? II : 0;
+     const Is = ss => Number.isFinite(ss) ? ss : 0;
```

#### 4664. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40366` → after: `L40231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40231) · [Before (L40366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40366)

```diff
-         if (II.length > mI) throw new ZI(`expression is longer than ${mI} characters`, mI);
+         if (ss.length > zs) throw new Ts(`expression is longer than ${zs} characters`, zs);
```

#### 4665. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40380` → after: `L40245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40245) · [Before (L40380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40380)

```diff
-           error: `${sI.message} at offset ${sI.offset}`
+           error: `${xs.message} at offset ${xs.offset}`
```

#### 4666. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40386` → after: `L40251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40251) · [Before (L40386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40386)

```diff
-   41599: (II, RI, sI) => {
+   41667: (ss, ds, xs) => {
```

#### 4667. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40388-L40389` → after: `L40253-L40254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40253-L40254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40253-L40254) · [Before (L40388-L40389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40388-L40389)

```diff
-       c: () => CI,
-       g: () => FI
+       e: () => Zs,
+       f: () => Cs
```

#### 4668. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40391-L40392` → after: `L40256-L40257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40256-L40257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40256-L40257) · [Before (L40391-L40392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40391-L40392)

```diff
-     var WI = sI(11309),
-       QI = sI(11343);
+     var fs = xs(11351),
+       Bs = xs(11383);
```

#### 4669. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40401-L40403` → after: `L40266-L40268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40266-L40268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40266-L40268) · [Before (L40401-L40403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40401-L40403)

```diff
-     var eI = sI(11357),
-       gI = sI(41405),
-       MI = sI(11354);
+     var Ys = xs(11396),
+       Xs = xs(41469),
+       rs = xs(11392);
```

#### 4670. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40429` → after: `L40294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40294) · [Before (L40429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40429)

```diff
-     var JI = sI(11374);
+     var Ls = xs(11423);
```

#### 4671. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40432` → after: `L40297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40297) · [Before (L40432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40432)

```diff
-       return RI < JI.o || RI >= JI.o + JI.s || Math.floor(II / JI.x) === Math.floor(WI / JI.x) && Math.floor(sI / JI.x) === Math.floor(QI / JI.x)
+       return ds < Ls.o || ds >= Ls.o + Ls.s || Math.floor(ss / Ls.w) === Math.floor(fs / Ls.w) && Math.floor(xs / Ls.w) === Math.floor(Bs / Ls.w)
```

#### 4672. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40436-L40437` → after: `L40301-L40302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40301-L40302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40301-L40302) · [Before (L40436-L40437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40436-L40437)

```diff
-       EI = new Set(JI.O),
-       kI = new Set([...JI.O, "Belt Loader", "Fast Loader", wI]),
+       Os = new Set(Ls.G),
+       ps = new Set([...Ls.G, "Belt Loader", "Fast Loader", is]),
```

#### 4673. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40450` → after: `L40315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40315) · [Before (L40450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40450)

```diff
-       return null !== (RI = null === (sI = WI.l[II]) || void 0 === sI ? void 0 : sI.meta.rootName) && void 0 !== RI ? RI : ""
+       return null !== (ds = null === (xs = fs.f[ss]) || void 0 === xs ? void 0 : xs.meta.rootName) && void 0 !== ds ? ds : ""
```

#### 4674. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40454` → after: `L40319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40319) · [Before (L40454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40454)

```diff
-       return SI(II) === JI.i && (0, JI.Y)(WI.l[II].name)
+       return es(ss) === Ls.h && (0, Ls.P)(fs.f[ss].name)
```

#### 4675. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40456-L40457` → after: `L40321-L40322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40321-L40322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40321-L40322) · [Before (L40456-L40457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40456-L40457)

```diff
-     var pI = sI(11345),
-       vI = sI(11362);
+     var Ss = xs(11390),
+       bs = xs(11405);
```

#### 4676. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40467-L40469` → after: `L40332-L40334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40332-L40334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40332-L40334) · [Before (L40467-L40469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40467-L40469)

```diff
-       const QI = null === (RI = WI.l[II]) || void 0 === RI ? void 0 : RI.meta;
-       return (null === QI || void 0 === QI ? void 0 : QI.rootName) !== vI.s ? null : {
-         rot: null !== (sI = QI.rot) && void 0 !== sI ? sI : 1,
+       const Bs = null === (ds = fs.f[ss]) || void 0 === ds ? void 0 : ds.meta;
+       return (null === Bs || void 0 === Bs ? void 0 : Bs.rootName) !== bs.p ? null : {
+         rot: null !== (xs = Bs.rot) && void 0 !== xs ? xs : 1,
```

#### 4677. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40479` → after: `L40344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40344) · [Before (L40479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40479)

```diff
-       return null !== RI ? (0, vI.e)(vI.s, II, RI) : 1 === II ? vI.s : `${vI.s}|meta|rot${II}`
+       return null !== ds ? (0, bs.e)(bs.p, ss, ds) : 1 === ss ? bs.p : `${bs.p}|meta|rot${ss}`
```

#### 4678. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40487-L40488` → after: `L40352-L40353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40352-L40353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40352-L40353) · [Before (L40487-L40488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40487-L40488)

```diff
-       const [gI, MI] = (0, vI.o)(TI, eI), OI = dI(II, RI + gI, sI, WI + MI);
-       return null !== OI && OI.rot === TI && OI.half === vI.u[eI]
+       const [Xs, rs] = (0, bs.n)(Gs, Ys), Es = Hs(ss, ds + Xs, xs, fs + rs);
+       return null !== Es && Es.rot === Gs && Es.half === bs.s[Ys]
```

#### 4679. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40490` → after: `L40355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40355) · [Before (L40490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40490)

```diff
-     var ZI = sI(41606);
+     var Ts = xs(41669);
```

#### 4680. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40497` → after: `L40362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40362) · [Before (L40497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40497)

```diff
-         return "Stairs" === (null === (RI = WI.l[II]) || void 0 === RI ? void 0 : RI.model)
+         return "Stairs" === (null === (ds = fs.f[ss]) || void 0 === ds ? void 0 : ds.model)
```

#### 4681. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40506` → after: `L40371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40371) · [Before (L40506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40506)

```diff
-         return (0, WI.p)(`${WI.l[TI].meta.rootName}|meta|rot${eI.rot}|${OI}${null===gI?"":`|${gI}`}`)
+         return (0, fs.j)(`${fs.f[Gs].meta.rootName}|meta|rot${Ys.rot}|${Es}${null===Xs?"":`|${Xs}`}`)
```

#### 4682. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40512` → after: `L40377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40377) · [Before (L40512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40512)

```diff
-         } = WI.l[II].meta;
+         } = fs.f[ss].meta;
```

#### 4683. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40547` → after: `L40412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40412) · [Before (L40547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40547)

```diff
-         this.reshapeOffsets = TI, this.rootIds = new Set(QI.k.map((II => (0, WI.p)(II))))
+         this.reshapeOffsets = Gs, this.rootIds = new Set(Bs.j.map((ss => (0, fs.j)(ss))))
```

#### 4684. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40551` → after: `L40416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40416) · [Before (L40551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40551)

```diff
-         const sI = null === (RI = WI.l[II]) || void 0 === RI ? void 0 : RI.meta;
+         const xs = null === (ds = fs.f[ss]) || void 0 === ds ? void 0 : ds.meta;
```

#### 4685. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40558` → after: `L40423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40423) · [Before (L40558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40558)

```diff
-         return WI.l[II].meta.rootName === QI.q ? null : QI.q
+         return fs.f[ss].meta.rootName === Bs.q ? null : Bs.q
```

#### 4686. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40565` → after: `L40430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40430) · [Before (L40565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40565)

```diff
-         } = WI.l[eI].meta;
+         } = fs.f[Ys].meta;
```

#### 4687. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40567` → after: `L40432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40432) · [Before (L40567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40567)

```diff
-         return QI.z[OI].forEach(((QI, eI) => {
+         return Bs.A[Es].forEach(((Bs, Ys) => {
```

#### 4688. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40570` → after: `L40435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40435) · [Before (L40570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40570)

```diff
-           const JI = null === (MI = WI.l[II(RI + AI, sI + cI, TI + zI)]) || void 0 === MI ? void 0 : MI.meta;
+           const Ls = null === (rs = fs.f[ss(ds + Ns, xs + Ks, Gs + ws)]) || void 0 === rs ? void 0 : rs.meta;
```

#### 4689. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40572` → after: `L40437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L40437) · [Before (L40572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L40572)

```diff
-         })), (0, WI.p)((0, QI.h)(MI, OI, lI))
+         })), (0, fs.j)((0, Bs.g)(rs, Es, qs))
```
