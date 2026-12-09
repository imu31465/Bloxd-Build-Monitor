# Changed — Bundle Modifications Report (Part 063 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `63 / 127` (**297** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 062](part-062.md) · [Part 064 →](part-064.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 15. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L168-L170` → after: `L1121-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/310.js#L1121-L1124) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/310.js#L168-L170)

```diff
-     function ae(ee) {
-       var Qe;
-       return null !== (Qe = le.get(ee)) && void 0 !== Qe ? Qe : null
+     function Ht() {
+       if (xt) return;
+       xt = !0;
+       Ot.j.CreateScreenshot = gt, Ot.j.CreateScreenshotAsync = Ft, Ot.j.CreateScreenshotUsingRenderTarget = vt, Ot.j.CreateScreenshotUsingRenderTargetAsync = Zt
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L4)

```diff
-   57441: (ee, Qe, je) => {
+   41955: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L6-L59` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L6) · [Before (L6-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L6-L59)

```diff
-       b: () => ae
-     });
-     var le = je(44532),
-       Me = je(57446);
-     class ae {
-       constructor(ee, Qe) {
-         let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = je, this.Xre = [], this._maxBlockCapacity = Qe || 64, this._selectionContent = new le.e(1024), this._creationFunc = ee
-       }
-       update(ee, Qe, je) {
-         Me.b._CreateBlocks(ee, Qe, je, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
-       }
-       dRe(ee) {
-         for (let Qe = 0; Qe < this.blocks.length; Qe++) {
-           this.blocks[Qe].addEntry(ee)
-         }
- ... (38 more removed lines; see GitHub link above)
+       c: () => Rt
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L61-L62` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L8) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L61-L62)

```diff
-     var le = je(40916),
-       Me = je(44733);
+     var Lt = ht(41957);
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L64-L74` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L10-L13) · [Before (L64-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L64-L74)

```diff
-       constructor(ee, Qe, je, le, Me, ae) {
-         this.entries = [], this.xre = new Array, this._capacity = je, this._depth = le, this._maxDepth = Me, this._creationFunc = ae, this._minPoint = ee, this._maxPoint = Qe, this.xre.push(ee.clone()), this.xre.push(Qe.clone()), this.xre.push(ee.clone()), this.xre[2].x = Qe.x, t … [truncated]
-       }
-       get capacity() {
-         return this._capacity
-       }
-       get yre() {
-         return this._minPoint
-       }
-       get Jre() {
-         return this._maxPoint
+       static GetPlanes(tt) {
+         const pt = [];
+         for (let ht = 0; ht < 6; ht++) pt.push(new Lt.d(0, 0, 0, 0));
+         return Rt.GetPlanesToRef(tt, pt), pt
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L76-L80` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L15-L17) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L76-L80)

```diff
-       addEntry(ee) {
-         if (this.blocks)
-           for (let Qe = 0; Qe < this.blocks.length; Qe++) {
-             this.blocks[Qe].addEntry(ee)
-           } else this._creationFunc(ee, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
+       static GetNearPlaneToRef(tt, pt) {
+         const ht = tt.m;
+         pt.normal.x = ht[3] + ht[2], pt.normal.y = ht[7] + ht[6], pt.normal.z = ht[11] + ht[10], pt.d = ht[15] + ht[14], pt.normalize()
```

#### 6. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L82-L90` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L19-L21) · [Before (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L82-L90)

```diff
-       removeEntry(ee) {
-         if (this.blocks) {
-           for (let Qe = 0; Qe < this.blocks.length; Qe++) {
-             this.blocks[Qe].removeEntry(ee)
-           }
-           return
-         }
-         const Qe = this.entries.indexOf(ee);
-         Qe > -1 && this.entries.splice(Qe, 1)
+       static GetFarPlaneToRef(tt, pt) {
+         const ht = tt.m;
+         pt.normal.x = ht[3] - ht[2], pt.normal.y = ht[7] - ht[6], pt.normal.z = ht[11] - ht[10], pt.d = ht[15] - ht[14], pt.normalize()
```

#### 7. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L92-L96` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L23-L25) · [Before (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L92-L96)

```diff
-       addEntries(ee) {
-         for (let Qe = 0; Qe < ee.length; Qe++) {
-           const je = ee[Qe];
-           this.addEntry(je)
-         }
+       static GetLeftPlaneToRef(tt, pt) {
+         const ht = tt.m;
+         pt.normal.x = ht[3] + ht[0], pt.normal.y = ht[7] + ht[4], pt.normal.z = ht[11] + ht[8], pt.d = ht[15] + ht[12], pt.normalize()
```

#### 8. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L98-L107` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L27-L29) · [Before (L98-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L98-L107)

```diff
-       select(ee, Qe, je) {
-         if (Me.e.IsInFrustum(this.xre, ee)) {
-           if (this.blocks) {
-             for (let le = 0; le < this.blocks.length; le++) {
-               this.blocks[le].select(ee, Qe, je)
-             }
-             return
-           }
-           je ? Qe.concat(this.entries) : Qe.concatWithNoDuplicate(this.entries)
-         }
+       static GetRightPlaneToRef(tt, pt) {
+         const ht = tt.m;
+         pt.normal.x = ht[3] - ht[0], pt.normal.y = ht[7] - ht[4], pt.normal.z = ht[11] - ht[8], pt.d = ht[15] - ht[12], pt.normalize()
```

#### 9. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L109-L118` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L31-L33) · [Before (L109-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L109-L118)

```diff
-       intersects(ee, Qe, je, le) {
-         if (Me.e.IntersectsSphere(this._minPoint, this._maxPoint, ee, Qe)) {
-           if (this.blocks) {
-             for (let Me = 0; Me < this.blocks.length; Me++) {
-               this.blocks[Me].intersects(ee, Qe, je, le)
-             }
-             return
-           }
-           le ? je.concat(this.entries) : je.concatWithNoDuplicate(this.entries)
-         }
+       static GetTopPlaneToRef(tt, pt) {
+         const ht = tt.m;
+         pt.normal.x = ht[3] - ht[1], pt.normal.y = ht[7] - ht[5], pt.normal.z = ht[11] - ht[9], pt.d = ht[15] - ht[13], pt.normalize()
```

#### 10. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L120-L129` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L35-L37) · [Before (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L120-L129)

```diff
-       intersectsRay(ee, Qe) {
-         if (ee.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
-           if (this.blocks) {
-             for (let je = 0; je < this.blocks.length; je++) {
-               this.blocks[je].intersectsRay(ee, Qe)
-             }
-             return
-           }
-           Qe.concatWithNoDuplicate(this.entries)
-         }
+       static GetBottomPlaneToRef(tt, pt) {
+         const ht = tt.m;
+         pt.normal.x = ht[3] + ht[1], pt.normal.y = ht[7] + ht[5], pt.normal.z = ht[11] + ht[9], pt.d = ht[15] + ht[13], pt.normalize()
```

#### 11. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L131-L132` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L39-L40) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L131-L132)

```diff
-       createInnerBlocks() {
-         ae._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
+       static GetPlanesToRef(tt, pt) {
+         Rt.GetNearPlaneToRef(tt, pt[0]), Rt.GetFarPlaneToRef(tt, pt[1]), Rt.GetLeftPlaneToRef(tt, pt[2]), Rt.GetRightPlaneToRef(tt, pt[3]), Rt.GetTopPlaneToRef(tt, pt[4]), Rt.GetBottomPlaneToRef(tt, pt[5])
```

#### 12. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L134-L144` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L42-L45) · [Before (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L134-L144)

```diff
-       static _CreateBlocks(ee, Qe, je, Me, Re, ne, Ye, re) {
-         Ye.blocks = new Array;
-         const oe = new le.q((Qe.x - ee.x) / 2, (Qe.y - ee.y) / 2, (Qe.z - ee.z) / 2);
-         for (let le = 0; le < 2; le++)
-           for (let Qe = 0; Qe < 2; Qe++)
-             for (let Ke = 0; Ke < 2; Ke++) {
-               const ie = ee.add(oe.multiplyByFloats(le, Qe, Ke)),
-                 Ae = ee.add(oe.multiplyByFloats(le + 1, Qe + 1, Ke + 1)),
-                 we = new ae(ie, Ae, Me, Re + 1, ne, re);
-               we.addEntries(je), Ye.blocks.push(we)
-             }
+       static IsPointInFrustum(tt, pt) {
+         for (let ht = 0; ht < 6; ht++)
+           if (pt[ht].dotCoordinate(tt) < 0) return !1;
+         return !0
```

#### 13. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L148` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L49) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L148)

```diff
-   57449: (ee, Qe, je) => {
+   41957: (tt, pt, ht) => {
```

#### 14. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L150` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L51) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L150)

```diff
-       c: () => oe
+       d: () => Rt
```

#### 15. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L152-L158` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L53) · [Before (L152-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L152-L158)

```diff
-     var le = je(44513),
-       Me = je(40916),
-       ae = je(44876),
-       Re = je(57391),
-       ne = je(44587),
-       Ye = je(40933),
-       re = je(57441);
+     var Lt = ht(41225);
```

#### 16. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L160-L195` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L55-L56) · [Before (L160-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L160-L195)

```diff
-       constructor(ee) {
-         this.name = ne.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Re.B(Me.q.Zero(), new Me.q(1, 1, 1)), (ee = ee || Ye.b.LastCreatedScene) && (this.KN = ee, this.KN.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.KN.getActiveSubMeshCandidat … [truncated]
-       }
-       register() {
-         this.KN.onMeshRemovedObservable.add((ee => {
-           const Qe = this.KN.selectionOctree;
-           if (void 0 !== Qe && null !== Qe) {
-             const je = Qe.Xre.indexOf(ee); - 1 !== je && Qe.Xre.splice(je, 1)
-           }
-         })), this.KN.onMeshImportedObservable.add((ee => {
-           const Qe = this.KN.selectionOctree;
-           void 0 !== Qe && null !== Qe && Qe.dRe(ee)
-         }))
-       }
-       getActiveMeshCandidates() {
-         return this.KN.eoe?.select(this.KN.frustumPlanes) || this.KN._getDefaultMeshCandidates()
- ... (20 more removed lines; see GitHub link above)
+       constructor(tt, pt, ht, Rt) {
+         this.normal = new Lt.s(tt, pt, ht), this.d = Rt
```

#### 17. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L197-L251` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L58-L59) · [Before (L197-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L197-L251)

```diff
-       rebuild() {}
-       dispose() {}
-     }
-     let Ke = !1;
-     Ke || (Ke = !0, le.i.prototype.createOrUpdateSelectionOctree = function() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
-         Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
-         je = this._getComponent(ne.b.NAME_OCTREE);
-       je || (je = new oe(this), this.pRe(je)), this.eoe || (this.eoe = new re.b(re.b.CreationFuncForMeshes, ee, Qe));
-       const le = this.getWorldExtends();
-       return this.eoe.update(le.min, le.max, this.meshes), this.eoe
-     }, Object.defineProperty(le.i.prototype, "selectionOctree", {
-       get: function() {
-         return this.eoe
-       },
-       enumerable: !0,
- ... (39 more removed lines; see GitHub link above)
+       bUt() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 18. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L254` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L62) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L254)

```diff
-         return new Ke(this.origin.clone(), this.direction.clone(), this.length)
+         return new Rt(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 19. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L256-L288` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L64-L65) · [Before (L256-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L256-L288)

```diff
-       intersectsBoxMinMax(ee, Qe) {
-         let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const le = Ke._TmpVector3[0].fle(ee.x - je, ee.y - je, ee.z - je),
-           Me = Ke._TmpVector3[1].fle(Qe.x + je, Qe.y + je, Qe.z + je);
-         let ae, Re, ne, Ye, re = 0,
-           oe = Number.MAX_VALUE;
-         if (Math.abs(this.direction.x) < 1e-7) {
-           if (this.origin.x < le.x || this.origin.x > Me.x) return !1
-         } else if (ae = 1 / this.direction.x, Re = (le.x - this.origin.x) * ae, ne = (Me.x - this.origin.x) * ae, ne === -1 / 0 && (ne = 1 / 0), Re > ne && (Ye = Re, Re = ne, ne = Ye), re = Math.max(Re, re), oe = Math.min(ne, oe), re > oe) return !1;
-         if (Math.abs(this.direction.y) < 1e-7) {
-           if (this.origin.y < le.y || this.origin.y > Me.y) return !1
-         } else if (ae = 1 / this.direction.y, Re = (le.y - this.origin.y) * ae, ne = (Me.y - this.origin.y) * ae, ne === -1 / 0 && (ne = 1 / 0), Re > ne && (Ye = Re, Re = ne, ne = Ye), re = Math.max(Re, re), oe = Math.min(ne, oe), re > oe) return !1;
-         if (Math.abs(this.direction.z) < 1e-7) {
-           if (this.origin.z < le.z || this.origin.z > Me.z) return !1
-         } else if (ae = 1 / this.direction.z, Re = (le.z - this.origin.z) * ae, ne = (Me.z - this.origin.z) * ae, ne === -1 / 0 && (ne = 1 / 0), Re > ne && (Ye = Re, Re = ne, ne = Ye), re = Math.max(Re, re), oe = Math.min(ne, oe), re > oe) return !1;
-         return !0
- ... (17 more removed lines; see GitHub link above)
+       getClassName() {
+         return "Plane"
```

#### 20. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L290-L307` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L67-L69) · [Before (L290-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L290-L307)

```diff
-       intersectsTriangle(ee, Qe, je) {
-         const le = Ke._TmpVector3[0],
-           ae = Ke._TmpVector3[1],
-           ne = Ke._TmpVector3[2],
-           Ye = Ke._TmpVector3[3],
-           re = Ke._TmpVector3[4];
-         Qe.subtractToRef(ee, le), je.subtractToRef(ee, ae), Me.q.CrossToRef(this.direction, ae, ne);
-         const oe = Me.q.Dot(le, ne);
-         if (0 === oe) return null;
-         const ie = 1 / oe;
-         this.origin.subtractToRef(ee, Ye);
-         const Ae = Me.q.Dot(Ye, ne) * ie;
-         if (Ae < -this.epsilon || Ae > 1 + this.epsilon) return null;
-         Me.q.CrossToRef(Ye, le, re);
-         const we = Me.q.Dot(this.direction, re) * ie;
-         if (we < -this.epsilon || Ae + we > 1 + this.epsilon) return null;
- ... (2 more removed lines; see GitHub link above)
+       getHashCode() {
+         let tt = this.normal.getHashCode();
+         return tt = 397 * tt ^ this.d, tt
```

#### 21. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L309` → after: `L71-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L71-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L71-L103) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L309)

```diff
-       intersectsPlane(ee) {
+       normalize() {
+         const tt = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let pt = 0;
+         return 0 !== tt && (pt = 1 / tt), this.normal.x *= pt, this.normal.y *= pt, this.normal.z *= pt, this.d *= pt, this
+       }
+       transform(tt) {
+         const pt = Rt._TmpMatrix;
+         tt.invertToRef(pt);
+         const ht = pt.m,
+           Lt = this.normal.x,
+           At = this.normal.y,
+           bt = this.normal.z,
+           Ut = this.d,
+           Gt = Lt * ht[0] + At * ht[1] + bt * ht[2] + Ut * ht[3],
+           et = Lt * ht[4] + At * ht[5] + bt * ht[6] + Ut * ht[7],
+           kt = Lt * ht[8] + At * ht[9] + bt * ht[10] + Ut * ht[11],
+ ... (17 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L311-L342` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L105) · [Before (L311-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L311-L342)

```diff
-         const je = Me.q.Dot(ee.normal, this.direction);
-         if (Math.abs(je) < 9.99999997475243e-7) return null;
-         {
-           const le = Me.q.Dot(ee.normal, this.origin);
-           return Qe = (-ee.d - le) / je, Qe < 0 ? Qe < -9.99999997475243e-7 ? null : 0 : Qe
-         }
-       }
-       intersectsAxis(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         switch (ee) {
-           case "y": {
-             const ee = (this.origin.y - Qe) / this.direction.y;
-             return ee > 0 ? null : new Me.q(this.origin.x + this.direction.x * -ee, Qe, this.origin.z + this.direction.z * -ee)
-           }
-           case "x": {
-             const ee = (this.origin.x - Qe) / this.direction.x;
- ... (16 more removed lines; see GitHub link above)
+         return Ot = 0 !== Tt ? 1 / Tt : 0, this.normal.x = et * Ot, this.normal.y = kt * Ot, this.normal.z = mt * Ot, this.d = -(this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z), this
```

#### 23. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L344-L405` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L107-L108) · [Before (L344-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L344-L405)

```diff
-       intersectsMeshes(ee, Qe, je) {
-         je ? je.length = 0 : je = [];
-         for (let le = 0; le < ee.length; le++) {
-           const Me = this.poe(ee[le], Qe);
-           Me.hit && je.push(Me)
-         }
-         return je.sort(this._comparePickingInfo), je
-       }
-       _comparePickingInfo(ee, Qe) {
-         return ee.distance < Qe.distance ? -1 : ee.distance > Qe.distance ? 1 : 0
-       }
-       intersectionSegment(ee, Qe, je) {
-         const le = this.origin,
-           ae = Me.m.Qf[0],
-           Re = Me.m.Qf[1],
-           ne = Me.m.Qf[2],
- ... (46 more removed lines; see GitHub link above)
+       isFrontFacingTo(tt, pt) {
+         return Lt.s.Dot(this.normal, tt) <= pt
```

#### 24. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L407-L409` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L110-L111) · [Before (L407-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L407-L409)

```diff
-       static Transform(ee, Qe) {
-         const je = new Ke(new Me.q(0, 0, 0), new Me.q(0, 0, 0));
-         return Ke.TransformToRef(ee, Qe, je), je
+       signedDistanceTo(tt) {
+         return Lt.s.Dot(tt, this.normal) + this.d
```

#### 25. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L411-L419` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L113-L114) · [Before (L411-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L411-L419)

```diff
-       static TransformToRef(ee, Qe, je) {
-         Me.q.TransformCoordinatesToRef(ee.origin, Qe, je.origin), Me.q.TransformNormalToRef(ee.direction, Qe, je.direction), je.length = ee.length, je.epsilon = ee.epsilon;
-         const le = je.direction,
-           ae = le.length();
-         if (0 !== ae && 1 !== ae) {
-           const ee = 1 / ae;
-           le.x *= ee, le.y *= ee, le.z *= ee, je.length *= ae
-         }
-         return je
+       static FromArray(tt) {
+         return new Rt(tt[0], tt[1], tt[2], tt[3])
```

#### 26. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L421-L430` → after: `L116-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L116-L118) · [Before (L421-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L421-L430)

```diff
-       unprojectRayToRef(ee, Qe, je, le, ae, Re, ne) {
-         const re = Me.m.Matrix[0];
-         ae.multiplyToRef(Re, re), re.multiplyToRef(ne, re), re.invert();
-         const oe = Ye.b.LastCreatedEngine,
-           Ke = Me.m.Qf[0];
-         Ke.x = ee / je * 2 - 1, Ke.y = -(Qe / le * 2 - 1), Ke.z = oe?.kRe ? 1 : oe?.isNDCHalfZRange ? 0 : -1;
-         const ie = Me.m.Qf[1].fle(Ke.x, Ke.y, 1 - 1e-8),
-           Ae = Me.m.Qf[2],
-           we = Me.m.Qf[3];
-         Me.q.TransformCoordinatesToRef(Ke, re, Ae), Me.q.TransformCoordinatesToRef(ie, re, we), this.origin.fC(Ae), we.subtractToRef(Ae, this.direction), this.direction.normalize()
+       static FromPoints(tt, pt, ht) {
+         const Lt = new Rt(0, 0, 0, 0);
+         return Lt.copyFromPoints(tt, pt, ht), Lt
```

#### 27. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L432-L501` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L120-L122) · [Before (L432-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L432-L501)

```diff
-     }
- 
-     function ie(ee, Qe, je, le, Me) {
-       let ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const Re = Ke.Zero();
-       return Ae(ee, Qe, je, le, Re, Me, ae), Re
-     }
- 
-     function Ae(ee, Qe, je, le, ae, Re) {
-       let ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         Ye = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       const re = ee.Dw();
-       if (!Re && !(Re = ee.activeCamera) && !(Re = ee.cameraToUseForPointers)) return ee;
-       const oe = Re.viewport,
-         Ke = re.getRenderHeight(),
-         {
- ... (54 more removed lines; see GitHub link above)
+       static FromPositionAndNormal(tt, pt) {
+         const ht = new Rt(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(tt, pt, ht)
```

#### 28. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L503-L548` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L124-L125) · [Before (L503-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L503-L548)

```diff
-     }
- 
-     function ce(ee, Qe, je, le, Me) {
-       const ae = ee(je, Qe.enableDistantPicking);
-       return ae.intersectsSphere(le.loe, Me) && ae.intersectsBox(le.boundingBox, Me) ? ae : null
-     }
- 
-     function ve(ee, Qe, je, le, ae, Re) {
-       let Ye = null;
-       const re = !!(ee.activeCameras && ee.activeCameras.length > 1 && ee.cameraToUseForPointers !== ee.activeCamera),
-         Ke = ee.cameraToUseForPointers || ee.activeCamera,
-         ie = oe.internalPickerForMesh || Ne,
-         Ae = ie === Ne;
-       for (let ne = 0; ne < ee.meshes.length; ne++) {
-         const oe = ee.meshes[ne];
-         if (je) {
- ... (30 more removed lines; see GitHub link above)
+       static FromPositionAndNormalToRef(tt, pt, ht) {
+         return ht.normal.Jw(pt), ht.normal.normalize(), ht.d = -tt.dot(ht.normal), ht
```

#### 29. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L550-L590` → after: `L127-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L127-L129) · [Before (L550-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L550-L590)

```diff
-       return Ye || new ne.d
-     }
- 
-     function Se(ee, Qe, je, le) {
-       if (!ne.d) return null;
-       const ae = [],
-         Re = !!(ee.activeCameras && ee.activeCameras.length > 1 && ee.cameraToUseForPointers !== ee.activeCamera),
-         Ye = ee.cameraToUseForPointers || ee.activeCamera,
-         re = oe.internalPickerForMesh || Ne,
-         Ke = re === Ne;
-       for (let ne = 0; ne < ee.meshes.length; ne++) {
-         const oe = ee.meshes[ne];
-         if (je) {
-           if (!je(oe, -1)) continue
-         } else if (!oe.isEnabled() || !oe.isVisible || !oe.AN) continue;
-         const ie = Re && oe.isWorldMatrixCameraDependent(),
- ... (25 more removed lines; see GitHub link above)
+       static SignedDistanceToPlaneFromPositionAndNormal(tt, pt, ht) {
+         const Rt = -(pt.x * tt.x + pt.y * tt.y + pt.z * tt.z);
+         return Lt.s.Dot(ht, pt) + Rt
```

#### 30. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L642-L671` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L132) · [Before (L642-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L642-L671)

```diff
-     Ke._TmpVector3 = (0, ae.b)(6, Me.q.Zero), Ke._RayDistant = Ke.Zero(), Ke._Smallnum = 1e-8, Ke._Rayl = 1e9
-   },
-   57383: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => ae.B
-     });
-     var le = je(44513),
-       Me = je(44635),
-       ae = je(57391);
-     let Re = !1;
-     Re || (Re = !0, (0, ae.e)(le.i, Me.b), le.i.prototype.createPickingRayToRef = function(ee, Qe, je, le, Me) {
-       let Re = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       return (0, ae.m)(this, ee, Qe, je, le, Me, Re, ne)
-     }, le.i.prototype.createPickingRayInCameraSpace = function(ee, Qe, je) {
-       return (0, ae.k)(this, ee, Qe, je)
- ... (14 more removed lines; see GitHub link above)
+     Rt._TmpMatrix = Lt.c.Identity()
```

#### 31. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L673` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L134) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L673)

```diff
-   57399: (ee, Qe, je) => {
+   42956: (tt, pt, ht) => {
```

#### 32. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L677-L913` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L138-L141) · [Before (L677-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L677-L913)

```diff
-     var le = je(44416),
-       Me = je(44419),
-       ae = je(40916),
-       Re = je(44679),
-       ne = je(57406),
-       Ye = je(44643),
-       re = je(40959);
-     let oe = (() => {
-         var ee;
-         let Qe, je, Ye, re, oe, Ke, ie, Ae, we = ne.b,
-           fe = [],
-           Ne = [],
-           Pe = [],
-           me = [],
-           pe = [],
-           ce = [],
- ... (221 more removed lines; see GitHub link above)
+     var Lt = ht(42964);
+     const Rt = (tt, pt, ht) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : ht && "object" === typeof tt ? {
+       ...tt
+     } : null : tt.clone(pt) : null;
```

#### 33. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L915-L938` → after: `L143-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L143-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L143-L156) · [Before (L915-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L915-L938)

```diff
-       constructor(ee, Qe, je) {
-         this.gradient = ee, this.color1 = Qe, this.color2 = je
-       }
-       getColorToRef(ee) {
-         this.color2 ? le.h.LerpToRef(this.color1, this.color2, Math.random(), ee) : ee.fC(this.color1)
-       }
-     }
-     class ae {
-       constructor(ee, Qe) {
-         this.gradient = ee, this.color = Qe
-       }
-     }
-     class Re {
-       constructor(ee, Qe, je) {
-         this.gradient = ee, this.factor1 = Qe, this.factor2 = je
-       }
- ... (8 more removed lines; see GitHub link above)
+       static DeepCopy(tt, pt, ht, At) {
+         let bt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const Ut = function(tt) {
+           const pt = [];
+           do {
+             const ht = Object.getOwnPropertyNames(tt);
+             for (const tt of ht) - 1 === pt.indexOf(tt) && pt.push(tt)
+           } while (tt = Object.getPrototypeOf(tt));
+           return pt
+         }(tt);
+         for (const et of Ut) {
+           if ("_" === et[0] && (!At || -1 === At.indexOf(et))) continue;
+           if (et.endsWith("Observable")) continue;
+           if (ht && -1 !== ht.indexOf(et)) continue;
```

#### 34. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L940-L942` → after: `L158-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L158-L171) · [Before (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L940-L942)

```diff
-             ae = Qe[Me + 1];
-           if (ee >= le.gradient && ee <= ae.gradient) {
-             return void je(le, ae, (ee - le.gradient) / (ae.gradient - le.gradient))
+             kt = typeof Ut;
+           if ("function" !== kt) try {
+             if ("object" === kt)
+               if (Ut instanceof Uint8Array) pt[et] = Uint8Array.from(Ut);
+               else if (Ut instanceof Array) {
+               if (pt[et] = [], Ut.length > 0)
+                 if ("object" == typeof Ut[0])
+                   for (let tt = 0; tt < Ut.length; tt++) {
+                     const ht = Rt(Ut[tt], pt, bt); - 1 === pt[et].indexOf(ht) && pt[et].push(ht)
+                   } else pt[et] = Ut.slice(0)
+             } else pt[et] = Rt(Ut, pt, bt);
+             else pt[et] = Ut
+           } catch (Gt) {
+             Lt.c.Warn(Gt.message)
```

#### 35. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L950-L997` → after: `L177-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L177-L182) · [Before (L950-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L950-L997)

```diff
-   42705: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Re
-     });
-     var le = je(40916),
-       Me = je(40951),
-       ae = je(42664);
-     class Re {
-       constructor() {
-         this.direction1 = new le.q(0, 1, 0), this.direction2 = new le.q(0, 1, 0), this.minEmitBox = new le.q(-.5, -.5, -.5), this.maxEmitBox = new le.q(.5, .5, .5)
-       }
-       startDirectionFunction(ee, Qe, je, ae) {
-         const Re = (0, Me.RandomRange)(this.direction1.x, this.direction2.x),
-           ne = (0, Me.RandomRange)(this.direction1.y, this.direction2.y),
-           Ye = (0, Me.RandomRange)(this.direction1.z, this.direction2.z);
-         if (ae) return Qe.x = Re, Qe.y = ne, void(Qe.z = Ye);
- ... (32 more removed lines; see GitHub link above)
+   42119: (tt, pt, ht) => {
+     function Lt() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
+         const pt = 16 * Math.random() | 0;
+         return ("x" === tt ? pt : 3 & pt | 8).toString(16)
+       }))
```

#### 36. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1002-L1093` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L185-L186) · [Before (L1002-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L1002-L1093)

```diff
-       b: () => ne,
-       c: () => Re
-     });
-     var le = je(40916),
-       Me = je(40951),
-       ae = je(42664);
-     class Re {
-       constructor() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.radius = ee, this.height = Qe, this.radiusRange = je, this.directionRandomizer = Me, this._tempVector = le.q.Zero()
-       }
-       startDirectionFunction(ee, Qe, je, ae, Re) {
-         je.position.subtractToRef(ee.getTranslation(), this._tempVector), this._tempVector.normalize(), le.q.TransformNormalToRef(this._tempVector, Re, this._tempVector);
- ... (76 more removed lines; see GitHub link above)
+       e: () => Lt
+     })
```

#### 37. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1095` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L188) · [Before (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L1095)

```diff
-   57416: (ee, Qe, je) => {
+   42964: (tt, pt, ht) => {
```

#### 38. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1282-L1297` → after: `L193-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L193-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L193-L216) · [Before (L1282-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L1282-L1297)

```diff
-       get radius() {
-         return this._radius
-       }
-       set radius(ee) {
-         this._radius = ee, this._buildHeight()
-       }
-       get angle() {
-         return this._angle
-       }
-       set angle(ee) {
-         this._angle = ee, this._buildHeight()
-       }
-       _buildHeight() {
-         0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
-       }
-       constructor() {
+       static _CheckLimit(tt, pt) {
+         let ht = Lt._LogLimitOutputs[tt];
+         return ht ? ht.current++ : (ht = {
+           limit: pt,
+           current: 1
+         }, Lt._LogLimitOutputs[tt] = ht), ht.current <= ht.limit
+       }
+       static _GenerateLimitMessage(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const ht = Lt._LogLimitOutputs[tt];
+         if (!ht || !Lt.MessageLimitReached) return;
+         const Rt = this._Levels[pt];
+         ht.current === ht.limit && Lt[Rt.name](Lt.MessageLimitReached.replace(/%LIMIT%/g, "" + ht.limit).replace(/%TYPE%/g, Rt.name ?? ""))
+       }
+       static _AddLogEntry(tt) {
+         Lt._LogCache = tt + Lt._LogCache, Lt.OnNewCacheEntry && Lt.OnNewCacheEntry(tt)
+ ... (8 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1299-L4594` → after: `L218-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L218-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/311.js#L218-L257) · [Before (L1299-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/311.js#L1299-L4594)

```diff
-           Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
-           je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.directionRandomizer = je, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = Qe, this.radius = ee
-       }
-       startDirectionFunction(ee, Qe, je, le) {
-         const Me = je.position.subtract(ee.getTranslation()).normalize(),
-           Re = (0, Ae.RandomRange)(0, this.directionRandomizer),
-           ne = (0, Ae.RandomRange)(0, this.directionRandomizer),
-           Ye = (0, Ae.RandomRange)(0, this.directionRandomizer);
-         Me.x += Re, Me.y += ne, Me.z += Ye, Me.normalize(), le ? Qe.fC(Me) : ae.q.TransformNormalFromFloatsToRef(Me.x, Me.y, Me.z, ee, Qe)
-       }
-       startPositionFunction(ee, Qe, je, le) {
-         const Me = (0, Ae.RandomRange)(0, 2 * Math.PI);
-         let Re;
-         this.emitFromSpawnPointOnly ? Re = 1e-4 : (Re = (0, Ae.RandomRange)(0, this.heightRange), Re = 1 - Re * Re);
-         let ne = this._radius - (0, Ae.RandomRange)(0, this._radius * this.radiusRange);
- ... (3280 more removed lines; see GitHub link above)
+           pt = arguments.length > 1 ? arguments[1] : void 0,
+           ht = arguments.length > 2 ? arguments[2] : void 0;
+         const Rt = Array.isArray(pt) ? pt[0] : pt;
+         if (void 0 !== ht && !Lt._CheckLimit(Rt, ht)) return;
+         const At = Lt._FormatMessage(Rt),
+           bt = this._Levels[tt],
+           Ut = Array.isArray(pt) ? pt.slice(1) : [];
+         bt.logFunc && bt.logFunc("BJS - " + At, ...Ut);
+         const Gt = `<div style='color:${bt.color}'>${At}</div><br>`;
+         Lt._AddLogEntry(Gt), Lt._GenerateLimitMessage(Rt, tt)
+       }
+       static get LogCache() {
+         return Lt._LogCache
+       }
+       static ClearLogCache() {
+         Lt._LogCache = "", Lt._LogLimitOutputs = {}, Lt.errorsCount = 0
+ ... (24 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/312.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/312.js#L2)

```diff
- export const ids = [312];
+ export const ids = [311, 312];
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L163` → after: `L4-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/312.js#L4-L84) · [Before (L4-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/312.js#L4-L163)

```diff
-   45509: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Re,
-       f: () => oe,
-       j: () => re
-     });
-     var le, Me = je(40951),
-       ae = je(40916);
-     ! function(ee) {
-       ee[ee.CW = 0] = "CW", ee[ee.CCW = 1] = "CCW"
-     }(le || (le = {}));
-     class Re {
-       static Interpolate(ee, Qe, je, le, Me) {
-         if (0 === ee) return 0;
-         const ae = 1 - 3 * le + 3 * Qe,
-           Re = 3 * le - 6 * Qe,
- ... (144 more removed lines; see GitHub link above)
+   68405: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       RegisterShaderMaterial: () => Lt.d,
+       ShaderMaterial: () => Lt.o,
+       ShaderMaterialCreateFromSnippetAsync: () => Lt.f,
+       ShaderMaterialParse: () => Lt.m,
+       ShaderMaterialParseFromFileAsync: () => Lt.i,
+       ShaderMaterialParseFromSnippetAsync: () => Lt.j
+     });
+     var Lt = ht(45312);
+     (0, Lt.d)()
+   },
+   41955: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Rt
+     });
+ ... (65 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L165-L300` → after: `L86-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L86-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/312.js#L86-L150) · [Before (L165-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/312.js#L165-L300)

```diff
-         for (let je = ee - 1, le = 0; le < ee; je = le++) Qe += this._points[je].x * this._points[le].y - this._points[le].x * this._points[je].y;
-         return .5 * Qe
-       }
-       getPoints() {
-         return this._points
-       }
-       getPointAtLengthPosition(ee) {
-         if (ee < 0 || ee > 1) return ae.o.Zero();
-         const Qe = ee * this.length();
-         let je = 0;
-         for (let le = 0; le < this._points.length; le++) {
-           const ee = (le + 1) % this._points.length,
-             Me = this._points[le],
-             Re = this._points[ee].subtract(Me),
-             ne = Re.length() + je;
-           if (Qe >= je && Qe <= ne) {
- ... (120 more removed lines; see GitHub link above)
+         return 0 !== tt && (pt = 1 / tt), this.normal.x *= pt, this.normal.y *= pt, this.normal.z *= pt, this.d *= pt, this
+       }
+       transform(tt) {
+         const pt = Rt._TmpMatrix;
+         tt.invertToRef(pt);
+         const ht = pt.m,
+           Lt = this.normal.x,
+           At = this.normal.y,
+           bt = this.normal.z,
+           Ut = this.d,
+           Gt = Lt * ht[0] + At * ht[1] + bt * ht[2] + Ut * ht[3],
+           et = Lt * ht[4] + At * ht[5] + bt * ht[6] + Ut * ht[7],
+           kt = Lt * ht[8] + At * ht[9] + bt * ht[10] + Ut * ht[11],
+           mt = Lt * ht[12] + At * ht[13] + bt * ht[14] + Ut * ht[15];
+         return new Rt(Gt, et, kt, mt)
+       }
+ ... (49 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L333` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/312.js#L183) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/312.js#L333)

```diff
-             le.d.Warn(Ye.message)
+             Lt.c.Warn(Gt.message)
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L339-L341` → after: `L189-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L189-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/312.js#L189-L202) · [Before (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/312.js#L339-L341)

```diff
-   42668: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => le
+   42119: (tt, pt, ht) => {
+     function Lt() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
+         const pt = 16 * Math.random() | 0;
+         return ("x" === tt ? pt : 3 & pt | 8).toString(16)
+       }))
+     }
+     ht.d(pt, {
+       e: () => Lt
+     })
+   },
+   42964: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Lt
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L362` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/312.js#L223) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/312.js#L362)

```diff
-         const Qe = ee => ee < 10 ? "0" + ee : "" + ee,
+         const pt = tt => tt < 10 ? "0" + tt : "" + tt,
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L377` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/312.js#L238) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/312.js#L377)

```diff
-         const Ye = `<div style='color:${Re.color}'>${ae}</div><br>`;
+         const Gt = `<div style='color:${bt.color}'>${At}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L4-L6)

```diff
-   43186: (ee, Qe, je) => {
-     function le(ee) {
-       return void 0 === ee ? void 0 : [ee[0], ee[1], ee[2]]
+   45643: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => bt,
+       d: () => At
+     });
+     var Lt = ht(2707),
+       Rt = ht(741);
+ 
+     function At(tt, pt) {
+       return null !== tt.gameSource && (0, Lt.o)(pt, tt.gameSource)
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9-L29` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L16-L19) · [Before (L9-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L9-L29)

```diff
-     function Me(ee) {
-       const Qe = ee.particles;
-       return {
-         opts: {
-           texture: Qe.texture,
-           capacity: Qe.capacity,
-           minLifeTime: Qe.minLifeTime,
-           maxLifeTime: Qe.maxLifeTime,
-           minSize: Qe.minSize,
-           maxSize: Qe.maxSize,
-           minEmitPower: Qe.minEmitPower,
-           maxEmitPower: Qe.maxEmitPower,
-           emitRate: Qe.emitRate,
-           gravity: le(Qe.gravity),
-           dir1: le(Qe.dir1),
-           dir2: le(Qe.dir2),
- ... (5 more removed lines; see GitHub link above)
+     function bt(tt, pt) {
+       if (null === tt.gameSource || "" === tt.gameSource || null === pt) return !0;
+       const ht = (0, Rt.j)(pt) ? (0, Rt.o)(pt) : null;
+       return null !== ht && At(tt, ht)
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L35` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L22) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L35)

```diff
-   43179: (ee, Qe, je) => {
+   45621: (tt, pt, ht) => {
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L37-L38` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L24) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L37-L38)

```diff
-       e: () => Me,
-       i: () => le
+       e: () => Ut
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L40-L192` → after: `L26-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L26-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L26-L75) · [Before (L40-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L40-L192)

```diff
-     const le = 130,
-       Me = {
-         hat: {
-           hat_0_0: 141,
-           hat_0_1: 141,
-           hat_0_2: 141,
-           hat_0_3: 141,
-           hat_0_4: 141,
-           hat_0_5: 141,
-           hat_0_6: 141,
-           hat_13_0: 148,
-           hat_13_1: 148,
-           hat_13_2: 148,
-           hat_13_3: 148,
-           hat_13_4: 148,
-           hat_13_5: 148,
- ... (137 more removed lines; see GitHub link above)
+     var Lt = ht(709),
+       Rt = ht(45626),
+       At = ht(40167);
+     async function bt(tt) {
+       const pt = await (0, Rt.m)({
+         Helmet: ht(42170),
+         Chestplate: ht(42176),
+         Gauntlets: ht(42192),
+         Leggings: ht(42178),
+         Boots: ht(42186)
+       } [Lt.d[tt]]);
+       try {
+         return (0, At.r)(pt)
+       } finally {
+         pt.close()
+       }
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L196` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L95) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L196)

```diff
-   43174: (ee, Qe, je) => {
+   45616: (tt, pt, ht) => {
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L198` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L97) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L198)

```diff
-       c: () => ne,
+       b: () => bt,
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L201` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L100-L101) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L201)

```diff
-       k: () => Ke
+       l: () => mt,
+       o: () => ft
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L203-L206` → after: `L103-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L103-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L103-L146) · [Before (L203-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L203-L206)

```diff
-     var le = je(151),
-       Me = je(2913),
-       ae = je(43179);
-     const Re = ["hat", "head"];
+     var Lt = ht(40156),
+       Rt = ht(45621),
+       At = ht(45626);
+     const bt = 396,
+       Ut = 1,
+       Gt = 2,
+       et = 3,
+       kt = {
+         Glb: 1,
+         LifeformAtlas: 2,
+         ArmourAtlas: 3,
+         Cape: 4,
+         GroupAtlas: 5,
+         Particle: 6,
+         AttachmentImage: 7,
+         BlockImage: 8,
+ ... (28 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L208-L217` → after: `L148-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L148-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L148-L156) · [Before (L208-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L208-L217)

```diff
-       constructor() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
-         this.random = ee, this.pose = {
-           pos: [0, 0, 0],
-           yaw: 0,
-           mode: "flying",
-           seated: !1,
-           moving: !1,
-           clip: void 0
-         }, this.TN = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
+       constructor(tt, pt) {
+         var ht, bt, Ut, Gt;
+         let et = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.sources = tt, this.onFailure = pt, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
+           (0, At.v)(this, tt)
+         }, this.fetchFile = null !== (Ut = et.fetchFile) && void 0 !== Ut ? Ut : tt => (0, Lt.g)(tt), this.greyscaleArmour = null !== (Gt = et.greyscaleArmour) && void 0 !== Gt ? Gt : Rt.e
+       }
+       get waiting() {
+         return this.ready.length
```

#### 11. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L219` → after: `L158-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L158-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L158-L168) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L219)

```diff
-       step(ee) {
+       get inFlight() {
+         return this.loading.size
+       }
+       glbWritten(tt, pt) {
+         this.glbWrittenImages.set(tt, Bt(pt))
+       }
+       glbTaken(tt, pt) {
+         const ht = this.glbWrittenImages.get(tt);
+         this.glbWrittenImages.delete(tt), pt && this.setGlbImages(tt, void 0 !== ht && ht.length > 0 ? ht : void 0)
+       }
+       setGlbImages(tt, pt) {
```

#### 12. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L221-L232` → after: `L170-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L170-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L170-L181) · [Before (L221-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L221-L232)

```diff
-         const {
-           feet: je,
-           heading: le,
-           tuning: Me
-         } = ee, ae = Math.min(Math.max(ee.dt, 0), .1), {
-           pose: Re,
-           TN: ne,
-           target: re
-         } = this;
-         if (this.started && ae > 0) {
-           const ee = Math.hypot(je[0] - this.lastFeet[0], je[1] - this.lastFeet[1], je[2] - this.lastFeet[2]);
-           this.speed += (ee / ae - this.speed) * Math.min(ae / .15, 1)
+         this.glbTakenCount.set(tt, (null !== (ht = this.glbTakenCount.get(tt)) && void 0 !== ht ? ht : 0) + 1), void 0 === pt ? this.glbImages.delete(tt) : this.glbImages.set(tt, pt);
+         const Lt = [];
+         for (const {
+             key: Rt
+           }
+           of this.loading.values()) Rt.kind === kt.Glb && Rt.word === tt && Lt.push(Rt);
+         for (let Rt = this.ready.length - 1; Rt >= 0; Rt--) {
+           const {
+             key: pt,
+             id: ht
+           } = this.ready[Rt];
+           pt.kind === kt.Glb && pt.word === tt && (this.ready.splice(Rt, 1), null !== ht && (this.answered.delete(ht), this.release(ht)), Lt.push(pt))
```

#### 13. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L234-L248` → after: `L183-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L183-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L183-L200) · [Before (L234-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L234-L248)

```diff
-         this.lastFeet[0] = je[0], this.lastFeet[1] = je[1], this.lastFeet[2] = je[2];
-         const oe = this.speed > .3;
-         this.stillS = oe ? 0 : this.stillS + ae;
-         const ie = this.stillS >= .6 && !this.tricking(Me) ? "perched" : "flying";
-         "flying" === ie && "perched" === Re.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += ae, this.stepTrick(Me, "flying" === ie && oe && this.sinceTakeOffS >= .4, ae), Re.mode = ie, Re.moving = oe;
-         const Ae = Math.sin(le),
-           we = Math.cos(le);
-         "perched" === ie ? (Ke(re, je, Me.perchOffset, Ae, we), re[1] += ee.headTopY - je[1]) : (Ke(re, je, Me.followOffset, Ae, we), re[1] += Ye(Me, ee.timeS));
-         const {
-           pos: fe
-         } = Re, Ne = Math.hypot(re[0] - fe[0], re[1] - fe[1], re[2] - fe[2]);
-         if (!this.started || Ne > 8 || "perched" === ie && (this.perchLocked || Ne < .05)) this.perchLocked = this.started && "perched" === ie, fe[0] = re[0], fe[1] = re[1], fe[2] = re[2], ne[0] = ne[1] = ne[2] = 0;
-         else {
-           const ee = Me.followStiffness;
-           for (let Qe = 0; Qe < 3; Qe++) ne[Qe] += (ee * ee * (re[Qe] - fe[Qe]) - 2 * ee * ne[Qe]) * ae, fe[Qe] += ne[Qe] * ae
+         this.loadAgain(Lt)
+       }
+       onEvent(tt) {
+         if (this.Wr) return;
+         const pt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
+         for (let ht = 0; ht + 8 <= tt.byteLength; ht += 8) {
+           const tt = pt.getUint8(ht),
+             Lt = pt.getUint32(ht + 4, !0);
+           if (tt === et) {
+             this.answered.delete(Lt), this.release(Lt);
+             continue
+           }
+           const Rt = {
+             kind: pt.getUint8(ht + 1),
+             index: pt.getUint8(ht + 2),
+             word: Lt
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L254-L255` → after: `L203-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L203-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L203-L210) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L254-L255)

```diff
-       reset() {
-         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
+       reload(tt, pt) {
+         const ht = ht => tt.includes(ht.kind) && (void 0 === pt || pt(ht)),
+           Lt = new Map;
+         for (const Rt of this.answered.values()) ht(Rt) && Lt.set(it(Rt), Rt);
+         for (const [Rt, {
+             key: At
+           }] of this.loading) ht(At) && Lt.set(Rt, At);
+         this.loadAgain(Lt.values())
```

#### 15. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L257-L258` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L212-L213) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L257-L258)

```diff
-       tricking(ee) {
-         return void 0 !== ee.trick && this.trickS < ee.trick.lengthS
+       loadAgain(tt) {
+         for (const pt of tt) this.loading.delete(it(pt)), this.want(pt)
```

#### 16. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L260-L266` → after: `L215-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L215-L220) · [Before (L260-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L260-L266)

```diff
-       stepTrick(ee, Qe, je) {
-         var le;
-         this.trickS += je;
-         const {
-           trick: Me
-         } = ee;
-         Me && void 0 !== (null === (le = ee.clips) || void 0 === le ? void 0 : le.trick) && Qe && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Me)), this.untilTrickS -= je, this.untilTrickS <= 0 && !this.tricking(ee) && (this.trickS = 0, this.untilTrickS = … [truncated]
+       drain(tt) {
+         if (null !== tt)
+           for (; this.ready.length > 0;) {
+             if (!tt(bt, 0, this.ready[0].record)) return;
+             this.ready.shift()
+           }
```

#### 17. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L268-L273` → after: `L222-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L222-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L222-L279) · [Before (L268-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L268-L273)

```diff
-       trickGap(ee) {
-         let {
-           minGapS: Qe,
-           maxGapS: je
-         } = ee;
-         return Qe + (je - Qe) * this.random()
+       dispose() {
+         this.Wr = !0, this.loading.clear(), this.ready.length = 0;
+         for (const tt of this.answered.keys()) this.release(tt);
+         this.answered.clear()
+       }
+       want(tt) {
+         const pt = it(tt);
+         if (this.loading.has(pt)) return;
+         const ht = {
+           key: tt
+         };
+         this.loading.set(pt, ht), this.loadKey(tt).then((Lt => {
+           this.Wr || this.loading.get(pt) !== ht ? this.release(Lt.id) : (this.loading.delete(pt), this.answered.set(Lt.id, tt), this.ready.push({
+             record: ot(tt, Tt, Lt),
+             key: tt,
+             id: Lt.id
+ ... (42 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L275-L276` → after: `L281-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L281-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L281-L300) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L275-L276)

```diff
-       Se(ee, Qe) {
-         return "perched" === ee ? this.perchLocked ? "perch" : "land" : this.tricking(Qe) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
+       async glbImage(tt) {
+         var pt;
+         let ht = this.glbImages.get(tt.word);
+         if (void 0 === ht) {
+           const pt = this.glbTakenCount.get(tt.word),
+             Lt = qt(await this.sources.glbUrl(tt.word), tt);
+           try {
+             ht = Bt(await this.fetchFile(Lt))
+           } catch (Rt) {
+             throw new At.e("fetch", Lt, {
+               cause: Rt
+             })
+           }
+           this.glbTakenCount.get(tt.word) === pt && this.glbImages.set(tt.word, ht)
+         }
+         const Lt = null === (pt = ht) || void 0 === pt ? void 0 : pt[tt.index];
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L280-L281` → after: `L304-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L304-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L304-L310) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L280-L281)

```diff
-     function Ye(ee, Qe) {
-       return ee.bobAmplitude * Math.sin(2 * Math.PI * ee.bobHz * Qe)
+     function it(tt) {
+       let {
+         kind: pt,
+         index: ht,
+         word: Lt
+       } = tt;
+       return `${pt}:${ht}:${Lt}`
```

#### 20. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L285-L292` → after: `L314-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L314-L317) · [Before (L285-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L285-L292)

```diff
-       let je = ae.i;
-       for (const ne of Re) {
-         const Re = ee[ne];
-         if (void 0 === Re) continue;
-         const Ye = (0, le.c)(ae.e[ne], Re);
-         void 0 !== Ye && Ye > je && !oe((0, le.c)(Me.g[ne], Re), Qe) && (je = Ye)
-       }
-       return (je - ae.i) / 64
+       if (null === tt) throw new At.e("fetch", `no URL for image ${it(pt)}`, {
+         cause: null
+       });
+       return tt
```

#### 21. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L295-L301` → after: `L320-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L320-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L320-L324) · [Before (L295-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L295-L301)

```diff
-     function oe(ee, Qe) {
-       var je;
-       const le = null !== (je = null === ee || void 0 === ee ? void 0 : ee.attachments) && void 0 !== je ? je : [];
-       return le.length > 0 && le.every((ee => {
-         var je, le;
-         return null !== (je = null === (le = ee.hideOnArmourPartsEquip) || void 0 === le ? void 0 : le.some(Qe)) && void 0 !== je && je
-       }))
+     function ot(tt, pt, ht) {
+       var Lt, Rt, At;
+       const bt = new Uint8Array(16),
+         Ut = new DataView(bt.buffer);
+       return Ut.setUint8(0, tt.kind), Ut.setUint8(1, tt.index), Ut.setUint8(2, pt), Ut.setUint32(4, tt.word, !0), Ut.setUint32(8, null !== (Lt = null === ht || void 0 === ht ? void 0 : ht.id) && void 0 !== Lt ? Lt : 0, !0), Ut.setUint16(12, Math.min(null !== (Rt = null === ht ||  … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L304-L306` → after: `L330-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L330-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L330-L351) · [Before (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L304-L306)

```diff
-     function Ke(ee, Qe, je, le, Me) {
-       const [ae, Re, ne] = je;
-       ee[0] = Qe[0] + ae * Me + ne * le, ee[1] = Qe[1] + Re, ee[2] = Qe[2] - ae * le + ne * Me
+     function Bt(tt) {
+       var pt;
+       const ht = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
+       if (tt.byteLength < 20 || ht.getUint32(0, !0) !== It || ht.getUint32(16, !0) !== Qt) return [];
+       let Lt, Rt = 20 + ht.getUint32(12, !0);
+       try {
+         Lt = JSON.parse((new TextDecoder).decode(tt.subarray(20, Rt)))
+       } catch {
+         return []
+       }
+       for (; Rt + 8 <= tt.byteLength && ht.getUint32(Rt + 4, !0) !== Yt;) Rt += 8 + ht.getUint32(Rt, !0);
+       const At = null !== (pt = Lt.images) && void 0 !== pt ? pt : [];
+       if (0 === At.length || Rt + 8 > tt.byteLength) return At.map((() => null));
+       const bt = tt.subarray(Rt + 8, Math.min(tt.byteLength, Rt + 8 + ht.getUint32(Rt, !0)));
+       return At.map((tt => {
+         var pt, ht, Rt;
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L309` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L354) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L309)

```diff
-   42864: (ee, Qe, je) => {
+   45524: (tt, pt, ht) => {
```

#### 24. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L313-L327` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L358-L359) · [Before (L313-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L313-L327)

```diff
-     var le = je(458),
-       Me = je.n(le);
-     const ae = [0, 0, 0];
- 
-     function Re(ee, Qe, je, le, Re, ne) {
-       const Ye = le ? ee.cameraRotationOffset : Me().ZERO;
-       Me().set(ae, Re[0], Re[1], 0), Me().nf(ae, ae, Me().ZERO, ee.GK + ee.FN[2] + Ye[2]), Me().ti(ae, ae, Me().ZERO, je + ee.FN[0] + Ye[0]), Me().GA(ae, ae, Me().ZERO, Qe + ee.FN[1] + Ye[1]), Me().add(ne, ne, ae)
-     }
-   },
-   43151: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => ae
-     });
-     var le = je(40907),
-       Me = je(41745);
+     var Lt = ht(39684),
+       Rt = ht(2795);
```

#### 25. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L329-L334` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L361-L362) · [Before (L329-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L329-L334)

```diff
-     function ae(ee, Qe) {
-       var je;
-       ee.blendMode = Qe.blendMode, ee.minLifeTime = Qe.minLifeTime, ee.maxLifeTime = Qe.maxLifeTime, ee.minSize = Qe.minSize, ee.maxSize = Qe.maxSize, ee.minEmitPower = Qe.minEmitPower, ee.maxEmitPower = Qe.maxEmitPower;
-       const ae = null !== (je = Qe.gravity) && void 0 !== je ? je : [0, 0, 0];
-       ee.gravity = new le.Qf(ae[0], ae[1], ae[2]);
-       for (const le of Qe.colorGradients) ee.addColorGradient(le.timeFraction, (0, Me.l)(le.minColor), le.maxColor ? (0, Me.l)(le.maxColor) : void 0)
+     function At() {
+       (0, Rt.e)() && (0, Lt.j)()
```

#### 26. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L337` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L365) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L337)

```diff
-   42724: (ee, Qe, je) => {
+   45628: (tt, pt, ht) => {
```

#### 27. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L339` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L367-L368) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L339)

```diff
-       d: () => ce,
+       b: () => kt,
+       c: () => At,
```

#### 28. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L341-L344` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L370) · [Before (L341-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L341-L344)

```diff
-       h: () => Se,
-       i: () => Fe,
-       l: () => ge,
-       o: () => pe
+       i: () => bt
```

#### 29. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L346-L363` → after: `L372-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L372-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L372-L429) · [Before (L346-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L346-L363)

```diff
-     var le = je(439),
-       Me = je(42736),
-       ae = je(4961),
-       Re = je(4968),
-       ne = je(42730),
-       Ye = je(42734),
-       re = je(20),
-       oe = je(127),
-       Ke = je(5110),
-       ie = je(117),
-       Ae = je(795),
-       we = je(42),
-       fe = je(976),
-       Ne = je(5695),
-       Pe = je(788);
-     const me = {
- ... (2 more removed lines; see GitHub link above)
+     var Lt = ht(45616),
+       Rt = ht(40156);
+     const At = new class {
+       constructor() {
+         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
+       }
+       get current() {
+         return void 0 === this.session ? this.page : this.session
+       }
+       setPageFiles(tt) {
+         this.change((() => {
+           this.page = tt
+         }))
+       }
+       setSessionFiles(tt) {
+         const pt = void 0 !== this.session && void 0 === tt;
+ ... (42 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L366-L416` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L432-L433) · [Before (L366-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L366-L416)

```diff
-     function pe(ee) {
-       var Qe;
-       const je = null !== (Qe = oe.currentUrl.getSearchParam(ee)) && void 0 !== Qe ? Qe : we.i.getItem(ee);
-       return null === je || void 0 === je || "" === je ? null : "0" !== je && "false" !== je && !1 !== je && 0 !== je
-     }
-     async function ce(ee, Qe) {
-       (0, ae.x)(null);
-       const je = (0, Re.l)((0, Re.k)(Qe.useWebGpu, !0));
-       (0, ie.setWebGpuRequested)("lite" === je.requested && (0, ie.getWebGpuSupported)());
-       const ne = (0, Re.e)(je.source);
-       null !== ne && console.info(`Renderer: ${je.requested} from ${ne}`), null !== je.fallbackReason && console.warn(`Renderer: ${je.fallbackReason}`);
-       let oe = je.fallbackReason;
-       if ("webgl2" !== je.choice) {
-         const ne = await async function(ee, Qe, je, Re) {
-           const ne = await (0, ie.probeWebGpuAdapter)();
-           if ("usable" !== ne) return (0, ie.setWebGpuFallbackReason)(ne), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
- ... (35 more removed lines; see GitHub link above)
+     function bt(tt, pt) {
+       return {
```

#### 31. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L418-L421` → after: `L435-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L435-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L435-L448) · [Before (L418-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L418-L421)

```diff
-         choice: "webgl2",
-         fallbackReason: oe
-       }), re.d.followGameGpu(null), {
-         lite: null
+         armourAtlasUrl: () => {
+           var ht, Lt;
+           return null !== (ht = null === (Lt = pt()) || void 0 === Lt ? void 0 : Lt.armourAtlasUrl()) && void 0 !== ht ? ht : tt.armourAtlasUrl()
+         },
+         lifeformAtlasUrl: ht => Gt(pt(), (tt => tt.LIFEFORM_ATLAS_PATHS[ht]), (() => tt.lifeformAtlasUrl(ht))),
+         groupAtlasUrl: ht => Gt(pt(), (tt => tt.GROUP_ATLAS_PATHS[ht]), (() => tt.groupAtlasUrl(ht))),
+         particleItemUrl: Lt => et(pt(), (async () => {
+           const tt = await ht.e(49).then((() => ht(58824))).catch((() => null));
+           return (null === tt || void 0 === tt ? void 0 : tt.particleItemSprite(Lt)) || null
+         }), (() => tt.particleItemUrl(Lt))),
+         blockImageUrl: ht => et(pt(), (async () => {
+           var tt, pt;
+           return null !== (tt = null === (pt = await Ut()) || void 0 === pt ? void 0 : pt.blockImageName(ht)) && void 0 !== tt ? tt : null
+         }), (() => tt.blockImageUrl(ht)))
```

#### 32. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L426-L429` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L453) · [Before (L426-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L426-L429)

```diff
-       return Promise.all([je.e(324), je.e(325), je.e(322), je.e(332), je.e(326), je.e(331), je.e(329), je.e(321), je.e(334), je.e(350), je.e(333), je.e(327), je.e(328), je.e(311), je.e(0)]).then((() => je(57380)))
-     }
-     async function Se() {
-       return (await ve()).createSceneParticleSystem
+       return (0, Rt.n)().catch((() => null))
```

#### 33. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L431-L436` → after: `L455-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L455-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L455-L471) · [Before (L431-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L431-L436)

```diff
-     async function he() {
-       Promise.all([je.e(324), je.e(666)]).then((() => je(57458))).then((ee => {
-         ee.installImageBitmapTextureLoader()
-       })).catch((() => {}));
-       const [ee, Qe] = await Promise.all([ve(), Promise.all([je.e(324), je.e(325), je.e(322), je.e(332), je.e(326), je.e(331), je.e(329), je.e(321), je.e(334), je.e(350), je.e(333), je.e(327), je.e(328), je.e(311), je.e(0)]).then((() => je(57471))), Promise.all([je.e(324), je.e(3 … [truncated]
-       return (0, ne.g)(Qe.SkyMaterial), ee.default
+ 
+     function Gt(tt, pt, ht) {
+       return et(tt, (async () => {
+         var tt;
+         const ht = await Ut(),
+           Lt = null === ht ? null : pt(ht),
+           Rt = null !== (tt = null === Lt || void 0 === Lt ? void 0 : Lt.slice(Lt.lastIndexOf("/") + 1)) && void 0 !== tt ? tt : null;
+         return "Player_Atlas" === Rt ? null : Rt
+       }), ht)
+     }
+     async function et(tt, pt, ht) {
+       if (null !== tt) {
+         const ht = await pt(),
+           Lt = null === ht ? null : tt.textureUrl(ht);
+         if (null !== Lt) return Lt
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L440` → after: `L476-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L476-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L476-L486) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L440)

```diff
-       return "lite" === (0, Re.l)((0, Re.k)(ee, !1)).choice && (0, ie.getWebGpuSupported)() && !we.i.getItem(Pe.K)
+       const pt = [Lt.i.ArmourAtlas, Lt.i.LifeformAtlas, Lt.i.GroupAtlas, Lt.i.BlockImage, Lt.i.Particle];
+       tt.reload(pt, (tt => {
+         switch (tt.kind) {
+           case Lt.i.Particle:
+             return tt.index === Lt.l.Item;
+           case Lt.i.LifeformAtlas:
+             return tt.word !== kt;
+           default:
+             return !0
+         }
+       }))
```

#### 35. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L443-L445` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L498-L500) · [Before (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L443-L445)

```diff
-     function Fe(ee) {
-       Ge(ee) || he().catch((ee => {
-         console.warn("Failed to prefetch noa's Babylon backend.", ee)
+     function Rt() {
+       Gt((() => {
+         window.location.reload()
```

#### 36. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L450-L453` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L509-L510) · [Before (L450-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L450-L453)

```diff
-       (0, Ne.g)((() => {
-         Ge(ee) ? (0, ae.o)().load().catch((ee => {
-           console.warn("Failed to prefetch the Lite renderer.", ee)
-         })) : Fe(ee)
+       Gt((() => {
+         window.location.replace(tt(window.location.href))
```

#### 37. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L467-L468` → after: `L515-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L515-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L515-L522) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L467-L468)

```diff
-       var Qe;
-       return null !== (Qe = ee.parentElement) && void 0 !== Qe ? Qe : ee
+       Promise.resolve().then((() => ht(111))).then((pt => {
+         let {
+           currentUrl: ht
+         } = pt;
+         bt((() => ht.mergeSearchParamsInto(tt)))
+       }), (() => {
+         bt((() => tt))
+       }))
```

#### 38. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L471-L475` → after: `L525-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L525-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L525-L538) · [Before (L471-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L471-L475)

```diff
-     function ne(ee, Qe) {
-       if (ee.clientWidth <= 0 || ee.clientHeight <= 0 || Me.e.isHeld()) return null;
-       const je = (0, ae.m)(),
-         [Re, ne] = Qe.size(je);
-       return (0, ae.r)(Re, ne, je, le.d.get("clientEscMenuOptions").pixelScale)
+     function Gt(tt) {
+       null !== window.onbeforeunload ? Promise.resolve().then((() => ht(2169))).then((pt => {
+         let {
+           prepareForUnloadWithoutConfirmation: ht
+         } = pt;
+         try {
+           ht()
+         } catch (Lt) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Lt), window.onbeforeunload = null
+         }
+         tt()
+       }), (() => {
+         window.onbeforeunload = null, tt()
+       })) : tt()
```

#### 39. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L478` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L541) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L478)

```diff
-   42881: (ee, Qe, je) => {
+   45518: (tt, pt, ht) => {
```

#### 40. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L480-L481` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L543-L544) · [Before (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L480-L481)

```diff
-       e: () => le,
-       i: () => Me
+       c: () => et,
+       f: () => kt
```

#### 41. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L483-L487` → after: `L546-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L546-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L546-L559) · [Before (L483-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L483-L487)

```diff
-     const le = 2.2;
- 
-     function Me(ee) {
-       let Qe = 0;
-       return ee > 5 && (Qe = .12 * Math.min(ee - 5, 15), ee > 20 && (Qe += .01 * (ee - 20))), 1.4 + Qe
+     var Lt = ht(39718),
+       Rt = ht(45494),
+       At = ht(6240),
+       bt = ht(969),
+       Ut = ht(39987),
+       Gt = ht(45524);
+     async function et(tt, pt) {
+       return await Promise.all([(0, At.g)(void 0, !0), (0, bt.j)()]), (0, Gt.e)(), (0, Lt.n)(tt, Rt.f, {
+         ...pt,
+         memoryMaximumBytes: (0, Ut.p)()
+       })
+     }
+     async function kt() {
+       return await (0, At.g)(void 0, !0), (0, Lt.q)((0, Ut.p)())
```

#### 42. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L490` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L562) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L490)

```diff
-   42859: (ee, Qe, je) => {
+   45558: (tt, pt, ht) => {
```

#### 43. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L497-L500` → after: `L567-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L567-L569) · [Before (L497-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L497-L500)

```diff
-       n: () => re,
-       q: () => Ke,
-       t: () => oe,
-       v: () => fe
+       k: () => Qt,
+       m: () => It,
+       n: () => Bt
```

#### 44. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L502-L507` → after: `L571-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L571-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L571-L579) · [Before (L502-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L502-L507)

```diff
-     var le = je(40907),
-       Me = je(41212),
-       ae = je(42864);
-     const Re = 0,
-       ne = 1,
-       Ye = 18;
+     var Lt = ht(833),
+       Rt = ht(22),
+       At = ht(26),
+       bt = ht(5336),
+       Ut = ht(1526),
+       Gt = ht(37345),
+       et = ht(938),
+       kt = ht(97),
+       mt = ht(826);
```

#### 45. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L509-L510` → after: `L581-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L581-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L581-L591) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L509-L510)

```diff
-     function re(ee) {
-       return !1 !== ee && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
+     function Tt() {
+       var tt;
+       const pt = (0, bt.N)(),
+         ht = function(tt, pt) {
+           return {
+             sampleCount: tt.antiAliasing ? 4 : 1,
+             n: (0, bt.D)(tt.pixelScale, pt),
+             pixelated: (0, bt.z)(tt.pixelSmoothing)
+           }
+         }(Rt.b.get("clientEscMenuOptions"), pt);
+       return ht.sampleCount > 1 && (0, Gt.d)() && (ht.sampleCount = 1), ht.n = null !== (tt = (0, Gt.t)()) && void 0 !== tt ? tt : ht.n, Lt.f.includes((0, kt.getSoftwareRenderer)()) && (ht.sampleCount = 1, ht.n = Math.max(ht.n, (0, bt.D)(mt.o.pixelScale, pt))), ht
```

#### 46. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L513-L514` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L598-L599) · [Before (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L513-L514)

```diff
-     function oe(ee, Qe) {
-       return null !== ee && void 0 !== ee ? ee : Qe
+     function it() {
+       for (const tt of ft) tt()
```

#### 47. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L517-L518` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L602-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L602-L607) · [Before (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L517-L518)

```diff
-     function Ke(ee, Qe, je) {
-       return Qe && !je ? Math.max(1, ee / Ye) : 1
+     function qt() {
+       if (null === Ot) {
+         const tt = document.createElement("div");
+         tt.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", tt.setAttribute("aria-hidden", "true"), document.body.append(tt), rt = tt, Ot = new bt.e(tt, it)
+       }
+       return Ot
```

#### 48. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L524-L530` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L611-L613) · [Before (L524-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L524-L530)

```diff
-       const Qe = ee.camera,
-         je = Math.min(Qe.Xee, Qe.lQe),
-         le = 0 !== je ? Qe.rQe() : ee.qL.Iee(Qe.Cee).oQe,
-         Me = je * ee.bloxd.iQe(ee.TE),
-         Re = Qe.vQe();
-       for (let ae = 0; ae < 3; ae++) Ae[ae] = le[ae] - Re[ae] * Me;
-       return (0, ae.e)(Qe, Qe.heading, Qe.pitch, 0 !== je, ee.CK.zQe().LQe, Ae), Ae
+       const pt = (0, bt.n)(),
+         [ht, Lt] = qt().size(pt);
+       return (0, bt.i)(ht, Lt, pt, tt.n)
```

#### 49. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L533-L585` → after: `L616-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L616-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L616-L622) · [Before (L533-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L533-L585)

```diff
-     function fe(ee, Qe, je, Me) {
-       const ae = ee.qL.WMe(je),
-         Re = ae.offset;
-       Re[0] = Re[1] = Re[2] = 0;
-       const ne = ee.qL.WMe(Qe);
-       if (Me || !ne || !ae.mesh.isEnabled() || !ae.mesh.isVisible) return 1;
-       const Ye = ee.qL.Iee(je).oQe,
-         re = we(ee),
-         oe = ee.camera.vQe(),
-         Ke = re[0] - Ye[0],
-         Ae = re[1] - Ye[1],
-         fe = re[2] - Ye[2];
-       if (-(oe[0] * Ke + oe[1] * Ae + oe[2] * fe) <= 0 || Math.hypot(Ke, Ae, fe) < .1) return 1;
-       const Ne = ee.CK.yE().getFrameId();
-       let Pe = ie.get(ne);
-       if (Pe || (Pe = {
- ... (37 more removed lines; see GitHub link above)
+     function It(tt) {
+       var pt, ht, Lt, Rt;
+       const At = (0, bt.n)(),
+         [Gt, et] = qt().size(At);
+       if (Gt <= 0 || et <= 0) return null;
+       const kt = (0, bt.i)(Gt, et, At, Tt().n);
+       return (0, bt.h)(tt, kt), tt.style.left = `${null!==(pt=null===(ht=Kt)||void 0===ht?void 0:ht.rect.left)&&void 0!==pt?pt:0}px`, tt.style.top = `${null!==(Lt=null===(Rt=Kt)||void 0===Rt?void 0:Rt.rect.top)&&void 0!==Lt?Lt:0}px`, (0, Ut.Y)(tt.style, Kt), kt
```

#### 50. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L599-L609` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L626) · [Before (L599-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L599-L609)

```diff
-       return `\n\t\t\t\t${(0,ne.s)(ee,"mat2","rotate",[{name:"ang",type:"float"}],`\
-       n\ t\ t\ t\ t\ t$ {
-         (0, ne.w)(ee, "float", "s", "sin(ang)")
-       }\
-       n\ t\ t\ t\ t\ t$ {
-         (0, ne.w)(ee, "float", "c", "cos(ang)")
-       }\
-       n\ t\ t\ t\ t\ treturn $ {
-         (0, ne.k)(ee, "mat2", "c", "s", "-s", "c")
-       };\
-       n\ t\ t\ t\ t`)}\n\t\t\t`
+       Kt = tt, qt(), (0, Ut.P)(rt.style, tt, ""), it()
```

#### 51. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L613-L616` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L630) · [Before (L613-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L613-L616)

```diff
-       let je = (0, ne.pb)(ee, "skele" + (Qe - 1));
-       for (let Me = Qe - 2; Me >= 0; Me--) je = (0, ne.jb)(ee, `boneIdx == ${Me}`, (0, ne.pb)(ee, `skele${Me}`), je);
-       const le = "bone.yz + rotate(bone.x) * pivot - pivot";
-       return `\n\t\t\t\t${(0,ne.w)(ee,"int","boneIdx",(0,ne.lb)(ee,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,ne.w)(ee,"vec3","bone",je)}\n\t\t\t\t${(0,ne.w)(ee,"vec2","pivot",(0,ne.k)(ee,"vec2","0.0",`${(0,ne.vb)(ee,"position")}.z`))}\n\t\t\t\t${(0,ne.T)(ee)?`positi … [truncated]
+       tt.style.imageRendering = (0, bt.O)(pt.pixelated)
```

#### 52. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L619-L620` → after: `L633-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L633-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L633-L641) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L619-L620)

```diff
-     function oe(ee) {
-       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,ne.k)(ee,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
+     function Bt(tt, pt) {
+       const ht = (0, At.o)("appManagerUpdated|clientEscMenuOptions", (() => {
+           Yt(tt, Tt()), pt()
+         })),
+         Lt = (0, Gt.G)(pt),
+         Rt = (0, et.l)(pt);
+       return qt(), ft.add(pt), () => {
+         ht(), Lt(), Rt(), ft.delete(pt)
+       }
```

#### 53. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L665` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L644) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L665)

```diff
-   42679: (ee, Qe, je) => {
+   45635: (tt, pt, ht) => {
```

#### 54. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L667-L668` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L646) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L667-L668)

```diff
-       e: () => oe,
-       i: () => Ke
+       d: () => At
```

#### 55. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L670-L703` → after: `L648-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L648-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L648-L668) · [Before (L670-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L670-L703)

```diff
-     var le = je(41061),
-       Me = je(41160),
-       ae = je(41069),
-       Re = je(41077);
-     const ne = "bloxdTextLodBias",
-       Ye = [{
-         name: ne,
-         type: "float"
-       }],
-       re = "bloxdTextSample",
-       oe = {
-         planes: -.5,
-         boards: -.5
-       },
-       Ke = {
-         name: "TextSampler",
- ... (18 more removed lines; see GitHub link above)
+     var Lt = ht(45643),
+       Rt = ht(45628);
+     const At = new class {
+       constructor(tt) {
+         this.pack = tt, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, tt.onWanted((() => {
+           this.release()
+         }))
+       }
+       setGame(tt) {
+         if (void 0 === tt && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const pt = this.inGame();
+         if (this.game = tt, this.update(), this.inGame() !== pt)
+           for (const ht of this.gameListeners) ht()
+       }
+       inGame() {
+ ... (5 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L705-L737` → after: `L670-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L670-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L670-L693) · [Before (L705-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L705-L737)

```diff
-       };
-     (0, Re.l)(Ke)
-   },
-   42730: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => re,
-       g: () => ne,
-       i: () => Ye
-     });
-     var le = je(41208),
-       Me = je(41087);
-     const ae = new Set;
-     let Re = null;
- 
-     function ne(ee) {
-       Re = ee
- ... (17 more removed lines; see GitHub link above)
+       }
+       unwantedLeave(tt) {
+         tt && void 0 !== this.game ? this.hold = {
+           game: this.game
+         } : this.release()
+       }
+       rejoinHold() {
+         return this.hold
+       }
+       releaseHold(tt) {
+         null !== tt && tt === this.hold && this.release()
+       }
+       release() {
+         if (null === this.hold) return;
+         const tt = this.endedWhileHeld;
+         this.hold = null, this.endedWhileHeld = !1, tt && this.setGame(void 0)
+ ... (8 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L739` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L695) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L739)

```diff
-   42855: (ee, Qe, je) => {
+   45626: (tt, pt, ht) => {
```

#### 58. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L743-L748` → after: `L698-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L698-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L698-L701) · [Before (L743-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L743-L748)

```diff
-       f: () => Oe,
-       g: () => iQ,
-       j: () => YQ,
-       n: () => nQ,
-       o: () => ke,
-       q: () => Ze,
+       i: () => It,
+       m: () => Gt,
+       p: () => Mt,
+       s: () => mt,
```

#### 59. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L751` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L704) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L751)

```diff
-       z: () => AQ
+       w: () => lt
```

#### 60. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L753-L873` → after: `L706-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L706-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L706-L712) · [Before (L753-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L753-L873)

```diff
-     var le = je(1412),
-       Me = je(1474),
-       ae = je(439),
-       Re = je(706),
-       ne = je(2545),
-       Ye = je(1687),
-       re = je(6085),
-       oe = je(6118),
-       Ke = je(2981),
-       ie = je(41113),
-       Ae = je(41099),
-       we = je(41784),
-       fe = je(41369),
-       Ne = je(41245),
-       Pe = je(41032),
-       me = je(42859),
- ... (105 more removed lines; see GitHub link above)
+     var Lt = ht(3050);
+     const Rt = 8388608,
+       At = 1e3,
+       bt = 3e4;
+     class Ut extends Error {
+       constructor(tt, pt, ht) {
+         super(`${"fetch"===tt?"fetching":"decoding"} ${pt} failed`, ht), this.stage = tt, this.source = pt, this.name = "ShellImageError"
```

#### 61. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L876-L878` → after: `L715-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L715-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L715-L718) · [Before (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L876-L878)

```diff
- 
-     function Xe(ee) {
-       return ee && void 0 !== ee.str
+     async function Gt(tt) {
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.J,
+         ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return Tt(await et(tt, pt), "string" === typeof tt ? tt : null, ht)
```

#### 62. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L880-L882` → after: `L720-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L720-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L720-L728) · [Before (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L880-L882)

```diff
- 
-     function xe(ee) {
-       return ee && "object" === typeof ee && "icon" in ee && !("mainRGB" in ee)
+     async function et(tt, pt) {
+       if ("string" !== typeof tt) return tt;
+       try {
+         return await pt(tt)
+       } catch (ht) {
+         throw new Ut("fetch", tt, {
+           cause: ht
+         })
+       }
```

#### 63. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L886` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L733) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L886)

```diff
-       return ee && "object" === typeof ee && "mainRGB" in ee
+       kt = tt
```

#### 64. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L888-L892` → after: `L735-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L735-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L735-L767) · [Before (L888-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L888-L892)

```diff
- 
-     function Ve(ee) {
-       var Qe, je;
-       const le = null !== (Qe = Xe(ee) ? null === (je = ee.style) || void 0 === je ? void 0 : je.fontSize : void 0) && void 0 !== Qe ? Qe : `${se.DEFAULT_FONT_SIZE}px`;
-       return be.text(Number(le.replace("px", "")))
+     async function Tt(tt, pt, ht) {
+       const Lt = kt,
+         Rt = null === Lt ? 0 : performance.now();
+       let At, bt = 0;
+       try {
+         const pt = new Blob([tt.slice()], {
+             type: "image/png"
+           }),
+           Rt = createImageBitmap(pt, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             imageOrientation: ht
+           });
+         bt = null === Lt ? 0 : performance.now(), At = await Rt
+       } catch (Gt) {
+         throw new Ut("decode", null !== pt && void 0 !== pt ? pt : `${tt.byteLength} bytes`, {
+ ... (17 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L897-L911` → after: `L779-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L779-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L779-L782) · [Before (L897-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L897-L911)

```diff
-       const je = null !== (Qe = Object.hasOwn(ye.c, ee) ? ye.c[ee] : null) && void 0 !== Qe ? Qe : (0, Ye.e)(ee, (0, Ye.k)(ee));
-       return je || console.warn(`Unknown rank icon "${ee}" \u2014 not in the bundled Font Awesome subset.`), je
-     }
- 
-     function Ze(ee) {
-       return Ee(ee) ? "" : De(ee)
-     }
- 
-     function De(ee) {
-       if (!Xe(ee)) return "";
-       if ("string" === typeof ee.str) return ee.str;
-       if ("translationKey" in ee.str) {
-         const Qe = Me.h.get().getCurrentLanguageCode(),
-           je = (0, le.v)(ee.str.params, Fe.e.shown);
-         return (0, le.z)(Qe, ee.str.translationKey, je)
+       if (Ot = tt, null !== tt) {
+         null === (pt = tt.eUt) || void 0 === pt || pt.call(tt, Bt);
+         for (const [pt, ht] of rt) Qt(tt, pt, ht);
+         rt.clear()
```

#### 66. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L916-L943` → after: `L786-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L786-L787) · [Before (L916-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L916-L943)

```diff
-     function eQ(ee, Qe) {
-       if ((0, he.F)(ee) || 0 === ee.length) return {
-         width: 0,
-         height: 0,
-         sizeCache: []
-       };
-       let je = 0;
-       for (const Re of ee) {
-         const ee = KQ(Re);
-         je = Math.max(je, ee)
-       }
-       const le = je + se.VERTICAL_PADDING,
-         Me = [];
-       let ae = 0;
-       ae += lQ(void 0, ee[0]);
-       for (let Re = 0; Re < ee.length; Re++) {
- ... (12 more removed lines; see GitHub link above)
+     function Qt(tt, pt, ht) {
+       Kt.has(pt) && void 0 !== tt.OUt ? tt.OUt(pt, ht) : tt.kUt(pt, ht)
```

#### 67. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L947-L957` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L791) · [Before (L947-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L947-L957)

```diff
-       if (xe(ee)) return KQ(ee);
-       if (Ee(ee)) return ee.icon === Re.k ? ne.e + se.HORIZONTAL_PADDING : function(ee) {
-         const Qe = ue(ee);
-         if (!Qe) return de;
-         const [je, le] = Qe.icon;
-         return de * (je / le)
-       }(ee.icon) + se.HORIZONTAL_PADDING;
-       const je = Ve(ee);
-       return function(ee, Qe, je) {
-         return je.font = Qe, je.measureText(ee).width
-       }(De(ee), je, Qe)
+       Ot ? Qt(Ot, tt, pt) : rt.set(tt, pt)
```

#### 68. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L961-L972` → after: `L795-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L795-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L795-L802) · [Before (L961-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L961-L972)

```diff
-       return Xe(ee) || xe(ee)
-     }
- 
-     function lQ(ee, Qe) {
-       const je = jQ(ee),
-         le = jQ(Qe);
-       return void 0 === ee && !le || !je && void 0 === Qe ? 0 : je !== le ? .5 * se.HORIZONTAL_PADDING : 0
-     }
-     let MQ;
- 
-     function aQ() {
-       return MQ ??= document.createElement("canvas").getContext("2d"), MQ
+       const pt = Kt.get(tt);
+       void 0 === pt || pt.decoding || (pt.decoding = !0, Tt(pt.bytes, pt.url, pt.orientation).then((ht => {
+         pt.decoding = !1, Kt.get(tt) === pt ? (pt.failures = 0, Yt(tt, ht)) : ht.close()
+       }), (ht => {
+         pt.decoding = !1, pt.failures++, 1 === pt.failures && console.warn(`shellImages: decoding image ${tt} again failed; trying again until it decodes`, ht), setTimeout((() => {
+           Bt(tt)
+         }), Math.min(At * 2 ** (pt.failures - 1), bt))
+       })))
```

#### 69. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L976-L983` → after: `L805-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L805-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L805-L807) · [Before (L976-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L976-L983)

```diff
-     function nQ(ee, Qe, je, le, Me) {
-       let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : RQ;
-       Qe += lQ(void 0, ee[0]);
-       for (let Re = 0; Re < ee.length; Re++) {
-         const ne = ee[Re],
-           Ye = YQ(ne, Qe, je, le, Me, void 0, ae);
-         Qe += 0 === Ye ? 0 : Ye + lQ(ne, ee[Re + 1])
-       }
+     function Dt(tt) {
+       const pt = ft++;
+       return Yt(pt, tt), pt
```

#### 70. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L985-L1081` → after: `L809-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L809-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L809-L820) · [Before (L985-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L985-L1081)

```diff
- 
-     function YQ(ee, Qe, je, le, Me, Ye) {
-       var Ae;
-       let we = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : RQ;
-       if (xe(ee)) {
-         const le = KQ(ee);
-         return function(ee, Qe, je, le, Me) {
-           var Re;
-           let ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : RQ;
-           const Ye = (0, ie.h)(Me);
-           je += se.VERTICAL_PADDING / 2;
-           const Ae = ne(),
-             we = (0, Le.m)(ee.icon),
-             fe = (0, Ce.h)(ee.icon);
-           if (fe) {
-             var Ne;
- ... (81 more removed lines; see GitHub link above)
+     async function Mt(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lt.J,
+         Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (At && "string" === typeof pt && function() {
+           if (null === ot) {
+             if ("undefined" === typeof window) return !1;
+             let tt = new URLSearchParams(window.location.search).get("labAtlasReuse");
+             if (null === tt) try {
+               tt = window.localStorage.getItem("labAtlasReuse")
+             } catch {}
+             ot = "off" !== tt
```

#### 71. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1083-L1094` → after: `L822-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L822-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L822-L837) · [Before (L1083-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L1083-L1094)

```diff
-         }(ee, Qe, je, le, Me, we), le
-       }
-       const fe = (0, ie.h)(Me);
-       if (Ee(ee)) {
-         const Me = null !== Ye && void 0 !== Ye ? Ye : QQ(ee, fe);
-         return function(ee, Qe, je, le, Me, ae) {
-           var Ye, re;
-           if (ee.icon === Re.k) {
-             const ee = ae;
-             return void(0, ne.g)(ee, Qe, je, le, Me, ((Qe, je, le, Me, ae, Re) => {
-               Je(ee, Qe, je, le, Me, ae, Re, se.TEXT_SHADOW_WIDTH)
-             }))
+           return ot
+         }()) {
+         const Lt = function(tt, pt, ht, Lt) {
+           const Rt = `${ht} ${tt}`,
+             At = it.get(Rt);
+           if (void 0 === At) {
+             const At = {
+               key: Rt,
+               holders: new Set([Lt]),
+               loaded: Ct(tt, pt, ht, !0)
+             };
+             return it.set(Rt, At), At.loaded.then((tt => {
+               qt.set(tt.id, At)
+             }), (() => {
+               it.get(Rt) === At && it.delete(Rt)
+             })), At.loaded
```

#### 72. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1096-L1135` → after: `L839-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L839-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L839-L842) · [Before (L1096-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L1096-L1135)

```diff
-           ae.fillStyle = ee.mainRGB, ae.fillRect(Qe, je, le, Me);
-           const oe = ue(ee.icon);
-           if (!oe) return;
-           const Ke = (null === (Ye = ee.nameTag) || void 0 === Ye ? void 0 : Ye.iconRGB) || "white",
-             ie = (null === (re = ee.nameTag) || void 0 === re ? void 0 : re.iconShadowRGB) || "black",
-             [Ae, we, , , fe] = oe.icon,
-             Ne = "string" === typeof fe ? fe : fe.join(" "),
-             Pe = de / we,
-             me = Qe + (le - Ae * Pe) / 2,
-             pe = je + (Me - de) / 2,
-             ce = ae;
-           Je(ce, new Path2D(Ne), me, pe, Pe, Ke, ie, se.TEXT_SHADOW_WIDTH)
-         }(ee, Qe, je, Me, le, fe), Me
-       }
-       const Ne = De(ee);
-       if (0 === Ne.length) return 0;
- ... (24 more removed lines; see GitHub link above)
+           if (At.holders.has(Lt)) return null;
+           return At.holders.add(Lt), At.loaded.catch((() => Ct(tt, pt, ht, !0)))
+         }(pt, ht, Rt, tt);
+         if (null !== Lt) return Lt
```

#### 73. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1137-L1187` → after: `L844-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L844-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L844-L864) · [Before (L1137-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L1137-L1187)

```diff
-       return se.DEFAULT_FONT_SIZE
-     }
- 
-     function iQ(ee, Qe, je) {
-       let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-         Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const Re = ee.CK.yE(),
-         ne = (0, ce.h)(ee, `${je}Tex`, le, Me, {
-           mipped: Ae.h.nearestLinearMipLinear,
-           unmipped: Ae.h.nearestLinearMipNearest
-         }),
-         Ye = (0, we.q)(ee.CK, je, (0, fe.k)({
-           width: 1,
-           height: 1
-         }));
- ... (35 more removed lines; see GitHub link above)
+       return Ct(pt, ht, Rt, At)
+     }
+     async function Ct(tt, pt, ht, Lt) {
+       const At = "string" === typeof tt ? tt : null,
+         bt = await et(tt, pt),
+         Ut = await Tt(bt, At, ht),
+         {
+           width: Gt,
+           height: kt
+         } = Ut,
+         mt = ft++;
+       return Lt && Gt * kt * 4 >= Rt && Kt.set(mt, {
+         bytes: bt.slice(),
+         url: At,
+         orientation: ht,
+         decoding: !1,
+ ... (5 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1192-L1220` → after: `L869-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L869-L870) · [Before (L1192-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L1192-L1220)

```diff
-       let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const Me = (0, me.n)(Qe, je, le);
-       return ee.renderingGroupId = Me ? me.b : me.g, Me
-     }
-   },
-   42677: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => re,
-       h: () => Re,
-       k: () => Ye,
-       o: () => ne
-     });
-     var le = je(41113),
-       Me = je(41087),
-       ae = je(42679);
- ... (13 more removed lines; see GitHub link above)
+       const ht = qt.get(pt);
+       void 0 !== ht && (!ht.holders.delete(tt) || ht.holders.size > 0) || Xt(pt)
```

#### 75. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1224` → after: `L874-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L874-L875) · [Before (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L1224)

```diff
-       (0, le.M)(ee, !0, !ee.sampler.noMipmap)
+       const pt = qt.get(tt);
+       void 0 !== pt && pt.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${tt} is shared: releaseHeldImage releases it once its last holder does`) : Xt(tt)
```

#### 76. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1228-L1241` → after: `L879-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L879-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L879-L884) · [Before (L1228-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L1228-L1241)

```diff
-       return {
-         diffuseTexture: ee,
-         useAlphaFromDiffuseTexture: !0,
-         transparencyMode: Me.o.alphaTestAndBlend,
-         alphaCutOff: .05,
-         alphaMode: Me.d.premultiplied,
-         forceDepthWrite: !0
-       }
-     }
- 
-     function re(ee, Qe) {
-       ee.diffuseTexture.sampler.noMipmap || (0, Me.p)(ee, ae.i, {
-         lodBias: ae.e[Qe]
-       })
+       var pt;
+       const ht = qt.get(tt);
+       void 0 !== ht && (qt.delete(tt), it.get(ht.key) === ht && it.delete(ht.key)), Kt.delete(tt);
+       const Lt = rt.get(tt);
+       if (Lt) return Lt.close(), void rt.delete(tt);
+       null === (pt = Ot) || void 0 === pt || pt.rUt(tt)
```

#### 77. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1244-L1257` → after: `L887-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L887-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L887-L903) · [Before (L1244-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L1244-L1257)

```diff
-   42736: (ee, Qe, je) => {
-     function le(ee, Qe) {
-       return "object" === typeof ee && null !== ee ? Object.assign(ee, {
-         startStep: Qe
-       }) : ee
-     }
- 
-     function Me(ee) {
-       return "object" === typeof ee && null !== ee && "startStep" in ee ? ee.startStep : null
-     }
-     je.d(Qe, {
-       d: () => Me,
-       g: () => le
-     })
+   45509: (tt, pt, ht) => {
+     tt.exports = ht.p + "static/media/bloxd_wasm_models_bg.547fdca1edfaa9779745.wasm"
+   },
+   45502: (tt, pt, ht) => {
+     tt.exports = ht.p + "static/media/bloxd_wasm_workers_bg.8ca00e8925505873701d.wasm"
+   },
+   42186: tt => {
+     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
+   },
+   42176: tt => {
+     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
+   },
+   42192: tt => {
+     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
+   },
+   42170: tt => {
+ ... (1 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1259-L1272` → after: `L905-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L905-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L905-L917) · [Before (L1259-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L1259-L1272)

```diff
-   42795: (ee, Qe, je) => {
-     var le = {
-       "./cape_cow_cream.png": 30345,
-       "./cape_cow_normal.png": 30354,
-       "./cape_creator_level1.png": 30358,
-       "./cape_creator_level2.png": 30365,
-       "./cape_creator_level3.png": 30371,
-       "./cape_gift.png": 30377,
-       "./cape_none.png": 30381,
-       "./cape_pig.png": 30389,
-       "./cape_sheep.png": 30394,
-       "./cape_super.png": 30398,
-       "./cape_super_inverted.png": 30403,
-       "./cape_youtuber.png": 30410
+   42178: tt => {
+     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
+   },
+   45494: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt,
+       f: () => Lt
+     });
+     const Lt = {
+       name: "bloxd_wasm_workers",
+       url: function() {
+         return new ht.U(ht(45502))
+       }
```

#### 79. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1274-L1283` → after: `L919-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/313.js#L919-L922) · [Before (L1274-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/313.js#L1274-L1283)

```diff
- 
-     function Me(ee) {
-       var Qe = ae(ee);
-       return je(Qe)
-     }
- 
-     function ae(ee) {
-       if (!je.o(le, ee)) {
-         var Qe = new Error("Cannot find module '" + ee + "'");
-         throw Qe.code = "MODULE_NOT_FOUND", Qe
+     const Rt = {
+       name: "bloxd_wasm_models",
+       url: function() {
+         return new ht.U(ht(45509))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (176 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L4-L103) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L4)

```diff
-   43751: (ee, Qe, je) => {
+   42736: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Gt,
+       f: () => bt,
+       g: () => Ut,
+       h: () => et,
+       j: () => mt,
+       m: () => Tt,
+       o: () => kt
+     });
+     const Lt = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       Rt = [0, 1, 2, 0, 2, 3],
+       At = [4, 5];
+ 
+     function bt(tt, pt, ht, Lt, Rt) {
+       for (let bt = 0; bt < 6; bt++) At.includes(bt) === Rt && Ot(tt, pt, ht, Lt, bt)
+ ... (84 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L22` → after: `L107-L13702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L107-L13702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L107-L13702) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L8-L22)

```diff
-     const le = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
-     var Me = je(69),
-       ae = je(3916),
-       Re = je(1315),
-       ne = je.n(Re),
-       Ye = je(20),
-       re = je(1704),
-       oe = je(42),
-       Ke = je(1412),
-       ie = je(40220),
-       Ae = je(1765),
-       we = je(28);
-     var fe = je(42439),
-       Ne = je(42434);
-     const Pe = 2 * Math.PI * 17;
+     var Lt = ht(64);
+     const Rt = [{
+         nameKey: "tierBurner",
+         cost: [],
+         islandRadius: 11.5,
+         machineAllowance: 16,
+         beltAllowance: 64,
+         newDeposits: [],
+         unlocks: [],
+         reward: null
+       }, {
+         nameKey: "tierCurrent",
+         cost: [{
+           item: "Iron Bar",
+           amount: 40
+         }, {
+ ... (13580 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L24-L35` → after: `L13704-L13705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13704-L13705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13704-L13705) · [Before (L24-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L24-L35)

```diff
-     function me(ee, Qe, je) {
-       const {
-         santaMarketMinX: le,
-         santaMarketMinZ: Me,
-         santaMarketSize: ae
-       } = ee;
-       return (0, Ne.b)(Qe, je, {
-         mapMinX: le,
-         mapMaxX: le + ae,
-         mapMinZ: Me,
-         mapMaxZ: Me + ae
-       })
+     function Cr() {
+       return performance.now()
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L39-L40` → after: `L13709-L13713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13709-L13713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13709-L13713) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L39-L40)

```diff
-       const Qe = 100 / 3;
-       return [ee % 3 * Qe, Math.floor(ee / 3) * Qe]
+       const pt = tt.baf2RxNeed.map((tt => {
+         let [pt, ht] = tt;
+         return [pt, ht]
+       }));
+       return JSON.stringify([tt.baf2RxFormed, pt, tt.baf2RxBad, tt.baf2RxCells])
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L43-L51` → after: `L13716-L13728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13716-L13728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13716-L13728) · [Before (L43-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L43-L51)

```diff
-     function ce(ee, Qe, je) {
-       return function(ee, Qe, je, le, Me) {
-         const ae = je / 3,
-           Re = ee => Math.min(2, Math.max(0, Math.floor(ee / ae)));
-         return 3 * Re(Me - Qe) + 2 - Re(le - ee)
-       }(ee.santaMarketMinX, ee.santaMarketMinZ, ee.santaMarketSize, Qe, je)
-     }
-     const ve = "secretSantaDistrictEntered",
-       Se = "data-here";
+     function lr(tt, pt) {
+       const ht = 0 !== (pt & Wt),
+         Lt = 0 !== (tt.baf2RxFlags & Wt);
+       return !ht || Lt || "running" !== tt.baf2RxState && "idle" !== tt.baf2RxState ? !ht && Lt && "scram" === tt.baf2RxState && tt.baf2RxFuel > 0 ? "idle" : tt.baf2RxState : "scram"
+     }
+ 
+     function Xr(tt) {
+       return JSON.stringify([tt.baf2BatFormed, tt.baf2BatNeed, tt.baf2BatBad])
+     }
+ 
+     function sr(tt) {
+       return tt.join(",")
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L54` → after: `L13731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13731) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L54)

```diff
-         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
+         this.listeners = new Set
```

#### 7. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L56-L57` → after: `L13733-L13736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13733-L13736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13733-L13736) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L56-L57)

```diff
-       reset() {
-         this.here = -1, this.bannerAt = [], this.setBanner(null)
+       subscribe(tt) {
+         return this.listeners.add(tt), () => {
+           this.listeners.delete(tt)
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L59-L60` → after: `L13738-L13739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13738-L13739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13738-L13739) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L59-L60)

```diff
-       unbind() {
-         this.drawnHere = -1, this.drawnCell = null
+       notify() {
+         for (const tt of this.listeners) tt()
```

#### 9. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L62-L63` → after: `L13741-L13742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13741-L13742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13741-L13742) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L62-L63)

```diff
-       getBanner() {
-         return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
+       clear() {
+         this.listeners.clear()
```

#### 10. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L65-L91` → after: `L13744-L13747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13744-L13747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13744-L13747) · [Before (L65-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L65-L91)

```diff
-       update(ee, Qe, je, le, Me) {
-         const ae = performance.now(),
-           Re = 100 / ee.santaMarketSize,
-           ne = 4 + .008 * Math.min(1e3, ae - this.lastAt),
-           Ye = Math.hypot(Qe - this.lastLeft, je - this.lastTop) > ne * Re;
-         this.lastLeft = Qe, this.lastTop = je, this.lastAt = ae;
-         const re = Ye ? -1 : this.here,
-           oe = function(ee, Qe, je, le, Me) {
-             if (ee >= 0) {
-               const Qe = 100 / 3,
-                 [ae, Re] = pe(ee);
-               if (je >= ae - Me && je <= ae + Qe + Me && le >= Re - Me && le <= Re + Qe + Me) return ee
-             }
-             return Qe
-           }(re, le, Qe, je, 1.5 * Re);
-         if (oe !== this.here) {
- ... (11 more removed lines; see GitHub link above)
+     }
+     class Wr {
+       constructor() {
+         this.lastAt = -1 / 0, this.lastUntil = -1 / 0
```

#### 11. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L93-L94` → after: `L13749-L13750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13749-L13750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13749-L13750) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L93-L94)

```diff
-       dispose() {
-         this.unbind(), this.reset()
+       heard(tt, pt) {
+         this.lastAt = tt, this.lastUntil = tt + pt
```

#### 12. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L96-L97` → after: `L13752-L13753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13752-L13753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13752-L13753) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L96-L97)

```diff
-       setBanner(ee) {
-         null === ee && null === this.banner || (this.banner = ee, we.i.iK(ve, ee))
+       answered(tt) {
+         return this.lastAt >= tt || tt < this.lastUntil
```

#### 13. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L114-L115` → after: `L13757-L13758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13757-L13758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13757-L13758) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L114-L115)

```diff
-       constructor() {
-         this.shown = null, this.count = 0, this.WM = null, this.hideTimer = null
+       constructor(tt, pt) {
+         this.send = tt, this.now = pt, this.hold = new Br, this.picked = null, this.notTaken = null
```

#### 14. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L117-L118` → after: `L13760-L13762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13760-L13762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13760-L13762) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L117-L118)

```diff
-       WK(ee) {
-         this.clearTimers(), this.WM = setTimeout((() => {
+       shown(tt) {
+         const pt = this.hold.shown(tt);
+         if (this.hold.takeUnmet() && this.picked) {
```

#### 15. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L122-L136` → after: `L13765-L13771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13765-L13771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13765-L13771) · [Before (L122-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L122-L136)

```diff
-             tip: je,
-             next: le
-           } = function(ee, Qe) {
-             if ("caught" === ee || "coaled" === ee) return {
-               tip: ee,
-               next: Qe
-             };
-             const je = Qe % Fe.length;
-             return {
-               tip: Fe[je],
-               next: je + 1
-             }
-           }(ee, null !== (Qe = oe.i.getItem(ge)) && void 0 !== Qe ? Qe : 0);
-           "gifted" === ee && oe.i.setItem(ge, le), this.showNow(je)
-         }), 700)
+             plans: pt,
+             ctrl: Lt,
+             at: Rt
+           } = this.picked;
+           this.picked = null, pt.unpredict(Lt), null === (ht = this.notTaken) || void 0 === ht || ht.call(this, tt, Rt)
+         }
+         return pt
```

#### 16. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L138-L139` → after: `L13773-L13774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13773-L13774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13773-L13774) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L138-L139)

```diff
-       show(ee) {
-         this.clearTimers(), this.showNow(ee)
+       pendingFor(tt) {
+         return this.hold.pendingFor(tt)
```

#### 17. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L141-L142` → after: `L13776-L13781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13776-L13781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13776-L13781) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L141-L142)

```diff
-       clear() {
-         this.clearTimers(), this.set(null)
+       BO(tt, pt, ht) {
+         tt.predictSize(pt, ht), this.picked = {
+           plans: tt,
+           ctrl: pt,
+           at: this.now()
+         }, this.send(dt(pt, "plan", ...ht)), this.hold.set(ht, new or(this.now))
```

#### 18. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L144-L150` → after: `L13783-L13784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13783-L13784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13783-L13784) · [Before (L144-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L144-L150)

```diff
-       showNow(ee) {
-         this.set({
-           tip: ee,
-           id: ++this.count
-         }), this.hideTimer = setTimeout((() => {
-           this.hideTimer = null, this.set(null)
-         }), 6e3)
+       clear() {
+         this.hold.clear(), this.picked = null
```

#### 19. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L152-L153` → after: `L13786-L13790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13786-L13790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13786-L13790) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L152-L153)

```diff
-       getShown() {
-         return this.shown
+     }
+     class Pr {
+       constructor(tt, pt, ht) {
+         let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Cr;
+         this.plans = tt, this.readInterior = pt, this.sendRequest = ht, this.now = Lt, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new Yr, this.throttle = void 0, this.oneShots = void 0, th … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L156` → after: `L13793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13793) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L156)

```diff
-         ee !== this.shown && (this.shown = ee, we.i.iK(te, ee))
+         !tt.baf2RxOpen && this.raw && sr(this.raw.baf2RxAt) === sr(tt.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(tt), this.bm(tt)
```

#### 21. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L158-L159` → after: `L13795-L13906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13795-L13906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13795-L13906) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L158-L159)

```diff
-       clearTimers() {
-         this.WM && (clearTimeout(this.WM), this.WM = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
+       get() {
+         return this.view
+       }
+       onSizeNotTaken(tt) {
+         this.size.notTaken = tt
+       }
+       resize(tt) {
+         this.raw && (this.size.BO(this.plans, this.raw.baf2RxAt, tt), this.bm(this.raw))
+       }
+       toggleStarter() {
+         if (!this.raw) return;
+         const tt = this.raw.baf2RxAt;
+         this.plans.setStarter(tt, !this.plans.showsStarter(tt)), this.bm(this.raw)
+       }
+       toggleGuide() {
+         this.plans.setGuide(!this.plans.guideOn()), this.raw && this.bm(this.raw)
+ ... (96 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L163-L165` → after: `L13910-L13912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13910-L13912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13910-L13912) · [Before (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L163-L165)

```diff
-       constructor(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.at = ee, this.minSpanMs = Qe, this.element = null, this.animation = null
+       constructor(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cr;
+         this.plans = tt, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new dr, this.redraw = null, this.size = new ur(pt, ht), this.oneShots = new Mr(ht)
```

#### 23. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L167-L168` → after: `L13914-L13915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13914-L13915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13914-L13915) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L167-L168)

```diff
-       bind(ee, Qe, je) {
-         this.element = ee, this.run(Qe, je)
+       set(tt) {
+         !tt.baf2BatOpen && this.view && sr(this.view.status.baf2BatAt) === sr(tt.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(tt), this.bm(tt)
```

#### 24. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L170-L180` → after: `L13917-L13951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13917-L13951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13917-L13951) · [Before (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L170-L180)

```diff
-       run(ee) {
-         var Qe;
-         let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
-         if (null === (Qe = this.animation) || void 0 === Qe || Qe.cancel(), this.animation = null, !this.element || null === ee) return;
-         const le = Math.max(1, je, this.minSpanMs),
-           Me = le - je,
-           ae = ee => Math.max(0, Math.min(1, ee / le));
-         this.animation = this.element.animate([this.at(ae(Math.max(0, ee) + Me)), this.at(ae(Me))], {
-           duration: Math.max(1, ee),
-           fill: "forwards"
-         })
+       tap(tt, pt) {
+         if (!this.view) return;
+         const ht = Xr(this.view.status);
+         this.oneShots.tap(tt, (tt => Xr(tt) !== ht), pt) && this.bm(this.view.status)
+       }
+       get() {
+         return this.view
+       }
+       onSizeNotTaken(tt) {
+         this.size.notTaken = tt
+       }
+       resize(tt) {
+         this.view && (this.size.BO(this.plans, this.view.status.baf2BatAt, tt), this.bm(this.view.status))
+       }
+       toggleGuide() {
+         this.plans.setGuide(!this.plans.guideOn()), this.view && this.bm(this.view.status)
+ ... (19 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L185-L187` → after: `L13957-L13969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R13957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L13957-L13969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L13957-L13969) · [Before (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L185-L187)

```diff
-       return new ze((ee => ({
-         opacity: .5 + .5 * ee
-       })), 5e3)
+       var tt;
+       const pt = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
+       if (!pt) return null;
+       const ht = pt.querySelector(".ExitButton");
+       return function(tt, pt) {
+         const ht = pt ? pt.left - 8 : tt.right;
+         return {
+           left: tt.left,
+           top: tt.top,
+           width: Math.max(0, ht - tt.left),
+           height: tt.height
+         }
+       }(pt.getBoundingClientRect(), null !== (tt = null === ht || void 0 === ht ? void 0 : ht.getBoundingClientRect()) && void 0 !== tt ? tt : null)
```

#### 26. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L191` → after: `L14027-L14030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14027-L14030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14027-L14030) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L191)

```diff
-         this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
+         this.byReactor = new Map, this.snapshot = {
+           alarm: null,
+           boomAt: -1 / 0
+         }, this.listeners = new Set
```

#### 27. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L193-L199` → after: `L14032-L14047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14032-L14047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14032-L14047) · [Before (L193-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L193-L199)

```diff
-       press(ee, Qe, je) {
-         var le, Me;
-         this.forgetOldRoundTrips(ee);
-         const ae = ee - this.lastPressAt;
-         if (this.lastPressAt = ee, ae < this.quietMs() || this.awaitingTimedOut(ee) || "idle" !== this.state || je || ee < this.cooldownUntil || null === Qe) return 0;
-         const Re = Math.max(0, Qe.awaySpeed) * ((null !== (le = this.averageRoundTrip) && void 0 !== le ? le : 300) / 1e3);
-         return Qe.distance + Re > 5 ? 0 : (this.state = "predicted", this.predictedAt = ee, 500 + (null !== (Me = this.averageRoundTrip) && void 0 !== Me ? Me : 0))
+       SK(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         const ht = tt.baf2RxAlarmAt.join(",");
+         let Lt = this.snapshot.boomAt;
+         if (tt.baf2RxAlarmBoom) this.byReactor.delete(ht), Lt = pt;
+         else if (tt.baf2RxAlarmDamage <= 0) this.byReactor.delete(ht);
+         else {
+           var Rt;
+           this.byReactor.set(ht, {
+             damage: tt.baf2RxAlarmDamage,
+             secs: null !== (Rt = tt.baf2RxAlarmSecs) && void 0 !== Rt ? Rt : null,
+             hot: !0 === tt.baf2RxAlarmHot,
+             receivedAt: pt
+           })
+         }
+         this.bm(Lt)
```

#### 28. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L201-L210` → after: `L14049-L14052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14049-L14052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14049-L14052) · [Before (L201-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L201-L210)

```diff
-       WK(ee, Qe, je) {
-         const le = Qe > 0 || !je,
-           Me = "predicted" === this.state;
-         return je && (this.cooldownUntil = ee + 1e3), le && Me ? this.learnRoundTrip(ee, ee - this.predictedAt) : le && this.awaitingTimedOut(ee) && (this.timedOutPressAt = null), Qe > 0 ? (this.state = "confirmed", Me ? null : {
-           kind: "start",
-           ms: Qe
-         }) : "idle" === this.state ? null : (this.state = "idle", {
-           kind: "end",
-           done: je
-         })
+       retain(tt) {
+         let pt = !1;
+         for (const ht of [...this.byReactor.keys()]) tt.has(ht) || (this.byReactor.delete(ht), pt = !0);
+         pt && this.bm(this.snapshot.boomAt)
```

#### 29. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L212-L214` → after: `L14054-L14055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14054-L14055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14054-L14055) · [Before (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L212-L214)

```diff
-       expired(ee) {
-         var Qe;
-         return !("predicted" !== this.state || ee - this.predictedAt < 1200 + (null !== (Qe = this.averageRoundTrip) && void 0 !== Qe ? Qe : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ee, ee - this.predictedAt), !0)
+       has(tt) {
+         return this.byReactor.has(tt)
```

#### 30. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L216-L217` → after: `L14057-L14113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14057-L14113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14057-L14113) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L216-L217)

```diff
-       stop() {
-         this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
+       get() {
+         return this.snapshot
+       }
+       subscribe(tt) {
+         return this.listeners.add(tt), () => {
+           this.listeners.delete(tt)
+         }
+       }
+       dispose() {
+         this.listeners.clear(), this.byReactor.clear()
+       }
+       bm(tt) {
+         let pt = null;
+         for (const ht of this.byReactor.values())(!pt || ht.damage > pt.damage) && (pt = ht);
+         this.snapshot = {
+           alarm: pt,
+ ... (41 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L219` → after: `L14115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14115) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L219)

```diff
-       quietMs() {
+       glowLog() {
```

#### 32. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L221` → after: `L14117-L14143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14117-L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14117-L14143) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L221)

```diff
-         const Qe = this.recentRoundTrips.reduce(((ee, Qe) => {
+         return null !== (tt = this.devLog) && void 0 !== tt ? tt : []
+       }
+       check(tt, pt, ht) {
+         const Lt = new Set(pt.map((tt => wr(tt.box.ctrl))));
+         for (const bt of function(tt, pt) {
+             const ht = [],
+               Lt = new Map(tt);
+             tt.clear();
+             for (const Rt of pt) {
+               const pt = nO(Rt.box.ctrl),
+                 At = Rt.formed ? Rt.level : 0;
+               tt.set(pt, At), At > 0 && 0 === Lt.get(pt) && ht.push(Rt)
+             }
+             return ht
+           }(this.levels, this.plans.all())) Lt.has(wr(bt.box.ctrl)) && this.show(tt, bt, "on", ht);
+         const Rt = this.plans.lastFormed();
+ ... (11 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L223` → after: `L14145-L14148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14145-L14148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14145-L14148) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L223)

```diff
-             ms: je
+             mesh: Lt,
+             glow: Rt,
+             startMs: At,
+             record: bt
```

#### 34. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L225-L230` → after: `L14150-L14154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14150-L14154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14150-L14154) · [Before (L225-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L225-L230)

```diff
-           return Math.max(ee, je)
-         }), null !== (ee = this.averageRoundTrip) && void 0 !== ee ? ee : 0);
-         return Math.max(300, Qe > 0 ? 1.5 * Qe + 300 : 1e3)
-       }
-       awaitingTimedOut(ee) {
-         return null !== this.timedOutPressAt && ee - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
+           const Ut = (pt - At) / yr[Rt].ms;
+           return Ut >= 1 ? (tt.disposeGameMesh(Lt), bt && (bt.endMs = pt), !1) : (tt.setGameMesh(Lt, {
+             visibility: "formed" === Rt ? 1 - Ut : Math.sin(Math.PI * Ut)
+           }), !0)
+         })))
```

#### 35. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L232-L233` → after: `L14156-L14163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14156-L14163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14156-L14163) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L232-L233)

```diff
-       forgetOldRoundTrips(ee) {
-         for (; this.recentRoundTrips.length > 0 && ee - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
+       dispose(tt) {
+         for (const {
+             mesh: ht
+           }
+           of this.glows) tt.disposeGameMesh(ht);
+         this.glows = [], this.levels.clear();
+         const pt = "undefined" !== typeof window ? window : null;
+         (null === pt || void 0 === pt ? void 0 : pt.baf2Glows) === this.devAccessor && delete pt.baf2Glows
```

#### 36. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L235-L239` → after: `L14165-L14182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14165-L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14165-L14182) · [Before (L235-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L235-L239)

```diff
-       learnRoundTrip(ee, Qe) {
-         const je = Math.min(2e3, Math.max(0, Qe));
-         this.averageRoundTrip = null === this.averageRoundTrip ? je : this.averageRoundTrip + .3 * (je - this.averageRoundTrip), this.recentRoundTrips.push({
-           at: ee,
-           ms: je
+       show(tt, pt, ht, Lt) {
+         const {
+           lo: Rt,
+           hi: At
+         } = GG(pt.box);
+         let bt = null;
+         this.devLog && (bt = {
+           glow: ht,
+           ctrl: Nr(pt.box.ctrl),
+           lo: Nr(Rt),
+           hi: Nr(At),
+           startMs: Lt,
+           endMs: null
+         }, this.devLog.push(bt), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
+           mesh: this.build(tt, ht, (0, NO.o)(Rt, At, yr[ht].thick)),
+           glow: ht,
+ ... (2 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L243-L247` → after: `L14195-L14210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14195-L14210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14195-L14210) · [Before (L243-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L243-L247)

```diff
-     const Ue = "secretSantaHudChanged",
-       qe = "SecretSantaHudShown",
-       Je = "SecretSantaMatchOrFinish",
-       We = "SecretSantaNaughtyLock",
-       Ce = ["Wrapping", "Naughty", "Cancelled"],
+     const Hr = 1 / .6,
+       Vr = {
+         colours: [
+           [150, 150, 156],
+           [104, 104, 110]
+         ],
+         alpha: .55,
+         size: [.16, .3],
+         life: [1.2, 2],
+         power: [.3, .6],
+         lift: .15,
+         spread: .15,
+         count: 1,
+         blendMode: mU.h.Standard,
+         soft: !0
+       },
```

#### 38. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L249-L260` → after: `L14212-L14214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14212-L14214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14212-L14214) · [Before (L249-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L249-L260)

```diff
-         shown: !1,
-         market: null,
-         hint: null,
-         status: null,
-         endsAt: 0,
-         naughtyEndsAt: 0,
-         treeLitAt: 0,
-         nextHintAt: 0,
-         pulse: 0,
-         bells: 0,
-         rush: !1,
-         rushBannerAt: 0
+         ...Vr,
+         size: [.25, .4],
+         count: 2
```

#### 39. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L264-L283` → after: `L14276-L14311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14276-L14311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14276-L14311) · [Before (L264-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L264-L283)

```diff
-         this.onWrapStart = ee, this.view = ye, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new ze((ee => ({
-           strokeDashoffset: 1 - ee
-         }))), this.targetGlow = Le(), this.circleFade = Le(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new Te, this.district = new he, this.t … [truncated]
-           this.map = ee, this.drawnInCircle = !1, this.district.unbind()
-         }, this.bindArrow = ee => {
-           this.arrow = ee, this.drawnArrow = ""
-         }, this.bindCountdown = ee => {
-           this.countdown.bind(ee, this.hintMsLeft())
-         }, this.bindTargetGlow = ee => {
-           this.targetGlow.bind(ee, this.hintMsLeft(), this.targetFadeMs())
-         }, this.bindCircleFade = ee => {
-           this.circleFade.bind(ee, this.hintMsLeft(), this.targetFadeMs())
-         }, this.bindRing = ee => {
-           var Qe;
-           this.stopRing(), this.ring = ee, this.ringFill = null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".SecretSantaRingFill")) && void 0 !== Qe ? Qe : null;
-           const je = this.view.naughtyEndsAt - performance.now();
- ... (4 more removed lines; see GitHub link above)
+         this.fixed = tt, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
+       }
+       puff(tt, pt, ht) {
+         var Lt;
+         if (ht === this.lastFrame) return !1;
+         this.lastFrame = ht;
+         const Rt = this.at;
+         Rt[0] = pt[0] + .5, Rt[1] = pt[1] + 1.025, Rt[2] = pt[2] + .5;
+         const At = null !== (Lt = this.fixed) && void 0 !== Lt ? Lt : Ut() ? cr : Vr;
+         let bt = this.particles.get(At);
+         return bt || (bt = tt.createParticles(function(tt) {
+           return hf(tt, Math.ceil(12 * tt.count * tt.life[1]) + tt.count)
+         }(At), {
+           pos: Rt,
+           half: pf
+         }), this.particles.set(At, bt)), bt.moveTo(Rt), bt.emit(At.count), !0
+ ... (20 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L286-L287` → after: `L14314-L14318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14314-L14318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14314-L14318) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L286-L287)

```diff
-       getView() {
-         return this.view
+       onAfterRender(tt, pt) {
+         this.indexed || this.index(tt);
+         const ht = performance.now(),
+           Lt = 0 === this.lastMs ? 0 : Math.min(ht - this.lastMs, 250) / 1e3;
+         this.lastMs = ht, this.frame++, tt.particlesEnabled() ? (this.scan(tt, pt), this.puff(tt, Lt)) : this.sources = []
```

#### 41. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L289-L296` → after: `L14320-L14322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14320-L14322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14320-L14322) · [Before (L289-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L289-L296)

```diff
-       receiveMarket(ee) {
-         this.district.reset(), this.tips.clear(), this.iK({
-           ...this.view,
-           market: ee,
-           bells: 0,
-           rush: !1,
-           rushBannerAt: 0
-         })
+       dispose() {
+         for (const tt of this.pufferList) tt.dispose();
+         this.sources = [], this.found = []
```

#### 42. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L298-L302` → after: `L14324-L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14324-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14324-L14343) · [Before (L298-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L298-L302)

```diff
-       receiveBells(ee) {
-         ee !== this.view.bells && this.iK({
-           ...this.view,
-           bells: ee
-         })
+       scan(tt, pt) {
+         0 === this.scanRow && (this.origin = [Math.floor(pt[0]) - 12, Math.floor(pt[1]) - 6, Math.floor(pt[2]) - 12]);
+         const ht = Math.min(this.scanRow + 16, 325),
+           [Lt, Rt, At] = this.origin,
+           bt = this.hits;
+         bt.length = 0;
+         for (let Ut = this.scanRow; Ut < ht; Ut++) {
+           const pt = Lt + Ut % 25,
+             ht = Rt + Math.floor(Ut / 25);
+           tt.scanBlocks(pt, ht, At, pt + 1, ht + 1, At + 25, this.pufferIndexById, bt)
+         }
+         for (let Ut = 0; Ut < bt.length; Ut += 4) {
+           const tt = bt[Ut + 3];
+           this.found.push({
+             pos: [bt[Ut], bt[Ut + 1], bt[Ut + 2]],
+             Vk: tt,
+ ... (4 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L304-L315` → after: `L14345-L14436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14345-L14436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14345-L14436) · [Before (L304-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L304-L315)

```diff
-       receiveHint(ee) {
-         const Qe = this.view.hint,
-           je = He(this.view.nextHintAt, performance.now() + ee.santaHintNextInMs, 1e3),
-           le = je > this.view.nextHintAt,
-           Me = !Qe || Qe.santaHintContract !== ee.santaHintContract || Qe.santaHintDistrict !== ee.santaHintDistrict || Qe.santaHintCircleX !== ee.santaHintCircleX || Qe.santaHintCircleZ !== ee.santaHintCircleZ,
-           ae = "hunting" === ee.santaHintState && (le || Me) ? this.view.pulse + 1 : this.view.pulse;
-         ae !== this.view.pulse && (this.targetFreshAt = performance.now()), this.iK({
-           ...this.view,
-           hint: ee,
-           nextHintAt: je,
-           pulse: ae
-         }), this.restartCountdown()
+       puff(tt, pt) {
+         const ht = this.sources.length;
+         if (0 !== ht) {
+           this.budget = Math.min(this.budget + Math.min(ht / 1.2, 12) * pt, 2);
+           for (let pt = 0; pt < ht && this.budget >= 1; pt++) {
+             const pt = this.sources[this.cursor % ht];
+             this.cursor = (this.cursor + 1) % ht, tt.getBlockId(pt.pos[0], pt.pos[1], pt.pos[2]) === pt.Vk && (pt.puffer.puff(tt, pt.pos, this.frame) && this.budget--)
+           }
+         } else this.budget = 0
+       }
+     }
+     const Af = {
+         ...zr([190, 255, 150]),
+         size: [.16, .26],
+         life: [.6, 1],
+         power: [1, 1.8],
+ ... (76 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L317-L360` → after: `L14438-L14467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14438-L14467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14438-L14467) · [Before (L317-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L317-L360)

```diff
-       receiveStatus(ee) {
-         var Qe, je;
-         const le = performance.now(),
-           Me = He(this.view.endsAt, le + ee.santaStatusMsLeft),
-           ae = ee.santaStatusNaughtyMs > 0 ? He(this.view.naughtyEndsAt, le + ee.santaStatusNaughtyMs) : 0,
-           Re = 0 !== ae && 0 === this.view.naughtyEndsAt,
-           ne = null !== (Qe = ee.santaStatusTreeLitInMs) && void 0 !== Qe ? Qe : null,
-           Ye = null === ne ? 0 : He(this.view.treeLitAt, le + ne),
-           re = !0 === ee.santaStatusRush,
-           oe = re && 0 === this.view.rushBannerAt ? le : this.view.rushBannerAt;
-         this.iK({
-           ...this.view,
-           status: ee,
-           endsAt: Me,
-           naughtyEndsAt: ae,
-           treeLitAt: Ye,
- ... (28 more removed lines; see GitHub link above)
+       update(tt, pt, ht, Lt) {
+         const Rt = [],
+           At = new Set;
+         for (const et of pt) {
+           var bt, Ut, Gt;
+           const {
+             box: pt
+           } = et;
+           if ("reactor" !== et.kind || et.level <= 0 || (pt.ctrl[0] - ht[0]) ** 2 + (pt.ctrl[1] - ht[1]) ** 2 + (pt.ctrl[2] - ht[2]) ** 2 > 576) continue;
+           const kt = ef(pt);
+           At.add(kt);
+           let mt = this.spots.get(kt);
+           if ((!mt || Lt - mt.at > 3e3) && (mt = {
+               at: Lt,
+               spots: kf(tt, pt),
+               glass: mf(tt, pt)
+ ... (14 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L362-L383` → after: `L14469-L14487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14469-L14487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14469-L14487) · [Before (L362-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L362-L383)

```diff
-       frame(ee, Qe) {
-         this.wrap.expired(performance.now()) && this.endWrapRing(!1);
-         const {
-           market: je,
-           hint: le
-         } = this.view;
-         if (!this.view.shown || !je || !Qe || !this.arrow || !this.map) return;
-         const [Me, ae] = me(je, Qe[0], Qe[2]), Re = Math.min(100, Math.max(0, Me)), ne = Math.min(100, Math.max(0, ae)), Ye = Math.min(95, Math.max(5, Re)), re = Math.min(95, Math.max(5, ne)), oe = Math.round(180 * function(ee) {
-           return ee - fe.c
-         }(ee) / Math.PI), Ke = `${Ye.toFixed(1)}% ${re.toFixed(1)}% ${oe}`;
-         Ke !== this.drawnArrow && (this.drawnArrow = Ke, this.arrow.style.left = `${Ye.toFixed(1)}%`, this.arrow.style.top = `${re.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${oe}deg)`), this.district.update(je, Re, ne, ce(je, Qe[0], Qe[2]), this.ma … [truncated]
-         const ie = "hunting" === (null === le || void 0 === le ? void 0 : le.santaHintState) ? le : null,
-           Ae = null !== ie && function(ee, Qe) {
-             let [je, , le] = Qe;
-             const {
-               santaHintCircleX: Me,
- ... (6 more removed lines; see GitHub link above)
+       emit(tt, pt, ht) {
+         var Lt;
+         if (0 === this.sparking.length || !tt.particlesEnabled() || ht === this.lastFrame) return;
+         this.lastFrame = ht;
+         let Rt = 0,
+           At = 0;
+         for (const rt of this.sparking) Rt += Uf(rt), At += Gf(rt);
+         const bt = Rt > 8 ? 8 / Rt : 1,
+           Ut = At > 6 ? 6 / At : 1;
+         let Gt, et = null,
+           kt = null;
+         for (const rt of this.sparking) rt.budget = Math.min(rt.budget + Uf(rt) * bt * pt, 2), rt.budget >= 1 && (!et || rt.budget > et.budget) && (et = rt), rt.glassBudget = Math.min(rt.glassBudget + Gf(rt) * Ut * pt, 2), rt.glassBudget >= 1 && (!kt || rt.glassBudget > kt.glassB … [truncated]
+         if (et) et.budget--, Gt = et.spots[et.cursor++ % et.spots.length];
+         else {
+           if (!kt) return;
+           kt.glassBudget--, Gt = kt.glass[Math.floor(Math.random() * kt.glass.length)]
+ ... (3 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L387-L390` → after: `L14491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14491) · [Before (L387-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L387-L390)

```diff
-         null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Je), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null ===  … [truncated]
-       }
-       iK(ee) {
-         this.view = ee, document.body.classList.toggle(qe, ee.shown), document.body.classList.toggle(We, ee.shown && 0 !== ee.naughtyEndsAt), ee.shown && (this.clearFinishEnd(), document.body.classList.add(Je)), we.i.iK(Ue, ee, !0)
+         null === (tt = this.emitter) || void 0 === tt || tt.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
```

#### 47. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L392-L405` → after: `L14493-L14498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14493-L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14493-L14498) · [Before (L392-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L392-L405)

```diff
-       scheduleEnd(ee) {
-         null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
-           this.endTimer = null, this.wrap.stop(), this.iK({
-             ...this.view,
-             shown: !1,
-             endsAt: 0,
-             naughtyEndsAt: 0,
-             treeLitAt: 0,
-             bells: 0,
-             rush: !1
-           }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
-             this.finishEndTimer = null, document.body.classList.remove(Je)
-           }), 13e3)
-         }), ee)
+       create(tt, pt, ht) {
+         const Lt = Math.ceil(14 * Af.count * Af.life[1]) + Af.count;
+         return this.emitter = tt.createParticles(hf(Af, Lt), {
+           pos: pt,
+           half: ht
+         }), this.emitter
```

#### 48. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L407-L408` → after: `L14500-L14530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14500-L14530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14500-L14530) · [Before (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L407-L408)

```diff
-       clearFinishEnd() {
-         null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
+     }
+     const ff = [2, 3.2],
+       Kf = 1 / 3,
+       qf = 1 / .6,
+       of = {
+         texture: tf,
+         capacity: Math.ceil(18 * ff[1]) + 4,
+         minLifeTime: ff[0] / qf,
+         maxLifeTime: ff[1] / qf,
+         minEmitPower: 1,
+         maxEmitPower: 1.8333333333333335,
+         minSize: .5,
+         maxSize: .9,
+         emitRate: 0,
+         gravity: [0, .6944444444444445, 0],
+         dir1: [-.2, 1, -.2],
+ ... (15 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L410-L411` → after: `L14532-L14541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14532-L14541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14532-L14541) · [Before (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L410-L411)

```diff
-       targetFadeMs() {
-         return this.view.nextHintAt - this.targetFreshAt
+       onAfterRender(tt, pt, ht) {
+         const Lt = performance.now(),
+           Rt = 0 === this.lastMs ? 0 : Math.min(Lt - this.lastMs, 250) / 1e3;
+         if (this.lastMs = Lt, this.outline.fade(tt, Lt), this.puff(tt, Rt, ht), this.sparks.emit(tt, Rt, this.frame++), Lt - this.lastCheckMs < 150) return;
+         this.lastCheckMs = Lt;
+         const At = this.plans.all().filter((tt => tt.formed && Qf(tt.box.ctrl, ht) <= 4096));
+         this.plumes = At.filter((tt => "reactor" === tt.kind && tt.level > 0)).map((tt => ({
+           box: tt.box,
+           level: tt.level
+         }))), this.updateHums(tt, pt, At, ht), this.sparks.update(tt, At, ht, Lt), this.chimeFormed(tt, pt, At, Lt)
```

#### 50. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L413` → after: `L14543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14543) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L413)

```diff
-       hintMsLeft() {
+       dispose(tt) {
```

#### 51. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L415` → after: `L14545-L14547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14545-L14547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14545-L14547) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L415)

```diff
-         return "hunting" === (null === (ee = this.view.hint) || void 0 === ee ? void 0 : ee.santaHintState) ? this.view.nextHintAt - performance.now() : null
+         this.outline.dispose(tt), null === (pt = this.steam) || void 0 === pt || pt.dispose(), this.steam = null, this.sparks.dispose();
+         for (const ht of this.hums.values()) ht.stop();
+         this.hums.clear()
```

#### 52. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L417-L433` → after: `L14549-L14553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14549-L14553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14549-L14553) · [Before (L417-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L417-L433)

```diff
-       restartCountdown() {
-         const ee = this.hintMsLeft();
-         this.countdown.run(ee), this.targetGlow.run(ee, this.targetFadeMs()), this.circleFade.run(ee, this.targetFadeMs())
-       }
-       runRing(ee, Qe) {
-         if (this.stopRing(), !this.ring || !this.ringFill) return;
-         this.ring.classList.add(ee);
-         const [je, le] = "Wrapping" === ee ? [Pe, 0] : [0, Pe], Me = [{
-           strokeDashoffset: je
-         }, {
-           strokeDashoffset: le
-         }], ae = this.ringFill.animate(Me, {
-           duration: Qe,
-           fill: "forwards"
-         });
-         this.ringAnimation = ae, "Naughty" === ee && (ae.onfinish = () => {
- ... (1 more removed lines; see GitHub link above)
+       chimeFormed(tt, pt, ht, Lt) {
+         const Rt = this.outline.check(tt, ht, Lt);
+         Rt && tt.playSound(pt, "exp_levelup", .6, 1, {
+           gA: [Rt.box.ctrl[0] + .5, Rt.box.ctrl[1], Rt.box.ctrl[2] + .5],
+           maxHearDist: 64
```

#### 53. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L436-L457` → after: `L14556-L14570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14556-L14570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14556-L14570) · [Before (L436-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L436-L457)

```diff
-       startWrapRing(ee) {
-         this.runRing("Wrapping", ee), this.onWrapStart()
-       }
-       endWrapRing(ee) {
-         const Qe = this.ring;
-         if (null === Qe || void 0 === Qe || !Qe.classList.contains("Wrapping")) return;
-         var je, le;
-         ee ? null === (je = this.ringAnimation) || void 0 === je || je.finish() : null === (le = this.ringAnimation) || void 0 === le || le.pause();
-         Qe.classList.toggle("Cancelled", !ee);
-         const Me = Qe.animate([{
-           opacity: 1,
-           scale: 1
-         }, {
-           opacity: 0,
-           scale: ee ? 1.6 : .8
-         }], {
- ... (6 more removed lines; see GitHub link above)
+       puff(tt, pt, ht) {
+         const Lt = this.plumes;
+         if (0 === Lt.length || !tt.particlesEnabled()) return void(this.plumeBudget = 0);
+         const Rt = Lt.reduce(((tt, pt) => tt + 3 * pt.level), 0);
+         if (this.plumeBudget = Math.min(this.plumeBudget + Rt * pt, 3), this.plumeBudget < 1) return;
+         this.plumeBudget--;
+         let At = this.plumeCursor % (Rt / 3);
+         this.plumeCursor++;
+         let bt = Lt[0];
+         for (const mt of Lt) {
+           if (At < mt.level) {
+             bt = mt;
+             break
+           }
+           At -= mt.level
```

#### 54. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L460-L462` → after: `L14588-L14604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14588-L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14588-L14604) · [Before (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L460-L462)

```diff
-       stopRing() {
-         var ee, Qe, je;
-         null === (ee = this.ringAnimation) || void 0 === ee || ee.cancel(), null === (Qe = this.ringEndAnimation) || void 0 === Qe || Qe.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (je = this.ring) || void 0 === je || je.classList.remove(...Ce)
+       updateHums(tt, pt, ht, Lt) {
+         const Rt = new Map;
+         for (const bt of ht) "reactor" === bt.kind && bt.level > 0 && Qf(bt.box.ctrl, Lt) <= 576 && Rt.set(`${At=bt.box.ctrl,`${At[0]},${At[1]},${At[2]}`}:${bt.level}`, bt);
+         var At;
+         for (const [bt, Ut] of this.hums) Rt.has(bt) || (Ut.stop(), this.hums.delete(bt));
+         for (const [bt, Ut] of Rt) {
+           if (this.hums.has(bt)) continue;
+           const {
+             lo: ht,
+             hi: Lt
+           } = GG(Ut.box), Rt = [(ht[0] + Lt[0]) / 2, ht[1], (ht[2] + Lt[2]) / 2], At = tt.playSound(pt, "rocketEngineLoop", .08 + .06 * Ut.level, .55, {
+             gA: Rt,
+             maxHearDist: 26,
+             refDistance: 4
+           }, !0);
+           At && this.hums.set(bt, At)
+ ... (1 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L467` → after: `L14609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14609) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L467)

```diff
-       return 0 === ee || Qe - ee > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Qe : Math.min(ee, Qe)
+       return (tt[0] - pt[0]) ** 2 + (tt[1] - pt[1]) ** 2 + (tt[2] - pt[2]) ** 2
```

#### 56. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L469-L519` → after: `L14611-L14660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14611-L14660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14611-L14660) · [Before (L469-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L469-L519)

```diff
-     var se = je(1515);
-     const be = "secretSantaControlsShown",
-       de = (0, Me.memo)((function(ee) {
-         let {
-           controller: Qe
-         } = ee;
-         const {
-           isTouchScreen: je
-         } = (0, Ye.n)(["isTouchScreen"]), le = (0, re.v)(), {
-           t: ae
-         } = (0, Ke.F)(), Re = (0, Ae.f)(Ue, Qe.getView()).shown, we = (0, ie.j)(), [fe] = (0, Me.useState)((() => {
-           var ee;
-           return null !== (ee = oe.i.getItem(be)) && void 0 !== ee ? ee : 0
-         })), [Ne, Pe] = (0, Me.useState)(fe >= 2), [me, pe] = (0, Me.useState)(!1), ce = (0, Me.useRef)(!1), ve = je && !le, Se = !Ne && me && Re && !ve;
-         return (0, Me.useEffect)((() => {
-           if (!Re || me || Ne) return;
- ... (35 more removed lines; see GitHub link above)
+     class Yf {
+       constructor() {
+         this.snapshot = {
+           fuse: null,
+           blast: null
+         }, this.listeners = new Set
+       }
+       SK(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
+         const Lt = [tt.baf2BombAt[0], tt.baf2BombAt[1], tt.baf2BombAt[2]],
+           Rt = tt.baf2BombR;
+         if (tt.baf2BombBoom) {
+           const tt = Math.hypot(pt[0] - Lt[0], pt[1] - Lt[1], pt[2] - Lt[2]);
+           this.bm({
+             fuse: null,
+             blast: {
+ ... (34 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L523-L543` → after: `L14665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14665) · [Before (L523-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L523-L543)

```diff
-         controller: Qe,
-         aim: je
-       } = ee;
-       const le = (0, Ae.f)(Ue, Qe.getView()).shown,
-         {
-           clientEscMenuOptions: ae
-         } = (0, Ye.n)(["clientEscMenuOptions"]),
-         Re = ae.touchActionButtons ? Xe.d.Context : Xe.d.Primary,
-         [ne, re] = (0, Me.useState)(Ee);
-       return (0, Ae.e)(xe.d, (() => {
-         re(Ee())
-       })), le && null !== ne && void 0 !== ne && ne.isConnected ? (0, ke.createPortal)((0, se.jsx)(ue, {
-         aim: je,
-         slot: Re
-       }, Re), ne) : null
-     }));
- ... (5 more removed lines; see GitHub link above)
+         store: ht
```

#### 58. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L547-L558` → after: `L14669-L14710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14669-L14710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14669-L14710) · [Before (L547-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L547-L558)

```diff
-       } = (0, Ke.F)();
-       return (0, se.jsx)(Xe.c, {
-         ref: Qe.bindKey,
-         slot: je,
-         className: "SecretSantaGiveKey",
-         label: le("secretSantaHud:giveKey"),
-         ...(0, Xe.k)((ee => {
-           ee && Qe.press()
-         })),
-         children: (0, se.jsx)(Oe.e, {
-           name: "gift"
-         })
+       } = (0, OR.A)(), [At, bt] = (0, Lt.useState)((() => ht.get())), [Ut, Gt] = (0, Lt.useState)((() => performance.now()));
+       (0, Lt.useEffect)((() => (bt(ht.get()), ht.subscribe((() => {
+         bt(ht.get()), Gt(performance.now())
+       })))), [ht]);
+       const {
+         fuse: et,
+         blast: kt
+       } = At;
+       (0, Lt.useEffect)((() => {
+         if (!et) return;
+         const tt = setInterval((() => {
+           Gt(performance.now())
+         }), 250);
+         return () => {
+           clearInterval(tt)
+         }
+ ... (26 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L560-L561` → after: `L14712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14712) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L560-L561)

```diff
-     }
-     var Ze = je(862);
+     }));
```

#### 60. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L563-L578` → after: `L14714-L14723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14714-L14723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14714-L14723) · [Before (L563-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L563-L578)

```diff
-     function De(ee, Qe, je) {
-       const le = je[0] - ee[0],
-         Me = je[2] - ee[2],
-         ae = Math.hypot(Qe[0], Qe[2]);
-       let Re = ee[1];
-       const ne = ae > 0 ? (le * Qe[0] + Me * Qe[2]) / ae : 0;
-       ne > 0 && (Re += Qe[1] / ae * ne), Re = Math.max(je[1], Math.min(je[1] + 1.8, Re));
-       const Ye = [le, Re - ee[1], Me],
-         re = Math.hypot(Ye[0], Ye[1], Ye[2]),
-         oe = Math.hypot(Qe[0], Qe[1], Qe[2]);
-       if (0 === re || 0 === oe) return 0;
-       const Ke = (Ye[0] * Qe[0] + Ye[1] * Qe[1] + Ye[2] * Qe[2]) / (re * oe);
-       return 180 * Math.acos(Math.max(-1, Math.min(1, Ke))) / Math.PI
-     }
-     const eQ = [1, .82, .3],
-       QQ = Ze.h.hP * Ze.h.playerEyeToHeightRatio;
+     function Df(tt) {
+       const pt = Math.min(4, Math.max(1, tt / 32));
+       return {
+         capHeight: Math.min(160, Math.max(40, 5 * tt / 4)),
+         capSpread: Math.min(5 * tt / 8, 24 * pt),
+         capThick: 6 * pt,
+         stemHalfWidth: 3 * pt,
+         puffScale: pt
+       }
+     }
```

#### 61. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L580-L583` → after: `L14725-L14726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14725-L14726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14725-L14726) · [Before (L580-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L580-L583)

```diff
-       constructor(ee, Qe) {
-         this.api = ee, this.give = Qe, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ri … [truncated]
-           this.key = ee, this.shownCheckedAt = -1 / 0, ee || (this.setShown(!1), this.setPicked(null))
-         }
+       constructor() {
+         this.held = !1
```

#### 62. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L585-L588` → after: `L14728-L14729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14728-L14729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14728-L14729) · [Before (L585-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L585-L588)

```diff
-       frame(ee, Qe, je) {
-         this.refreshShown();
-         const le = this.shown && Qe && !je ? this.UA(ee, Qe) : null;
-         this.setPicked(le), null !== le && this.drawRing(le)
+       hold(tt) {
+         tt.getCameraFar() < 1e3 && (tt.setCameraFar(1e3), this.held = !0)
```

#### 63. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L590-L592` → after: `L14731-L14732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14731-L14732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14731-L14732) · [Before (L590-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L590-L592)

```diff
-       press() {
-         const ee = performance.now();
-         null === this.picked || ee - this.lastSentAt < 300 || (this.lastSentAt = ee, this.give(this.picked))
+       release(tt) {
+         this.held && (this.held = !1, tt.setCameraFar(null))
```

#### 64. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L594-L595` → after: `L14734-L14815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14734-L14815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14734-L14815) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L594-L595)

```diff
-       dispose() {
-         this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
+     }
+     const Cf = 1 / .6,
+       jf = [.2, .1, .2],
+       lf = [
+         ["cannonFire1", 1, .3],
+         ["cannonFire2", .8, .25]
+       ],
+       Xf = {
+         count: 200,
+         fromMs: 0,
+         toMs: 2e4,
+         life: [8, 10],
+         size: [3, 5],
+         blend: mU.h.Standard,
+         from: [
+           [255, 170, 60, .95],
+ ... (66 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L597-L603` → after: `L14817-L14833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14817-L14833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14817-L14833) · [Before (L597-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L597-L603)

```diff
-       refreshShown() {
-         const ee = performance.now();
-         if (ee - this.shownCheckedAt >= 250) {
-           this.shownCheckedAt = ee;
-           const Qe = this.key;
-           this.setShown(null !== Qe && null !== Qe.offsetParent && "visible" === getComputedStyle(Qe).visibility)
-         }
+       onAfterRender(tt, pt) {
+         const ht = performance.now(),
+           Lt = 0 === this.lastMs ? 0 : Math.min(ht - this.lastMs, 250) / 1e3;
+         this.lastMs = ht;
+         const {
+           fuse: Rt,
+           blast: At
+         } = this.store.get();
+         null !== At && At !== this.shownBlast && (this.shownBlast = At, this.startBlast(tt, pt, At, ht));
+         const bt = tt.particlesEnabled();
+         null !== Rt && Rt.endsAt > ht && bt ? this.emitBeacon(tt, Rt, Lt, ht) : this.beaconBudget = 0, null !== this.cloud && (ht - this.cloud.startMs > 33e3 ? this.disposeCloud(tt) : (this.far.hold(tt), bt && this.emitCloud(tt, Lt, ht)))
+       }
+       dispose(tt) {
+         var pt;
+         null === (pt = this.beacon) || void 0 === pt || pt.dispose(), this.beacon = null, this.disposeCloud(tt);
+         for (const ht of this.timers) clearTimeout(ht);
+ ... (1 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L605-L606` → after: `L14835-L14845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14835-L14845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14835-L14845) · [Before (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L605-L606)

```diff
-       setShown(ee) {
-         ee !== this.shown && (this.shown = ee, document.body.classList.toggle("SecretSantaGiveKeyOn", ee))
+       emitBeacon(tt, pt, ht, Lt) {
+         const Rt = pt.endsAt - Lt < 5e3 ? 350 : 1e3,
+           At = .5 + .5 * Math.sin(2 * Math.PI * Lt / Rt);
+         if (this.beaconBudget = Math.min(this.beaconBudget + 40 * At * ht, 4), this.beaconBudget < 1) return;
+         const bt = Math.floor(this.beaconBudget);
+         this.beaconBudget -= bt;
+         const [Ut, Gt, et] = pt.at, kt = [Ut + .5, Gt + 1.1, et + .5];
+         this.beacon ??= tt.createParticles(Wf, {
+           pos: kt,
+           half: jf
+         }), this.beacon.moveTo(kt), this.beacon.emit(bt)
```

#### 67. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L608-L634` → after: `L14847-L14868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14847-L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14847-L14868) · [Before (L608-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L608-L634)

```diff
-       UA(ee, Qe) {
-         const {
-           api: je,
-           drawn: le,
-           eye: Me
-         } = this;
-         return Me[0] = Qe[0], Me[1] = Qe[1] + QQ, Me[2] = Qe[2], this.candidates.length = 0, je.forEachEntity((ae => {
-             if (je.isLocalPlayer(ae) || !je.isEntityInteractable(ae) || !je.isEntityDrawn(ae) || !je.readDrawnPosition(ae, le)) return;
-             const Re = Math.hypot(le[0] - Qe[0], le[1] - Qe[1], le[2] - Qe[2]);
-             if (Re > 5 || De(Me, ee.cameraDirection, le) > 90) return;
-             const ne = this.feet[this.candidates.length] ??= [0, 0, 0];
-             ne[0] = le[0], ne[1] = le[1], ne[2] = le[2], this.candidates.push({
-               id: ae,
-               feet: ne,
-               distance: Re
-             })
- ... (11 more removed lines; see GitHub link above)
+       startBlast(tt, pt, ht, Lt) {
+         var Rt;
+         null === (Rt = this.beacon) || void 0 === Rt || Rt.dispose(), this.beacon = null, this.disposeCloud(tt);
+         const At = (0, eU.isMobile)() ? .5 : 1;
+         this.streams = [Xf, sf, df].map((tt => {
+           const pt = Math.round(tt.count * At);
+           return {
+             spec: tt,
+             particles: null,
+             rate: pt / ((tt.toMs - tt.fromMs) / 1e3),
+             budget: 0,
+             left: pt
+           }
+         })), this.cloud = {
+           blast: ht,
+           startMs: Lt
+ ... (6 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L636` → after: `L14870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14870) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L636)

```diff
-       canSee(ee, Qe) {
+       emitCloud(tt, pt, ht) {
```

#### 69. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L638-L642` → after: `L14872-L14905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14872-L14905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14872-L14905) · [Before (L638-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L638-L642)

```diff
-           api: je
-         } = this, le = Qe[0] - ee[0], Me = Qe[1] + 1.2 - ee[1], ae = Qe[2] - ee[2], Re = Math.ceil(Math.hypot(le, Me, ae) / .25);
-         for (let ne = 1; ne < Re; ne++) {
-           const Qe = ne / Re;
-           if (je.isSolidToPlayerBlockId(je.getBlockId(Math.floor(ee[0] + le * Qe), Math.floor(ee[1] + Me * Qe), Math.floor(ee[2] + ae * Qe)))) return !1
+           blast: Lt,
+           startMs: Rt
+         } = this.cloud, At = ht - Rt, [bt, Ut, Gt] = Lt.at, et = Df(Lt.r);
+         for (const kt of this.streams) {
+           const {
+             spec: ht
+           } = kt;
+           if (kt.left <= 0 || At < ht.fromMs) continue;
+           kt.budget += kt.rate * pt;
+           const Rt = Math.min(Math.floor(kt.budget), kt.left);
+           if (Rt < 1) continue;
+           kt.budget -= Rt, kt.left -= Rt;
+           const mt = kt.particles ??= this.createStream(tt, ht, Lt);
+           if (ht === Xf) {
+             const tt = et.stemHalfWidth;
+             mt.moveTo([bt, Ut + 1, Gt], [tt, 1, tt])
+ ... (18 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L652` → after: `L14908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14908) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L652)

```diff
-       drawRing(ee) {
+       createStream(tt, pt, ht) {
```

#### 71. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L654-L679` → after: `L14910-L14942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14910-L14942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14910-L14942) · [Before (L654-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L654-L679)

```diff
-           anchor: Qe
-         } = this;
-         if (!this.api.readDrawnPosition(ee, Qe)) return;
-         Qe[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
-           const ee = [],
-             Qe = [];
-           for (let je = 0; je < 40; je++) {
-             const le = je / 40 * Math.PI * 2,
-               [Me, ae] = [Math.cos(le), Math.sin(le)];
-             ee.push(.48 * Me, 0, .48 * ae, .66 * Me, 0, .66 * ae);
-             const [Re, ne] = [2 * je, 2 * je + 1], [Ye, re] = [(je + 1) % 40 * 2, (je + 1) % 40 * 2 + 1];
-             Qe.push(Re, ne, re, Re, re, Ye, Re, re, ne, Re, Ye, re)
-           }
-           return {
-             positions: ee,
-             indices: Qe
- ... (10 more removed lines; see GitHub link above)
+           r: Lt
+         } = ht, Rt = Math.max(pt.life[0], Lt / 25), At = pt === df ? [.9 * Rt, Rt] : pt.life, bt = Df(Lt), Ut = pt === df ? 1 : bt.puffScale, Gt = {
+           texture: tf,
+           capacity: pt.count + 4,
+           minLifeTime: At[0] / Cf,
+           maxLifeTime: At[1] / Cf,
+           minSize: pt.size[0] * Ut,
+           maxSize: pt.size[1] * Ut,
+           minEmitPower: 0,
+           maxEmitPower: 0,
+           emitRate: 0,
+           gravity: [0, pt.gravity * Cf * Cf, 0],
+           colorGradients: [{
+             timeFraction: 0,
+             minColor: pt.from[0],
+             maxColor: pt.from[1]
+ ... (17 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L719-L739` → after: `L14954-L14955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14954-L14955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14954-L14955) · [Before (L719-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L719-L739)

```diff
-     function YQ(ee) {
-       let {
-         endsAt: Qe
-       } = ee;
-       const {
-         t: je
-       } = (0, Ke.F)(), le = (0, RQ.h)(Qe);
-       return le <= 0 ? null : (0, se.jsxs)("div", {
-         className: "SecretSantaNaughty SmallTextBold",
-         children: [(0, se.jsxs)("span", {
-           className: "SecretSantaNaughtyTitle",
-           children: [(0, se.jsx)(Oe.e, {
-             name: "ban",
-             "aria-hidden": "true"
-           }), " ", je("secretSantaHud:naughty")]
-         }), (0, se.jsx)("span", {
- ... (5 more removed lines; see GitHub link above)
+     function Pf(tt, pt) {
+       return [(tt[0] + pt[0]) / 2, (tt[1] + pt[1]) / 2, (tt[2] + pt[2]) / 2, .75 * tt[3]]
```

#### 73. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L756-L757` → after: `L14958-L14963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14958-L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14958-L14963) · [Before (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L756-L757)

```diff
-     function AQ(ee) {
-       return ee && iQ[ee] || "snowflake"
+     function gf(tt, pt, ht, Lt, Rt) {
+       try {
+         tt.playSound(pt, ht, Lt, Rt)
+       } catch (At) {
+         console.error(At)
+       }
```

#### 74. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L759-L761` → after: `L14965-L14967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14965-L14967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14965-L14967) · [Before (L759-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L759-L761)

```diff
-     const wQ = "SecretSantaDistrictBanner",
-       fQ = {
-         animationDuration: "2200ms"
+     const Ff = {
+         capacity: 720,
+         perS: 100
```

#### 75. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L763-L766` → after: `L14969-L14987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14969-L14987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14969-L14987) · [Before (L763-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L763-L766)

```diff
-       NQ = (0, Me.memo)((function(ee) {
-         let {
-           controller: Qe
-         } = ee;
+       nf = {
+         capacity: 320,
+         perS: 44
+       };
+     class vf {
+       constructor() {
+         this.zone = null, this.endsAt = 0
+       }
+       start(tt, pt) {
+         this.zone = {
+           centre: [...tt.centre],
+           r: tt.r,
+           band: tt.band ? [tt.band[0], tt.band[1]] : void 0
+         }, this.endsAt = pt
+       }
+       stop() {
+ ... (3 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L768-L799` → after: `L14989-L15099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14989-L15099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L14989-L15099) · [Before (L768-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L768-L799)

```diff
-           t: je
-         } = (0, Ke.F)(), le = (0, Ae.f)(ve, Qe.district.getBanner());
-         return le ? (0, se.jsxs)("div", {
-           className: ne()(wQ, `District-${le.key}`),
-           style: fQ,
-           children: [(0, se.jsx)("span", {
-             className: "SecretSantaDistrictBannerIcon",
-             children: (0, se.jsx)(Oe.e, {
-               name: AQ(le.key)
-             })
-           }), je(`secretSantaHud:district_${le.key}`)]
-         }, le.seq) : null
-       }));
-     var PQ = je(2434),
-       mQ = je(1486);
-     const pQ = "\x01",
- ... (16 more removed lines; see GitHub link above)
+           baf2FalloutMs: ht,
+           baf2FalloutAt: Lt,
+           baf2FalloutR: Rt,
+           baf2FalloutY: At
+         } = tt;
+         ht > 0 && Lt && void 0 !== Rt ? this.start({
+           centre: Lt,
+           r: Rt,
+           band: At
+         }, pt + ht) : this.stop()
+       }
+       perS(tt, pt, ht) {
+         const Lt = this.zone;
+         if (!Lt) return 0;
+         const Rt = this.endsAt - tt;
+         return Rt <= 0 ? (this.zone = null, 0) : Lt.band && (pt[1] < Lt.band[0] || pt[1] > Lt.band[1]) || Math.hypot(pt[0] - Lt.centre[0], pt[2] - Lt.centre[2]) > Lt.r ? 0 : ht.perS * Math.min(1, Rt / 5e3)
+ ... (95 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L802-L805` → after: `L15102-L15105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15102-L15105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15102-L15105) · [Before (L802-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L802-L805)

```diff
-       santa: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA2OSURBVHic7Z1bbBzVGcf/55y57Xq943ucG5vENAbbQAiBkNL0SlNoUVSgfWh5KJXSQiUqtfBUtUKteIOXPvSlQuoTKq3UQtVWbR8IhXBJTANKIEmJUpLYuRhix85u1rtz5nb6sJes13udmd1ZE/8kP3jGO3P2 … [truncated]
-       elf: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAk8SURBVHic7Z1Nb9vIAYbf4YclU4zpRLFjbeKVYzh11zHQ7B6qukAXbQ7r+rC3bPsL+h/aX9D/sJcCBXrLPdhDN4cAXaTApls08TbobgI32cSxE9tSLIWSSE4PHiYkTUnUx3y41gsEgWjSM5qH83Jm+JoExpIqIr … [truncated]
-       bobble: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAhiSURBVHic7Z3NbyLnHce/z/AywOKOQX6RnY3Xa4fNhjarKk262kpppV62p16r/gu99FJVzanKIWqUW9VjLr30Rcqtp+6lVTdqV5us0qrakmbdOAY7JDEE+xlgYICZpwdmyDDGhoFhnsH7fC6rNQw8+n2Yhy/ … [truncated]
-       antlers: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA9mSURBVHic7Z1bbBzXecd/Z2b2Tu0sL6Luomj5EtuyIyuNaFu24zoJDAeIgxoOEgF5cF7aoA9N0YfAaVEkRRAU8EtbIH0o2qAFGtRI6xcngC+xYyduZIFB4kvDWKFki16JomiSu+Tscnd2dmfm9GFnyd3lrr … [truncated]
+       1: [0, 0, 1],
+       2: [1, 0, 0],
+       3: [0, 0, -1],
+       4: [-1, 0, 0]
```

#### 78. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L809-L824` → after: `L15109-L15110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15109-L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15109-L15110) · [Before (L809-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L809-L824)

```diff
-       let {
-         hat: Qe,
-         className: je
-       } = ee;
-       const {
-         t: le
-       } = (0, Ke.F)();
-       return (0, se.jsxs)("span", {
-         className: ne()("SecretSantaHat", `Hat-${Qe}`, je),
-         children: [(0, se.jsx)("img", {
-           className: "SecretSantaHatIcon",
-           src: SQ[Qe],
-           alt: "",
-           draggable: !1
-         }), le(`secretSantaHud:hatName_${Qe}`)]
-       })
+       const pt = /\|rot(\d)/.exec(tt);
+       return Vf[pt ? Number(pt[1]) : 1]
```

#### 79. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L828-L844` → after: `L15117-L15119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15117-L15119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15117-L15119) · [Before (L828-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L828-L844)

```diff
-       let {
-         scarf: Qe,
-         hat: je
-       } = ee;
-       const {
-         t: le
-       } = (0, Ke.F)();
-       return (0, se.jsx)(se.Fragment, {
-         children: FQ(le("secretSantaHud:lookName", {
-           scarf: pQ,
-           hat: cQ
-         }), (0, se.jsx)(vQ, {
-           scarf: Qe
-         }), (0, se.jsx)(hQ, {
-           hat: je
-         }))
- ... (1 more removed lines; see GitHub link above)
+       if (-2 !== tt.count) return null;
+       const pt = St(tt.item);
+       return null !== pt && Sf.has(pt) ? pt : null
```

#### 80. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L848-L856` → after: `L15123-L15127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15123-L15127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15123-L15127) · [Before (L848-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L848-L856)

```diff
-       for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
-       const ae = [];
-       return ee.split(pQ).forEach(((ee, Qe) => {
-         Qe > 0 && ae.push(je[0]), ee.split(cQ).forEach(((ee, Qe) => {
-           Qe > 0 && ae.push(je[1]), ae.push(ee)
-         }))
-       })), ae.map(((ee, Qe) => (0, se.jsx)(Me.Fragment, {
-         children: ee
-       }, Qe)))
+       const {
+         width: pt,
+         height: ht
+       } = (0, Ef.h)(tt).hitBoxDimensions;
+       return .55 / Math.max(pt, ht)
```

#### 81. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L956-L1009` → after: `L15130-L15135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15130-L15135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15130-L15135) · [Before (L956-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L956-L1009)

```diff
-     function BQ(ee) {
-       let {
-         controller: Qe,
-         nextHintAt: je,
-         note: le
-       } = ee;
-       const {
-         t: ae
-       } = (0, Ke.F)(), Re = (0, RQ.h)(je), [ne, Ye] = (0, Me.useState)(null), [re, oe] = (0, Me.useState)(null);
-       (0, Me.useLayoutEffect)((() => {
-         if (!ne) return;
-         const ee = () => {
-           const ee = ne.offsetWidth,
-             Qe = ne.offsetHeight;
-           oe((je => je && je.width === ee && je.height === Qe ? je : {
-             width: ee,
- ... (38 more removed lines; see GitHub link above)
+     function pK(tt, pt, ht) {
+       if (!ht) return !1;
+       const Lt = tt[0] + .5 - pt[0],
+         Rt = tt[1] + .5 - pt[1],
+         At = tt[2] + .5 - pt[2];
+       return Lt * Lt + Rt * Rt + At * At <= 576
```

#### 82. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1012-L1030` → after: `L15138-L15139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15138-L15139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15138-L15139) · [Before (L1012-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1012-L1030)

```diff
-     function zQ(ee) {
-       let {
-         scarf: Qe,
-         hat: je
-       } = ee;
-       return (0, se.jsxs)(se.Fragment, {
-         children: [(0, se.jsx)(vQ, {
-           scarf: Qe,
-           className: "SecretSantaClueChip"
-         }), null !== je && (0, se.jsxs)(se.Fragment, {
-           children: [(0, se.jsx)("span", {
-             className: "SecretSantaClueJoin",
-             children: "+"
-           }), (0, se.jsx)(hQ, {
-             hat: je,
-             className: "SecretSantaClueChip"
- ... (3 more removed lines; see GitHub link above)
+     function hK(tt, pt) {
+       return Math.atan2(tt[0], tt[2]) + Math.PI + pt
```

#### 83. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1033-L1048` → after: `L15142-L15183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15142-L15183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15142-L15183) · [Before (L1033-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1033-L1048)

```diff
-     function LQ(ee) {
-       let {
-         kind: Qe
-       } = ee;
-       const {
-         t: je
-       } = (0, Ke.F)(), {
-         icon: le,
-         text: Me
-       } = gQ[Qe];
-       return (0, se.jsxs)("div", {
-         className: ne()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Qe}`),
-         children: [(0, se.jsx)("span", {
-           className: "SecretSantaClueNoteIcon",
-           children: (0, se.jsx)(Oe.e, {
-             name: le
+     function LK(tt, pt) {
+       const ht = 2 * Math.PI;
+       return (tt + ht * pt / 1e4) % ht
+     }
+     class RK {
+       constructor(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
+         this.labels = tt, this.now = pt, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = tt.subscribe((() => {
+           this.sync()
+         }))
+       }
+       onAfterRender(tt, pt) {
+         if (0 === this.farms.size) return;
+         const ht = this.now(),
+           Lt = Number.isNaN(this.frameMs) ? 0 : Math.min(ht - this.frameMs, 100);
+         this.frameMs = ht, ht - this.checkedMs >= 1e3 && (this.checkedMs = ht, this.check(tt, pt));
+ ... (26 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1050-L1051` → after: `L15185-L15198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15185-L15198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15185-L15198) · [Before (L1050-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1050-L1051)

```diff
-         }), " ", je(Me)]
-       })
+         }
+         for (const [pt, ht] of this.farms) tt.has(pt) || (this.drop(ht), this.farms.delete(pt));
+         this.checkedMs = -1 / 0
+       }
+       check(tt, pt) {
+         for (const ht of this.farms.values()) {
+           const [Lt, Rt, At] = ht.pos, bt = br(tt, ht.pos);
+           null !== bt && Yh(bt) === wt && pK(ht.pos, pt, "Air" === br(tt, [Lt, Rt + 1, At])) ? (ht.running = bt.endsWith("|Running"), ht.front = zf(bt), null === ht.model && (ht.model = tt.createMobModel(ht.mob, tK(ht.mob)), null === ht.model) || (ht.model.setPose(ht.feet, hK(ht. … [truncated]
+         }
+       }
+       drop(tt) {
+         var pt;
+         null === (pt = tt.model) || void 0 === pt || pt.dispose(), tt.model = null, tt.shown = !1
+       }
```

#### 85. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1053-L1117` → after: `L15200-L15273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15200-L15273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15200-L15273) · [Before (L1053-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1053-L1117)

```diff
-     const TQ = "SecretSantaTip",
-       UQ = (0, Me.memo)((function(ee) {
-         let {
-           controller: Qe
-         } = ee;
-         const {
-           t: je
-         } = (0, Ke.F)(), le = (0, Ae.f)(te, Qe.tips.getShown());
-         return le ? (0, se.jsxs)("div", {
-           className: TQ,
-           style: {
-             animationDuration: "6000ms"
-           },
-           children: [(0, se.jsx)("span", {
-             className: "SecretSantaTipIcon",
-             children: (0, se.jsx)(Oe.e, {
- ... (49 more removed lines; see GitHub link above)
+     class AK {
+       constructor() {
+         this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
+       }
+       onBeams(tt) {
+         var pt;
+         this.island = tt.baf2ColIsland, this.islandSite = (pt = tt.baf2ColSite) && 8 === pt.length ? {
+           spawnXZ: [pt[0], pt[1]],
+           coreXZ: [pt[2], pt[3]],
+           minXZ: [pt[4], pt[5]],
+           maxXZ: [pt[6], pt[7]]
+         } : null, this.views = tt.baf2ColList.map((tt => ({
+           entry: mp(tt)
+         }))), this.beamsVersion++, this.emit()
+       }
+       onStatus(tt) {
+ ... (58 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1119-L1139` → after: `L15275-L15289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15275-L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15275-L15289) · [Before (L1119-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1119-L1139)

```diff
-     function CQ(ee) {
-       let {
-         litAt: Qe,
-         hunters: je
-       } = ee;
-       const {
-         t: le
-       } = (0, Ke.F)(), Me = (0, RQ.h)(Qe);
-       return (0, se.jsxs)("span", {
-         className: ne()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
-           Lit: Me <= 0
-         }),
-         children: [(0, se.jsx)("span", {
-           className: "SecretSantaTreeLightsIcon",
-           children: (0, se.jsx)(Oe.e, {
-             name: KQ
- ... (5 more removed lines; see GitHub link above)
+     function UK(tt, pt, ht, Lt, Rt, At, bt) {
+       let Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
+       const Gt = Math.cos(Ut),
+         et = Math.sin(Ut),
+         kt = tt.positions.length / 3,
+         {
+           positions: mt,
+           indices: Tt
+         } = bK;
+       for (let Ot = 0; Ot < mt.length; Ot += 3) {
+         const Ut = mt[Ot] * Rt,
+           kt = mt[Ot + 2] * bt;
+         tt.positions.push(pt + Ut * Gt + kt * et, ht + mt[Ot + 1] * At, Lt - Ut * et + kt * Gt)
+       }
+       for (const Ot of Tt) tt.indices.push(kt + Ot)
```

#### 87. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1143-L1151` → after: `L15293-L15301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15293-L15301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15293-L15301) · [Before (L1143-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1143-L1151)

```diff
-       let {
-         on: Qe
-       } = ee;
-       return (0, se.jsx)("span", {
-         className: ne()("SecretSantaTreeLightString", {
-           On: Qe
-         }),
-         "aria-hidden": "true"
-       })
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       return pt < 1 ? {
+         rgb: tt,
+         alpha: pt
+       } : {
+         rgb: tt,
+         alpha: 1,
+         opaque: !0
+       }
```

#### 88. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1153-L1180` → after: `L15303-L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15303-L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15303-L15319) · [Before (L1153-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1153-L1180)

```diff
-     const IQ = (0, Me.memo)((function(ee) {
-       var Qe, je;
-       let {
-         controller: Me,
-         market: ae,
-         hint: Re,
-         pulse: Ye,
-         treeLightsOn: re,
-         santaDistricts: oe
-       } = ee;
-       const {
-         t: ie
-       } = (0, Ke.F)(), Ae = null !== (Qe = null === Re || void 0 === Re ? void 0 : Re.santaHintState) && void 0 !== Qe ? Qe : "none", we = "hunting" === Ae && Re ? Re.santaHintDistrict : -1, fe = null !== (je = null === ae || void 0 === ae ? void 0 : ae.santaMarketDistricts) && v … [truncated]
-         const {
-           santaHintCircleX: je,
-           santaHintCircleZ: le,
- ... (12 more removed lines; see GitHub link above)
+     class eK {
+       constructor(tt, pt) {
+         this.style = tt, this.perSource = pt, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
+       }
+       setSources(tt) {
+         this.sources = tt, 0 === tt.length && (this.budget = 0)
+       }
+       Pm(tt, pt, ht) {
+         const Lt = this.sources.length;
+         if (0 !== Lt) {
+           var Rt, At;
+           this.budget = Math.min(this.budget + (Rt = Lt, At = this.perSource, Math.min(Rt * At, jG) * pt), 2);
+           for (let pt = 0; pt < Lt && this.budget >= 1; pt++) {
+             const pt = this.sources[this.cursor % Lt];
+             this.cursor = (this.cursor + 1) % Lt;
+             if (!(Math.max(Math.abs(pt.x - ht[0]), Math.abs(pt.y - ht[1]), Math.abs(pt.z - ht[2])) > 32)) return this.puff(tt, pt), void this.budget--
+ ... (1 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1182-L1240` → after: `L15321-L15339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15321-L15339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15321-L15339) · [Before (L1182-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1182-L1240)

```diff
-       }(ae, Re) : null;
-       return (0, se.jsxs)("div", {
-         ref: Me.bindMap,
-         className: ne()("SecretSantaMinimap", `State-${Ae}`, {
-           WithCircle: null !== Ne
-         }),
-         children: [(0, se.jsx)("img", {
-           className: "SecretSantaMinimapTerrain",
-           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAACAASURBVHic7V1pWBRX1n6h2ZqmEAJis8RBo7gjxDVuKBMXEBV1lKiAaMii0UkiLtmMJGYSY6JJZozESBRBTdSoqCiKhoi4oSKIOxpgDAIiyFI03c36/ei+RVV1VXU3Lvl+zPs8/VTXrbvfOveec8+5pyzy8o … [truncated]
-           alt: "",
-           draggable: !1
-         }), (0, se.jsx)("div", {
-           className: "SecretSantaMinimapGrid",
-           children: fe.map(((ee, Qe) => (0, se.jsxs)("div", {
-             className: ne()("SecretSantaDistrict", `District-${ee}`, {
-               Target: Qe === we
- ... (43 more removed lines; see GitHub link above)
+       }
+       dispose() {
+         var tt;
+         null === (tt = this.particles) || void 0 === tt || tt.dispose(), this.particles = null, this.sources = []
+       }
+       puff(tt, pt) {
+         let {
+           x: ht,
+           y: Lt,
+           z: Rt,
+           h: At,
+           faces: bt
+         } = pt;
+         const Ut = function(tt, pt, ht, Lt, Rt) {
+             const [At, bt, Ut] = Rt[Math.floor(Math.random() * Rt.length)], Gt = .04, et = (tt, pt, ht) => tt > 0 ? pt + ht + Gt : tt < 0 ? pt - Gt : pt + .1, kt = (tt, pt, ht) => tt > 0 ? pt + ht + Gt : tt < 0 ? pt - Gt : pt + ht - .1, mt = [et(At, tt, 1), et(bt, pt, Lt), et(Ut, … [truncated]
+             return {
+ ... (3 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1242-L1272` → after: `L15341-L15383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15341-L15383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15341-L15383) · [Before (L1242-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1242-L1272)

```diff
-           }, Ne.contract), (0, se.jsx)("span", {
-             className: "SecretSantaCircleBadge",
-             style: {
-               left: `${Ne.badgeLeft}%`,
-               top: `${Ne.badgeTop}%`
-             },
-             children: (0, se.jsx)(Oe.e, {
-               name: rQ
-             })
-           }, `badge-${Ne.contract}`)]
-         }), (0, se.jsx)("div", {
-           className: "SecretSantaMinimapArrowClip",
-           children: (0, se.jsx)("div", {
-             ref: Me.bindArrow,
-             className: "SecretSantaMinimapArrow",
-             children: (0, se.jsxs)("svg", {
- ... (15 more removed lines; see GitHub link above)
+           }(ht, Lt, Rt, At, bt),
+           {
+             style: Gt
+           } = this,
+           et = this.particles ??= tt.createParticles(hf(Gt, Math.ceil(Gt.count * jG * Gt.life[1]) + 4), Ut);
+         et.moveTo(Ut.pos, Ut.half);
+         const [kt, mt, Tt] = Ut.out, Ot = Gt.spread;
+         et.setDirections([kt - Ot, .6 + mt, Tt - Ot], [kt + Ot, 1 + mt, Tt + Ot]), et.emit(Gt.count)
+       }
+     }
+     const kK = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1],
+       [0, 1, 0]
+ ... (27 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1275-L1294` → after: `L15415-L15459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15415-L15459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15415-L15459) · [Before (L1275-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1275-L1294)

```diff
-         }), "lost" === Ae && (0, se.jsxs)("div", {
-           className: "SecretSantaLost",
-           children: [(0, se.jsx)("span", {
-             className: "SecretSantaLostIcon",
-             children: (0, se.jsx)(Oe.e, {
-               name: "snowflake"
-             })
-           }), (0, se.jsx)("span", {
-             className: "SmallTextBold",
-             children: ie("secretSantaHud:lost")
-           })]
-         })]
-       })
-     }));
- 
-     function HQ(ee) {
- ... (4 more removed lines; see GitHub link above)
+         }
+         this.glow.onAfterRender(tt)
+       }
+       dispose(tt) {
+         this.clear(tt), this.glow.dispose(), this.builtVersion = -1
+       }
+       rebuild(tt) {
+         this.clear(tt), this.builtVersion = this.store.version();
+         const pt = [];
+         for (const {
+             entry: ht
+           }
+           of this.store.colliders()) ht.on && ht.live.some(Boolean) && (this.addBeams(tt, ht), pt.push(ht)), ht.blockers.length > 0 && this.addMarkers(tt, ht);
+         this.glow.setSources(pt)
+       }
+       addBeams(tt, pt) {
+ ... (29 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1298-L1299` → after: `L15468-L15474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15468-L15474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15468-L15474) · [Before (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1298-L1299)

```diff
-     function sQ(ee) {
-       return Math.min(91, Math.max(9, ee))
+     function QK(tt, pt, ht, Lt) {
+       let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
+         At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
+       const bt = Rt / 2,
+         Ut = Rt + At;
+       for (const Gt of [-bt, bt])
+         for (const Rt of [-bt, bt]) UK(tt, pt, ht + Gt, Lt + Rt, Ut, At, At), UK(tt, pt + Gt, ht, Lt + Rt, At, Ut, At), UK(tt, pt + Gt, ht + Rt, Lt, At, At, Ut)
```

#### 93. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1303-L1312` → after: `L15478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15478) · [Before (L1303-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1303-L1312)

```diff
-       let {
-         bells: Qe
-       } = ee;
-       return (0, se.jsx)("div", {
-         className: ne()("SecretSantaFrost", `Bells-${Qe}`),
-         "aria-hidden": "true",
-         children: (0, se.jsx)("div", {
-           className: "SecretSantaFrostPulse"
-         })
-       })
+       return pt => tt.isBlockInLoadedChunk(pt[0], pt[1], pt[2]) && 0 === tt.getBlockId(pt[0], pt[1], pt[2])
```

#### 94. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1316-L1330` → after: `L15482-L15490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15482-L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15482-L15490) · [Before (L1316-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1316-L1330)

```diff
-       let {
-         bells: Qe
-       } = ee;
-       const {
-         t: je
-       } = (0, Ke.F)();
-       return (0, se.jsxs)("span", {
-         className: ne()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Qe}`),
-         children: [(0, se.jsx)("span", {
-           className: "SecretSantaBell",
-           children: (0, se.jsx)(Oe.e, {
-             name: "bell"
-           })
-         }), " ", je(2 === Qe ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
-       })
+       return tt.map((tt => {
+         let {
+           free: pt,
+           blocked: ht,
+           gaps: Lt,
+           supports: Rt
+         } = tt;
+         return `${pt.join(";")}|${ht.join(";")}|${Lt.join(";")}|${Rt.join(";")}`
+       })).join("/")
```

#### 95. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1335-L1379` → after: `L15493-L15502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15493-L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15493-L15502) · [Before (L1335-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1335-L1379)

```diff
-     function XQ(ee) {
-       var Qe, je;
-       let {
-         controller: le
-       } = ee;
-       const Me = (0, Ae.f)(Ue, le.getView());
-       return (0, se.jsxs)(se.Fragment, {
-         children: [Me.shown && (0, se.jsx)(bQ, {
-           bells: Me.bells
-         }), (0, se.jsx)("div", {
-           ref: le.bindFlash,
-           className: "SecretSantaFlash",
-           "aria-hidden": "true"
-         }), (0, se.jsx)(nQ, {
-           controller: le,
-           naughtyEndsAt: Me.naughtyEndsAt
- ... (29 more removed lines; see GitHub link above)
+     function DK(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
+         Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
+       const At = pt[0],
+         bt = {
+           positions: [],
+           indices: []
+         };
+       for (const [Ut, Gt, et] of pt) QK(bt, Ut - At[0] + .5, Gt - At[1] + .5, et - At[2] + .5, Lt, Rt);
+       return tt.createGameMesh(bt, ht, At)
```

#### 96. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1381-L1426` → after: `L15504-L15590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15504-L15590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15504-L15590) · [Before (L1381-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1381-L1426)

```diff
- 
-     function xQ(ee) {
-       let {
-         controller: Qe,
-         market: je,
-         hint: le,
-         pulse: ae,
-         treeLightsOn: Re,
-         rush: Ye,
-         santaDistricts: re
-       } = ee;
-       const {
-         t: oe
-       } = (0, Ke.F)(), [ie, Ae] = (0, Me.useState)(null);
-       (0, xe.n)(ie, EQ);
-       const we = Ye ? re : kQ;
- ... (30 more removed lines; see GitHub link above)
+     class MK {
+       constructor(tt) {
+         this.store = tt, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
+       }
+       onAfterRender(tt, pt, ht) {
+         var Lt;
+         const Rt = null === (Lt = tt.oAt(pt)) || void 0 === Lt ? void 0 : Lt.name;
+         if (Rt !== tL && Rt !== Jh) return void("" !== this.shownKey && this.show(tt, "", []));
+         const At = performance.now();
+         if (At - this.lastCheckMs >= 200 && (this.lastCheckMs = At, Rt === tL ? this.check(tt, ht) : this.preview(tt, ht)), this.pulses.length > 0) {
+           const pt = 1 + .12 * Math.sin(At / 1e3 * 1.25 * Math.PI * 2),
+             ht = [pt, pt, pt];
+           for (const Lt of this.pulses) tt.setGameMesh(Lt, {
+             scale: ht
+           })
+         }
+ ... (71 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1428-L1442` → after: `L15592-L15683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15592-L15683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15592-L15683) · [Before (L1428-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1428-L1442)

```diff
- 
-     function EQ(ee) {
-       const Qe = () => {
-         const Qe = ee.getBoundingClientRect();
-         let je = 0;
-         for (const ee of ZQ()) ee.left < Qe.right && ee.right > Qe.left && (je = Math.max(je, ee.bottom));
-         const le = (0, xe.i)(Qe.left, Qe.right, je);
-         VQ(ee, "--ss-map-top", je + 6), VQ(ee, "--ss-map-bottom", null === le ? null : (0, xe.f)(ee) - le + 6)
-       };
-       Qe();
-       const je = uQ(Qe);
-       return {
-         layout: Qe,
-         clear: () => {
-           je(), ee.style.removeProperty("--ss-map-top"), ee.style.removeProperty("--ss-map-bottom")
+     class CK {
+       constructor() {
+         this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
+       }
+       apply(tt) {
+         if (!tt.baf2TermOpen) return !1;
+         tt.baf2TermReset && (this.stored.clear(), this.pending = []);
+         for (const [pt, ht] of tt.baf2TermItems) ht > 0 ? this.stored.set(pt, ht) : this.stored.delete(pt);
+         if (tt.baf2TermHeld && (this.held = new Map(tt.baf2TermHeld)), this.pending = this.pending.filter((pt => pt.seq > tt.baf2TermAcked)), this.silos = tt.baf2TermSilos, this.readOnly = tt.baf2TermReadOnly, this.pocket = !0 === tt.baf2TermPocket, tt.baf2TermReset) this.resort( … [truncated]
+         else {
+           const tt = new Set(this.order);
+           for (const pt of this.stored.keys()) tt.has(pt) || this.order.push(pt)
+         }
+         return this.changed(), !0
+       }
+       resort() {
+ ... (76 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1448-L1449` → after: `L15725-L15733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15725-L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15725-L15733) · [Before (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1448-L1449)

```diff
-       const le = null === je ? "" : `${Math.ceil(je)}px`;
-       ee.style.getPropertyValue(Qe) !== le && ee.style.setProperty(Qe, le)
+       return function(tt, pt, ht, Lt) {
+         var Rt, At;
+         const bt = pt.split("|")[0],
+           Ut = tt.isBlock(pt) ? pt : tt.isBlock(bt) ? bt : null;
+         if (null === Ut || "rock" !== tt.harvestType(Ut) || tt.dropsNothing(Ut) && !jL.has(bt)) return null;
+         const Gt = ht && "rock" === tt.harvests(ht) ? null !== (Rt = tt.level(ht)) && void 0 !== Rt ? Rt : 0 : null,
+           et = null !== (At = null !== Lt && void 0 !== Lt ? Lt : tt.harvestLevel(Ut)) && void 0 !== At ? At : 0;
+         return (null !== Gt ? et <= Gt : 0 === tt.harvestLevel(Ut)) ? null : qL(tt, et)
+       }(lK, tt, pt, ht)
```

#### 99. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1452-L1464` → after: `L15736-L15752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15736-L15752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15736-L15752) · [Before (L1452-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1452-L1464)

```diff
-     function uQ(ee) {
-       const Qe = document.querySelector(`.${MQ.j}`),
-         je = new ResizeObserver(ee);
-       for (const ae of [document.querySelector(`.${MQ.g}`), Qe]) ae && je.observe(ae);
-       const le = new MutationObserver(ee),
-         Me = null === Qe || void 0 === Qe ? void 0 : Qe.querySelector(".TopRightElementsRight");
-       return Me && le.observe(Me, {
-         childList: !0,
-         subtree: !0,
-         characterData: !0
-       }), () => {
-         je.disconnect(), le.disconnect()
-       }
+     function sK(tt, pt) {
+       return function(tt, pt, ht) {
+         if (pt === iL[0]) return [(0, Nt.xe)({
+           translationKey: "buildAFactory2Game:toolNeededAny"
+         }, Nt.I.whiteUiText)];
+         const Lt = ht.split("|")[0],
+           Rt = tt.isBlock(Lt) ? tt.displayName(Lt) : void 0,
+           At = "string" === typeof Rt ? Rt : Rt && "translationKey" in Rt ? `$t(${Rt.translationKey})` : Lt;
+         return [(0, Nt.xe)({
+           translationKey: "buildAFactory2Game:toolNeeded",
+           params: {
+             block: At
+           }
+         }, Nt.I.whiteUiText), (0, Nt.xe)({
+           translationKey: `item:${(0,Nt.Ue)(pt)}`
+         }, Nt.I.yellowUiText)]
+ ... (1 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1467-L1470` → after: `L15764-L15765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15764-L15765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15764-L15765) · [Before (L1467-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1467-L1470)

```diff
-     function ZQ() {
-       const ee = `.${MQ.j}`,
-         Qe = document.querySelectorAll(`.${MQ.g}, ${ee} .TopRightIcon:not(.TopRightTray *), ${ee} .CondensedSocialBarInner`);
-       return Array.from(Qe, (ee => ee.getBoundingClientRect())).filter((ee => ee.width > 0 && ee.height > 0))
+     function uK(tt) {
+       return tt.endsWith(" Ore")
```

#### 101. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1472-L1514` → after: `L15767-L15878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15767-L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15767-L15878) · [Before (L1472-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1472-L1514)

```diff
-     const DQ = (0, Me.memo)((function(ee) {
-       let {
-         controller: Qe,
-         status: je,
-         endsAt: le,
-         bells: ae,
-         treeLitAt: Re,
-         rush: ne,
-         rushBannerAt: Ye
-       } = ee;
-       const {
-         t: re
-       } = (0, Ke.F)(), [oe, ie] = (0, Me.useState)(null);
-       return function(ee) {
-         (0, Me.useLayoutEffect)((() => {
-           if (!ee) return;
- ... (27 more removed lines; see GitHub link above)
+     const PK = {
+         mode: null,
+         detail: null,
+         next: null,
+         nextState: null
+       },
+       gK = [],
+       FK = {
+         info: null,
+         visible: !1,
+         tool: null,
+         live: null,
+         wrench: PK,
+         plan: null,
+         atomic: gK
+       },
+ ... (96 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1516-L1547` → after: `L15880-L15927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15880-L15927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15880-L15927) · [Before (L1516-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1516-L1547)

```diff
-               ne > 0 && (ee.style.top = `${ee.getBoundingClientRect().top+ne}px`);
-               const Ye = Math.max(0, ...Re.map((ee => ee.bottom - ae.top)));
-               (0, aQ.j)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (je = Math.max(je, Math.ceil(ee.getBoundingClientRect().top + Ye)), Qe.style.setProperty("--ss-top-bar-bottom", `${je}px`))
-             },
-             ae = () => {
-               window.innerWidth !== le && (le = window.innerWidth, je = 0), Me()
-             };
-           Me();
-           const Re = new ResizeObserver(Me);
-           Re.observe(ee);
-           const ne = uQ(Me),
-             Ye = new MutationObserver((ee => {
-               ee.some((ee => {
-                 const Qe = ee.target instanceof Element ? ee.target : ee.target.parentElement;
-                 return !(null !== Qe && void 0 !== Qe && Qe.closest(".SecretSantaClock"))
-               })) && Me()
- ... (16 more removed lines; see GitHub link above)
+             }(tt, pt, ht);
+             if (null !== Lt) return Lt;
+             const Rt = HL(tt, pt, ht);
+             return null === Rt.mode && null === Rt.next ? PK : Rt
+           }(tt.blockIdToBlockName(ht), Ut, Gt),
+           It = this.plan,
+           Qt = et && Kt ? this.rowsOf(et.rootName, Tt) : gK,
+           Yt = this.snapshot;
+         if (!(null === Kt ? !Yt.visible : Yt.visible && Kt === Yt.info && (Bt = it, Dt = Yt.tool, Bt === Dt || null !== Bt && null !== Dt && Bt.key === Dt.key && Bt.held === Dt.held && Bt.needed === Dt.needed) && function(tt, pt) {
+             return tt === pt || null !== tt && null !== pt && tt.key === pt.key && JSON.stringify([tt.params, tt.keys]) === JSON.stringify([pt.params, pt.keys])
+           }(qt, Yt.live) && function(tt, pt) {
+             return tt.mode === pt.mode && tt.detail === pt.detail && tt.next === pt.next && tt.nextState === pt.nextState
+           }(ot, Yt.wrench) && ir(It, Yt.plan) && Qt === Yt.atomic)) {
+           var Bt, Dt;
+           this.snapshot = null === Kt ? {
+             ...Yt,
+ ... (32 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1549-L1571` → after: `L15929-L16112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15929-L16112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L15929-L16112) · [Before (L1549-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1549-L1571)

```diff
-         }), [ee])
-       }(oe), (0, se.jsxs)("div", {
-         ref: ie,
-         className: "SecretSantaTop",
-         children: [(0, se.jsxs)("div", {
-           className: "SecretSantaTopBar",
-           children: [(0, se.jsx)(ej, {
-             endsAt: le,
-             rush: ne
-           }), je && (0, se.jsxs)("span", {
-             className: "SecretSantaScore",
-             children: [(0, se.jsxs)("span", {
-               className: "SecretSantaPoints",
-               children: [(0, se.jsx)(Oe.e, {
-                 name: "star"
-               }), " ", je.santaStatusPoints]
- ... (7 more removed lines; see GitHub link above)
+           return !0
+         }(ht, ((pt, ht, Lt) => function(tt, pt, ht, Lt) {
+           if (!tt.isBlockInLoadedChunk(pt, ht, Lt)) return;
+           const Rt = tt.getBlockId(pt, ht, Lt);
+           return 0 === Rt ? null : tt.getMetaInfo(Rt).rootName
+         }(tt, pt, ht, Lt))))
+       }
+       liveMoved(tt) {
+         var pt;
+         const {
+           livePos: ht
+         } = this;
+         return null === tt || tt[0] !== ht[0] || tt[1] !== ht[1] || tt[2] !== ht[2] || (null === (pt = this.live) || void 0 === pt ? void 0 : pt.version()) !== this.liveVersion
+       }
+       updatePlan(tt) {
+         const pt = null === tt ? "" : tt.join(","),
+ ... (168 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1573-L1585` → after: `L16114-L16119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16114-L16119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16114-L16119) · [Before (L1573-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1573-L1585)

```diff
-         }), je && (0, se.jsx)(Qj, {
-           status: je,
-           bells: ae,
-           treeLitAt: Re
-         }), (0, se.jsx)(NQ, {
-           controller: Qe
-         }), (0, se.jsx)(WQ, {
-           shownAt: Ye
-         }), (0, se.jsx)(UQ, {
-           controller: Qe
-         })]
-       })
-     }));
+         })
+       })),
+       xK = [],
+       HK = [
+         [0, -1, 0]
+       ];
```

#### 105. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1588-L1608` → after: `L16122-L16124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16122-L16124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16122-L16124) · [Before (L1588-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1588-L1608)

```diff
-       let {
-         endsAt: Qe,
-         rush: je
-       } = ee;
-       const le = (0, RQ.h)(Qe);
-       return 0 === Qe ? (0, se.jsx)("span", {
-         className: "SecretSantaClock"
-       }) : (0, se.jsxs)("span", {
-         className: ne()("SecretSantaClock", {
-           Rush: je,
-           Urgent: le <= 30
-         }),
-         children: [(0, se.jsx)(Oe.e, {
-           name: "stopwatch",
-           className: "SecretSantaClockIcon",
-           "aria-hidden": "true"
- ... (5 more removed lines; see GitHub link above)
+       const pt = [tt];
+       for (let ht = 1; ht <= 4; ht++) ht > 1 && pt.push(`${tt}|meta|rot${ht}`), pt.push(`${tt}|meta|rot${ht}|Running`);
+       return pt
```

#### 106. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1610-L1678` → after: `L16126-L16128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16126-L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16126-L16128) · [Before (L1610-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1610-L1678)

```diff
-     const Qj = (0, Me.memo)((function(ee) {
-       let {
-         status: Qe,
-         bells: je,
-         treeLitAt: le
-       } = ee;
-       const {
-         t: Me
-       } = (0, Ke.F)(), ae = Math.min(2, Math.max(0, Qe.santaStatusHunters)), Re = Qe.santaStatusScarf, ne = (0, se.jsx)(GQ, {
-         scarf: Re,
-         hat: Qe.santaStatusHat
-       });
-       let Ye = (0, se.jsx)("span", {
-         children: FQ(Me("secretSantaHud:youWearLook", {
-           look: pQ
-         }), ne)
- ... (53 more removed lines; see GitHub link above)
+ 
+     function cK(tt, pt) {
+       return [Math.floor(tt[0] / pt), Math.floor(tt[1] / pt), Math.floor(tt[2] / pt)]
```

#### 107. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1682-L1686` → after: `L16132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16132) · [Before (L1682-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1682-L1686)

```diff
-       let [le, Me, ae] = ee;
-       return {
-         pos1: [le - Qe, Me, ae - Qe],
-         pos2: [le + Qe, Me + je, ae + Qe]
-       }
+       return `${tt},${pt},${ht}`
```

#### 108. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1690-L1767` → after: `L16136-L16150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16136-L16150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16136-L16150) · [Before (L1690-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1690-L1767)

```diff
-       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       const je = .45 * Qe;
-       return [{
-         texture: "square_particle",
-         ...Kj(ee, je, 1.4 * Qe),
-         dir1: [-.7, .5, -.7],
-         dir2: [.7, 1.4, .7],
-         minEmitPower: .5,
-         maxEmitPower: 1,
-         minLifeTime: .8,
-         maxLifeTime: 1.4,
-         minSize: .18 * Qe,
-         maxSize: .34 * Qe,
-         manualEmitCount: Math.round(26 * Qe),
-         gravity: [0, .6, 0],
-         velocityGradients: [{
- ... (62 more removed lines; see GitHub link above)
+       const pt = tt.split("|")[0];
+       if (!ph(pt)) return xK;
+       const ht = Dp[pt];
+       if (Vp(ht)) return HK;
+       const Lt = zf(tt);
+       return cp(ht) ? [
+         [-Lt[0], -Lt[1], -Lt[2]]
+       ] : kR(ht) ? function(tt, pt) {
+         const ht = tt[0] - 2 * pt[0],
+           Lt = tt[2] - 2 * pt[2],
+           Rt = [];
+         for (let At = -1; At <= 1; At++)
+           for (let pt = -1; pt <= 1; pt++) Rt.push([ht + At, tt[1], Lt + pt]);
+         return Rt
+       }([0, 0, 0], Lt) : xK
```

#### 109. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1769-L1791` → after: `L16152-L16157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16152-L16157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16152-L16157) · [Before (L1769-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1769-L1791)

```diff
- 
-     function Aj(ee, Qe) {
-       return {
-         texture: "glint",
-         ...Kj(ee, .9, 1.9),
-         dir1: [-.5, .6, -.5],
-         dir2: [.5, 1.6, .5],
-         minEmitPower: .6,
-         maxEmitPower: 1.2,
-         minLifeTime: .8,
-         maxLifeTime: 1.5,
-         minSize: .05,
-         maxSize: .13,
-         manualEmitCount: Qe,
-         gravity: [0, .4, 0],
-         velocityGradients: [{
- ... (7 more removed lines; see GitHub link above)
+     const EK = [.5, .5, .5],
+       SK = [.2, .8, .3],
+       JK = [.45, 1, .5];
+     class ti {
+       constructor() {
+         this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
```

#### 110. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1793-L1838` → after: `L16159-L16301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16159-L16301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16159-L16301) · [Before (L1793-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1793-L1838)

```diff
-     }
-     var wj = je(117);
-     const fj = "harp_pling",
-       Nj = "cloth1",
-       Pj = [
-         [0, .55, 1],
-         [110, .55, 1.5]
-       ],
-       mj = [
-         [0, .5, 1],
-         [85, .5, 1.26],
-         [170, .5, 1.5],
-         [255, .45, 2]
-       ],
-       pj = [
-         [0, .5, 1.5],
- ... (30 more removed lines; see GitHub link above)
+       index(tt) {
+         this.indexed = !0;
+         for (const pt of qp)
+           for (const ht of VK(pt)) {
+             const pt = tt.blockNameToBlockId(ht, !0),
+               Lt = aK(ht);
+             null !== pt && Lt.length > 0 && (this.offsetsList.push(Lt), this.offsetsIndexById[pt] = this.offsetsList.length)
+           }
+       }
+       onAfterRender(tt, pt) {
+         this.indexed || this.index(tt);
+         const ht = performance.now();
+         if (ht - this.lastCheckMs < 100) return;
+         this.lastCheckMs = ht, this.checks++;
+         const Lt = yO.e.Bm,
+           [Rt, At, bt] = cK(pt, Lt);
+ ... (127 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1842-L1885` → after: `L16326-L16328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16326-L16328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16326-L16328) · [Before (L1842-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1842-L1885)

```diff
-       constructor(ee, Qe) {
-         this.api = ee, this.localPlayerId = Qe, this.layers = [{
-           sound: null,
-           volume: 0,
-           target: 0,
-           rate: 1
-         }, {
-           sound: null,
-           volume: 0,
-           target: 0,
-           rate: 1
-         }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, wj.isMobile)() ? .6 : 1, ee.preloadSounds([fj, vj, Nj])
-       }
-       reset() {
-         this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
-       }
- ... (28 more removed lines; see GitHub link above)
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ai;
+         this.style = tt, this.particles = null, this.points = new Float32Array(800), this.budget = Ri, this.lastMs = 0
```

#### 112. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1887-L1901` → after: `L16330-L16331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16330-L16331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16330-L16331) · [Before (L1887-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1887-L1901)

```diff
-       receiveFx(ee) {
-         let {
-           santaFxKind: Qe,
-           santaFxAt: je
-         } = ee;
-         if (this.api.particlesEnabled())
-           if ("caughtSanta" === Qe) je && this.burst(ij(je));
-           else if ("toTunnel" === Qe) this.later(300, (() => {
-           const [ee, Qe, je] = this.ahead();
-           this.burst([Aj([ee, Qe - 1, je], 36)])
-         }));
-         else {
-           const [ee, Qe, je] = this.ahead();
-           this.burst(ij([ee, Qe - .6, je], .8))
-         }
+       static blade() {
+         return new Gi(bi)
```

#### 113. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1903-L1918` → after: `L16333-L16341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16333-L16341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16333-L16341) · [Before (L1903-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1903-L1918)

```diff
-       frame(ee) {
-         const {
-           cameraPosition: Qe,
-           cameraDirection: je
-         } = ee;
-         this.camera[0] = Qe[0], this.camera[1] = Qe[1], this.camera[2] = Qe[2], this.look[0] = je[0], this.look[1] = je[1], this.look[2] = je[2];
-         const le = performance.now(),
-           Me = Math.min(.1, (le - (this.lastFrameAt || le)) / 1e3);
-         this.lastFrameAt = le;
-         for (const Re of this.layers) {
-           if (0 === Re.volume && 0 === Re.target && !Re.sound) continue;
-           Re.target > 0 && !Re.sound && (Re.sound = this.api.playSound(this.localPlayerId, vj, 0, Re.rate, void 0, !0));
-           const ee = (Re.target > Re.volume ? 3 : 1.2) * Me;
-           var ae;
-           if (Re.volume = Re.target > Re.volume ? Math.min(Re.target, Re.volume + ee) : Math.max(Re.target, Re.volume - ee), Re.volume <= 0 && 0 === Re.target) this.silence(Re);
-           else null === (ae = Re.sound) || void 0 === ae || ae.setRelativeVolume(Re.volume)
+       SK(tt, pt) {
+         const ht = Math.min(pt.arcStruck, pt.arcPoints.length);
+         this.draw(tt, [pt.arcFrom, ...pt.arcPoints], pt.arcPoints.slice(0, ht))
+       }
+       onBlade(tt, pt) {
+         const [ht, Lt, Rt] = pt.bladeCentre, [At, bt] = pt.bladeFacing, Ut = ht - 1.5 * At, Gt = Rt - 1.5 * bt, et = Math.atan2(bt, At), kt = [];
+         for (let mt = 0; mt <= 8; mt++) {
+           const tt = et - Ui / 2 + Ui * mt / 8;
+           kt.push([Ut + 2.5 * Math.cos(tt), Lt, Gt + 2.5 * Math.sin(tt)])
```

#### 114. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1928` → after: `L16347-L16412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16347-L16412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16347-L16412) · [Before (L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1928)

```diff
-         null === (Qe = ee.sound) || void 0 === Qe || Qe.stop(), ee.sound = null, ee.volume = 0
+         null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null
+       }
+       draw(tt, pt, ht) {
+         if (!tt.particlesEnabled() || pt.length < 2) return;
+         const Lt = performance.now();
+         this.budget = Math.min(Ri, this.budget + (Lt - this.lastMs) / 1e3 * Ri), this.lastMs = Lt;
+         const Rt = [];
+         let At = 0,
+           bt = pt[0];
+         for (const it of pt.slice(1)) {
+           const tt = Math.min(48, Math.round(Math.hypot(it[0] - bt[0], it[1] - bt[1], it[2] - bt[2]) * this.style.perBlock));
+           Rt.push([bt, it, tt]), At += tt, bt = it
+         }
+         const Ut = ht.length;
+         At += 10 * Ut;
+         const Gt = At > this.budget ? this.budget / At : 1;
+ ... (50 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1930-L1935` → after: `L16414-L16426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16414-L16426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16414-L16426) · [Before (L1930-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1930-L1935)

```diff
-       stopLater(ee) {
-         const Qe = ee.sound,
-           je = window.setTimeout((() => {
-             this.timers.delete(je), ee.sound === Qe && 0 === ee.target && this.silence(ee)
-           }), ee.volume / 1.2 * 1e3 + 150);
-         this.timers.add(je)
+     }
+     const ei = new Set(["Sky Spring"]);
+ 
+     function ki(tt, pt, ht) {
+       const Lt = tt.split("|")[0];
+       return "Air" !== pt || ht || ! function(tt) {
+         const pt = tt.split("|")[0];
+         return void 0 !== Sp[pt] || ei.has(pt)
+       }(Lt) ? null : tt
+     }
+     class mi {
+       constructor() {
+         this.lastTapAt = -1 / 0
```

#### 116. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1937-L1939` → after: `L16428-L16430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16428-L16430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16428-L16430) · [Before (L1937-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1937-L1939)

```diff
-       ahead() {
-         const [ee, Qe, je] = this.camera, [le, Me, ae] = this.look;
-         return [ee + 1.8 * le, Qe + 1.8 * Me - .35, je + 1.8 * ae]
+       isNewPress(tt) {
+         const pt = tt - this.lastTapAt >= 300;
+         return this.lastTapAt = tt, pt
```

#### 117. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1941-L1945` → after: `L16432-L16435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16432-L16435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16432-L16435) · [Before (L1941-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1941-L1945)

```diff
-       later(ee, Qe) {
-         const je = window.setTimeout((() => {
-           this.timers.delete(je), Qe()
-         }), ee);
-         this.timers.add(je)
+     }
+     class Ti {
+       constructor() {
+         this.presses = new mi, this.predicted = null
```

#### 118. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1947-L1950` → after: `L16437-L16442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16437-L16442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16437-L16442) · [Before (L1947-L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1947-L1950)

```diff
-       play(ee) {
-         for (const [Qe, je, le] of ee) 0 === Qe ? this.api.playSound(this.localPlayerId, fj, je, le) : this.later(Qe, (() => {
-           this.api.playSound(this.localPlayerId, fj, je, le)
-         }))
+       tap(tt, pt) {
+         const ht = this.presses.isNewPress(pt);
+         return ht && (this.predicted = {
+           station: tt,
+           at: pt
+         }), ht
```

#### 119. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1952-L1953` → after: `L16444-L16446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16444-L16446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16444-L16446) · [Before (L1952-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1952-L1953)

```diff
-       burst(ee) {
-         for (const Qe of ee) this.api.playParticleEffect(Fj(Qe, this.particleShare))
+       consumeServerOpen(tt, pt) {
+         const ht = this.predicted;
+         return !(null === ht || ht.station !== tt || pt - ht.at > 2e3) && (this.predicted = null, !0)
```

#### 120. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1957-L1977` → after: `L16450-L16451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16450-L16451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16450-L16451) · [Before (L1957-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1957-L1977)

```diff
-       constructor(ee) {
-         this.api = ee, this.wait = null
-       }
-       WK(ee) {
-         const Qe = performance.now();
-         this.wait = {
-           min: ee.santaFlyoverMin,
-           max: ee.santaFlyoverMax,
-           start: ee.santaFlyoverStart,
-           until: Qe + ee.santaFlyoverWaitMs,
-           loadedAt: null,
-           settledFrames: 0,
-           lastFrameAt: Qe
-         }
-       }
-       frame(ee) {
- ... (5 more removed lines; see GitHub link above)
+       constructor() {
+         this.thrustAt = -1 / 0
```

#### 121. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1979-L1998` → after: `L16453-L16454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16453-L16454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16453-L16454) · [Before (L1979-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L1979-L1998)

```diff
-       isLoaded(ee, Qe) {
-         let {
-           min: je,
-           max: le,
-           start: Me
-         } = ee;
-         if (Qe[0] < je[0] || Qe[0] > le[0] || Qe[2] < je[2] || Qe[2] > le[2]) return !1;
-         const ae = Ze.h.tK,
-           Re = ee => ee.map((ee => Math.floor(ee / ae))),
-           ne = [Re(Qe), Re(Me)],
-           [Ye, re] = [Re(je), Re(le)];
-         for (let oe = Ye[0]; oe <= re[0]; oe++)
-           for (let ee = Ye[1]; ee <= re[1]; ee++)
-             for (let Qe = Ye[2]; Qe <= re[2]; Qe++) {
-               if (ne.some((je => {
-                   let [le, Me, ae] = je;
- ... (4 more removed lines; see GitHub link above)
+       lit(tt, pt) {
+         return tt && (this.thrustAt = pt), pt - this.thrustAt < 200
```

#### 122. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2001-L2002` → after: `L16457-L16481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16457-L16481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16457-L16481) · [Before (L2001-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2001-L2002)

```diff
-     var Bj = je(42886),
-       zj = je(1532);
+     const ri = [.1, .05, .1],
+       fi = {
+         texture: "effect_5",
+         capacity: Math.ceil(48),
+         minLifeTime: .35,
+         maxLifeTime: .8,
+         minEmitPower: 1,
+         maxEmitPower: 2,
+         minSize: .2,
+         maxSize: .45,
+         emitRate: 0,
+         gravity: [0, -2, 0],
+         dir1: [-.15, -1, -.15],
+         dir2: [.15, -1, .15],
+         colorGradients: [{
+           timeFraction: 0,
+ ... (9 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2004-L2011` → after: `L16483-L16484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16483-L16484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16483-L16484) · [Before (L2004-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2004-L2011)

```diff
-       constructor(ee) {
-         this.api = ee, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
-           this.cK()
-         }), 5e3), this.resized = () => {
-           null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
-             this.timer = null, this.cK()
-           }), 400)
-         }, window.addEventListener("resize", this.resized), this.cK()
+       constructor() {
+         this.flames = new Map, this.lit = new Set, this.hold = new Oi, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
```

#### 124. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2013-L2014` → after: `L16486-L16494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16486-L16494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16486-L16494) · [Before (L2013-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2013-L2014)

```diff
-       resend() {
-         this.sent = null, this.cK()
+       SK(tt, pt) {
+         for (const [ht, Lt] of pt.baf2JetFlames) tt.isLocalPlayer(ht) || (Lt ? this.lit.add(ht) : this.lit.delete(ht))
+       }
+       onAfterRender(tt, pt) {
+         const ht = performance.now(),
+           Lt = this.hold.lit(this.selfThrusting(tt, pt), ht);
+         for (const [Rt, At] of this.flames)(Rt === pt ? Lt : this.lit.has(Rt)) || this.setEmitting(At, !1), Rt === pt || tt.getPositionView(Rt) ? !At.emitting && ht - At.offAt >= 1300 && (At.particles.stop(), this.flames.delete(Rt)) : (At.particles.dispose(), this.flames.delete(R … [truncated]
+         Lt && this.draw(tt, pt, pt);
+         for (const Rt of this.lit) this.draw(tt, pt, Rt)
```

#### 125. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2017` → after: `L16497-L16498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16497-L16498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16497-L16498) · [Before (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2017)

```diff
-         window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
+         for (const tt of this.flames.values()) tt.particles.dispose();
+         this.flames.clear(), this.lit.clear()
```

#### 126. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2019-L2033` → after: `L16500-L16528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16500-L16528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16500-L16528) · [Before (L2019-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2019-L2033)

```diff
-       cK() {
-         var ee, Qe, je;
-         const le = (0, zj.ab)().gameRender(),
-           Me = null !== (ee = null === le || void 0 === le ? void 0 : le.backing) && void 0 !== ee ? ee : null === le || void 0 === le ? void 0 : le.canvas,
-           ae = null !== (Qe = null === Me || void 0 === Me ? void 0 : Me.width) && void 0 !== Qe ? Qe : 0,
-           Re = null !== (je = null === Me || void 0 === Me ? void 0 : Me.height) && void 0 !== je ? je : 0;
-         if (ae <= 0 || Re <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
-         const ne = window.innerWidth / window.innerHeight,
-           Ye = (0, Bj.g)(ae, Re),
-           re = this.sent;
-         if (re && Math.abs(ne / re.aspect - 1) < .02 && Math.abs(Ye / re.tagScale - 1) < .02) return;
-         this.sent = {
-           aspect: ne,
-           tagScale: Ye
-         };
+       selfThrusting(tt, pt) {
+         var ht;
+         const Lt = tt.getLocalPlayerMovement();
+         return !!Lt && (null !== (Rt = {
+           option: null !== (ht = tt.getClientOption(pt, "jumpHoldThrust")) && void 0 !== ht ? ht : null,
+           jumping: Lt.jumpHeld,
+           onGround: Lt.onGround,
+           alive: tt.isAlive(pt)
+         }).option && Rt.option.maxUpSpeed >= 0 && Rt.jumping && !Rt.onGround && Rt.alive);
+         var Rt
+       }
+       draw(tt, pt, ht) {
+         var Lt, Rt;
+         const At = this.pos;
+         if (!tt.readDrawnPosition(ht, At)) return;
+         const bt = tt.readDrawnPosition(pt, this.camera) ? this.camera : At;
+ ... (13 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2035-L2036` → after: `L16530-L16535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16530-L16535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16530-L16535) · [Before (L2035-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2035-L2036)

```diff
-           santaViewAspect: ne,
-           santaTagScale: Ye
+           particles: tt.createParticles(fi, {
+             pos: ht,
+             half: ri
+           }),
+           emitting: !1,
+           offAt: performance.now()
```

#### 128. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2038` → after: `L16537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16537) · [Before (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2038)

```diff
-         this.api.sendMessageToServer("secretSantaView", oe)
+         return this.flames.set(pt, Lt), Lt
```

#### 129. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2041-L2102` → after: `L16540-L16548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16540-L16548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16540-L16548) · [Before (L2041-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2041-L2102)

```diff
-     var Tj = je(43632),
-       Uj = je(43635),
-       qj = je(40311);
-     const Jj = [{
-         icon: "user-secret",
-         title: "secretSantaHud:introHideTitle",
-         line: "secretSantaHud:introHide"
-       }, {
-         icon: "gift",
-         title: "secretSantaHud:introFindTitle",
-         line: "secretSantaHud:introFind"
-       }, {
-         icon: "eyes",
-         title: "secretSantaHud:introWatchTitle",
-         line: "secretSantaHud:introWatch",
-         points: 100
- ... (46 more removed lines; see GitHub link above)
+ 
+     function ii(tt) {
+       return "Reactor Frame" === zh("reactor", tt)
+     }
+ 
+     function qi(tt) {
+       return Xh("reactor", tt) && !ii(tt) && (tt.startsWith("Reactor Glass") || tt.startsWith("Reactor Port"))
+     }
+     const oi = "baf2Goal";
```

#### 130. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2105-L2107` → after: `L16551-L16562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16551-L16562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16551-L16562) · [Before (L2105-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2105-L2107)

```diff
-         this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = ee => {
-           this.element = ee, this.drawn = -1, this.drawnClosable = !1
-         }
+         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [oR.m.subscribe("setDirectionArrow", (tt => {
+           let {
+             id: pt,
+             position: ht
+           } = tt;
+           pt === oi && (this.goal = ht, this.checkedAt = -1 / 0)
+         })), oR.m.subscribe("clearDirectionArrow", (tt => {
+           let {
+             id: pt
+           } = tt;
+           null !== pt && pt !== oi || (this.goal = null, this.open = null)
+         }))]
```

#### 131. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2109-L2110` → after: `L16564-L16602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16564-L16602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16564-L16602) · [Before (L2109-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2109-L2110)

```diff
-       isFirstMatches() {
-         return this.introCount() < 3
+       dispose() {
+         for (const tt of this.subs) oR.m.unsubscribe(tt)
+       }
+       sideOf(tt, pt, ht, Lt) {
+         const Rt = this.goal;
+         if (!Rt) return 0;
+         ht - this.checkedAt > 1e3 && (this.checkedAt = ht, this.open = function(tt, pt) {
+           const [ht, Lt, Rt] = tt.map(Math.floor);
+           if (!qi(pt(ht, Lt, Rt))) return null;
+           for (const [At, bt] of [
+               [1, 0],
+               [0, 1]
+             ]) {
+             const tt = pt(ht + At, Lt, Rt + bt),
+               Ut = pt(ht - At, Lt, Rt - bt);
+             if (ii(Ut) && qi(tt)) return [At, 0, bt];
+ ... (23 more added lines; see GitHub link above)
```

#### 132. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2112-L2113` → after: `L16604-L16606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16604-L16606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16604-L16606) · [Before (L2112-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2112-L2113)

```diff
-       receiveFlyover(ee) {
-         this.armedUntil = performance.now() + ee + 3e3
+       onAfterRender(tt, pt) {
+         var ht;
+         this.api = tt, this.project = null !== (ht = null === pt || void 0 === pt ? void 0 : pt.projectWorldPosToScreenPos) && void 0 !== ht ? ht : null, this.queued || this.Wr || (this.queued = !0, queueMicrotask(this.run))
```

#### 133. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2115-L2117` → after: `L16608-L16613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16608-L16613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16608-L16613) · [Before (L2115-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2115-L2117)

```diff
-       close() {
-         const ee = performance.now();
-         this.closable(ee) && this.fadeOut(ee, 1)
+       dispose() {
+         this.Wr = !0;
+         for (const tt of this.moved.keys()) tt.style.transform = "";
+         this.moved.clear();
+         for (const tt of this.sideLabels.keys()) tt.style.transform = "";
+         this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.FY)
```

#### 134. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2119` → after: `L16615-L16618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16615-L16618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16615-L16618) · [Before (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2119)

```diff
-       frame(ee) {
+       clear() {
+         for (const At of this.moved.keys()) At.isConnected || this.moved.delete(At);
+         for (const At of this.sideLabels.keys()) At.isConnected || this.sideLabels.delete(At);
+         if (0 === this.arrows.length) return;
```

#### 135. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2121-L2124` → after: `L16620-L16653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16620-L16653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16620-L16653) · [Before (L2121-L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2121-L2124)

```diff
-           je = this.snowAlpha(Qe);
-         if ("off" === this.stage) {
-           if (!(je >= 1 && (!ee || Qe < this.armedUntil))) return void this.draw(0);
-           this.setStage("hold", Qe)
+           pt = tt - this.refreshedAt > 1e3;
+         pt && (this.refreshedAt = tt, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
+         const ht = this.trackerBox(),
+           Lt = this.barsBox(),
+           Rt = this.toastBox(pt);
+         (ht || Lt || Rt) && pt && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
+         for (let At = 0; At < this.arrows.length; At++) {
+           const pt = this.arrows[At];
+           this.labelOffsets.set(pt, this.runLabelAside(pt, tt));
+           const bt = (ht ? this.shiftLeftOf(pt, ht) : 0) || this.shiftOnScreen(pt),
+             Ut = Math.min(Lt ? this.liftAbove(pt, Lt, bt) : 0, Rt ? this.liftAbove(pt, Rt, bt) : 0),
+             Gt = this.moved.get(pt);
+           if (0 !== bt || 0 !== Ut) {
+             const tt = 0 === Ut ? `translateX(${bt}px)` : `translate(${bt}px, ${Ut}px)`;
+             Gt !== tt && (pt.style.transform = tt, this.moved.set(pt, tt))
+           } else void 0 !== Gt && (pt.style.transform = "", this.moved.delete(pt))
+ ... (18 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2126-L2130` → after: `L16655-L16667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16655-L16667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16655-L16667) · [Before (L2126-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2126-L2130)

```diff
-         const le = Math.min(1, (Qe - this.stageAt) / 300);
-         if ("hold" === this.stage) {
-           if (je >= 1) return void this.draw(le);
-           if (!(Qe < this.armedUntil)) return je > 0 ? void this.draw(le * je) : (this.setStage("off", Qe), void this.draw(0));
-           this.armedUntil = 0, this.startIntro(Qe, le)
+         return ht ? this.box : null
+       }
+       barsBox() {
+         if (this.barsStale) {
+           var tt;
+           this.barsStale = !1;
+           const pt = null === (tt = this.statBars[0]) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
+           this.bars = pt && pt.width > 0 && pt.height > 0 ? {
+             left: pt.left,
+             top: pt.top,
+             right: pt.right,
+             bottom: pt.bottom
+           } : null
```

#### 137. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2132-L2134` → after: `L16669-L16682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16669-L16682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16669-L16682) · [Before (L2132-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2132-L2134)

```diff
-         if ("intro" === this.stage) {
-           if (this.drawClosable(this.closable(Qe)), this.snowCleared ||= je <= 0, !(Qe >= this.introUntil || this.snowCleared && je > 0)) return void this.draw(le);
-           this.fadeOut(Qe, this.drawn)
+         return this.bars
+       }
+       toastBox(tt) {
+         var pt;
+         const ht = null !== (pt = this.toasts[0]) && void 0 !== pt ? pt : null;
+         if (ht !== this.toastEl || tt && ht) {
+           this.toastEl = ht;
+           const tt = null === ht || void 0 === ht ? void 0 : ht.getBoundingClientRect();
+           this.toast = tt && tt.width > 0 && tt.height > 0 ? {
+             left: tt.left,
+             top: tt.top,
+             right: tt.right,
+             bottom: tt.bottom
+           } : null
```

#### 138. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2136-L2137` → after: `L16684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16684) · [Before (L2136-L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2136-L2137)

```diff
-         const Me = this.outFrom * (1 - (Qe - this.stageAt) / 200);
-         Me <= 0 && this.setStage("off", Qe), this.draw(Math.max(0, Me))
+         return this.toast
```

#### 139. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2139-L2140` → after: `L16686-L16696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16686-L16696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16686-L16696) · [Before (L2139-L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2139-L2140)

```diff
-       closable(ee) {
-         return "intro" === this.stage && ee - this.stageAt >= 1e3
+       liftAbove(tt, pt, ht) {
+         var Lt;
+         const Rt = this.anchorOf(tt);
+         if (!Rt) return 0;
+         const At = Rt.x + ht + (null !== (Lt = this.labelOffsets.get(tt)) && void 0 !== Lt ? Lt : 0),
+           {
+             halfWidth: bt,
+             labelled: Ut
+           } = this.extentOf(tt),
+           Gt = Rt.y + this.em * (Ut ? 6.2 : 3);
+         return Gt < pt.top - 6 || At + bt < pt.left - 6 || At - bt > pt.right + 6 ? 0 : pt.top - 6 - Gt
```

#### 140. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2142-L2143` → after: `L16698-L16705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16698-L16705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16698-L16705) · [Before (L2142-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2142-L2143)

```diff
-       setStage(ee, Qe) {
-         this.stage = ee, this.stageAt = Qe, this.drawClosable(!1)
+       watch(tt) {
+         var pt, ht;
+         this.tracker && this.sizes.unobserve(this.tracker), null === (pt = this.hud) || void 0 === pt || pt.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = tt, this.hud = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.closest(". … [truncated]
+           passive: !0
+         }), this.hudStyle.observe(this.hud, {
+           attributes: !0,
+           attributeFilter: ["style", "class"]
+         }))
```

#### 141. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2145-L2147` → after: `L16707-L16717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16707-L16717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16707-L16717) · [Before (L2145-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2145-L2147)

```diff
-       startIntro(ee, Qe) {
-         const je = this.introCount();
-         oe.i.setItem(Cj, je + 1), this.introUntil = ee + (je < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", ee), this.stageAt = ee - 300 * Qe
+       shiftLeftOf(tt, pt) {
+         var ht;
+         const Lt = this.anchorOf(tt);
+         if (!Lt) return 0;
+         const {
+           y: Rt
+         } = Lt, At = Lt.x + (null !== (ht = this.labelOffsets.get(tt)) && void 0 !== ht ? ht : 0), bt = this.em, {
+           halfWidth: Ut,
+           labelled: Gt
+         } = this.extentOf(tt), et = Rt - bt, kt = At + Ut;
+         return Rt + bt * (Gt ? 6.2 : 3) < pt.top || et > pt.bottom || kt < pt.left - 6 || At - Ut > pt.right ? 0 : Math.max(pt.left - 6 - kt, 6 - (At - Ut))
```

#### 142. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2149-L2150` → after: `L16719-L16726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16719-L16726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16719-L16726) · [Before (L2149-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2149-L2150)

```diff
-       fadeOut(ee, Qe) {
-         this.outFrom = Math.max(0, Qe), this.setStage("out", ee)
+       shiftOnScreen(tt) {
+         var pt;
+         const ht = this.anchorOf(tt);
+         if (!ht) return 0;
+         const {
+           halfWidth: Lt
+         } = this.extentOf(tt), Rt = ht.x + (null !== (pt = this.labelOffsets.get(tt)) && void 0 !== pt ? pt : 0), At = Rt + Lt - (this.innerWidth - 6);
+         return At > 0 ? -At : Math.max(0, 6 - (Rt - Lt))
```

#### 143. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2152` → after: `L16728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16728) · [Before (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2152)

```diff
-       introCount() {
+       runLabelAside(tt, pt) {
```

#### 144. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2154` → after: `L16730-L16751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16730-L16751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16730-L16751) · [Before (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2154)

```diff
-         return null !== (ee = oe.i.getItem(Cj)) && void 0 !== ee ? ee : 0
+         let Lt = null;
+         for (let bt = 0; bt < tt.children.length; bt++) tt.children[bt].classList.contains("DirectionArrowLabel") && (Lt = tt.children[bt]);
+         if (!Lt) return 0;
+         const Rt = tt.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(tt) : null,
+           At = (Rt && this.api ? this.side.sideOf(this.api, {
+             x: Rt.x / this.innerWidth * 100,
+             y: Rt.y / this.innerHeight * 100
+           }, pt, this.project) : 0) * this.halfWidthOf(Lt);
+         return At !== (null !== (ht = this.sideLabels.get(Lt)) && void 0 !== ht ? ht : 0) && (Lt.style.transform = 0 === At ? "" : `translateX(-50%) translateX(${At}px)`, 0 === At ? this.sideLabels.delete(Lt) : this.sideLabels.set(Lt, At)), At
+       }
+       extentOf(tt) {
+         let pt = this.em,
+           ht = !1;
+         for (let Lt = 0; Lt < tt.children.length; Lt++) {
+           const Rt = tt.children[Lt],
+             At = Rt.classList.contains("DirectionArrowLabel");
+ ... (6 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2156-L2162` → after: `L16753-L16755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16753-L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16753-L16755) · [Before (L2156-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2156-L2162)

```diff
-       snowAlpha(ee) {
-         var Qe, je, le, Me;
-         (null === (Qe = this.fade) || void 0 === Qe || !Qe.isConnected) && ee - this.fadeLookedAt >= 250 && (this.fadeLookedAt = ee, this.fade = document.querySelector(`[${qj.d}]`));
-         const ae = null === (je = this.fade) || void 0 === je ? void 0 : je.style;
-         if (!ae || "none" === ae.display) return 0;
-         const Re = null !== (le = null === (Me = ae.backgroundColor.match(/\d+/g)) || void 0 === Me ? void 0 : Me.slice(0, 3).map(Number)) && void 0 !== le ? le : [];
-         return 3 === Re.length && Re.every((ee => ee >= 200)) && Number(ae.opacity) || 0
+       halfWidthOf(tt) {
+         let pt = this.halfWidths.get(tt);
+         return void 0 === pt && (pt = tt.offsetWidth / 2, this.halfWidths.set(tt, pt), this.sizes.observe(tt), this.labels.add(tt)), pt
```

#### 146. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2164-L2166` → after: `L16757-L16758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16757-L16758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16757-L16758) · [Before (L2164-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2164-L2166)

```diff
-       draw(ee) {
-         const Qe = Math.round(100 * ee) / 100;
-         this.element && Qe !== this.drawn && (this.drawn = Qe, this.element.style.opacity = String(Qe), this.element.style.display = Qe > 0 ? "flex" : "none")
+       forgetGoneLabels() {
+         for (const tt of this.labels) tt.isConnected || (this.sizes.unobserve(tt), this.halfWidths.delete(tt), this.labels.delete(tt))
```

#### 147. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2168-L2169` → after: `L16760-L16773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16760-L16773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16760-L16773) · [Before (L2168-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2168-L2169)

```diff
-       drawClosable(ee) {
-         this.element && ee !== this.drawnClosable && (this.drawnClosable = ee, this.element.classList.toggle("Closable", ee))
+       anchorOf(tt) {
+         const pt = tt.style.translate,
+           ht = this.anchors.get(tt);
+         if (ht && ht.translate === pt && ht.innerWidth === this.innerWidth && ht.innerHeight === this.innerHeight) return ht;
+         const Lt = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(pt);
+         if (!Lt) return null;
+         const Rt = {
+           translate: pt,
+           x: parseFloat(Lt[1]) / 100 * this.innerWidth,
+           y: parseFloat(Lt[2]) / 100 * this.innerHeight,
+           innerWidth: this.innerWidth,
+           innerHeight: this.innerHeight
+         };
+         return this.anchors.set(tt, Rt), Rt
```

#### 148. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2172-L2210` → after: `L16776-L16823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16776-L16823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16776-L16823) · [Before (L2172-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2172-L2210)

```diff
-     const Ij = (0, Me.memo)((function(ee) {
-         let {
-           controller: Qe
-         } = ee;
-         const {
-           t: je
-         } = (0, Ke.F)(), {
-           isTouchScreen: le
-         } = (0, Ye.n)(["isTouchScreen"]), ae = (0, re.v)();
-         return (0, Me.useEffect)((() => {
-           const ee = () => {
-             Qe.close()
-           };
-           return window.addEventListener("pointerdown", ee, !0), () => {
-             window.removeEventListener("pointerdown", ee, !0)
-           }
- ... (23 more removed lines; see GitHub link above)
+     const Yi = "Baf2ArrowText";
+ 
+     function Bi(tt, pt) {
+       const ht = tt.rows.find((tt => tt.current));
+       return Xt(tt.tutorial) && null !== ht && void 0 !== ht && ht.item && sR(ht) && Mt(ht.item).includes(pt) ? ht.item : null
+     }
+     const Di = new class {
+       constructor(tt) {
+         this.select = tt, this.picks = new Map
+       }
+       open(tt, pt, ht) {
+         const Lt = Bi(pt, tt);
+         null !== Lt && this.BO(tt, Lt, ht)
+       }
+       follow(tt, pt) {
+         if (Ut())
+ ... (32 more added lines; see GitHub link above)
```

#### 149. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2213` → after: `L16826-L16933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16826-L16933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16826-L16933) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2213)

```diff
-       document.body.classList.toggle("SecretSantaPodium", ee)
+       const pt = (0, bA.b)();
+       tt === ji && pt === li || (ji = tt, li = pt, (0, IR.o)(function(tt, pt) {
+         const ht = new Map;
+         for (let Lt = tt + 1; Lt <= Rt.length; Lt++) {
+           const Rt = CA(Lt, tt, pt);
+           if (Rt)
+             for (const pt of it(Lt).unlocks) ht.set(pt, {
+               ...Rt,
+               stepsAway: Lt - tt
+             })
+         }
+         return ht
+       }(tt, pt)))
+     }
+ 
+     function si() {
+ ... (92 more added lines; see GitHub link above)
```

#### 150. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2219-L2222` → after: `L16941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16941) · [Before (L2219-L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2219-L2222)

```diff
-       const ne = new Ie((() => {
-           var ee;
-           null === (ee = ie) || void 0 === ee || ee.wrapStarted()
-         })),
+       const bt = new Vb,
```

#### 151. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2224-L2239` → after: `L16943-L16944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16943-L16944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16943-L16944) · [Before (L2224-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2224-L2239)

```diff
-         re = [0, 0, 0];
-       let oe = null,
-         Ke = null,
-         ie = null,
-         Ae = null,
-         we = null,
-         fe = null,
-         Ne = null,
-         Pe = null;
-       const me = ee => {
-           oe && null !== ee && ee !== Re && !Pe && (Pe = {
-             target: ee,
-             at: performance.now(),
-             first: null
-           })
-         },
+         et = new vT,
+         kt = new FT(et),
```

#### 152. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2241` → after: `L16946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16946) · [Before (L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2241)

```diff
-           Pe = null, ne.pressGift(ee.at, Qe)
+           pt ? kt.observe(tt) : kt.unobserve(tt)
```

#### 153. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2243-L2252` → after: `L16948-L17033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R16948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L16948-L17033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L16948-L17033) · [Before (L2243-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2243-L2252)

```diff
-         ce = (ee, Qe, je) => {
-           const le = [0, 0, 0];
-           je && ee.readDrawnPosition(Qe.target, le) ? Qe.first ? pe(Qe, function(ee, Qe, je, le) {
-             const Me = je[0] - ee[0],
-               ae = je[1] - ee[1],
-               Re = je[2] - ee[2],
-               ne = Math.hypot(Me, ae, Re);
-             return 0 === ne || le <= 0 ? {
-               distance: ne,
-               awaySpeed: 0
+         Tt = new gT,
+         Ot = new yT(mt),
+         rt = tt => Ot.covers(tt),
+         ft = new UO;
+       let Kt;
+       const it = new rb(((tt, pt) => {
+           Kt.sendMessageToServer(tt, pt)
+         })),
+         qt = () => {
+           it.send("baf2QuestBookRequest", null)
+         },
+         It = tt => {
+           it.send(st, tt)
+         },
+         Qt = tt => function(tt, pt, ht) {
+           const Lt = {};
+ ... (70 more added lines; see GitHub link above)
```

#### 154. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2254-L2255` → after: `L17035-L17038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17035-L17038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17035-L17038) · [Before (L2254-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2254-L2255)

```diff
-               distance: ne,
-               awaySpeed: (Me * (je[0] - Qe[0]) + ae * (je[1] - Qe[1]) + Re * (je[2] - Qe[2])) / ne / le
+               key: tt.blockIdToBlockName(tt.getBlockId(ht[0], ht[1], ht[2])).endsWith("|Running") ? `${nK}lookFarmRunning` : `${nK}lookFarmWaiting`,
+               keys: {
+                 mob: Et(Rt)
+               }
```

#### 155. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2257-L2262` → after: `L17040-L17090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17040-L17090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17040-L17090) · [Before (L2257-L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2257-L2262)

```diff
-           }(je, Qe.first.pos, le, (performance.now() - Qe.first.at) / 1e3)) : Qe.first = {
-             pos: le,
-             at: performance.now()
-           } : pe(Qe, null)
-         };
-       return {
+           }(Kt, Wt, pt) : Gp.line(tt, pt),
+           version: () => Gp.version() + Wt.version()
+         }, (tt => Kr(nt.all(), tt, (tt => br(Kt, tt)))), (() => Bt.get().tier)),
+         kp = new Rf,
+         mp = new ti,
+         Op = new Gi,
+         rp = Gi.blade(),
+         fp = new Ki,
+         Kp = new CO,
+         ip = new Qi,
+         op = new Ti,
+         Ip = new mi;
+       let Qp = -1 / 0,
+         Yp = -1 / 0,
+         Bp = -1 / 0;
+       const Mp = () => {
+ ... (35 more added lines; see GitHub link above)
```

#### 156. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2264-L2271` → after: `L17092-L17101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17092-L17101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17092-L17101) · [Before (L2264-L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2264-L2271)

```diff
-           oe = ee, document.body.classList.add(Hj), ie = new gj(ee, Re), Ae = new Tj.c(ee, Uj.h), we = new tj(ee), fe = new Lj(ee);
-           const Qe = new jQ(ee, (Qe => {
-             const je = {
-               santaGiveTarget: Qe
-             };
-             ee.sendMessageToServer("secretSantaGive", je), me(Qe)
-           }));
-           Ne = Qe, Ke = (0, ae.T)((0, Me.createElement)(Me.Fragment, null, (0, Me.createElement)(XQ, {
+           Kt = tt, Kt.setGroundArrowStyle({
+             width: .6,
+             alpha: .5,
+             endAtSolidFace: !0
+           });
+           for (const pt of qp) {
+             const tt = Dp[pt].inputSlots ? GU(bt) : AU(pt, bt, Pt, it);
+             Cp.push((0, LR.f)(pt, tt))
+           }
+           Cp.push((0, AR.L)((0, Lt.createElement)(Lt.Fragment, null, (0, Lt.createElement)(xT, {
```

#### 157. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2274-L2275` → after: `L17104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17104) · [Before (L2274-L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2274-L2275)

```diff
-             controller: ne,
-             aim: Qe
+             store: Wt
```

#### 158. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2277` → after: `L17106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17106) · [Before (L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2277)

```diff
-             controller: ne
+             store: ep
```

#### 159. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2279-L2280` → after: `L17108-L17248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17108-L17248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17108-L17248) · [Before (L2279-L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2279-L2280)

```diff
-             controller: Ye
-           })))
+             store: Bt
+           }), (0, Lt.createElement)(QO, {
+             store: Dt
+           }), (0, Lt.createElement)(DO, {
+             store: Ct
+           }), (0, Lt.createElement)(lO, {
+             store: Kp
+           }), (0, Lt.createElement)(vr, {
+             store: ct
+           }), (0, Lt.createElement)(Bf, {
+             store: Jt
+           })), {
+             content: (0, Lt.createElement)(WT, {
+               requests: it,
+               store: Ut,
+               power: Pt,
+ ... (125 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2283-L2284` → after: `L17251-L17253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17251-L17253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17251-L17253) · [Before (L2283-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2283-L2284)

```diff
-           var ee, Qe, je, le, Me;
-           document.body.classList.remove(Hj), sj(!1), null === (ee = Ke) || void 0 === ee || ee(), Ke = null, ne.dispose(), null === (Qe = ie) || void 0 === Qe || Qe.dispose(), ie = null, null === (je = Ae) || void 0 === je || je.dispose(), Ae = null, we = null, null === (le = fe … [truncated]
+           (0, IR.r)([]), nR = null, FR = new Set, ji = null, (0, IR.o)(new Map), Zi.clear();
+           for (const tt of Cp) tt();
+           Bt.dispose(), ep.dispose(), Dt.dispose(), Ct.dispose(), kp.dispose(), mp.dispose(Kt), vt.dispose(Kt), Zt.dispose(Kt), zt.dispose(Kt), tp.dispose(Kt), Jt.dispose(), pp.dispose(), nt.dispose(), yt.dispose(), xt.dispose(), ct.dispose(), Op.dispose(), rp.dispose(), Kp.dispo … [truncated]
```

#### 161. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2286-L2287` → after: `L17255-L17286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17255-L17286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17255-L17286) · [Before (L2286-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2286-L2287)

```diff
-         onPlayerAltAction: (ee, Qe, je, le, Me, ae) => {
-           me(ae)
+         onAfterRender: (tt, pt) => {
+           var ht, Lt, Rt;
+           try {
+             ft.onAfterRender(pt)
+           } catch (et) {
+             console.error("Error drawing BAF2 belt items", et)
+           }
+           try {
+             fp.onAfterRender(Kt, At)
+           } catch (et) {
+             console.error("Error drawing BAF2 jet flames", et)
+           }
+           sp || (sp = !0, it.send("baf2ClientReady", null));
+           const bt = Kt.getPositionView(At);
+           Ot.onAfterRender(pt, bt, Tt), Wt.onAfterRender(pt, bt, Tt, rt), kt.run(Tt), kp.onAfterRender(Kt, bt), mp.onAfterRender(Kt, bt), ut.onAfterRender(Kt, bt), vt.onAfterRender(Kt, bt), Zt.onAfterRender(Kt, At, bt), zt.onAfterRender(Kt, At, bt), tp.onAfterRender(Kt, At), pp.o … [truncated]
+           const Gt = Kt.getTargetedBlock();
+ ... (16 more added lines; see GitHub link above)
```

#### 162. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2289-L2290` → after: `L17288-L17296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17288-L17296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17288-L17296) · [Before (L2289-L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2289-L2290)

```diff
-         onPlayerAttackEntity: (ee, Qe) => {
-           me(Qe)
+         onPlayerChangeBlock: (tt, pt, ht, Lt, Rt, bt) => {
+           tt === At && function(tt, pt, ht, Lt, Rt, At, bt) {
+             const Ut = ki(At, bt, tt.isPlayerCrouching(pt));
+             if (null === Ut) return;
+             if (tt.Li(ht, Lt, Rt, Ut), !tt.getClientOption(pt, "canPickUpItems")) return;
+             const Gt = Sp[Ut.split("|")[0]];
+             var et, kt, mt;
+             void 0 !== Gt && (et = tt.getInventoryItems(), kt = Gt, mt = yO.e.maxItemStackSize, tt.getInventoryFreeSlotCount(pt) > 0 || et.some((tt => null !== tt && tt.name === kt && null !== tt.amount && tt.amount < mt))) && tt.playSound(pt, (0, Wi.e)("pickUp"), .5, 1)
+           }(Kt, tt, pt, ht, Lt, Rt, bt)
```

#### 163. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2292-L2295` → after: `L17298-L17318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17298-L17318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17298-L17318) · [Before (L2292-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2292-L2295)

```diff
-         onAfterRender: (ee, Qe) => {
-           var je, le, Me, ae, Ke;
-           const fe = null !== (je = oe) && void 0 !== je && je.readDrawnPosition(Re, re) ? re : null;
-           Pe && oe && ce(oe, Pe, fe), null === (le = Ne) || void 0 === le || le.frame(Qe, fe, ne.getView().naughtyEndsAt > performance.now()), ne.frame(Qe.cameraHeading, fe), null === (Me = ie) || void 0 === Me || Me.frame(Qe), null === (ae = Ae) || void 0 === ae || ae.onAfterRen … [truncated]
+         onPlayerAltAction: (tt, pt, ht, Lt, Rt) => {
+           var bt, Ut;
+           if (!Kt.getClientOption(At, "canPickUpItems")) return;
+           const Gt = null !== (bt = null === (Ut = Kt.oAt(At)) || void 0 === Ut ? void 0 : Ut.name) && void 0 !== bt ? bt : null,
+             et = function(tt, pt) {
+               const ht = tt.split("|")[0];
+               return Yt(ht) && pt !== cL && "Sky Pack" !== pt ? ht : null
+             }(Rt, Gt);
+           if (null !== et) return void(op.tap(et, performance.now()) && Ci(Kt, At, et, Bt));
+           if (!sL(Gt)) return;
+           const kt = Ip.isNewPress(performance.now()),
+             mt = function(tt, pt, ht) {
+               return !sL(pt) || ht ? null : ZL(tt)
+             }(Rt, Gt, Kt.isPlayerCrouching(At));
+           null !== mt && kt && Kt.Li(pt, ht, Lt, mt)
+         },
+ ... (5 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2298-L2310` → after: `L17321-L17405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17321-L17405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17321-L17405) · [Before (L2298-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2298-L2310)

```diff
-           var je;
-           if ("secretSantaHint" === ee) ne.receiveHint(Qe), null === (je = ie) || void 0 === je || je.receiveHint(Qe);
-           else if ("secretSantaStatus" === ee) {
-             var le;
-             ne.receiveStatus(Qe), null === (le = ie) || void 0 === le || le.receiveStatus(Qe)
-           } else if ("secretSantaWrap" === ee) {
-             Pe && pe(Pe, null);
-             const {
-               santaWrapMs: ee,
-               santaWrapDone: je
-             } = Qe;
-             ne.receiveWrap(ee, je)
-           } else if ("secretSantaMarket" === ee) {
+           if ("baf2MachineStatus" === tt) {
+             var ht, Lt, Rt, et, kt, mt, Tt, rt, qt, ot, It, Yt, Mt, jt, lt, Xt;
+             const tt = pt,
+               At = tt.baf2MachineTaught;
+             bt.set(tt.baf2MachinePos, {
+               status: tt.baf2MachineStatus,
+               power: null !== (ht = tt.baf2MachinePower) && void 0 !== ht ? ht : null,
+               opLeftMs: null !== (Lt = tt.baf2MachineOpLeftMs) && void 0 !== Lt ? Lt : null,
+               dug: tt.baf2MachineYield ? {
+                 item: tt.baf2MachineYield,
+                 name: Qt([tt.baf2MachineYield])[tt.baf2MachineYield]
+               } : null,
+               powerCap: null !== (Rt = tt.baf2MachinePowerCap) && void 0 !== Rt ? Rt : null,
+               powerRates: null !== (et = tt.baf2MachinePowerRates) && void 0 !== et ? et : null,
+               coupled: !0 === tt.baf2MachineCoupled,
+               couplerLevel: null !== (kt = tt.baf2MachineCoupler) && void 0 !== kt ? kt : 1,
+ ... (69 more added lines; see GitHub link above)
```

#### 165. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2312-L2313` → after: `L17407-L17411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17407-L17411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17407-L17411) · [Before (L2312-L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2312-L2313)

```diff
-             null === (Me = ie) || void 0 === Me || Me.reset(), ne.receiveMarket(Qe)
-           } else if ("secretSantaBells" === ee) {
+             if (gt.apply(tt)) tt.baf2TermReset && (jp({
+               kind: "terminal"
+             }), (0, AR.x)());
+             else "terminal" === (null === (Nt = Ut.get()) || void 0 === Nt ? void 0 : Nt.kind) && (Ut.set(null), (0, AR.i)())
+           } else if ("baf2Core" === tt) {
```

#### 166. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2316` → after: `L17424-L17425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17424-L17425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17424-L17425) · [Before (L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2316)

```diff
-               santaBellsLevel: ee
+               baf2WrenchPos: tt,
+               baf2WrenchBlock: ht
```

#### 167. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2318-L2320` → after: `L17427-L17428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17427-L17428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17427-L17428) · [Before (L2318-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2318-L2320)

```diff
-             ne.receiveBells(ee), null === (ae = ie) || void 0 === ae || ae.setBells(ee)
-           } else if ("secretSantaFx" === ee) {
-             var Re;
+             Kt.Li(tt[0], tt[1], tt[2], ht)
+           } else if ("baf2Toast" === tt) {
```

#### 168. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2322-L2329` → after: `L17430-L17450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17430-L17450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17430-L17450) · [Before (L2322-L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2322-L2329)

```diff
-             "toTunnel" === ee.santaFxKind && ne.snowBlink(), null === (Re = ie) || void 0 === Re || Re.receiveFx(ee)
-           } else if ("secretSantaTip" === ee) ne.tips.WK(Qe.santaTipMoment);
-           else if ("secretSantaFlyover" === ee) {
-             var re, Ke;
-             if (null === (re = we) || void 0 === re || re.WK(Qe), Ye.receiveFlyover(Qe.santaFlyoverWaitMs), Ye.isFirstMatches()) null === (Ke = oe) || void 0 === Ke || Ke.sendMessageToServer("secretSantaLongIntro", null)
-           } else if ("secretSantaPodium" === ee) {
-             const {
-               santaPodiumShown: ee
+             Ht.heard(performance.now(), tt.baf2ToastMs), Dt.show(tt)
+           } else if ("baf2Area" === tt) Ct.arrive(pt, null !== Ut.get());
+           else if ("baf2Quest" === tt) {
+             const tt = pt;
+             Gt(!0 === tt.baf2QuestNuclear), Bt.set(tt, function(tt, pt) {
+               var ht, Lt, Rt, At, bt;
+               const Ut = [];
+               for (const [, , kt, , , , , , mt, Tt] of tt.baf2QuestSteps) null !== kt && Ut.push(kt), Ut.push(...null !== mt && void 0 !== mt ? mt : [], ...null !== Tt && void 0 !== Tt ? Tt : []);
+               tt.baf2QuestReward && Ut.push(tt.baf2QuestReward);
+               const Gt = null === (ht = tt.baf2QuestSide) || void 0 === ht ? void 0 : ht[2][2];
+               Gt && Ut.push(Gt), Ut.push(...null !== (Lt = null === (Rt = tt.baf2QuestSide) || void 0 === Rt ? void 0 : Rt[2][8]) && void 0 !== Lt ? Lt : [], ...null !== (At = null === (bt = tt.baf2QuestSide) || void 0 === bt ? void 0 : bt[2][9]) && void 0 !== At ? At : []);
+               for (const [kt] of null !== (et = tt.baf2QuestAlso) && void 0 !== et ? et : []) {
+                 var et;
+                 Ut.push(kt)
+               }
+               return pt(Ut)
+ ... (5 more added lines; see GitHub link above)
```

#### 169. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2332-L2333` → after: `L17505-L17512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17505-L17512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17505-L17512) · [Before (L2332-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2332-L2333)

```diff
-             if (sj(ee), !ee) null === (Ae = fe) || void 0 === Ae || Ae.resend()
-           }
+             const tt = pt;
+             tt.baf2TransferOn ? (jp({
+               kind: "transfer",
+               transfer: tt,
+               arrivedAtMs: Date.now()
+             }), (0, AR.x)()) : "transfer" === (null === (tp = Ut.get()) || void 0 === tp ? void 0 : tp.kind) && (0, AR.i)()
+           } else "baf2IslandLeft" === tt ? (Ct.dropHeld(), null !== Ut.get() && lp(), "inventory" === bR.b.get("openInGameMenuName") && (0, UR.d)()) : "baf2Arc" === tt ? Op.SK(Kt, pt) : "baf2Blade" === tt ? rp.onBlade(Kt, pt) : "baf2JetFlame" === tt ? fp.SK(Kt, pt) : "baf2GearPow … [truncated]
+           var Rp, Ap, Up, Gp, ep
```

#### 170. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2335` → after: `L17514-L17515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17514-L17515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17514-L17515) · [Before (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2335)

```diff
-       }
+       };
+       return dp
```

#### 171. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2338` → after: `L17518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17518) · [Before (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2338)

```diff
-   42886: (ee, Qe, je) => {
+   42698: (tt, pt, ht) => {
```
