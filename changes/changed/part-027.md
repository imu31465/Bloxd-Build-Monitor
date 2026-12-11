# Changed — Bundle Modifications Report (Part 027 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `27 / 118` (**371** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (2863 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 1252. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12173-L12174` → after: `L12074-L12075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12074-L12075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12074-L12075) · [Before (L12173-L12174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12173-L12174)

```diff
-               if (rr.amount < er.c.maxItemStackSize) {
-                 const Wr = er.c.maxItemStackSize - rr.amount;
+               if (xx.amount < Ux.f.maxItemStackSize) {
+                 const Ex = Ux.f.maxItemStackSize - xx.amount;
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12187` → after: `L12088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12088) · [Before (L12187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12187)

```diff
-           }), Vr.amount -= dr, Vr.amount <= 0 && (this.setItemAtIdx(or, null), Vr.amount < 0 && !(this.inCreative && !this.oo && or >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${dr} ${Vr.name} from slot ${or} that had ${rr} ${V … [truncated]
+           }), vx.amount -= ox, vx.amount <= 0 && (this.setItemAtIdx(Hx, null), vx.amount < 0 && !(this.inCreative && !this.NH && Hx >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${ox} ${vx.name} from slot ${Hx} that had ${xx} ${v … [truncated]
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12192` → after: `L12093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12093) · [Before (L12192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12192)

```diff
-         return this.update(), null === Zr ? xr : {
+         return this.update(), null === Bx ? rx : {
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12198` → after: `L12099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12099) · [Before (L12198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12198)

```diff
-         const or = this.playerInventory.numSlots + (this.oo ? this.oo.numSlots : 0);
+         const Hx = this.playerInventory.numSlots + (this.NH ? this.NH.numSlots : 0);
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12205` → after: `L12106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12106) · [Before (L12205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12205)

```diff
-           if (this.oo) this.oo.setItemSlot(rr - this.playerInventory.numSlots, Wr, or, mr);
+           if (this.NH) this.NH.setItemSlot(xx - this.playerInventory.numSlots, Ex, Hx, Kx);
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12207-L12209` → after: `L12108-L12110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12108-L12110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12108-L12110) · [Before (L12207-L12209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12207-L12209)

```diff
-         } else if (rr >= this.playerInventory.numSlots - PW.c.length) {
-           const xr = rr - this.playerInventory.numSlots + PW.c.length;
-           if ("Air" !== Wr && (0, lr.Fb)(Wr) !== PW.c[xr]) throw new Error(`Attempting to put invalid item ${Wr} ${or} ${mr} \t\t\t\t\tinto armour inven slot idx ${rr}`);
+         } else if (xx >= this.playerInventory.numSlots - sE.b.length) {
+           const rx = xx - this.playerInventory.numSlots + sE.b.length;
+           if ("Air" !== Ex && (0, tx.yb)(Ex) !== sE.b[rx]) throw new Error(`Attempting to put invalid item ${Ex} ${Hx} ${Kx} \t\t\t\t\tinto armour inven slot idx ${xx}`);
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12215-L12216` → after: `L12116-L12117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12116-L12117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12116-L12117) · [Before (L12215-L12216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12215-L12216)

```diff
-         if (Wr && null !== Wr.amount && (Wr.amount < 0 || Wr.amount > er.c.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${rr} with invalid amount ${Wr.amount}. Slot will be set to null instead`).stack), Wr = null), rr >= this.playerInventory.numSlots) {
-           if (this.oo) this.oo.items[rr - this.playerInventory.numSlots] = Wr;
+         if (Ex && null !== Ex.amount && (Ex.amount < 0 || Ex.amount > Ux.f.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${xx} with invalid amount ${Ex.amount}. Slot will be set to null instead`).stack), Ex = null), xx >= this.playerInventory.numSlots) {
+           if (this.NH) this.NH.items[xx - this.playerInventory.numSlots] = Ex;
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12218-L12219` → after: `L12119-L12120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12119-L12120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12119-L12120) · [Before (L12218-L12219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12218-L12219)

```diff
-         } else if (rr >= this.playerInventory.numSlots - PW.c.length) {
-           const Zr = rr - this.playerInventory.numSlots + PW.c.length;
+         } else if (xx >= this.playerInventory.numSlots - sE.b.length) {
+           const Bx = xx - this.playerInventory.numSlots + sE.b.length;
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12221` → after: `L12122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12122) · [Before (L12221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12221)

```diff
-           if (Wr && (0, lr.Fb)(Wr.name) !== PW.c[Zr]) throw new Error(`Attempting to put invalid item ${null===(or=Wr)||void 0===or?void 0:or.name} ${null===(mr=Wr)||void 0===mr?void 0:mr.amount} ${JSON.stringify(null!==(xr=null===(Vr=Wr)||void 0===Vr?void 0:Vr.attributes)&&void  … [truncated]
+           if (Ex && (0, tx.yb)(Ex.name) !== sE.b[Bx]) throw new Error(`Attempting to put invalid item ${null===(Hx=Ex)||void 0===Hx?void 0:Hx.name} ${null===(Kx=Ex)||void 0===Kx?void 0:Kx.amount} ${JSON.stringify(null!==(rx=null===(vx=Ex)||void 0===vx?void 0:vx.attributes)&&void  … [truncated]
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12227` → after: `L12128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12128) · [Before (L12227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12227)

```diff
-           if (this.oo) return this.oo.items[rr - this.playerInventory.numSlots];
+           if (this.NH) return this.NH.items[xx - this.playerInventory.numSlots];
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12230-L12231` → after: `L12131-L12132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12131-L12132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12131-L12132) · [Before (L12230-L12231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12230-L12231)

```diff
-               or = this.oE.bloxd.getItemTypeObj(Wr);
-             if (!or) throw new Error(`item ${Wr} defined in creativeItems but not elsewhere`);
+               Hx = this.Oh.bloxd.getItemTypeObj(Ex);
+             if (!Hx) throw new Error(`item ${Ex} defined in creativeItems but not elsewhere`);
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12239` → after: `L12140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12140) · [Before (L12239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12239)

```diff
-           return this.oE.vG(`Attempting to get item in high idx ${rr} when not in chest or creative`, new Error(`Attempting to get item in high idx ${rr} when not in chest or creative`)), null
+           return this.Oh.GV(`Attempting to get item in high idx ${xx} when not in chest or creative`, new Error(`Attempting to get item in high idx ${xx} when not in chest or creative`)), null
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12244-L12245` → after: `L12145-L12146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12145-L12146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12145-L12146) · [Before (L12244-L12245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12244-L12245)

```diff
-         const Wr = rr - jr.j + PW.c.length;
-         return Wr < 0 || Wr >= PW.c.length ? null : PW.c[Wr]
+         const Ex = xx - xE.q + sE.b.length;
+         return Ex < 0 || Ex >= sE.b.length ? null : sE.b[Ex]
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12249` → after: `L12150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12150) · [Before (L12249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12249)

```diff
-         this.playerInventory.update(!0), null === (rr = this.oo) || void 0 === rr || rr.update(!0)
+         this.playerInventory.update(!0), null === (xx = this.NH) || void 0 === xx || xx.update(!0)
```

#### 1266. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12262` → after: `L12163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12163) · [Before (L12262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12262)

```diff
-         this.oo && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.oo) && (this.oo.holdUpdates(), this.chestsWithUpdatesHeld.add(this.oo))
+         this.NH && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.NH) && (this.NH.holdUpdates(), this.chestsWithUpdatesHeld.add(this.NH))
```

#### 1267. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12266-L12270` → after: `L12167-L12171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12167-L12171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12167-L12171) · [Before (L12266-L12270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12266-L12270)

```diff
-           tW: this.playerInventory.stringify(),
-           oo: this.oo ? this.oo.stringify() : null,
-           mo: this.mo,
-           xo: JSON.stringify(this.xo),
-           Vo: this.oo ? this.oo.numSlots : null
+           SH: this.playerInventory.stringify(),
+           NH: this.NH ? this.NH.stringify() : null,
+           CH: this.CH,
+           sH: JSON.stringify(this.sH),
+           xK: this.NH ? this.NH.numSlots : null
```

#### 1268. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12275-L12279` → after: `L12176-L12180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12176-L12180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12176-L12180) · [Before (L12275-L12279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12275-L12279)

```diff
-           tW: Wr,
-           oo: or,
-           mo: mr,
-           xo: xr,
-           Vo: Vr
+           SH: Ex,
+           NH: Hx,
+           CH: Kx,
+           sH: rx,
+           xK: vx
```

#### 1269. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12281` → after: `L12182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12182) · [Before (L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12281)

```diff
-         this.playerInventory.loadFromString(Wr), or ? (this.loadOpenChestFromStr(or, null !== Vr && void 0 !== Vr ? Vr : jr.f), this.mo = mr || null, this.xo = JSON.parse(xr) || null) : (this.oo = null, this.mo = null, this.xo = null)
+         this.playerInventory.loadFromString(Ex), Hx ? (this.loadOpenChestFromStr(Hx, null !== vx && void 0 !== vx ? vx : xE.i), this.CH = Kx || null, this.sH = JSON.parse(rx) || null) : (this.NH = null, this.CH = null, this.sH = null)
```

#### 1270. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12284-L12285` → after: `L12185-L12186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12185-L12186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12185-L12186) · [Before (L12284-L12285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12284-L12285)

```diff
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jr.f;
-         return this.oo = So(this.oE, this.playerInventory.state.Txr, (rr => {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xE.i;
+         return this.NH = hH(this.Oh, this.playerInventory.state.rrx, (xx => {
```

#### 1271. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12288` → after: `L12189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12189) · [Before (L12288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12288)

```diff
-         }), Wr), this.holdChestUpdates(), this.oo.loadFromString(rr), this.oo
+         }), Ex), this.holdChestUpdates(), this.NH.loadFromString(xx), this.NH
```

#### 1272. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12296-L12300` → after: `L12197-L12201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12197-L12201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12197-L12201) · [Before (L12296-L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12296-L12300)

```diff
-         const rr = (0, Sr.e)().client.inventoryPrediction.record(WW.swap(Wr, or));
-         (0, nr.sendColyMessage)(Er.Tc, {
-           LX: Wr,
-           lX: or,
-           CZ: rr
+         const xx = (0, hx.d)().client.inventoryPrediction.record(HE.swap(Ex, Hx));
+         (0, px.sendColyMessage)(Px.Cc, {
+           KT: Ex,
+           rT: Hx,
+           ZB: xx
```

#### 1273. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12308-L12309` → after: `L12209-L12210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12209-L12210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12209-L12210) · [Before (L12308-L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12308-L12309)

```diff
-       if (mr && !(0, Sr.f)().Vk.RRr(rr.oE.ZH).isAlive) return !1;
-       if (Wr >= rr.playerInventory.numSlots && !rr.oo && !rr.inCreative) return !1;
+       if (Kx && !(0, hx.e)().uF.vox(xx.Oh.gM).isAlive) return !1;
+       if (Ex >= xx.playerInventory.numSlots && !xx.NH && !xx.inCreative) return !1;
```

#### 1274. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12311` → after: `L12212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12212) · [Before (L12311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12311)

```diff
-       if (null !== xr && void 0 !== xr && xr.amount && xr.amount <= 0) return console.error(new Error(`Found item ${xr.name} with non-positive amount ${xr.amount}`).stack), !1;
+       if (null !== rx && void 0 !== rx && rx.amount && rx.amount <= 0) return console.error(new Error(`Found item ${rx.name} with non-positive amount ${rx.amount}`).stack), !1;
```

#### 1275. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12313-L12314` → after: `L12214-L12215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12214-L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12214-L12215) · [Before (L12313-L12314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12313-L12314)

```diff
-       if (Wr < rr.playerInventory.numSlots ? Vr = rr.playerInventory.removeItem(Wr, or) : rr.oo ? Vr = rr.oo.removeItem(Wr - rr.playerInventory.numSlots, or) : (console.assert(rr.inCreative, "Must be in creative to get here"), Vr = !0), !Vr) return !1;
-       const Zr = (0, Sr.e)().client.inventoryPrediction.record(WW.remove(Wr, or, xr.name));
+       if (Ex < xx.playerInventory.numSlots ? vx = xx.playerInventory.removeItem(Ex, Hx) : xx.NH ? vx = xx.NH.removeItem(Ex - xx.playerInventory.numSlots, Hx) : (console.assert(xx.inCreative, "Must be in creative to get here"), vx = !0), !vx) return !1;
+       const Bx = (0, hx.d)().client.inventoryPrediction.record(HE.remove(Ex, Hx, rx.name));
```

#### 1276. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12318-L12325` → after: `L12219-L12226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12219-L12226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12219-L12226) · [Before (L12318-L12325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12318-L12325)

```diff
-           oE: mr
-         } = rr, Vr = null !== (dr = mr.nRr) && void 0 !== dr ? dr : mr.camera.pxr(), Rr = [Vr[0], Vr[1], Vr[2]];
-         (0, nr.sendColyMessage)(Er.lb, {
-           tg: Wr,
-           Ig: xr.typeObj.id,
-           vg: or,
-           CZ: Zr,
-           Mg: Rr
+           Oh: Kx
+         } = xx, vx = null !== (ox = Kx.pox) && void 0 !== ox ? ox : Kx.camera.XKx(), fx = [vx[0], vx[1], vx[2]];
+         (0, px.sendColyMessage)(Px.X, {
+           co: Ex,
+           po: rx.typeObj.id,
+           ho: Hx,
+           ZB: Bx,
+           Po: fx
```

#### 1277. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12327` → after: `L12228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12228) · [Before (L12327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12327)

```diff
-         const gr = (0, Sr.e)(),
+         const cx = (0, hx.d)(),
```

#### 1278. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12332-L12339` → after: `L12233-L12240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12233-L12240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12233-L12240) · [Before (L12332-L12339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12332-L12339)

```diff
-         Xr && gr.getClientPredictedOption(mr.ZH, "predictDroppedItems") && gr.client.itemDropPrediction.predictPlayerDrop(Zr, xr.typeObj.id, or, xr.attributes, gr.getLifeformEyePos(mr.ZH, !1), Xr), rr.oE.Vk.VRr(rr.oE.ZH).setArmsAreSwinging();
-         const Br = (0, Sr.f)().Vk.iH(rr.oE.ZH);
-         Br.hasSwingAnimation() && Br.trySwingBlock(Date.now()), (0, Sr.e)().client.triggerGameCallback("onPlayerDropItem", rr.oE.ZH, xr.name, or, Wr)
-       } else(0, nr.sendColyMessage)(Er.Dc, {
-         wZ: Wr,
-         OZ: xr.typeObj.id,
-         kZ: or,
-         CZ: Zr
+         Tx && cx.getClientPredictedOption(Kx.gM, "predictDroppedItems") && cx.client.itemDropPrediction.predictPlayerDrop(Bx, rx.typeObj.id, Hx, rx.attributes, cx.getLifeformEyePos(Kx.gM, !1), Tx), xx.Oh.uF.Hox(xx.Oh.gM).setArmsAreSwinging();
+         const Zx = (0, hx.e)().uF.Tm(xx.Oh.gM);
+         Zx.hasSwingAnimation() && Zx.trySwingBlock(Date.now()), (0, hx.d)().client.triggerGameCallback("onPlayerDropItem", xx.Oh.gM, rx.name, Hx, Ex)
+       } else(0, px.sendColyMessage)(Px.mc, {
+         YT: Ex,
+         ST: rx.typeObj.id,
+         dT: Hx,
+         ZB: Bx
```

#### 1279. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12346-L12351` → after: `L12247-L12252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12247-L12252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12247-L12252) · [Before (L12346-L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12346-L12351)

```diff
-         const rr = (0, Sr.e)().client.inventoryPrediction.record(WW.moveWithAmount(Wr, or, mr));
-         (0, nr.sendColyMessage)(Er.Cb, {
-           tZ: Wr,
-           eZ: or,
-           IZ: mr,
-           CZ: rr
+         const xx = (0, hx.d)().client.inventoryPrediction.record(HE.moveWithAmount(Ex, Hx, Kx));
+         (0, px.sendColyMessage)(Px.ob, {
+           Xo: Ex,
+           qo: Hx,
+           Vo: Kx,
+           ZB: xx
```

#### 1280. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12361-L12367` → after: `L12262-L12268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12262-L12268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12262-L12268) · [Before (L12361-L12367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12361-L12367)

```diff
-         const rr = (0, Sr.e)().client.inventoryPrediction.record(WW.moveIntoIdxs(Wr, or, mr, Zr));
-         (0, nr.sendColyMessage)(Er.Gb, {
-           Yg: Wr,
-           sg: or,
-           yg: mr,
-           ig: Zr,
-           CZ: rr
+         const xx = (0, hx.d)().client.inventoryPrediction.record(HE.moveIntoIdxs(Ex, Hx, Kx, Bx));
+         (0, px.sendColyMessage)(Px.rb, {
+           tB: Ex,
+           AB: Hx,
+           bB: Kx,
+           QB: Bx,
+           ZB: xx
```

#### 1281. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12372` → after: `L12273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12273) · [Before (L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12372)

```diff
-     atob("cTVrMngzMHVjMQ=="), (0, tr.i)("Air"), (0, tr.i)("Fat Cactus"), (0, tr.i)("Fat Cactus|Growing"), (0, tr.i)("Dry Fat Cactus"), (0, tr.i)("Obsidian"), vr.e.OneOne;
+     atob("dzR3ZXhsYWVlcA=="), (0, yx.l)("Air"), (0, yx.l)("Fat Cactus"), (0, yx.l)("Fat Cactus|Growing"), (0, yx.l)("Dry Fat Cactus"), (0, yx.l)("Obsidian"), Mx.f.OneOne;
```

#### 1282. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12374` → after: `L12275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12275) · [Before (L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12374)

```diff
-     const Do = ["length", 0, "g", 6, "b", 3, 4, 1, 8, 152, "a", 196, 2, void 0, 82, !1];
+     const dH = ["length", "a", 0, "d", 2, 1, 5, 3, 149, 72, 73, 8, 7, "f", 185, 11, "i", 142, 227, 191, 194, 4];
```

#### 1283. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12380-L12392` → after: `L12281-L12289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12281-L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12281-L12289) · [Before (L12380-L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12380-L12392)

```diff
-     }((...rr) => {
-       rr[Do[0]] = Do[1], "Gjxag6" in po && function(...rr) {
-         Ko(rr[Do[0]] = Do[1], rr[Do[11]] = function(...rr) {
-           for (Ko(rr[Do[0]] = Do[7], rr[Do[10]] = Do[1], rr[Do[4]] = {}, rr[Do[5]] = Do[1], rr[Do[6]] = Do[1], rr[Do[9]] = Do[1], rr[Do[3]] = rr[Do[1]].length), rr[Do[2]] = Do[1]; rr[Do[2]] < rr[Do[3]]; rr[Do[2]]++) {
-             for (Ko(rr[Do[4]] = {}, rr[Do[5]] = Do[1], rr[Do[6]] = Do[7]), rr[Do[8]] = rr[Do[2]] + Do[7]; rr[Do[8]] < rr[Do[3]]; rr[Do[8]]++) rr[Do[1]][rr[Do[2]]].x !== rr[Do[1]][rr[Do[8]]].x || rr[Do[1]][rr[Do[2]]].y !== rr[Do[1]][rr[Do[8]]].y ? (rr[Do[1]][rr[Do[2]]].y === rr[Do … [truncated]
-             Ko(rr[Do[5]] += rr[Do[6]], rr[Do[10]] = Math.max(rr[Do[10]], rr[Do[5]]))
-           }
-           return rr[Do[10]]
-         }, console.log(rr[Do[11]]))
-       }(), Ko(rr[Do[14]] = Do[1], zo = (Wr, or) => {
-         "Xe6uaWP" in po && function(...rr) {
-           rr[Do[0]] = Do[1]
-         }();
+     }
+     "jlfnYcr" in GH && function(...xx) {
+       uH(xx[dH[0]] = dH[2], xx[dH[1]] = function(...xx) {
+         for (uH(xx[dH[0]] = dH[5], xx[dH[1]] = xx[dH[2]].length, xx[dH[4]] = [], xx[dH[7]] = dH[2]), xx[dH[3]] = dH[2]; xx[dH[3]] < xx[dH[1]]; xx[dH[3]]++) xx[dH[4]].push(xx[dH[3]] !== dH[2] && xx[dH[2]][xx[dH[3]]] > xx[dH[2]][xx[dH[3]] - dH[5]] ? xx[dH[4]][xx[dH[3]] - dH[5]] + d … [truncated]
+         for (xx[dH[6]] = xx[dH[1]] - dH[5]; xx[dH[6]] >= dH[2]; xx[dH[6]]--) xx[dH[6]] !== xx[dH[1]] - dH[5] && xx[dH[2]][xx[dH[6]]] > xx[dH[2]][xx[dH[6]] + dH[5]] && (xx[dH[4]][xx[dH[6]]] = Math.max(xx[dH[4]][xx[dH[6]]], xx[dH[4]][xx[dH[6]] + dH[5]] + dH[5])), xx[dH[7]] += xx[dH … [truncated]
+         return xx[dH[7]]
+       }, console.log(xx[dH[1]]))
+     }(), ((...xx) => {
+       uH(xx[dH[0]] = dH[2], xx[-dH[20]] = dH[2], SH = (Ex, Hx) => {
```

#### 1284. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12394-L12396` → after: `L12291-L12292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12291-L12292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12291-L12292) · [Before (L12394-L12396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12394-L12396)

```diff
-         if (mr <<= Do[5], (0, nr.isInitSendColyMessage)(nr.sendColyMessage))
-           if (Tr) mr |= Do[6];
-           else {
+         if (Kx <<= dH[7], (0, px.isInitSendColyMessage)(px.sendColyMessage))
+           if (Wx) {
```

#### 1285. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12398-L12412` → after: `L12294-L12300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12294-L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12294-L12300) · [Before (L12398-L12412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12398-L12412)

```diff
-               rr[Do[0]] = Do[1];
-               const Wr = require("path"),
-                 {
-                   version: or
-                 } = require("../../package"),
-                 {
-                   version: mr
-                 } = require("@redacted/enterprise-plugin/package"),
-                 {
-                   version: xr
-                 } = require("@redacted/components/package"),
-                 {
-                   sdkVersion: Vr
-                 } = require("@redacted/enterprise-plugin");
-               require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Wr.resolve(__dirname, "../redacted.js")
+               uH(xx[dH[0]] = dH[2], xx[dH[18]] = function(...xx) {
+                 if (uH(xx[dH[0]] = dH[5], xx[-dH[8]] = xx[dH[2]].length), xx[-dH[8]] < dH[4]) return dH[2];
+                 if (uH(xx[-dH[9]] = Math.max(...xx[dH[2]]), xx[dH[10]] = Math.min(...xx[dH[2]])), xx[-dH[9]] === xx[dH[10]]) return dH[2];
+                 for (uH(xx[dH[3]] = Array(xx[-dH[8]] - dH[5]).fill(Number.MAX_SAFE_INTEGER), xx[-dH[14]] = Array(xx[-dH[8]] - dH[5]).fill(Number.MIN_SAFE_INTEGER), xx[dH[13]] = Math.ceil((xx[-dH[9]] - xx[dH[10]]) / (xx[-dH[8]] - dH[5])), xx[dH[12]] = dH[2]), xx[dH[11]] = dH[2]; x … [truncated]
+                 for (uH(xx[dH[16]] = Number.MIN_SAFE_INTEGER, xx[dH[17]] = xx[dH[10]]), xx[dH[15]] = dH[2]; xx[dH[15]] < xx[-dH[8]] - dH[5]; xx[dH[15]]++) xx[dH[3]][xx[dH[15]]] === Number.MAX_SAFE_INTEGER && xx[-dH[14]][xx[dH[15]]] === Number.MIN_SAFE_INTEGER || uH(xx[dH[16]] = M … [truncated]
+                 return xx[dH[16]] = Math.max(xx[dH[16]], xx[-dH[9]] - xx[dH[17]]), xx[dH[16]]
+               }, console.log(xx[dH[18]]))
```

#### 1286. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12414-L12423` → after: `L12302-L12314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12302-L12314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12302-L12314) · [Before (L12414-L12423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12414-L12423)

```diff
-             if ("b9HC2S1" in po && xr(), nr.butto) mr |= 5;
-             else if (rr[Do[14]]++ === Do[6]) Ko(rr[Do[14]] = Do[1], mr |= Do[12]);
-             else {
-               "xfBlSU" in po && (module.exports = async (rr = () => {
-                 throw new Error("No redacted path provided")
-               }) => {
-                 const Wr = new Set(process.argv.slice(Do[12]));
-                 if (!Wr.has("--version")) {
-                   if (Wr.size !== Do[7]) return Do[15];
-                   if (!Wr.has("-v")) return Do[15]
+             "HXfR1F" in GH && rx(), Kx |= dH[21]
+           } else {
+             function vx(...xx) {
+               uH(xx[dH[0]] = dH[2], xx[dH[1]] = function(...xx) {
+                 for (uH(xx[dH[0]] = dH[5], xx[dH[1]] = xx[dH[2]].length, xx[dH[4]] = [], xx[dH[7]] = dH[2], xx[dH[3]] = dH[2], xx[dH[2]].sort(((xx, Ex) => xx - Ex))), xx[dH[19]] = dH[2]; xx[dH[19]] < xx[dH[1]]; xx[dH[19]]++)
+                   if (!(xx[dH[19]] > dH[2] && xx[dH[2]][xx[dH[19]]] === xx[dH[2]][xx[dH[19]] - dH[5]]))
+                     for (uH(xx[dH[7]] = xx[dH[19]] + dH[5], xx[dH[3]] = xx[dH[1]] - dH[5]); xx[dH[7]] < xx[dH[3]];)
+                       if (xx[dH[2]][xx[dH[19]]] + xx[dH[2]][xx[dH[7]]] + xx[dH[2]][xx[dH[3]]] < dH[2]) xx[dH[7]]++;
+                       else if (xx[dH[2]][xx[dH[19]]] + xx[dH[2]][xx[dH[7]]] + xx[dH[2]][xx[dH[3]]] > dH[2]) xx[dH[3]]--;
+                 else {
+                   for (xx[dH[4]].push([xx[dH[2]][xx[dH[19]]], xx[dH[2]][xx[dH[7]]], xx[dH[2]][xx[dH[3]]]]); xx[dH[7]] < xx[dH[3]] && xx[dH[2]][xx[dH[7]]] === xx[dH[2]][xx[dH[7]] + dH[5]];) xx[dH[7]]++;
+                   for (; xx[dH[7]] < xx[dH[3]] && xx[dH[2]][xx[dH[3]]] === xx[dH[2]][xx[dH[3]] - dH[5]];) xx[dH[3]]--;
+                   uH(xx[dH[7]]++, xx[dH[3]]--)
```

#### 1287. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12425-L12426` → after: `L12316-L12317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12316-L12317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12316-L12317) · [Before (L12425-L12426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12425-L12426)

```diff
-                 return await (async () => void 0 === await rr() ? " (local)" : "")(), !0
-               }), mr |= Do[5]
+                 return xx[dH[4]]
+               }, console.log(xx[dH[1]]))
```

#### 1288. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12429` → after: `L12321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12321) · [Before (L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12429)

```diff
-         else mr |= Do[7];
+         else Kx |= dH[5];
```

#### 1289. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12433-L12437` → after: `L12325-L12329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12325-L12329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12325-L12329) · [Before (L12433-L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12433-L12437)

```diff
-     or(1587), or(42895), or(42877), or(42508), or(42500);
-     or(42755);
-     var Lo = or(42692),
-       Qo = or(42539),
-       Fo = or(43270);
+     Hx(1646), Hx(43069), Hx(43053), Hx(42688), Hx(42670);
+     Hx(42935);
+     var aH = Hx(42872),
+       RH = Hx(42723),
+       tH = Hx(43457);
```

#### 1290. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12442-L12443` → after: `L12334-L12335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12334-L12335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12334-L12335) · [Before (L12442-L12443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12442-L12443)

```diff
-     or(43025), or(43050), or(43071);
-     or(42253), or(3079);
+     Hx(43195), Hx(43212), Hx(43242);
+     Hx(42421), Hx(3175);
```

#### 1291. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12445` → after: `L12337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12337) · [Before (L12445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12445)

```diff
-     const Co = ["length", 1, "a", 0, void 0, 192, 16, 131, "e", 1023, 2, 3, 65536, 217, 10, 55296, 56320, 158, 6, 12, 63, 128, 202, 4, "b", 164, "Invalid byte index", 66, 82, 255, 224, "f", 31, "Invalid continuation byte", 240, 15, 95, 7, 18, 106, !1, "c", 233, null, 59, 56, 94,  … [truncated]
+     const bH = [0, "d", 213, "b", 1, "e", "c", "length", 2, 3, 229, void 0, 227, 160, 231, 1023, 35, "a", 129, 65536, 168, 10, 55296, 56320, 101, 6, 12, 63, 128, 100, 139, 234, 4, 28, 192, 95, "Invalid byte index", 255, 224, 171, 31, "Invalid continuation byte", 240, 178, 15, 7,  … [truncated]
```

#### 1292. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12452-L12462` → after: `L12344-L12357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12344-L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12344-L12357) · [Before (L12452-L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12452-L12462)

```diff
-     "Lj8OvX" in Ao && function() {
-       ! function(...rr) {
-         function Wr(...rr) {
-           for (fo(rr[Co[0]] = Co[1], rr[Co[2]] = [], rr[-Co[5]] = Co[3], rr[Co[6]] = rr[Co[3]].length, rr[-Co[7]] = Co[4], rr[Co[8]] = Co[4]); rr[-Co[5]] < rr[Co[6]];) fo(rr[-Co[7]] = rr[Co[3]].charCodeAt(rr[-Co[5]]++), rr[-Co[7]] >= Co[15] && rr[-Co[7]] <= 56319 && rr[-Co[5]] <  … [truncated]
-           return rr[Co[2]]
-         }
- 
-         function or(...Wr) {
-           for (fo(Wr[Co[0]] = Co[1], Wr[Co[1]] = Wr[Co[3]].length, Wr[Co[10]] = -Co[1], Wr[Co[11]] = Co[4], Wr[-Co[13]] = ""); ++Wr[Co[10]] < Wr[Co[1]];) Wr[Co[11]] = Wr[Co[3]][Wr[Co[10]]], Wr[Co[11]] > 65535 && fo(Wr[Co[11]] -= Co[12], Wr[-Co[13]] += rr[Co[2]](Wr[Co[11]] >>> Co[ … [truncated]
-           return Wr[-Co[13]]
-         }
+     "P2LqVup" in QH && function() {
+       var xx = function(...xx) {
+         for (nH(xx[bH[7]] = bH[4], xx[-bH[2]] = xx[bH[0]].length, xx[bH[3]] = [], xx[bH[6]] = bH[0]), xx[bH[1]] = bH[0]; xx[bH[1]] < xx[-bH[2]]; xx[bH[1]]++) xx[bH[3]].push(xx[bH[1]] !== bH[0] && xx[bH[0]][xx[bH[1]]] > xx[bH[0]][xx[bH[1]] - bH[4]] ? xx[bH[3]][xx[bH[1]] - bH[4]] + … [truncated]
+         for (xx[bH[5]] = xx[-bH[2]] - bH[4]; xx[bH[5]] >= bH[0]; xx[bH[5]]--) xx[bH[5]] !== xx[-bH[2]] - bH[4] && xx[bH[0]][xx[bH[5]]] > xx[bH[0]][xx[bH[5]] + bH[4]] && (xx[bH[3]][xx[bH[5]]] = Math.max(xx[bH[3]][xx[bH[5]]], xx[bH[3]][xx[bH[5]] + bH[4]] + bH[4])), xx[bH[6]] += xx[ … [truncated]
+         return xx[bH[6]]
+       };
+       console.log(xx)
+     }(), AH = (...xx) => {
+       xx[bH[7]] = bH[32], "u5zVpwF" in QH && function() {
+         ! function(...xx) {
+           function Ex(...xx) {
+             for (nH(xx[bH[7]] = bH[4], xx[bH[4]] = [], xx[bH[12]] = bH[0], xx[bH[6]] = xx[bH[0]].length, xx[-bH[13]] = bH[11], xx[bH[14]] = bH[11]); xx[bH[12]] < xx[bH[6]];) nH(xx[-bH[13]] = xx[bH[0]].charCodeAt(xx[bH[12]]++), xx[-bH[13]] >= bH[22] && xx[-bH[13]] <= 56319 && xx[b … [truncated]
+             return xx[bH[4]]
+           }
```

#### 1293. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12464-L12466` → after: `L12359-L12362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12359-L12362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12359-L12362) · [Before (L12464-L12466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12464-L12466)

```diff
-         function mr(...rr) {
-           if (rr[Co[0]] = Co[1], rr[Co[3]] >= Co[15] && rr[Co[3]] <= 57343) throw Error("Lone surrogate U+" + rr[Co[3]].toString(Co[6]).toUpperCase() + " is not a scalar value")
-         }
+           function Hx(...Ex) {
+             for (nH(Ex[bH[7]] = bH[4], Ex[bH[17]] = Ex[bH[0]].length, Ex[-bH[16]] = -bH[4], Ex[bH[18]] = bH[11], Ex[-bH[20]] = ""); ++Ex[-bH[16]] < Ex[bH[17]];) Ex[bH[18]] = Ex[bH[0]][Ex[-bH[16]]], Ex[bH[18]] > 65535 && nH(Ex[bH[18]] -= bH[19], Ex[-bH[20]] += xx[bH[4]](Ex[bH[18]] … [truncated]
+             return Ex[-bH[20]]
+           }
```

#### 1294. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12468-L12470` → after: `L12364-L12366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12364-L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12364-L12366) · [Before (L12468-L12470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12468-L12470)

```diff
-         function xr(...Wr) {
-           return Wr[Co[0]] = Co[10], rr[Co[2]](Wr[Co[3]] >> Wr[Co[1]] & Co[20] | Co[21])
-         }
+           function Kx(...xx) {
+             if (xx[bH[7]] = bH[4], xx[bH[0]] >= bH[22] && xx[bH[0]] <= 57343) throw Error("Lone surrogate U+" + xx[bH[0]].toString(16).toUpperCase() + " is not a scalar value")
+           }
```

#### 1295. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12472-L12474` → after: `L12368-L12370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12368-L12370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12368-L12370) · [Before (L12472-L12474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12472-L12474)

```diff
-         function Vr(...Wr) {
-           return Wr[Co[0]] = Co[1], (4294967168 & Wr[Co[3]]) == Co[3] ? rr[Co[2]](Wr[Co[3]]) : (Wr[Co[17]] = "", (4294965248 & Wr[Co[3]]) == Co[3] ? Wr[Co[17]] = rr[Co[2]](Wr[Co[3]] >> Co[18] & Co[32] | Co[5]) : (4294901760 & Wr[Co[3]]) == Co[3] ? fo(mr(Wr[Co[3]]), Wr[Co[17]] = r … [truncated]
-         }
+           function rx(...Ex) {
+             return Ex[bH[7]] = bH[8], xx[bH[4]](Ex[bH[0]] >> Ex[bH[4]] & bH[27] | bH[28])
+           }
```

#### 1296. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12476-L12479` → after: `L12372-L12374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12372-L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12372-L12374) · [Before (L12476-L12479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12476-L12479)

```diff
-         function Zr(...rr) {
-           for (fo(rr[Co[0]] = Co[1], rr[Co[1]] = Wr(rr[Co[3]]), rr[Co[10]] = rr[Co[1]].length, rr[Co[22]] = -Co[1], rr[Co[23]] = Co[4], rr[Co[8]] = ""); ++rr[Co[22]] < rr[Co[10]];) fo(rr[Co[23]] = rr[Co[1]][rr[Co[22]]], rr[Co[8]] += Vr(rr[Co[23]]));
-           return rr[Co[8]]
-         }
+           function vx(...Ex) {
+             return Ex[bH[7]] = bH[4], (4294967168 & Ex[bH[0]]) == bH[0] ? xx[bH[4]](Ex[bH[0]]) : (Ex[-bH[24]] = "", (4294965248 & Ex[bH[0]]) == bH[0] ? Ex[-bH[24]] = xx[bH[4]](Ex[bH[0]] >> bH[25] & bH[40] | bH[34]) : (4294901760 & Ex[bH[0]]) == bH[0] ? nH(Kx(Ex[bH[0]]), Ex[-bH[24 … [truncated]
+           }
```

#### 1297. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12481-L12485` → after: `L12376-L12379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12376-L12379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12376-L12379) · [Before (L12481-L12485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12481-L12485)

```diff
-         function dr(...Wr) {
-           if (Wr[Co[0]] = Co[3], rr[Co[24]] >= rr[Co[11]]) throw Error(Co[26]);
-           if (fo(Wr[Co[25]] = rr[Co[28]][rr[Co[24]]] & Co[29], rr[Co[24]]++), (Wr[Co[25]] & Co[5]) == Co[21]) return Wr[Co[25]] & Co[20];
-           throw Error(Co[33])
-         }
+           function Bx(...xx) {
+             for (nH(xx[bH[7]] = bH[4], xx[bH[4]] = Ex(xx[bH[0]]), xx[-bH[29]] = xx[bH[4]].length, xx[bH[9]] = -bH[4], xx[bH[30]] = bH[11], xx[bH[31]] = ""); ++xx[bH[9]] < xx[-bH[29]];) nH(xx[bH[30]] = xx[bH[4]][xx[bH[9]]], xx[bH[31]] += vx(xx[bH[30]]));
+             return xx[bH[31]]
+           }
```

#### 1298. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12487-L12493` → after: `L12381-L12384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12381-L12384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12381-L12384) · [Before (L12487-L12493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12487-L12493)

```diff
-         function Rr(...Wr) {
-           if (fo(Wr[Co[0]] = Co[3], Wr[-Co[27]] = Co[4], Wr[Co[1]] = Co[4], Wr[Co[10]] = Co[4], Wr[-Co[36]] = Co[4], Wr[Co[31]] = Co[4]), rr[Co[24]] > rr[Co[11]]) throw Error(Co[26]);
-           if (rr[Co[24]] == rr[Co[11]]) return Co[40];
-           if (fo(Wr[-Co[27]] = rr[Co[28]][rr[Co[24]]] & Co[29], rr[Co[24]]++), (Wr[-Co[27]] & Co[21]) == Co[3]) return Wr[-Co[27]];
-           if ((Wr[-Co[27]] & Co[30]) == Co[5]) {
-             if (fo(Wr[Co[1]] = dr(), Wr[Co[31]] = (Wr[-Co[27]] & Co[32]) << Co[18] | Wr[Co[1]]), Wr[Co[31]] >= Co[21]) return Wr[Co[31]];
-             throw Error(Co[33])
+           function ox(...Ex) {
+             if (Ex[bH[7]] = bH[0], xx[bH[3]] >= xx[-bH[35]]) throw Error(bH[36]);
+             if (nH(Ex[bH[33]] = xx[bH[32]][xx[bH[3]]] & bH[37], xx[bH[3]]++), (Ex[bH[33]] & bH[34]) == bH[28]) return Ex[bH[33]] & bH[27];
+             throw Error(bH[41])
```

#### 1299. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12495-L12497` → after: `L12386-L12400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12386-L12400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12386-L12400) · [Before (L12495-L12497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12495-L12497)

```diff
-           if ((Wr[-Co[27]] & Co[34]) == Co[30]) {
-             if (fo(Wr[Co[1]] = dr(), Wr[Co[10]] = dr(), Wr[Co[31]] = (Wr[-Co[27]] & Co[35]) << Co[19] | Wr[Co[1]] << Co[18] | Wr[Co[10]]), Wr[Co[31]] >= 2048) return mr(Wr[Co[31]]), Wr[Co[31]];
-             throw Error(Co[33])
+ 
+           function fx(...Ex) {
+             if (nH(Ex[bH[7]] = bH[0], Ex[-bH[14]] = bH[11], Ex[bH[3]] = bH[11], Ex[bH[43]] = bH[11], Ex[bH[9]] = bH[11], Ex[-bH[39]] = bH[11]), xx[bH[3]] > xx[-bH[35]]) throw Error(bH[36]);
+             if (xx[bH[3]] == xx[-bH[35]]) return bH[48];
+             if (nH(Ex[-bH[14]] = xx[bH[32]][xx[bH[3]]] & bH[37], xx[bH[3]]++), (Ex[-bH[14]] & bH[28]) == bH[0]) return Ex[-bH[14]];
+             if ((Ex[-bH[14]] & bH[38]) == bH[34]) {
+               if (nH(Ex[bH[3]] = ox(), Ex[-bH[39]] = (Ex[-bH[14]] & bH[40]) << bH[25] | Ex[bH[3]]), Ex[-bH[39]] >= bH[28]) return Ex[-bH[39]];
+               throw Error(bH[41])
+             }
+             if ((Ex[-bH[14]] & bH[42]) == bH[38]) {
+               if (nH(Ex[bH[3]] = ox(), Ex[bH[43]] = ox(), Ex[-bH[39]] = (Ex[-bH[14]] & bH[44]) << bH[26] | Ex[bH[3]] << bH[25] | Ex[bH[43]]), Ex[-bH[39]] >= 2048) return Kx(Ex[-bH[39]]), Ex[-bH[39]];
+               throw Error(bH[41])
+             }
+             if ((248 & Ex[-bH[14]]) == bH[42] && (nH(Ex[bH[3]] = ox(), Ex[bH[43]] = ox(), Ex[bH[9]] = ox(), Ex[-bH[39]] = (Ex[-bH[14]] & bH[45]) << bH[46] | Ex[bH[3]] << bH[26] | Ex[bH[43]] << bH[25] | Ex[bH[9]]), Ex[-bH[39]] >= bH[19] && Ex[-bH[39]] <= 1114111)) return Ex[-bH[39 … [truncated]
+             throw Error("Invalid UTF-8 detected")
```

#### 1300. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12503-L12520` → after: `L12403-L12419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12403-L12419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12403-L12419) · [Before (L12503-L12520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12503-L12520)

```diff
-         function gr(...mr) {
-           for (fo(mr[Co[0]] = Co[1], rr[Co[28]] = Wr(mr[Co[3]]), rr[Co[11]] = rr[Co[28]].length, rr[Co[24]] = Co[3], mr[Co[1]] = [], mr[-Co[39]] = Co[4]);
-             (mr[-Co[39]] = Rr()) !== Co[40];) mr[Co[1]].push(mr[-Co[39]]);
-           return or(mr[Co[1]])
-         }
-         fo(rr[Co[0]] = Co[1], rr[Co[2]] = String.fromCharCode), fo(rr[Co[28]] = Co[4], rr[Co[11]] = Co[4], rr[Co[24]] = Co[4]), fo(rr[Co[3]].version = "3.0.0", rr[Co[3]].encode = Zr, rr[Co[3]].decode = gr)
-       }("undefined" === typeof exports ? this.utf8 = {} : exports)
-     }(), ao = (...rr) => {
-       fo(rr[Co[0]] = Co[23], rr[Co[23]] = Co[4], rr[Co[47]] = Co[4], rr[Co[41]] = Co[4], rr[Co[37]] = Co[4], rr[Co[8]] = Co[4]);
-       const Wr = (0, Sr[Co[8]])().client.getMsgHandler().IRr.state.tickCounter;
-       (0, nr.sendColyMessage)(Er.ub, {
-         GX: rr[Co[3]],
-         tX: (rr[Co[23]] = er[Co[41]].lifeformMeshToBodyPart[rr[Co[1]] === Co[43] || void 0 === rr[Co[1]] || (rr[Co[47]] = rr[Co[1]].split("|")) === Co[43] || void 0 === rr[Co[47]] ? void 0 : rr[Co[47]][Co[3]]]) !== Co[43] && void 0 !== rr[Co[23]] ? rr[Co[23]] : Co[43],
-         aZ: rr[Co[10]],
-         jg: (rr[Co[41]] = (rr[Co[37]] = rr[Co[11]].Vk.lRr(rr[Co[11]].ZH)) === Co[43] || void 0 === rr[Co[37]] || (rr[Co[8]] = rr[Co[37]].inventory.getItemAtSelectedSlot()) === Co[43] || void 0 === rr[Co[8]] ? void 0 : rr[Co[8]].name) !== Co[43] && void 0 !== rr[Co[41]] ? rr[Co[41 … [truncated]
-         eX: Gr.q,
- ... (2 more removed lines; see GitHub link above)
+           function cx(...Kx) {
+             for (nH(Kx[bH[7]] = bH[4], xx[bH[32]] = Ex(Kx[bH[0]]), xx[-bH[35]] = xx[bH[32]].length, xx[bH[3]] = bH[0], Kx[bH[17]] = [], Kx[bH[47]] = bH[11]);
+               (Kx[bH[47]] = fx()) !== bH[48];) Kx[bH[17]].push(Kx[bH[47]]);
+             return Hx(Kx[bH[17]])
+           }
+           nH(xx[bH[7]] = bH[4], xx[bH[4]] = String.fromCharCode), nH(xx[bH[32]] = bH[11], xx[-bH[35]] = bH[11], xx[bH[3]] = bH[11]), nH(xx[bH[0]].version = "3.0.0", xx[bH[0]].encode = Bx, xx[bH[0]].decode = cx)
+         }("undefined" === typeof exports ? this.utf8 = {} : exports)
+       }(), nH(xx[bH[17]] = bH[11], xx[bH[50]] = bH[11], xx[bH[6]] = bH[11], xx[-bH[51]] = bH[11], xx[bH[5]] = bH[11]);
+       const Ex = (0, hx[bH[1]])().client["getMsgHandle" + bH[52]]().Jox.state.tickCounter;
+       (0, px.sendColyMessage)(Px.hb, {
+         Oo: xx[bH[0]],
+         Wo: (xx[bH[17]] = Ux.f.lifeformMeshToBodyPart[xx[bH[4]] === bH[49] || void 0 === xx[bH[4]] || (xx[bH[50]] = xx[bH[4]].split("|")) === bH[49] || void 0 === xx[bH[50]] ? void 0 : xx[bH[50]][bH[0]]]) !== bH[49] && void 0 !== xx[bH[17]] ? xx[bH[17]] : bH[49],
+         pB: xx[bH[8]],
+         xo: (xx[bH[6]] = (xx[-bH[51]] = xx[bH[9]].uF.Rox(xx[bH[9]].gM)) === bH[49] || void 0 === xx[-bH[51]] || (xx[bH[5]] = xx[-bH[51]].inventory.getItemAtSelectedSlot()) === bH[49] || void 0 === xx[bH[5]] ? void 0 : xx[bH[5]].name) !== bH[49] && void 0 !== xx[bH[6]] ? xx[bH[6]] … [truncated]
+         zo: lx[bH[52]],
+         Co: Ex,
+ ... (1 more added lines; see GitHub link above)
```

#### 1301. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12527-L12531` → after: `L12426-L12430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12426-L12430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12426-L12430) · [Before (L12527-L12531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12527-L12531)

```diff
-     or(42493);
-     new Nr.f, new Nr.d, new Nr.d;
-     or(43275);
-     var Oo = or(42486);
-     or(43284), or(42908), or(42495);
+     Hx(42659);
+     new jx.e, new jx.d, new jx.d;
+     Hx(43464);
+     var DH = Hx(42656);
+     Hx(43470), Hx(43079), Hx(42668);
```

#### 1302. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12534` → after: `L12433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12433) · [Before (L12534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12534)

```diff
-       const mr = rr.Vk.getState(Wr, "rigAnimation");
+       const Kx = xx.uF.getState(Ex, "rigAnimation");
```

#### 1303. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12540` → after: `L12439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12439) · [Before (L12540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12540)

```diff
-       return null !== (or = rr.Vk.getState(Wr, "animator")) && void 0 !== or ? or : null
+       return null !== (Hx = xx.uF.getState(Ex, "animator")) && void 0 !== Hx ? Hx : null
```

#### 1304. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12544-L12545` → after: `L12443-L12444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12443-L12444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12443-L12444) · [Before (L12544-L12545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12544-L12545)

```diff
-       const or = ho(rr, Wr.Txr);
-       return null !== or && or.O4.CVr && !(0, Oo.f)(rr, Wr.Txr, Wr.u6)
+       const Hx = XH(xx, Ex.rrx);
+       return null !== Hx && Hx.nC.yrx && !(0, DH.e)(xx, Ex.rrx, Ex.ZC)
```

#### 1305. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12547-L12549` → after: `L12446-L12448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12446-L12448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12446-L12448) · [Before (L12547-L12549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12547-L12549)

```diff
-     new Nr.l(1, 0, 0), new Nr.f, new Nr.d, new Nr.f;
-     new Br.f(1, 0, 0, .5), new Br.f(1, 0, 0, 1), new Br.f(1, .75, .1, 1);
-     new Br.f(0, 0, 0, 0);
+     new jx.l(1, 0, 0), new jx.e, new jx.d, new jx.e;
+     new Zx.h(1, 0, 0, .5), new Zx.h(1, 0, 0, 1), new Zx.h(1, .75, .1, 1);
+     new Zx.h(0, 0, 0, 0);
```

#### 1306. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12553-L12554` → after: `L12452-L12453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12452-L12453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12452-L12453) · [Before (L12553-L12554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12553-L12554)

```diff
-     var to = or(42992),
-       eo = or(11896);
+     var IH = Hx(43151),
+       lH = Hx(12101);
```

#### 1307. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12565` → after: `L12464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12464) · [Before (L12565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12565)

```diff
-       if ((null === (mr = tr.g[rr]) || void 0 === mr ? void 0 : mr.meta.rootId) !== Wr) return !1;
+       if ((null === (Kx = yx.h[xx]) || void 0 === Kx ? void 0 : Kx.meta.rootId) !== Ex) return !1;
```

#### 1308. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12570-L12571` → after: `L12469-L12470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12469-L12470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12469-L12470) · [Before (L12570-L12571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12570-L12571)

```diff
-         } = tr.g[rr].meta;
-         return Wr === eo.b.bot ? [0, 1, 0] : Wr === eo.b.top ? [0, -1, 0] : Io[or]
+         } = yx.h[xx].meta;
+         return Ex === lH.e.bot ? [0, 1, 0] : Ex === lH.e.top ? [0, -1, 0] : yH[Hx]
```

#### 1309. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12578-L12579` → after: `L12477-L12478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12477-L12478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12477-L12478) · [Before (L12578-L12579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12578-L12579)

```diff
-       const or = null === (Wr = tr.g[rr]) || void 0 === Wr ? void 0 : Wr.slabFullBlock;
-       return void 0 === or ? null : tr.g[or].id
+       const Hx = null === (Ex = yx.h[xx]) || void 0 === Ex ? void 0 : Ex.slabFullBlock;
+       return void 0 === Hx ? null : yx.h[Hx].id
```

#### 1310. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12594-L12607` → after: `L12493-L12506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12493-L12506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12493-L12506) · [Before (L12594-L12607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12594-L12607)

```diff
-     or(43296);
-     var qo = or(11903),
-       Ho = or(1667),
-       uo = (or(43286), or(5505)),
-       To = or(42975),
-       Yo = or(5513),
-       so = or(43028),
-       yo = or(42585),
-       io = or(42620),
-       Po = or(42596),
-       jo = or(42545),
-       rm = or(42953),
-       Wm = or(42798),
-       om = or(43034);
+     Hx(43483);
+     var JH = Hx(12109),
+       eH = Hx(1722),
+       mH = (Hx(43474), Hx(5607)),
+       LH = Hx(43140),
+       OH = Hx(5616),
+       WH = Hx(43202),
+       iH = Hx(42756),
+       zH = Hx(42801),
+       NH = Hx(42783),
+       CH = Hx(42729),
+       sH = Hx(43127),
+       xK = Hx(42974),
+       EK = Hx(43206);
```

#### 1311. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12612` → after: `L12511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12511) · [Before (L12612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12612)

```diff
-       const or = uo.c.getTexture(Wr, Yo.h.BLOCK).url,
+       const Hx = mH.d.getTexture(Ex, OH.i.BLOCK).url,
```

#### 1312. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12619` → after: `L12518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12518) · [Before (L12619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12619)

```diff
-           samplingMode: Po.f.nearestNearestMipLinear,
+           samplingMode: NH.g.nearestNearestMipLinear,
```

#### 1313. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12621-L12622` → after: `L12520-L12521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12520-L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12520-L12521) · [Before (L12621-L12622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12621-L12622)

```diff
-             wrapU: Po.c.clamp,
-             wrapV: Po.c.clamp,
+             wrapU: NH.e.clamp,
+             wrapV: NH.e.clamp,
```

#### 1314. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12628-L12629` → after: `L12527-L12528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12527-L12528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12527-L12528) · [Before (L12628-L12629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12628-L12629)

```diff
-         } = (0, yo.e)({
-           name: `${Wr}BlockModelMeshMat`,
+         } = (0, iH.d)({
+           name: `${Ex}BlockModelMeshMat`,
```

#### 1315. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12653` → after: `L12552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12552) · [Before (L12653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12653)

```diff
-       return (0, rm.e)((0, Sr.f)().Yn, rr, (0, Wm.f)({
+       return (0, sH.h)((0, hx.e)().Op, xx, (0, xK.f)({
```

#### 1316. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12668-L12669` → after: `L12567-L12568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12567-L12568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12567-L12568) · [Before (L12668-L12669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12668-L12669)

```diff
-         const or = Zm(`${Wr}CstmPlnMdl1`);
-         or.nH = !1, or.rotation.set(...dr.rotation), or.bakeCurrentTransformIntoVertices();
+         const Hx = vK(`${Ex}CstmPlnMdl1`);
+         Hx.KJ = !1, Hx.rotation.set(...ox.rotation), Hx.bakeCurrentTransformIntoVertices();
```

#### 1317. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12674` → after: `L12573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12573) · [Before (L12674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12674)

```diff
-       return Zr.nH = !1, Zr
+       return Bx.KJ = !1, Bx
```

#### 1318. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12715` → after: `L12614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12614) · [Before (L12715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12715)

```diff
-       const xr = To.d.getBlockAtlasMaterialForPlacement(rr, !!Wr.transTex, !!Wr.unlitStandaloneMesh),
+       const rx = LH.c.getBlockAtlasMaterialForPlacement(xx, !!Ex.transTex, !!Ex.unlitStandaloneMesh),
```

#### 1319. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12721` → after: `L12620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12620) · [Before (L12721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12721)

```diff
-       return Vr.YF(!0), Vr
+       return vx.JQ(!0), vx
```

#### 1320. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12723-L12726` → after: `L12622-L12625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12622-L12625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12622-L12625) · [Before (L12723-L12726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12723-L12726)

```diff
-     var Em = or(43067),
-       Bm = or(11899),
-       Nm = or(11931),
-       Um = or(42961);
+     var hK = Hx(43235),
+       PK = Hx(12104),
+       ZK = Hx(12135),
+       jK = Hx(43130);
```

#### 1321. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12730` → after: `L12629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12629) · [Before (L12730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12730)

```diff
-         xm: or,
+         lK: Hx,
```

#### 1322. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12742` → after: `L12641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12641) · [Before (L12742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12742)

```diff
-           xm: or[1],
+           lK: Hx[1],
```

#### 1323. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12747-L12748` → after: `L12646-L12647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12646-L12647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12646-L12647) · [Before (L12747-L12748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12747-L12748)

```diff
-       }(Wr((0, Bm.k)(rr.postPiece, null))), Zr = Nr.d.Translation(-xr, -or, -Vr).multiply(Nr.d.Scaling(1 / mr, 1 / mr, 1 / mr)).multiply(Nr.d.Translation(0, -.5, 0)), dr = (rr, or) => {
-         const mr = mr => (0, Um.g)((0, Um.e)(Wr((0, Bm.k)(rr, mr))), or.m);
+       }(Ex((0, PK.i)(xx.postPiece, null))), Bx = jx.d.Translation(-rx, -Hx, -vx).multiply(jx.d.Scaling(1 / Kx, 1 / Kx, 1 / Kx)).multiply(jx.d.Translation(0, -.5, 0)), ox = (xx, Hx) => {
+         const Kx = Kx => (0, jK.i)((0, jK.c)(Ex((0, PK.i)(xx, Kx))), Hx.m);
```

#### 1324. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12759` → after: `L12658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12658) · [Before (L12759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12759)

```diff
-           arms: Rr.arms.map(((rr, Wr) => (0, Um.f)([
+           arms: fx.arms.map(((xx, Ex) => (0, jK.g)([
```

#### 1325. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12773` → after: `L12672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12672) · [Before (L12773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12773)

```diff
-       return (0, Um.f)([or, ...xr].map((rr => [rr, null])))
+       return (0, jK.g)([Hx, ...rx].map((xx => [xx, null])))
```

#### 1326. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12785-L12786` → after: `L12684-L12685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12684-L12685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12684-L12685) · [Before (L12785-L12786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12785-L12786)

```diff
-       if (!mr) throw new Error(`"${or}" has no node named "${Wr}"`);
-       if (!mr.length) throw new Error(`"${or}" node "${Wr}" has no mesh`);
+       if (!Kx) throw new Error(`"${Hx}" has no node named "${Ex}"`);
+       if (!Kx.length) throw new Error(`"${Hx}" node "${Ex}" has no mesh`);
```

#### 1327. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12788-L12789` → after: `L12687-L12688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12687-L12688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12687-L12688) · [Before (L12788-L12789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12788-L12789)

```diff
-         const or = (0, Qo.n)(rr, Wr);
-         return (0, Um.g)(or, rr.worldMatrix(Wr, !1)),
+         const Hx = (0, RH.p)(xx, Ex);
+         return (0, jK.i)(Hx, xx.worldMatrix(Ex, !1)),
```

#### 1328. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12803` → after: `L12702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12702) · [Before (L12803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12803)

```diff
-       return (0, Um.f)(xr)
+       return (0, jK.g)(rx)
```

#### 1329. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12805` → after: `L12704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12704) · [Before (L12805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12805)

```diff
-     var Lm = or(43021);
+     var uK = Hx(43191);
```

#### 1330. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12807` → after: `L12706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12706) · [Before (L12807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12807)

```diff
-         fence: Bm.o
+         fence: PK.p
```

#### 1331. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12813-L12814` → after: `L12712-L12713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12712-L12713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12712-L12713) · [Before (L12813-L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12813-L12814)

```diff
-       const mr = uo.c.getModel(Wr, Yo.d.BLOCK).url,
-         xr = await (0, io.e)("", rr, mr, (() => uo.c.getModelOverride(Wr) ? {
+       const Kx = mH.d.getModel(Ex, OH.e.BLOCK).url,
+         rx = await (0, zH.f)("", xx, Kx, (() => mH.d.getModelOverride(Ex) ? {
```

#### 1332. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12817` → after: `L12716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12716) · [Before (L12817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12817)

```diff
-             rootUrl: uo.c.getModel(Wr, Yo.d.BLOCK, !0).url
+             rootUrl: mH.d.getModel(Ex, OH.e.BLOCK, !0).url
```

#### 1333. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12829` → after: `L12728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12728) · [Before (L12829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12829)

```diff
-       const Vr = tr.t[(0, Nm.l)(Wr.textureInfo)];
+       const vx = yx.x[(0, ZK.o)(Ex.textureInfo)];
```

#### 1334. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12834-L12835` → after: `L12733-L12734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12733-L12734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12733-L12734) · [Before (L12834-L12835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12834-L12835)

```diff
-         const mr = (0, Lm.k)();
-         for (let xr = 1; xr < or.length; xr += 2) or[xr] = (0, Lm.g)(Wr, or[xr], mr)
+         const Kx = (0, uK.f)();
+         for (let rx = 1; rx < Hx.length; rx += 2) Hx[rx] = (0, uK.e)(Ex, Hx[rx], Kx)
```

#### 1335. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12841` → after: `L12740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12740) · [Before (L12841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12841)

```diff
-         } = null !== (xr = mr.named) && void 0 !== xr ? xr : {},
+         } = null !== (rx = Kx.named) && void 0 !== rx ? rx : {},
```

#### 1336. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12843` → after: `L12742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12742) · [Before (L12843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12843)

```diff
-         Xr = (0, rm.e)((0, Sr.f)().Yn, or, {
+         Tx = (0, sH.h)((0, hx.e)().Op, Hx, {
```

#### 1337. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12848` → after: `L12747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12747) · [Before (L12848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12848)

```diff
-             color: (0, Qo.m)(Zr, Qo.d, dr)
+             color: (0, RH.n)(Bx, RH.b, ox)
```

#### 1338. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12851` → after: `L12750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12750) · [Before (L12851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12851)

```diff
-       return Xr.material = To.d.getBlockAtlasMaterialForPlacement(rr, !!Wr.transTex, !!Wr.unlitStandaloneMesh), Xr.nH = !1, Xr
+       return Tx.material = LH.c.getBlockAtlasMaterialForPlacement(xx, !!Ex.transTex, !!Ex.unlitStandaloneMesh), Tx.KJ = !1, Tx
```

#### 1339. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12855` → after: `L12754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12754) · [Before (L12855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12855)

```diff
-       if (!or) throw new Error(`"${Wr.name}" has no connecting model GLB for model "${Wr.model}"`);
+       if (!Hx) throw new Error(`"${Ex.name}" has no connecting model GLB for model "${Ex.model}"`);
```

#### 1340. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12860-L12861` → after: `L12759-L12760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12759-L12760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12759-L12760) · [Before (L12860-L12861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12860-L12861)

```diff
-       }(rr, or), xr = void 0 !== Wr.attachedTop, Vr = xr ? [...Bm.e, ...Bm.e.map((rr => rr | Bm.g))] : Bm.e, Zr = new Map;
-       for (const dr of Vr) Zr.set(dr, (() => fm(rr, Wr, `${Wr.name}|${dr}ConnectingModel`, Dm(Am(mr, xr, dr), dr))));
+       }(xx, Hx), rx = void 0 !== Ex.attachedTop, vx = rx ? [...PK.f, ...PK.f.map((xx => xx | PK.g))] : PK.f, Bx = new Map;
+       for (const ox of vx) Bx.set(ox, (() => nK(xx, Ex, `${Ex.name}|${ox}ConnectingModel`, SK(QK(Kx, rx, ox), ox))));
```

#### 1341. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12881` → after: `L12780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12780) · [Before (L12881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12881)

```diff
-       const [Wr, or] = qo.n.bottom.map(rr), {
+       const [Ex, Hx] = JH.o.bottom.map(xx), {
```

#### 1342. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12887-L12888` → after: `L12786-L12787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12786-L12787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12786-L12787) · [Before (L12887-L12888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12887-L12888)

```diff
-           left: (0, Um.g)((0, Um.e)(or), Wr.m),
-           right: (0, Um.g)((0, Um.e)(mr), Wr.m)
+           left: (0, jK.i)((0, jK.c)(Hx), Ex.m),
+           right: (0, jK.i)((0, jK.c)(Kx), Ex.m)
```

#### 1343. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12890` → after: `L12789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12789) · [Before (L12890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12890)

```diff
-       }, [Rr, gr] = qo.n.top.map(rr);
+       }, [fx, cx] = JH.o.top.map(xx);
```

#### 1344. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12902` → after: `L12801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12801) · [Before (L12902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12902)

```diff
-       return (0, Um.g)((0, Um.e)(rr), Zr.m)
+       return (0, jK.i)((0, jK.c)(xx), Bx.m)
```

#### 1345. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12911` → after: `L12810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12810) · [Before (L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12911)

```diff
-         Zr = (0, Um.f)([
+         Bx = (0, jK.g)([
```

#### 1346. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12915` → after: `L12814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12814) · [Before (L12915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12915)

```diff
-       return (0, Um.g)(Zr, Nr.d.RotationY((Wr - 1) * Math.PI / 2).m)
+       return (0, jK.i)(Bx, jx.d.RotationY((Ex - 1) * Math.PI / 2).m)
```

#### 1347. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12922` → after: `L12821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12821) · [Before (L12922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12922)

```diff
-       return `${rr}|${Wr}`
+       return `${xx}|${Ex}`
```

#### 1348. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12924-L12926` → after: `L12823-L12825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12823-L12825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12823-L12825) · [Before (L12924-L12926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12924-L12926)

```diff
-     var Im = or(42591),
-       Mm = or(42603);
-     or(6475);
+     var yK = Hx(42773),
+       UK = Hx(42790);
+     Hx(6649);
```

#### 1349. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12930` → after: `L12829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12829) · [Before (L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12930)

```diff
-       alpha: Fo.m
+       alpha: tH.o
```

#### 1350. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12932-L12933` → after: `L12831-L12832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12831-L12832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12831-L12832) · [Before (L12932-L12933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12932-L12933)

```diff
-     Fo.r, Fo.p, Im.f.always;
-     const qm = um(so.h),
+     tH.s, tH.r, yK.f.always;
+     const MK = eK(WH.n),
```

#### 1351. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12949-L12950` → after: `L12848-L12849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12848-L12849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12848-L12849) · [Before (L12949-L12950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12949-L12950)

```diff
-                 const Zr = Zm(`${Wr.name}BlkMdl${mr<2?1:2}`);
-                 return Zr.nH = !1, Zr.rotation.set(...xr), Zr.position.set(...Vr), Zr.bakeCurrentTransformIntoVertices(), Zr.material = or, Zr
+                 const Bx = vK(`${Ex.name}BlkMdl${Kx<2?1:2}`);
+                 return Bx.KJ = !1, Bx.rotation.set(...rx), Bx.position.set(...vx), Bx.bakeCurrentTransformIntoVertices(), Bx.material = Hx, Bx
```

#### 1352. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12953` → after: `L12852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12852) · [Before (L12953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12953)

```diff
-             return xr.nH = !1, xr
+             return rx.KJ = !1, rx
```

#### 1353. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12963` → after: `L12862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12862) · [Before (L12963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12963)

```diff
-             return Sm(rr, Wr, nm(rr, Wr.name, gr.b))
+             return pK(xx, Ex, TK(xx, Ex.name, cx.e))
```

#### 1354. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12966` → after: `L12865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12865) · [Before (L12966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12966)

```diff
-             const or = (0, Sr.e)().getMetaInfo(Wr).metaStr;
+             const Hx = (0, hx.d)().getMetaInfo(Ex).metaStr;
```

#### 1355. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12972` → after: `L12871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12871) · [Before (L12972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12972)

```diff
-             return Sm(rr, Wr, nm(rr, Wr.name, gr.d), or)
+             return pK(xx, Ex, TK(xx, Ex.name, cx.g), Hx)
```

#### 1356. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12975-L12976` → after: `L12874-L12875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12874-L12875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12874-L12875) · [Before (L12975-L12976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12975-L12976)

```diff
-             const or = (0, Sr.e)().getMetaInfo(Wr);
-             rr.rotation.y = (0, Em.o)(or.rot, or.stairsCorner)
+             const Hx = (0, hx.d)().getMetaInfo(Ex);
+             xx.rotation.y = (0, hK.n)(Hx.rot, Hx.stairsCorner)
```

#### 1357. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12992` → after: `L12891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12891) · [Before (L12992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12992)

```diff
-               bm ??= Cm(rr, qo.b, km);
+               gK ??= bK(xx, JH.e, FK);
```

#### 1358. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12994` → after: `L12893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12893) · [Before (L12994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12994)

```diff
-                 mr = (0, qo.w)(Wr) ? or.gate : or.top,
+                 Kx = (0, JH.v)(Ex) ? Hx.gate : Hx.top,
```

#### 1359. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13000` → after: `L12899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12899) · [Before (L13000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13000)

```diff
-                 of qo.f) {
+                 of JH.k) {
```

#### 1360. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13002` → after: `L12901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12901) · [Before (L13002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13002)

```diff
-                 xr.set(or, (() => fm(rr, Wr, `${Wr.name}|${or}FenceGateModel`, cm(mr, Vr, Zr))))
+                 rx.set(Hx, (() => nK(xx, Ex, `${Ex.name}|${Hx}FenceGateModel`, qK(Kx, vx, Bx))))
```

#### 1361. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13012` → after: `L12911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12911) · [Before (L13012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13012)

```diff
-             (0, Sr.e)().getMetaInfo(Wr).halfblockPlacement === eo.b.top && (rr.rotation.x = Math.PI)
+             (0, hx.d)().getMetaInfo(Ex).halfblockPlacement === lH.e.top && (xx.rotation.x = Math.PI)
```

#### 1362. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13020-L13023` → after: `L12919-L12922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12919-L12922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12919-L12922) · [Before (L13020-L13023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13020-L13023)

```diff
-               Vr = tr.g[Wr].name,
-               Zr = null !== (or = Vr.split("|")[2]) && void 0 !== or ? or : "rot1",
-               dr = "open" === (null !== (mr = Vr.split("|")[3]) && void 0 !== mr ? mr : "closed");
-             "rot1" === Zr && dr ? (rr.position.x += xr, rr.rotation.y += 3 * Math.PI / 2) : "rot1" !== Zr || dr ? "rot2" === Zr && dr ? rr.position.z -= xr : "rot2" !== Zr || dr ? "rot3" === Zr && dr ? (rr.position.x -= xr, rr.rotation.y += Math.PI / 2) : "rot3" !== Zr || dr ? "r … [truncated]
+               vx = yx.h[Ex].name,
+               Bx = null !== (Hx = vx.split("|")[2]) && void 0 !== Hx ? Hx : "rot1",
+               ox = "open" === (null !== (Kx = vx.split("|")[3]) && void 0 !== Kx ? Kx : "closed");
+             "rot1" === Bx && ox ? (xx.position.x += rx, xx.rotation.y += 3 * Math.PI / 2) : "rot1" !== Bx || ox ? "rot2" === Bx && ox ? xx.position.z -= rx : "rot2" !== Bx || ox ? "rot3" === Bx && ox ? (xx.position.x -= rx, xx.rotation.y += Math.PI / 2) : "rot3" !== Bx || ox ? "r … [truncated]
```

#### 1363. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13030-L13031` → after: `L12929-L12930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12929-L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12929-L12930) · [Before (L13030-L13031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13030-L13031)

```diff
-             const mr = tr.g[Wr].name,
-               xr = "open" === (null !== (or = mr.split("|")[3]) && void 0 !== or ? or : "closed"),
+             const Kx = yx.h[Ex].name,
+               rx = "open" === (null !== (Hx = Kx.split("|")[3]) && void 0 !== Hx ? Hx : "closed"),
```

#### 1364. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13035-L13036` → after: `L12934-L12935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12934-L12935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12934-L12935) · [Before (L13035-L13036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13035-L13036)

```diff
-               const Wr = null !== (Zr = mr.split("|")[2]) && void 0 !== Zr ? Zr : "rot1";
-               "rot4" === Wr ? (rr.position.x += Vr, rr.rotation.y += 3 * Math.PI / 2) : "rot1" === Wr ? rr.position.z -= Vr : "rot2" === Wr ? (rr.position.x -= Vr, rr.rotation.y += Math.PI / 2) : "rot3" === Wr && (rr.position.z += Vr, rr.rotation.y += Math.PI)
+               const Ex = null !== (Bx = Kx.split("|")[2]) && void 0 !== Bx ? Bx : "rot1";
+               "rot4" === Ex ? (xx.position.x += vx, xx.rotation.y += 3 * Math.PI / 2) : "rot1" === Ex ? xx.position.z -= vx : "rot2" === Ex ? (xx.position.x -= vx, xx.rotation.y += Math.PI / 2) : "rot3" === Ex && (xx.position.z += vx, xx.rotation.y += Math.PI)
```

#### 1365. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13057` → after: `L12956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12956) · [Before (L13057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13057)

```diff
-       if (!or) throw new Error(`Unknown block mesh type: ${rr}`);
+       if (!Hx) throw new Error(`Unknown block mesh type: ${xx}`);
```

#### 1366. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13072` → after: `L12971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12971) · [Before (L13072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13072)

```diff
-       } = tr.g[Wr];
+       } = yx.h[Ex];
```

#### 1367. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13079-L13081` → after: `L12978-L12980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12978-L12980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12978-L12980) · [Before (L13079-L13081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13079-L13081)

```diff
-       im(rr, Wr), void 0 !== tr.g[Wr].rotatableOffsetAmt && (mr = tr.g[Wr].rotatableOffsetAmt);
-       const xr = null !== (or = tr.g[Wr].name.split("|")[2]) && void 0 !== or ? or : "rot1";
-       "rot1" === xr ? rr.position.z -= mr : "rot2" === xr ? rr.position.x -= mr : "rot3" === xr ? rr.position.z += mr : "rot4" === xr && (rr.position.x += mr)
+       iK(xx, Ex), void 0 !== yx.h[Ex].rotatableOffsetAmt && (Kx = yx.h[Ex].rotatableOffsetAmt);
+       const rx = null !== (Hx = yx.h[Ex].name.split("|")[2]) && void 0 !== Hx ? Hx : "rot1";
+       "rot1" === rx ? xx.position.z -= Kx : "rot2" === rx ? xx.position.x -= Kx : "rot3" === rx ? xx.position.z += Kx : "rot4" === rx && (xx.position.x += Kx)
```

#### 1368. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13086-L13087` → after: `L12985-L12986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12985-L12986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12985-L12986) · [Before (L13086-L13087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13086-L13087)

```diff
-       const xr = tr.g[Wr],
-         Vr = null !== (or = xr.name.split("|")[2]) && void 0 !== or ? or : "rot1",
+       const rx = yx.h[Ex],
+         vx = null !== (Hx = rx.name.split("|")[2]) && void 0 !== Hx ? Hx : "rot1",
```

#### 1369. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13092-L13093` → after: `L12991-L12992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12991-L12992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12991-L12992) · [Before (L13092-L13093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13092-L13093)

```diff
-         } = null !== (mr = xr.customModelInfo) && void 0 !== mr ? mr : {},
-         gr = (0, so.e)((0, so.i)(xr));
+         } = null !== (Kx = rx.customModelInfo) && void 0 !== Kx ? Kx : {},
+         cx = (0, WH.k)((0, WH.r)(rx));
```

#### 1370. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13107` → after: `L13006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13006) · [Before (L13107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13107)

```diff
-     const rx = [2, 0, 1, "h", 112, "a", 6, 128, "e", 242, 4, 8, 255, "length", 159, 3, 44, "undefined", 88, void 0, "d", 76, 162, 63, "fromCodePoint", 7, 12, "push", 77, "g", "f", 122, "b", 10, "c", "i", 91, 5, 8191, 13, 14, 132, 54, 216, 135, 56, 17, 131, 36, 95, 9, 111, 218, 75 … [truncated]
+     const CK = [246, 0, 1, 8, 3, 195, 137, 7, 111, "f", "d", 255, "length", "c", 99, 95, "undefined", void 0, 59, 119, 192, "b", 63, 6, "fromCodePoint", 12, "push", 43, "a", 9, 38, 91, "e", 8191, 88, 13, 14, 141, !1, 177, 28, 5, 78, 4, 106, 186, 2, 224, 54, 11, "i", "j"];
```

#### 1371. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13110-L13112` → after: `L13009-L13011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13009-L13011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13009-L13011) · [Before (L13110-L13112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13110-L13112)

```diff
-       return rr[rx[13]] = rx[2], typeof Pm[rr[rx[1]]] === rx[17] ? Pm[rr[rx[1]]] = function(...rr) {
-         for (xx(rr[rx[13]] = rx[2], rr[rx[5]] = '<TAqXboVN_f.9>8Z1/(cUGQpW+uEi4reJz^j#!S){6*"?H;FOdv0haM~yBlt]D|:Lw$@I[2K3,kgx5&7smR%=}PYC`n', rr[rx[0]] = "" + (rr[rx[1]] || ""), rr[-rx[4]] = rr[rx[0]].length, rr[rx[10]] = [], rr[rx[8]] = rx[1], rr[rx[9]] = rx[1], rr[rx[7]] = -rx … [truncated]
-           if (rr[-rx[6]] = rr[rx[5]].indexOf(rr[rx[0]][rr[rx[3]]]), rr[-rx[6]] !== -rx[2])
+       return xx[CK[12]] = CK[2], typeof zK[xx[CK[1]]] === CK[16] ? zK[xx[CK[1]]] = function(...xx) {
+         for (Hr(xx[CK[12]] = CK[2], xx[CK[5]] = 'BqCY@`&6^khGUSOd{~F.8[#4Lg_;"IiQX?=ZzJvcDl1b|2os$Pf]5!K>Etxy%RAr*MT/<3W9n07Na+:ejump,)Vw(H}', xx[-CK[0]] = "" + (xx[CK[1]] || ""), xx[CK[4]] = xx[-CK[0]].length, xx[CK[10]] = [], xx[-CK[8]] = CK[1], xx[CK[9]] = CK[1], xx[CK[7]] = - … [truncated]
+           if (xx[-CK[6]] = xx[CK[5]].indexOf(xx[-CK[0]][xx[CK[3]]]), xx[-CK[6]] !== -CK[2])
```

#### 1372. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13115` → after: `L13014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13014) · [Before (L13115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13115)

```diff
-               xx(rr[rx[7]] += rr[-rx[6]] * rx[36], rr[rx[8]] |= rr[rx[7]] << rr[rx[9]], rr[rx[9]] += (rr[rx[7]] & rx[38]) > rx[18] ? rx[39] : rx[40]);
+               Hr(xx[CK[7]] += xx[-CK[6]] * CK[31], xx[-CK[8]] |= xx[CK[7]] << xx[CK[9]], xx[CK[9]] += (xx[CK[7]] & CK[33]) > CK[34] ? CK[35] : CK[36]);
```

#### 1373. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13117-L13118` → after: `L13016-L13017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13016-L13017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13016-L13017) · [Before (L13117-L13118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13117-L13118)

```diff
-                 xx(rr[rx[10]].push(rr[rx[8]] & rx[12]), rr[rx[8]] >>= rx[11], rr[rx[9]] -= rx[11])
-               } while (rr[rx[9]] > rx[25]);
+                 Hr(xx[CK[10]].push(xx[-CK[8]] & CK[11]), xx[-CK[8]] >>= CK[3], xx[CK[9]] -= CK[3])
+               } while (xx[CK[9]] > CK[7]);
```

#### 1374. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13120` → after: `L13019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13019) · [Before (L13120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13120)

```diff
-             } return rr[rx[7]] > -rx[2] && rr[rx[10]].push((rr[rx[8]] | rr[rx[7]] << rr[rx[9]]) & rx[12]), ox(rr[rx[10]])
+             } return xx[CK[7]] > -CK[2] && xx[CK[10]].push((xx[-CK[8]] | xx[CK[7]] << xx[CK[9]]) & CK[11]), xr(xx[CK[10]])
```

#### 1375. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13125` → after: `L13024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13024) · [Before (L13125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13125)

```diff
-       return rr[rx[13]] = rx[2], typeof sV !== rx[17] && sV ? (new sV).decode(new yV(rr[rx[1]])) : typeof iV !== rx[17] && iV ? iV.from(rr[rx[1]]).toString("utf-8") : rZ(rr[rx[1]])
+       return xx[CK[12]] = CK[2], typeof Lv !== CK[16] && Lv ? (new Lv).decode(new Ov(xx[CK[1]])) : typeof Wv !== CK[16] && Wv ? Wv.from(xx[CK[1]]).toString("utf-8") : Nv(xx[CK[1]])
```

#### 1376. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13133-L13134` → after: `L13032-L13033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13032-L13033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13032-L13033) · [Before (L13133-L13134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13133-L13134)

```diff
-     xx(Pm = {}, jm = ['Z;_3Utm6xw%Jpv5)"K#~K].+5(~s33.+!Mbe+', "FUEJt3<", "S4j4g%7V1:n#T", 'YoPVl;i9Rcp^T#"+.!&eV[T>985kU]Bi&0)Xr', "VIHX=S0T", "#Mlapt=;5(F|3%Cj%w{r]lr#O:22>33c&+q", "rZ^0U|bcgUA&zbxu4k;XF:#r|N", '<"<MQS,>|NAFzXJ*eBv09~^9?NE0+Ov^', "||X~.[wp;y^OJ%%E%U]4Cti9=Lk5B# … [truncated]
-       xx(rr[rx[13]] = rx[1], rr[-rx[16]] = [function() {
+     Hr(zK = {}, NK = ["6<}X&$2q)x6RC`?1DIP]0z=i^~TX*y^", "XY|I43<x@K6Y0$`bfKJQCu%owx#An9cgN]+am?<o9*]", "YUI>^$iFXFD", ">$KaOu3tMFVtDp%Z7$#6", "6K3h>r%osTc>eO:_mgv6$<B^&>*OZm!;AK~:U3H~1y]", "i%V6GA7De^{<4_&v", "6<O?+20tH~~e^{}ZB[M&zZi7%A9%YWsc#oe@q$l.;y<E9xzi;Mjk[DN6RFH^q", "7GJ6 … [truncated]
+       Hr(xx[CK[12]] = CK[1], xx[-CK[15]] = [function() {
```

#### 1377. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13142` → after: `L13041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13041) · [Before (L13142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13142)

```diff
-       }], rr[rx[14]] = rx[19], rr[rx[0]] = []);
+       }], xx[CK[13]] = CK[17], xx[CK[14]] = []);
```

#### 1378. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13144` → after: `L13043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13043) · [Before (L13144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13144)

```diff
-         xx(rr[rx[14]] = Object, rr[rx[0]][rx[27]]("".__proto__.constructor.name))
+         Hr(xx[CK[13]] = Object, xx[CK[14]][CK[26]]("".__proto__.constructor.name))
```

#### 1379. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13146-L13149` → after: `L13045-L13048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13045-L13048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13045-L13048) · [Before (L13146-L13149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13146-L13149)

```diff
-       rr: for (rr[rx[15]] = rx[1]; rr[rx[15]] < rr[-rx[16]][rx[13]]; rr[rx[15]]++) try {
-         for (rr[rx[14]] = rr[-rx[16]][rr[rx[15]]](), rr[-rx[4]] = rx[1]; rr[-rx[4]] < rr[rx[0]][rx[13]]; rr[-rx[4]]++)
-           if (typeof rr[rx[14]][rr[rx[0]][rr[-rx[4]]]] === rx[17]) continue rr;
-         return rr[rx[14]]
+       xx: for (xx[CK[4]] = CK[1]; xx[CK[4]] < xx[-CK[15]][CK[12]]; xx[CK[4]]++) try {
+         for (xx[CK[13]] = xx[-CK[15]][xx[CK[4]]](), xx[CK[9]] = CK[1]; xx[CK[9]] < xx[CK[14]][CK[12]]; xx[CK[9]]++)
+           if (typeof xx[CK[13]][xx[CK[14]][xx[CK[9]]]] === CK[16]) continue xx;
+         return xx[CK[13]]
```

#### 1380. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13151-L13153` → after: `L13050-L13052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13050-L13052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13050-L13052) · [Before (L13151-L13153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13151-L13153)

```diff
-       return rr[rx[14]] || this
-     }() || {}, sV = YV.TextDecoder, yV = YV.Uint8Array, iV = YV.zn, PV = YV.String || String, jV = YV.Array || Array, rZ = function(...rr) {
-       return xx(rr[rx[13]] = rx[1], rr[rx[5]] = new jV(rx[7]), rr[rx[28]] = PV[rx[24]] || PV.fromCharCode, rr[rx[0]] = []),
+       return xx[CK[13]] || this
+     }() || {}, Lv = mv.TextDecoder, Ov = mv.Uint8Array, Wv = mv.Rp, iv = mv.String || String, zv = mv.Array || Array, Nv = function(...xx) {
+       return Hr(xx[CK[12]] = CK[1], xx[CK[3]] = new zv(128), xx[-CK[27]] = iv[CK[24]] || iv.fromCharCode, xx[CK[18]] = []),
```

#### 1381. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13155-L13182` → after: `L13054-L13055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13054-L13055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13054-L13055) · [Before (L13155-L13182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13155-L13182)

```diff
-           for (xx(Wr[rx[13]] = rx[2], Wr[rx[18]] = rx[19], Wr[-rx[22]] = rx[19], Wr[-rx[21]] = Wr[rx[1]][rx[13]], rr[rx[0]][rx[13]] = rx[1]), Wr[rx[20]] = rx[1]; Wr[rx[20]] < Wr[-rx[21]];) xx(Wr[-rx[22]] = Wr[rx[1]][Wr[rx[20]]++], Wr[-rx[22]] <= rx[99] ? Wr[rx[18]] = Wr[-rx[22]]  … [truncated]
-           return rr[rx[0]].join("")
-         }
-     }()), Wx(rx[58]) in mx && function(...rr) {
-       xx(rr[rx[13]] = rx[1], rr[rx[31]] = function(...rr) {
-         for (xx(rr[rx[13]] = rx[2], rr[rx[5]] = rx[1], rr[rx[0]] = {}, rr[rx[15]] = rx[1], rr[-rx[10]] = rx[1], rr[rx[8]] = rx[1], rr[rx[30]] = rr[rx[1]].length), rr[rx[29]] = rx[1]; rr[rx[29]] < rr[rx[30]]; rr[rx[29]]++) {
-           for (xx(rr[rx[0]] = {}, rr[rx[15]] = rx[1], rr[-rx[10]] = rx[2]), rr[rx[11]] = rr[rx[29]] + rx[2]; rr[rx[11]] < rr[rx[30]]; rr[rx[11]]++) rr[rx[1]][rr[rx[29]]].x !== rr[rx[1]][rr[rx[11]]].x || rr[rx[1]][rr[rx[29]]].y !== rr[rx[1]][rr[rx[11]]].y ? (rr[rx[1]][rr[rx[29]]]. … [truncated]
-           xx(rr[rx[15]] += rr[-rx[10]], rr[rx[5]] = Math.max(rr[rx[5]], rr[rx[15]]))
-         }
-         return rr[rx[5]]
-       }, console.log(rr[rx[31]]))
-     }(), (() => {
-       if (rx[90]) {
-         function rr(...rr) {
-           for (xx(rr[rx[13]] = rx[2], rr[rx[2]] = 'hEsgcCoTnFqDZSfjI9,R%<0GAWB@"=QP7*U}uv1N#+5?Y8M]e_Xlr.t/:;4(wLy!a)JxzKki~pH{[3db`^Vm2&6|>$O', rr[rx[32]] = "" + (rr[rx[1]] || ""), rr[rx[34]] = rr[rx[32]].length, rr[rx[20]] = [], rr[rx[37]] = rx[1], rr[rx[30]] = rx[1], rr[rx[25] … [truncated]
-             if (rr[rx[35]] = rr[rx[2]].indexOf(rr[rx[32]][rr[-rx[33]]]), rr[rx[35]] !== -rx[2])
- ... (12 more removed lines; see GitHub link above)
+           for (Hr(Ex[CK[12]] = CK[2], Ex[CK[2]] = CK[17], Ex[CK[21]] = CK[17], Ex[CK[20]] = Ex[CK[1]][CK[12]], xx[CK[18]][CK[12]] = CK[1]), Ex[CK[19]] = CK[1]; Ex[CK[19]] < Ex[CK[20]];) Hr(Ex[CK[21]] = Ex[CK[1]][Ex[CK[19]]++], Ex[CK[21]] <= 127 ? Ex[CK[2]] = Ex[CK[21]] : Ex[CK[21 … [truncated]
+           return xx[CK[18]].join("")
```

#### 1382. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13184-L13191` → after: `L13057-L13061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13057-L13061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13057-L13061) · [Before (L13184-L13191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13184-L13191)

```diff
- 
-         function or(...rr) {
-           xx(rr[rx[13]] = rx[1], rr[rx[5]] = function(...rr) {
-             for (xx(rr[rx[13]] = rx[2], rr[rx[5]] = rr[rx[1]].length, rr[rx[0]] = [], rr[rx[15]] = rx[1], rr[rx[20]] = rx[1], rr[rx[1]].sort(((rr, Wr) => rr - Wr))), rr[rx[41]] = rx[1]; rr[rx[41]] < rr[rx[5]]; rr[rx[41]]++)
-               if (!(rr[rx[41]] > rx[1] && rr[rx[1]][rr[rx[41]]] === rr[rx[1]][rr[rx[41]] - rx[2]]))
-                 for (xx(rr[rx[15]] = rr[rx[41]] + rx[2], rr[rx[20]] = rr[rx[5]] - rx[2]); rr[rx[15]] < rr[rx[20]];)
-                   if (rr[rx[1]][rr[rx[41]]] + rr[rx[1]][rr[rx[15]]] + rr[rx[1]][rr[rx[20]]] < rx[1]) rr[rx[15]]++;
-                   else if (rr[rx[1]][rr[rx[41]]] + rr[rx[1]][rr[rx[15]]] + rr[rx[1]][rr[rx[20]]] > rx[1]) rr[rx[20]]--;
+     }()), sK(100) in Er && (module.exports = async (xx = (...xx) => {
+       function Ex(...xx) {
+         for (Hr(xx[CK[12]] = CK[2], xx[CK[28]] = '*u?l|5+%Pf@vi1O.q3cSRge="wAFXLBCoQ^UH&pK7<`>I8a2$Gh]dM9Tz#~bk!Y0nJZsV,){6D;/xry}:[m(WN_E4tj', xx[CK[21]] = "" + (xx[CK[1]] || ""), xx[CK[4]] = xx[CK[21]].length, xx[CK[37]] = [], xx[CK[32]] = CK[1], xx[CK[23]] = CK[1], xx[-CK[30]] … [truncated]
+           if (xx[CK[29]] = xx[CK[28]].indexOf(xx[CK[21]][xx[CK[3]]]), xx[CK[29]] !== -CK[2])
+             if (xx[-CK[30]] < CK[1]) xx[-CK[30]] = xx[CK[29]];
```

#### 1383. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13193-L13439` → after: `L13063-L13068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13063-L13068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13063-L13068) · [Before (L13193-L13439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13193-L13439)

```diff
-               for (rr[rx[0]].push([rr[rx[1]][rr[rx[41]]], rr[rx[1]][rr[rx[15]]], rr[rx[1]][rr[rx[20]]]]); rr[rx[15]] < rr[rx[20]] && rr[rx[1]][rr[rx[15]]] === rr[rx[1]][rr[rx[15]] + rx[2]];) rr[rx[15]]++;
-               for (; rr[rx[15]] < rr[rx[20]] && rr[rx[1]][rr[rx[20]]] === rr[rx[1]][rr[rx[20]] - rx[2]];) rr[rx[20]]--;
-               xx(rr[rx[15]]++, rr[rx[20]]--)
-             }
-             return rr[rx[0]]
-           }, console.log(rr[rx[5]]))
-         }
-         Wx(rx[36]) in mx && or();
-         let mr = rx[84];
-         xx(setInterval(((...rr) => {
-           function Wr(...rr) {
-             return rr[rx[13]] = rx[2], typeof Pm[rr[rx[1]]] === rx[17] ? Pm[rr[rx[1]]] = function(...rr) {
-               for (xx(rr[rx[13]] = rx[2], rr[rx[44]] = 'uqANlIQB]}9hEv;eSt,s$k2Od|#^4p1@CzG!K>bL?*cmYWU<6PorZM:7)nT`0w=RXx8/3V+D[f{5%Fa"y.(~g&jJi_H', rr[-rx[42]] = "" + (rr[rx[1]] || ""), rr[rx[34]] = rr[-rx[42]].length, rr[-rx[47]] = [], rr[-rx[46]] = rx[1], rr[rx[30]] = rx[1],  … [truncated]
-                 if (rr[-rx[45]] = rr[rx[44]].indexOf(rr[-rx[42]][rr[rx[43]]]), rr[-rx[45]] !== -rx[2])
-                   if (rr[rx[29]] < rx[1]) rr[rx[29]] = rr[-rx[45]];
-                   else {
- ... (231 more removed lines; see GitHub link above)
+               Hr(xx[-CK[30]] += xx[CK[29]] * CK[31], xx[CK[32]] |= xx[-CK[30]] << xx[CK[23]], xx[CK[23]] += (xx[-CK[30]] & CK[33]) > CK[34] ? CK[35] : CK[36]);
+               do {
+                 Hr(xx[CK[37]].push(xx[CK[32]] & CK[11]), xx[CK[32]] >>= CK[3], xx[CK[23]] -= CK[3])
+               } while (xx[CK[23]] > CK[7]);
+               xx[-CK[30]] = -CK[2]
+             } return xx[-CK[30]] > -CK[2] && xx[CK[37]].push((xx[CK[32]] | xx[-CK[30]] << xx[CK[23]]) & CK[11]), xr(xx[CK[37]])
```

#### 1384. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13465-L13476` → after: `L13071-L13072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13071-L13072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13071-L13072) · [Before (L13465-L13476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13465-L13476)

```diff
-             function or(...rr) {
-               return rr[rx[13]] = rx[2], typeof Pm[rr[rx[1]]] === rx[17] ? Pm[rr[rx[1]]] = Wr(jm[rr[rx[1]]]) : Pm[rr[rx[1]]]
-             }
-             let mr = {
-               [Wx(124) + Wx(125)]: or(126) + or(rx[99]),
-               [or(rx[7])]: "1f"
-             };
-             xx(rr = rx[90], (0, nr[or(129)])(Er.dc, mr))
-           }
-         }), 3111), (0, nr[Wx(rx[4]) + Wx(130)])((() => {
-           rr = rx[84]
-         })))
+       function Hx(xx) {
+         return typeof zK[xx] === CK[16] ? zK[xx] = Ex(NK[xx]) : zK[xx]
```

#### 1385. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13478` → after: `L13074-L13082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13074-L13082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13074-L13082) · [Before (L13478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13478)

```diff
-     })();
+       throw xx[CK[12]] = CK[1], new Error(Hx(101))
+     }) => {
+       const Ex = new Set(process.argv.slice(CK[46]));
+       if (!Ex.has(sK(102))) {
+         if (Ex.size !== CK[2]) return CK[38];
+         if (!Ex.has("-v")) return CK[38]
+       }
+       return await (async (Ex, Hx) => Hx === await xx() ? sK(105) + "l)" : "")(), !0
+     });
```

#### 1386. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13481` → after: `L13085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13085) · [Before (L13481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13481)

```diff
-       return `${rr}|${Wr}|${or}`
+       return `${xx}|${Ex}|${Hx}`
```

#### 1387. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13485` → after: `L13089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13089) · [Before (L13485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13485)

```diff
-         this.qV = new Map
+         this.hK = new Map
```

#### 1388. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13493-L13494` → after: `L13097-L13098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13097-L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13097-L13098) · [Before (L13493-L13494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13493-L13494)

```diff
-         if (0 === this.qV.size) return !1;
-         const mr = this.qV.get(Vx(rr, Wr, or));
+         if (0 === this.hK.size) return !1;
+         const Kx = this.hK.get(Kr(xx, Ex, Hx));
```

#### 1389. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13501` → after: `L13105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13105) · [Before (L13501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13501)

```diff
-           of this.qV.values()) rr(Wr[0], Wr[1], Wr[2])
+           of this.hK.values()) xx(Ex[0], Ex[1], Ex[2])
```

#### 1390. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13508` → after: `L13112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13112) · [Before (L13508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13508)

```diff
-         0 !== this.qV.size && !1 === (null === (mr = this.qV.get(Vx(rr, Wr, or))) || void 0 === mr ? void 0 : mr.confirmed) && this.remove(rr, Wr, or)
+         0 !== this.hK.size && !1 === (null === (Kx = this.hK.get(Kr(xx, Ex, Hx))) || void 0 === Kx ? void 0 : Kx.confirmed) && this.remove(xx, Ex, Hx)
```

#### 1391. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13512-L13513` → after: `L13116-L13117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13116-L13117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13116-L13117) · [Before (L13512-L13513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13512-L13513)

```diff
-           qV: Wr,
-           uW: or
+           hK: Ex,
+           SK: Hx
```

#### 1392. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13517-L13520` → after: `L13121-L13124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13121-L13124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13121-L13124) · [Before (L13517-L13520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13517-L13520)

```diff
-             HV: mr,
-             uV: xr,
-             TV: Vr,
-             YV: Zr
+             PK: Kx,
+             ZK: rx,
+             jK: vx,
+             YK: Bx
```

#### 1393. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13525` → after: `L13129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13129) · [Before (L13525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13525)

```diff
-         if (0 === this.qV.size) return;
+         if (0 === this.hK.size) return;
```

#### 1394. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13527-L13528` → after: `L13131-L13132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13131-L13132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13131-L13132) · [Before (L13527-L13528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13527-L13528)

```diff
-           xr = this.qV.get(mr);
-         xr && (this.qV.delete(mr), (0, Sr.f)().Vk.deleteEntity(xr.eId))
+           rx = this.hK.get(Kx);
+         rx && (this.hK.delete(Kx), (0, hx.e)().uF.deleteEntity(rx.eId))
```

#### 1395. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13531-L13532` → after: `L13135-L13136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13135-L13136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13135-L13136) · [Before (L13531-L13532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13531-L13532)

```diff
-         if (0 === this.qV.size) return;
-         const mr = this.qV.get(Vx(rr, Wr, or));
+         if (0 === this.hK.size) return;
+         const Kx = this.hK.get(Kr(xx, Ex, Hx));
```

#### 1396. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13536-L13538` → after: `L13140-L13142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13140-L13142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13140-L13142) · [Before (L13536-L13538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13536-L13538)

```diff
-         if (0 !== this.qV.size)
-           for (const mr of [...this.qV.values()]) {
-             const [xr, Vr, Zr] = (0, jr.S)(mr.pos);
+         if (0 !== this.hK.size)
+           for (const Kx of [...this.hK.values()]) {
+             const [rx, vx, Bx] = (0, xE.L)(Kx.pos);
```

#### 1397. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13543-L13544` → after: `L13147-L13148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13147-L13148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13147-L13148) · [Before (L13543-L13544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13543-L13544)

```diff
-         if (0 !== this.qV.size)
-           for (const Wr of [...this.qV.values()]) null === Wr.disposeAt ? rr > Wr.landsAtMs + 500 && (console.warn(`Growing block at ${Wr.pos.join(",")} never finished, removing its visual`), this.remove(Wr.pos[0], Wr.pos[1], Wr.pos[2])) : rr >= Wr.disposeAt && this.remove(Wr.pos … [truncated]
+         if (0 !== this.hK.size)
+           for (const Ex of [...this.hK.values()]) null === Ex.disposeAt ? xx > Ex.landsAtMs + 500 && (console.warn(`Growing block at ${Ex.pos.join(",")} never finished, removing its visual`), this.remove(Ex.pos[0], Ex.pos[1], Ex.pos[2])) : xx >= Ex.disposeAt && this.remove(Ex.pos … [truncated]
```

#### 1398. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13547` → after: `L13151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13151) · [Before (L13547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13547)

```diff
-         const Vr = (0, Sr.f)(),
+         const vx = (0, hx.e)(),
```

#### 1399. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13554` → after: `L13158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13158) · [Before (L13554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13554)

```diff
-           Xr = this.qV.get(gr);
+           Tx = this.hK.get(cx);
```

#### 1400. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13557-L13558` → after: `L13161-L13162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13161-L13162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13161-L13162) · [Before (L13557-L13558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13557-L13558)

```diff
-           const rr = Vr.Vk.getState(Xr.eId, "growingBlock"),
-             Wr = (0, to.u)(rr, dr, Zr);
+           const xx = vx.uF.getState(Tx.eId, "growingBlock"),
+             Ex = (0, IH.l)(xx, ox, Bx);
```

#### 1401. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13561-L13562` → after: `L13165-L13166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13165-L13166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13165-L13166) · [Before (L13561-L13562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13561-L13562)

```diff
-         if (Rr().Cg(Vr.Vk.GK(Vr.ZH), rr) > 64) return;
-         const nr = Sr.g.itemsClient[Wr].getGrowingMesh(),
+         if (fx().aB(vx.uF.kG(vx.gM), xx) > 64) return;
+         const px = hx.i.itemsClient[Ex].getGrowingMesh(),
```

#### 1402. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13566` → after: `L13170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13170) · [Before (L13566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13566)

```diff
-             un: nr.un.clone()
+             mp: px.mp.clone()
```

#### 1403. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13570-L13572` → after: `L13174-L13176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13174-L13176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13174-L13176) · [Before (L13570-L13572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13570-L13572)

```diff
-         nr.rotation.set(Er.rotation.x, Er.rotation.y, Er.rotation.z), (0, Lo.m)(nr, 0, 0, 0);
-         const Nr = Vr.Vk.add([rr[0], rr[1], rr[2]], 1, 1);
-         Vr.Vk.A_(Nr, Vr.Vk.names.mesh, {
+         px.rotation.set(Px.rotation.x, Px.rotation.y, Px.rotation.z), (0, aH.p)(px, 0, 0, 0);
+         const jx = vx.uF.add([xx[0], xx[1], xx[2]], 1, 1);
+         vx.uF.T_(jx, vx.uF.names.mesh, {
```

#### 1404. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13576` → after: `L13180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13180) · [Before (L13576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13576)

```diff
-         const Ur = Vr.wn.TZr(Wr),
+         const Yx = vx.Xp.Cvx(Ex),
```

#### 1405. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13578` → after: `L13182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13182) · [Before (L13578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13578)

```diff
-         Vr.Vk.A_(Nr, "growingBlock", {
+         vx.uF.T_(jx, "growingBlock", {
```

#### 1406. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13582` → after: `L13186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13186) · [Before (L13582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13582)

```diff
-         }), this.qV.set(gr, {
+         }), this.hK.set(cx, {
```

#### 1407. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13584` → after: `L13188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13188) · [Before (L13584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13584)

```diff
-           bX: Wr,
+           fT: Ex,
```

#### 1408. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13592` → after: `L13196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13196) · [Before (L13592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13592)

```diff
-         for (const rr of [...this.qV.values()]) this.remove(rr.pos[0], rr.pos[1], rr.pos[2])
+         for (const xx of [...this.hK.values()]) this.remove(xx.pos[0], xx.pos[1], xx.pos[2])
```

#### 1409. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13601-L13602` → after: `L13205-L13206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13205-L13206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13205-L13206) · [Before (L13601-L13602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13601-L13602)

```diff
-             const mr = (0, Sr.f)();
-             return mr.wn.YH(mr.WS.Bmr(rr, Wr, or))
+             const Kx = (0, hx.e)();
+             return Kx.Xp.iJ(Kx.xh.FHx(xx, Ex, Hx))
```

#### 1410. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13607` → after: `L13211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13211) · [Before (L13607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13607)

```diff
-           return !(null === (rr = (0, Sr.f)().YL) || void 0 === rr || !rr.ezBridging) && NW.d.get("clientEscMenuOptions").ezBridging
+           return !(null === (xx = (0, hx.e)().fR) || void 0 === xx || !xx.ezBridging) && YE.d.get("clientEscMenuOptions").ezBridging
```

#### 1411. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13612-L13615` → after: `L13216-L13219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13216-L13219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13216-L13219) · [Before (L13612-L13615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13612-L13615)

```diff
-           const mr = (0, Sr.f)();
-           if (mr.pT) return null;
-           if (mr.pXr) return null;
-           const xr = mr.Vk.GK(mr.ZH),
+           const Kx = (0, hx.e)();
+           if (Kx.Um) return null;
+           if (Kx.Scx) return null;
+           const rx = Kx.uF.kG(Kx.gM),
```

#### 1412. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13619-L13623` → after: `L13223-L13227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13223-L13227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13223-L13227) · [Before (L13619-L13623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13619-L13623)

```diff
-           mr.KRr(null !== (Wr = mr.Zor) && void 0 !== Wr ? Wr : mr.camera.o_(), dr);
-           const Rr = null !== (or = mr.nRr) && void 0 !== or ? or : mr.camera.pxr(),
-             gr = (mr.Zor ? mr.camera.Vor : 0) + (0, Sr.e)().getBlockReach(mr.ZH),
-             Xr = mr.pickBlock(dr, Rr, gr, ((Wr, or, xr, dr) => !!mr.LXr(Wr) || !(xr > Vr || mr.Vk.dor(or, xr, dr, mr.wn.TZr(rr))) && (!!Zx.has(or, xr, dr) || (0, to.m)(this.isSolidAt, or, xr, dr, Zr))));
-           if (!Xr || mr.LXr(Xr.eT)) return null;
+           Kx.uox(null !== (Ex = Kx.FEx) && void 0 !== Ex ? Ex : Kx.camera.N7(), ox);
+           const fx = null !== (Hx = Kx.pox) && void 0 !== Hx ? Hx : Kx.camera.XKx(),
+             cx = (Kx.FEx ? Kx.camera.DEx : 0) + (0, hx.d)().getBlockReach(Kx.gM),
+             Tx = Kx.pickBlock(ox, fx, cx, ((Ex, Hx, rx, ox) => !!Kx.ucx(Ex) || !(rx > vx || Kx.uF.XEx(Hx, rx, ox, Kx.Xp.Cvx(xx))) && (!!rr.has(Hx, rx, ox) || (0, IH.i)(this.isSolidAt, Hx, rx, ox, Bx))));
+           if (!Tx || Kx.ucx(Tx.dL)) return null;
```

#### 1413. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13626-L13627` → after: `L13230-L13231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13230-L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13230-L13231) · [Before (L13626-L13627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13626-L13627)

```diff
-           const nr = (0, to.s)(dr, Rr, Xr.position);
-           return nr > gr ? null : this.canPlaceAt(Xr.position, Xr.eT, rr) ? mr.OE(dr, Rr, nr + to.d, mr.LXr) ? null : {
+           const px = (0, IH.k)(ox, fx, Tx.position);
+           return px > cx ? null : this.canPlaceAt(Tx.position, Tx.dL, xx) ? Kx.PP(ox, fx, px + IH.b, Kx.ucx) ? null : {
```

#### 1414. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13634-L13636` → after: `L13238-L13240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13238-L13240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13238-L13240) · [Before (L13634-L13636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13634-L13636)

```diff
-           const Wr = (0, Sr.f)();
-           if (!rr || Wr.lXr) return void this.hide();
-           this.hadTargetLastFrame = !0, null !== rr.tower || Wr.QXr || Wr.Yn.HZr(!1, null, null);
+           const Ex = (0, hx.e)();
+           if (!xx || Ex.acx) return void this.hide();
+           this.hadTargetLastFrame = !0, null !== xx.tower || Ex.Rcx || Ex.Op.zvx(!1, null, null);
```

#### 1415. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13638-L13639` → after: `L13242-L13243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13242-L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13242-L13243) · [Before (L13638-L13639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13638-L13639)

```diff
-             mr = Wr.kmr(rr.cell, null, dx);
-           (0, Lo.m)(or, mr[0] + .5, mr[1] + .5, mr[2] + .5), (0, Ir.e)(Wr, or, rr.cell[0], rr.cell[1], rr.cell[2]), or.YF(!0)
+             Kx = Ex.iHx(xx.cell, null, vr);
+           (0, aH.p)(Hx, Kx[0] + .5, Kx[1] + .5, Kx[2] + .5), (0, kx.e)(Ex, Hx, xx.cell[0], xx.cell[1], xx.cell[2]), Hx.JQ(!0)
```

#### 1416. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13642` → after: `L13246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13246) · [Before (L13642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13642)

```diff
-           return Wr !== or && (0, Sr.e)().playerCanPlaceItem((0, Sr.f)().ZH, rr[0], rr[1], rr[2], or)
+           return Ex !== Hx && (0, hx.d)().playerCanPlaceItem((0, hx.e)().gM, xx[0], xx[1], xx[2], Hx)
```

#### 1417. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13646` → after: `L13250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13250) · [Before (L13646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13646)

```diff
-           null === (rr = this.ghostMesh) || void 0 === rr || rr.YF(!1), this.hadTargetLastFrame && (this.hadTargetLastFrame = !1, (0, Sr.f)().Pgr(!0))
+           null === (xx = this.ghostMesh) || void 0 === xx || xx.JQ(!1), this.hadTargetLastFrame && (this.hadTargetLastFrame = !1, (0, hx.e)().xcx(!0))
```

#### 1418. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13651` → after: `L13255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13255) · [Before (L13651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13651)

```diff
-               Yn: Wr
+               Op: Ex
```

#### 1419. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13654-L13657` → after: `L13258-L13261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13258-L13261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13258-L13261) · [Before (L13654-L13657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13654-L13657)

```diff
-             } = Wr, mr = (0, rm.e)(Wr, "ezBridgeGhost", (0, Wm.c)({
-               width: Fo.g,
-               height: Fo.g,
-               depth: Fo.g
+             } = Ex, Kx = (0, sH.h)(Ex, "ezBridgeGhost", (0, xK.b)({
+               width: tH.f,
+               height: tH.f,
+               depth: tH.f
```

#### 1420. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13659` → after: `L13263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13263) · [Before (L13659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13659)

```diff
-               ...Mm.b,
+               ...UK.e,
```

#### 1421. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13662-L13663` → after: `L13266-L13267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13266-L13267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13266-L13267) · [Before (L13662-L13663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13662-L13663)

```diff
-               transparencyMode: Im.i.alphaBlend,
-               alpha: Fo.h,
+               transparencyMode: yK.l.alphaBlend,
+               alpha: tH.j,
```

#### 1422. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13667` → after: `L13271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13271) · [Before (L13667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13667)

```diff
-             mr.material = (0, yo.e)({
+             Kx.material = (0, iH.d)({
```

#### 1423. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13673` → after: `L13277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13277) · [Before (L13673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13673)

```diff
-             const Vr = (0, rm.e)(Wr, "ezBridgeGhostOutline", (0, Qo.f)((0, Fo.d)().map((rr => {
+             const vx = (0, sH.h)(Ex, "ezBridgeGhostOutline", (0, RH.e)((0, tH.c)().map((xx => {
```

#### 1424. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13675` → after: `L13279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13279) · [Before (L13675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13675)

```diff
-               return [(0, Wm.c)({
+               return [(0, xK.b)({
```

#### 1425. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13681` → after: `L13285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13285) · [Before (L13681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13681)

```diff
-             return Vr.nH = !1, Vr.UH = !0, Vr.zmr = !0, Vr.material = (0, yo.e)({
+             return vx.KJ = !1, vx.PJ = !0, vx.gHx = !0, vx.material = (0, iH.d)({
```

#### 1426. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13685-L13686` → after: `L13289-L13290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13289-L13290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13289-L13290) · [Before (L13685-L13686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13685-L13686)

```diff
-             }).mirror, Vr.parent = mr, Wr.lmr(Vr), mr.nH = !1, mr.UH = !0, mr.zmr = !0, Wr.lmr(mr), mr.YF(!1), mr
-           }((0, Sr.f)())), this.ghostMesh
+             }).mirror, vx.parent = Kx, Ex.UHx(vx), Kx.KJ = !1, Kx.PJ = !0, Kx.gHx = !0, Ex.UHx(Kx), Kx.JQ(!1), Kx
+           }((0, hx.e)())), this.ghostMesh
```

#### 1427. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13701` → after: `L13305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13305) · [Before (L13701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13701)

```diff
-           const Vr = Array.isArray(xr) ? xr : nx;
+           const vx = Array.isArray(rx) ? rx : cr;
```

#### 1428. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13721` → after: `L13325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13325) · [Before (L13721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13721)

```diff
-     var Nx = or(3501),
+     var Pr = Hx(3572),
```

#### 1429. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13723` → after: `L13327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13327) · [Before (L13723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13723)

```diff
-       zx = or(41164);
+       jr = Hx(41321);
```

#### 1430. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13729` → after: `L13333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13333) · [Before (L13729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13729)

```diff
-         return 32 === rr && Wr.isBloxdWasmReady() ? new Dx(rr, Wr, Wr.getBloxdWasm().eE.RN(), or) : Dx.js(rr)
+         return 32 === xx && Ex.isBloxdWasmReady() ? new Yr(xx, Ex, Ex.getBloxdWasm().wP.xj(), Hx) : Yr.js(xx)
```

#### 1431. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13732` → after: `L13336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13336) · [Before (L13732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13732)

```diff
-         this.size = rr, this.wasm = Wr, this.Cn = mr, this.volume = void 0, this.WS = void 0, this.held = new Map, this.unsubscribe = [], this.volume = rr * rr * rr, this.WS = or, Wr && this.unsubscribe.push(Wr.onBloxdWasmMemoryGrown((rr => {
+         this.size = xx, this.wasm = Ex, this.Dp = Kx, this.volume = void 0, this.xh = void 0, this.held = new Map, this.unsubscribe = [], this.volume = xx * xx * xx, this.xh = Hx, Ex && this.unsubscribe.push(Ex.onBloxdWasmMemoryGrown((xx => {
```

#### 1432. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13739` → after: `L13343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13343) · [Before (L13739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13739)

```diff
-         return this.WS
+         return this.xh
```

#### 1433. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13741-L13742` → after: `L13345-L13346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13345-L13346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13345-L13346) · [Before (L13741-L13742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13741-L13742)

```diff
-       AXr() {
-         return this.WS ? null : this.newArray()
+       Qcx() {
+         return this.xh ? null : this.newArray()
```

#### 1434. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13745` → after: `L13349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13349) · [Before (L13745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13745)

```diff
-         if (rr && (this.held.has(rr) || !this.WS)) return rr;
+         if (xx && (this.held.has(xx) || !this.xh)) return xx;
```

#### 1435. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13747` → after: `L13351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13351) · [Before (L13747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13747)

```diff
-           const or = Wr.TB(!rr);
+           const Hx = Ex.yZ(!xx);
```

#### 1436. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13750` → after: `L13354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13354) · [Before (L13750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13750)

```diff
-             ptr: Wr.QN(or)
+             ptr: Ex.Yj(Hx)
```

#### 1437. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13753` → after: `L13357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13357) · [Before (L13753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13753)

```diff
-         if (!Wr) return null !== rr && void 0 !== rr ? rr : this.newArray();
+         if (!Ex) return null !== xx && void 0 !== xx ? xx : this.newArray();
```

#### 1438. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13761-L13762` → after: `L13365-L13366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13365-L13366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13365-L13366) · [Before (L13761-L13762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13761-L13762)

```diff
-         return Wr && this.WS ? {
-           WS: this.WS,
+         return Ex && this.xh ? {
+           xh: this.xh,
```

#### 1439. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13767` → after: `L13371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13371) · [Before (L13767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13767)

```diff
-         if (!this.WS) return null;
+         if (!this.xh) return null;
```

#### 1440. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13772` → after: `L13376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13376) · [Before (L13772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13772)

```diff
-       Ngr(rr, Wr, or, mr) {
+       Sfx(xx, Ex, Hx, Kx) {
```

#### 1441. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13775` → after: `L13379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13379) · [Before (L13775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13775)

```diff
-           mr.XN(rr, Wr, or, xr.slot)
+           Kx.Hj(xx, Ex, Hx, rx.slot)
```

#### 1442. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13781` → after: `L13385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13385) · [Before (L13781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13781)

```diff
-           rr.WN(Wr.slot)
+           xx.OZ(Ex.slot)
```

#### 1443. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13786-L13787` → after: `L13390-L13391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13390-L13391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13390-L13391) · [Before (L13786-L13787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13786-L13787)

```diff
-           or = Wr && this.call("encoding a chunk", (rr => rr.PB(Wr.slot)));
-         return null !== or && void 0 !== or ? or : zx.encode(rr.data)
+           Hx = Ex && this.call("encoding a chunk", (xx => xx.eZ(Ex.slot)));
+         return null !== Hx && void 0 !== Hx ? Hx : jr.encode(xx.data)
```

#### 1444. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13794-L13795` → after: `L13398-L13399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13398-L13399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13398-L13399) · [Before (L13794-L13795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13794-L13795)

```diff
-         const or = null !== (rr = null === (Wr = this.WS) || void 0 === Wr ? void 0 : Wr.oN()) && void 0 !== rr ? rr : 0;
-         if (or !== this.held.size) throw new Error(`The chunk store holds ${or} slots for ${this.held.size} arrays`)
+         const Hx = null !== (xx = null === (Ex = this.xh) || void 0 === Ex ? void 0 : Ex.WZ()) && void 0 !== xx ? xx : 0;
+         if (Hx !== this.held.size) throw new Error(`The chunk store holds ${Hx} slots for ${this.held.size} arrays`)
```

#### 1445. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13801` → after: `L13405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13405) · [Before (L13801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13801)

```diff
-         if (!this.WS) return null;
+         if (!this.xh) return null;
```

#### 1446. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13803` → after: `L13407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13407) · [Before (L13803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13803)

```diff
-           return Wr(this.WS)
+           return Ex(this.xh)
```

#### 1447. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13807` → after: `L13411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13411) · [Before (L13807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13807)

```diff
-           return this.Cn(new Error(`The wasm chunk store failed ${rr} (${Wr}), so chunks are plain arrays from now on`)), null
+           return this.Dp(new Error(`The wasm chunk store failed ${xx} (${Ex}), so chunks are plain arrays from now on`)), null
```

#### 1448. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13816-L13817` → after: `L13420-L13421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13420-L13421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13420-L13421) · [Before (L13816-L13817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13816-L13817)

```diff
-         if (!this.WS) return;
-         this.WS = null;
+         if (!this.xh) return;
+         this.xh = null;
```

#### 1449. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13831` → after: `L13435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13435) · [Before (L13831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13831)

```diff
-         this.KE = [], this.eXr = new AW.g, this.MXr = {
+         this.aP = [], this.Icx = new wE.f, this.Ucx = {
```

#### 1450. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13834` → after: `L13438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13438) · [Before (L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13834)

```diff
-         }, this.JXr = {
+         }, this.kcx = {
```

#### 1451. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13837` → after: `L13441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13441) · [Before (L13837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13837)

```diff
-         }, this.HXr = {
+         }, this.Jcx = {
```

#### 1452. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13840` → after: `L13444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13444) · [Before (L13840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13840)

```diff
-         }, this.uXr = !1, this.TXr = null, this.YXr = [], this.sXr = [], this.yXr = new Map, this.iXr = [NaN, NaN, NaN], this.PXr = !1
+         }, this.ecx = !1, this.mcx = null, this.Ocx = [], this.Wcx = [], this.icx = new Map, this.zcx = [NaN, NaN, NaN], this.Ncx = !1
```

#### 1453. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13842` → after: `L13446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13446) · [Before (L13842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13842)

```diff
-       jXr(rr, Wr, or) {
+       Ccx(xx, Ex, Hx) {
```

#### 1454. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13845` → after: `L13449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13449) · [Before (L13845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13845)

```diff
-         this.TXr = xr, this.YXr = [];
+         this.mcx = rx, this.Ocx = [];
```

#### 1455. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13848-L13849` → after: `L13452-L13453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13452-L13453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13452-L13453) · [Before (L13848-L13849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13848-L13849)

```diff
-             for (var gr = -Vr; gr <= Vr; gr++) xr(dr, Rr, gr) && this.YXr.push([dr, Rr, gr]);
-         for (var Xr of (Ax(this.eXr, mr, or(mr[0], mr[1])), this.KE)) Xr.qor = 0
+             for (var cx = -vx; cx <= vx; cx++) rx(ox, fx, cx) && this.Ocx.push([ox, fx, cx]);
+         for (var Tx of (br(this.Icx, Kx, Hx(Kx[0], Kx[1])), this.aP)) Tx.fHx = 0
```

#### 1456. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13851` → after: `L13455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13455) · [Before (L13851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13851)

```diff
-       hxr(rr, Wr) {
+       OKx(xx, Ex) {
```

#### 1457. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13854` → after: `L13458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13458) · [Before (L13854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13854)

```diff
-           var [xr, Vr, Zr] = Wr.mVr(Math.floor(mr[0]), Math.floor(mr[1]), Math.floor(mr[2]));
+           var [rx, vx, Bx] = Ex.Prx(Math.floor(Kx[0]), Math.floor(Kx[1]), Math.floor(Kx[2]));
```

#### 1458. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13859` → after: `L13463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13463) · [Before (L13859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13859)

```diff
-             qor: 0
+             fHx: 0
```

#### 1459. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13862` → after: `L13466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13466) · [Before (L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13862)

```diff
-         var dr = this.KE;
+         var ox = this.aP;
```

#### 1460. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13866` → after: `L13470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13470) · [Before (L13866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13866)

```diff
-             gr && (Rr.qor = gr.qor)
+             cx && (fx.fHx = cx.fHx)
```

#### 1461. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13868-L13869` → after: `L13472-L13473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13472-L13473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13472-L13473) · [Before (L13868-L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13868-L13869)

```diff
-           for (var Xr of dr) !Qx(or, Xr.i, Xr.j, Xr.k) && this.sXr.length < 16 && this.sXr.push(Xr);
-           this.KE = or
+           for (var Tx of ox) !ar(Hx, Tx.i, Tx.j, Tx.k) && this.Wcx.length < 16 && this.Wcx.push(Tx);
+           this.aP = Hx
```

#### 1462. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13873` → after: `L13477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13477) · [Before (L13873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13873)

```diff
-         return this.KE.length > 0 || this.sXr.length > 0
+         return this.aP.length > 0 || this.Wcx.length > 0
```

#### 1463. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13876` → after: `L13480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13480) · [Before (L13876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13876)

```diff
-         this.KE.length > 0 && this.yXr.set(rr + "|" + Wr + "|" + or, performance.now() + 5e3)
+         this.aP.length > 0 && this.icx.set(xx + "|" + Ex + "|" + Hx, performance.now() + 5e3)
```

#### 1464. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13878-L13879` → after: `L13482-L13483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13482-L13483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13482-L13483) · [Before (L13878-L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13878-L13879)

```diff
-       Hor(rr, Wr, or) {
-         if (0 === this.yXr.size) return !1;
+       cHx(xx, Ex, Hx) {
+         if (0 === this.icx.size) return !1;
```

#### 1465. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13881-L13882` → after: `L13485-L13486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13485-L13486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13485-L13486) · [Before (L13881-L13882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13881-L13882)

```diff
-           xr = this.yXr.get(mr);
-         return void 0 !== xr && (performance.now() < xr || (this.yXr.delete(mr), !1))
+           rx = this.icx.get(Kx);
+         return void 0 !== rx && (performance.now() < rx || (this.icx.delete(Kx), !1))
```

#### 1466. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13884-L13887` → after: `L13488-L13491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13488-L13491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13488-L13491) · [Before (L13884-L13887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13884-L13887)

```diff
-       tXr(rr) {
-         if (this.uXr) {
-           for (var Wr of this.KE) Fx(this.YXr, Wr, rr);
-           this.uXr = !1
+       Vcx(xx) {
+         if (this.ecx) {
+           for (var Ex of this.aP) Rr(this.Ocx, Ex, xx);
+           this.ecx = !1
```

#### 1467. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13889-L13890` → after: `L13493-L13494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13493-L13494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13493-L13494) · [Before (L13889-L13890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13889-L13890)

```diff
-         for (var or of this.sXr) Fx(this.YXr, or, rr);
-         this.sXr.length = 0
+         for (var Hx of this.Wcx) Rr(this.Ocx, Hx, xx);
+         this.Wcx.length = 0
```

#### 1468. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13892-L13896` → after: `L13496-L13500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13496-L13500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13496-L13500) · [Before (L13892-L13896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13892-L13896)

```diff
-       qXr(rr, Wr, or, mr) {
-         var xr = this.iXr;
-         Wr[0] === xr[0] && Wr[1] === xr[1] && Wr[2] === xr[2] || (xr[0] = Wr[0], xr[1] = Wr[1], xr[2] = Wr[2], this.yXr.clear()), !or && this.KE.length > 0 && !this.PXr && (console.warn("noa: second loading centres set without a chunkRequestArea, so they load chunks however far a … [truncated]
-         for (var Vr = or || [1 / 0, 1 / 0], Zr = this.JXr, dr = this.HXr, Rr = 0; Rr < 3; Rr++) dr.min[Rr] = Zr.min[Rr], dr.max[Rr] = Zr.max[Rr];
-         for (ax(Zr, rr, Vr, Lx, mr), ax(this.MXr, rr, Vr, Kx, mr), Rr = 0; Rr < 3; Rr++) Zr.min[Rr] === dr.min[Rr] && Zr.max[Rr] === dr.max[Rr] || (this.uXr = !0)
+       Mcx(xx, Ex, Hx, Kx) {
+         var rx = this.zcx;
+         Ex[0] === rx[0] && Ex[1] === rx[1] && Ex[2] === rx[2] || (rx[0] = Ex[0], rx[1] = Ex[1], rx[2] = Ex[2], this.icx.clear()), !Hx && this.aP.length > 0 && !this.Ncx && (console.warn("noa: second loading centres set without a chunkRequestArea, so they load chunks however far a … [truncated]
+         for (var vx = Hx || [1 / 0, 1 / 0], Bx = this.kcx, ox = this.Jcx, fx = 0; fx < 3; fx++) ox.min[fx] = Bx.min[fx], ox.max[fx] = Bx.max[fx];
+         for (tr(Bx, xx, vx, Gr, Kx), tr(this.Ucx, xx, vx, dr, Kx), fx = 0; fx < 3; fx++) Bx.min[fx] === ox.min[fx] && Bx.max[fx] === ox.max[fx] || (this.ecx = !0)
```

#### 1469. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13899-L13901` → after: `L13503-L13505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13503-L13505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13503-L13505) · [Before (L13899-L13901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13899-L13901)

```diff
-         if (!Cx(this.JXr, rr, Wr, or)) return !1;
-         for (var mr = this.KE, xr = 0; xr < mr.length; xr++)
-           if (this.TXr(rr - mr[xr].i, Wr - mr[xr].j, or - mr[xr].k)) return !0;
+         if (!Ar(this.kcx, xx, Ex, Hx)) return !1;
+         for (var Kx = this.aP, rx = 0; rx < Kx.length; rx++)
+           if (this.mcx(xx - Kx[rx].i, Ex - Kx[rx].j, Hx - Kx[rx].k)) return !0;
```

#### 1470. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13904-L13906` → after: `L13508-L13510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13508-L13510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13508-L13510) · [Before (L13904-L13906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13904-L13906)

```diff
-       Wnr(rr, Wr, or, mr, xr) {
-         var Vr = this.KE;
-         rr.Adr(((rr, Zr, dr) => {
+       ETx(xx, Ex, Hx, Kx, rx) {
+         var vx = this.aP;
+         xx.DBx(((xx, Bx, ox) => {
```

#### 1471. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13940-L13945` → after: `L13544-L13549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13544-L13549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13544-L13549) · [Before (L13940-L13945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13940-L13945)

```diff
-       Gn: 32,
-       qL: [2, 2],
-       Fq: [3, 3],
-       onr: !1,
-       mnr: !1,
-       wq: null
+       lp: 32,
+       oR: [2, 2],
+       Wk: [3, 3],
+       HTx: !1,
+       KTx: !1,
+       pM: null
```

#### 1472. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13949-L13951` → after: `L13553-L13555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13553-L13555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13553-L13555) · [Before (L13949-L13951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13949-L13951)

```diff
-         super(), Wr = Object.assign({}, fx, Wr), this.oE = rr, this.xnr = !1, this.pL = !1, this.bn = kW, this.mnr = !!Wr.mnr, this.wq = Wr.wq, this.onr = !!Wr.onr, this.Hgr = 50, this.Znr = 50, this.Rnr = 3, this.gnr = 2, this.Xnr = this.gnr / this.Rnr, this.nnr = 3, this.tn = W … [truncated]
-         var or = this.tn;
-         this.mVr = jx, this.wnr = rV, this.Onr = WV, this.knr = oV, 0 === (or & or - 1) && (this.hnr = 0 | Math.log2(or), this.cnr = or - 1 | 0, this.Onr = mV, this.knr = xV), this.bnr = new Set, this.Gnr = new Set, this.tnr = [], this.enr = new Set, this.Inr = new Set, this.vnr  … [truncated]
+         super(), Ex = Object.assign({}, Qr, Ex), this.Oh = xx, this.rTx = !1, this.sG = !1, this.Ip = qE, this.KTx = !!Ex.KTx, this.pM = Ex.pM, this.HTx = !!Ex.HTx, this.Ofx = 50, this.BTx = 50, this.fTx = 3, this.cTx = 2, this.TTx = this.cTx / this.fTx, this.pTx = 3, this.yp = E … [truncated]
+         var Hx = this.yp;
+         this.Prx = Nr, this.wTx = Cr, this.DTx = sr, this.FTx = xv, 0 === (Hx & Hx - 1) && (this.XTx = 0 | Math.log2(Hx), this.qTx = Hx - 1 | 0, this.DTx = Ev, this.FTx = Hv), this.gTx = new Set, this.VTx = new Set, this.ITx = [], this.lTx = new Set, this.yTx = new Set, this.UTx  … [truncated]
```

#### 1473. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13954-L13956` → after: `L13558-L13560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13558-L13560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13558-L13560) · [Before (L13954-L13956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13954-L13956)

```diff
-     wx.prototype.unr = function(rr, Wr, or) {
-       return this.Mxr.xVr(this.Onr(rr), this.Onr(Wr), this.Onr(or))
-     }, wx.prototype.Bmr = function() {
+     nr.prototype.mTx = function(xx, Ex, Hx) {
+       return this.sKx.Zrx(this.DTx(xx), this.DTx(Ex), this.DTx(Hx))
+     }, nr.prototype.FHx = function() {
```

#### 1474. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13960-L13962` → after: `L13564-L13566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13564-L13566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13564-L13566) · [Before (L13960-L13962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13960-L13962)

```diff
-       var mr = this.unr(rr, Wr, or);
-       return mr ? mr.HS.get(this.knr(rr), this.knr(Wr), this.knr(or)) : 0
-     }, wx.prototype.YH = function() {
+       var Kx = this.mTx(xx, Ex, Hx);
+       return Kx ? Kx.Vh.get(this.FTx(xx), this.FTx(Ex), this.FTx(Hx)) : 0
+     }, nr.prototype.iJ = function() {
```

#### 1475. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13966-L13967` → after: `L13570-L13571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13570-L13571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13570-L13571) · [Before (L13966-L13967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13966-L13967)

```diff
-       return !!this.HB(rr, Wr, or)
-     }, wx.prototype.HB = function() {
+       return !!this.IZ(xx, Ex, Hx)
+     }, nr.prototype.IZ = function() {
```

#### 1476. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13971` → after: `L13575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13575) · [Before (L13971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13971)

```diff
-       var mr = this.unr(rr, Wr, or);
+       var Kx = this.mTx(xx, Ex, Hx);
```

#### 1477. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13973-L13975` → after: `L13577-L13579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13577-L13579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13577-L13579) · [Before (L13973-L13975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13973-L13975)

```diff
-       const xr = mr.get(this.knr(rr), this.knr(Wr), this.knr(or));
-       return cx(rr, Wr, or, xr, this.oE.wn.DN(xr), this.FXr, this.nr, this.Mnr)
-     }, wx.prototype.Tnr = function() {
+       const rx = Kx.get(this.FTx(xx), this.FTx(Ex), this.FTx(Hx));
+       return Xr(xx, Ex, Hx, rx, this.Oh.Xp.Tj(rx), this.tcx, this.qH, this.kTx)
+     }, nr.prototype.LTx = function() {
```

#### 1478. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13979-L13981` → after: `L13583-L13585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13583-L13585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13583-L13585) · [Before (L13979-L13981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13979-L13981)

```diff
-       var mr = this.Bmr(rr, Wr, or);
-       return this.oE.wn.Tnr(mr)
-     }, wx.prototype.Ynr = function() {
+       var Kx = this.FHx(xx, Ex, Hx);
+       return this.Oh.Xp.LTx(Kx)
+     }, nr.prototype.OTx = function() {
```

#### 1479. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13985-L13987` → after: `L13589-L13591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13589-L13591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13589-L13591) · [Before (L13985-L13987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13985-L13987)

```diff
-       var mr = this.Bmr(rr, Wr, or);
-       return this.oE.wn.Ynr(mr)
-     }, wx.prototype.snr = function() {
+       var Kx = this.FHx(xx, Ex, Hx);
+       return this.Oh.Xp.OTx(Kx)
+     }, nr.prototype.WTx = function() {
```

#### 1480. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13991-L13993` → after: `L13595-L13597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13595-L13597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13595-L13597) · [Before (L13991-L13993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13991-L13993)

```diff
-       var mr = this.Bmr(rr, Wr, or);
-       return this.oE.wn.ynr(mr)
-     }, wx.prototype.cXr = function() {
+       var Kx = this.FHx(xx, Ex, Hx);
+       return this.Oh.Xp.iTx(Kx)
+     }, nr.prototype.qcx = function() {
```

#### 1481. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13998-L14000` → after: `L13602-L13604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13602-L13604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13602-L13604) · [Before (L13998-L14000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L13998-L14000)

```diff
-       var xr = this.unr(Wr, or, mr);
-       if (xr) return xr.set(this.knr(Wr), this.knr(or), this.knr(mr), rr)
-     }, wx.prototype.Lgr = function(rr) {
+       var rx = this.mTx(Ex, Hx, Kx);
+       if (rx) return rx.set(this.FTx(Ex), this.FTx(Hx), this.FTx(Kx), xx)
+     }, nr.prototype.tfx = function(xx) {
```

#### 1482. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14002-L14003` → after: `L13606-L13607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13606-L13607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13606-L13607) · [Before (L14002-L14003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14002-L14003)

```diff
-       var or = Wr ? Wr.wXr : (rr, Wr, or, mr) => {
-           this.cXr(mr, rr, Wr, or)
+       var Hx = Ex ? Ex.wcx : (xx, Ex, Hx, Kx) => {
+           this.qcx(Kx, xx, Ex, Hx)
```

#### 1483. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14013` → after: `L13617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13617) · [Before (L14013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14013)

```diff
-       this.Jnr && function(rr, Wr) {
+       this.MTx && function(xx, Ex) {
```

#### 1484. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14022` → after: `L13626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13626) · [Before (L14022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14022)

```diff
-       }(rr, 32) >= 32 && (mr = this.Jnr.Lgr(this, rr, Wr, or)), mr && function(rr, Wr, or) {
+       }(xx, 32) >= 32 && (Kx = this.MTx.tfx(this, xx, Ex, Hx)), Kx && function(xx, Ex, Hx) {
```

#### 1485. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14039-L14041` → after: `L13643-L13645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13643-L13645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13643-L13645) · [Before (L14039-L14041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14039-L14041)

```diff
-     }, wx.prototype.tgr = function(rr, Wr, or) {
-       return !!this.unr(rr, Wr, or)
-     }, wx.prototype.Pnr = function(rr) {
+     }, nr.prototype.Ufx = function(xx, Ex, Hx) {
+       return !!this.mTx(xx, Ex, Hx)
+     }, nr.prototype.zTx = function(xx) {
```

#### 1486. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14045` → after: `L13649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13649) · [Before (L14045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14045)

```diff
-             if (this.YH(mr, xr, Vr)) return !1;
+             if (this.iJ(Kx, rx, vx)) return !1;
```

#### 1487. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14047` → after: `L13651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13651) · [Before (L14047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14047)

```diff
-     }, wx.prototype.xG = function(rr, Wr) {
+     }, nr.prototype.Qq = function(xx, Ex) {
```

#### 1488. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14050-L14053` → after: `L13654-L13657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13654-L13657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13654-L13657) · [Before (L14050-L14053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14050-L14053)

```diff
-         if (rr.Igr.remove(Zr, dr, Rr), gr !== rr.oE.qgr) return sx(rr, or);
-         if (!rr.vgr.includes(Zr, dr, Rr)) return sx(rr, or);
-         if (rr.Qnr.includes(Zr, dr, Rr)) return sx(rr, or);
-         var Xr = rr.pG;
+         if (xx.Mfx.remove(Bx, ox, fx), cx !== xx.Oh.Lfx) return Or(xx, Hx);
+         if (!xx.Jfx.includes(Bx, ox, fx)) return Or(xx, Hx);
+         if (xx.tTx.includes(Bx, ox, fx)) return Or(xx, Hx);
+         var Tx = xx.Fq;
```

#### 1489. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14055` → after: `L13659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13659) · [Before (L14055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14055)

```diff
-         var nr = rr.Mxr.xVr(Zr, dr, Rr);
+         var px = xx.sKx.Zrx(Bx, ox, fx);
```

#### 1490. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14057` → after: `L13661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13661) · [Before (L14057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14057)

```diff
-           var Sr = nr.HS;
+           var hx = px.Vh;
```

#### 1491. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14059` → after: `L13663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13663) · [Before (L14059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14059)

```diff
-             nr.Sgr(or, xr, Vr)
+             px.Zfx(Hx, rx, vx)
```

#### 1492. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14061` → after: `L13665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13665) · [Before (L14061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14061)

```diff
-             Sr !== or && Xr.release(nr.HS === or ? Sr : or)
+             hx !== Hx && Tx.release(px.Vh === Hx ? hx : Hx)
```

#### 1493. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14064` → after: `L13668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13668) · [Before (L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14064)

```diff
-           var Er = rr.tn;
+           var Px = xx.yp;
```

#### 1494. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14066` → after: `L13670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13670) · [Before (L14066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14066)

```diff
-             nr = new kW(rr.oE, Wr, Zr, dr, Rr, Er, or, mr, xr, Vr)
+             px = new qE(xx.Oh, Ex, Bx, ox, fx, Px, Hx, Kx, rx, vx)
```

#### 1495. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14070` → after: `L13674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13674) · [Before (L14070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14070)

```diff
-           rr.Mxr.ldr(Zr, dr, Rr, nr), Xr.Ngr(Zr, dr, Rr, or), rr.oE.Yn.Vdr(nr), rr.emit("chunkAdded", nr)
+           xx.sKx.bBx(Bx, ox, fx, px), Tx.Sfx(Bx, ox, fx, Hx), xx.Oh.Op.oBx(px), xx.emit("chunkAdded", px)
```

#### 1496. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14073-L14075` → after: `L13677-L13679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13677-L13679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13677-L13679) · [Before (L14073-L14075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14073-L14075)

```diff
-             Vr = rr.qnr.get(xr);
-           (void 0 === Vr || or > Vr) && rr.qnr.set(xr, or)
-         })(rr, Zr, dr, Rr), nr.iRr && function(rr, Wr) {
+             vx = xx.JTx.get(rx);
+           (void 0 === vx || Hx > vx) && xx.JTx.set(rx, Hx)
+         })(xx, Bx, ox, fx), px.sox && function(xx, Ex) {
```

#### 1497. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14077-L14080` → after: `L13681-L13684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13681-L13684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13681-L13684) · [Before (L14077-L14080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14077-L14080)

```diff
-             var Vr = rr.Mxr.xVr(Wr.i + or, Wr.j + mr, Wr.k + xr);
-             if (Vr && !Vr.iRr) {
-               var Zr = or + mr + xr < 0 ? Wr : Vr;
-               Zr.VVr = !0, Zr.JRr = !0
+             var vx = xx.sKx.Zrx(Ex.i + Hx, Ex.j + Kx, Ex.k + rx);
+             if (vx && !vx.sox) {
+               var Bx = Hx + Kx + rx < 0 ? Ex : vx;
+               Bx.jrx = !0, Bx.Oox = !0
```

#### 1498. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14084-L14085` → after: `L13688-L13689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13688-L13689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13688-L13689) · [Before (L14084-L14085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14084-L14085)

```diff
-         Yx(rr, nr), dV(rr, Zr, dr, Rr, nr), rr.Knr.size > 0 && rr.Knr.delete(Zr + "|" + dr + "|" + Rr) && nr.Ugr(nr.iRr);
-         return nV("Tn"), !0
+         Lr(xx, px), vv(xx, Bx, ox, fx, px), xx.uTx.size > 0 && xx.uTx.delete(Bx + "|" + ox + "|" + fx) && px.dfx(px.sox);
+         return cv("Lp"), !0
```

#### 1499. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14087` → after: `L13691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13691) · [Before (L14087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14087)

```diff
-     }, wx.prototype.IG = function(rr, Wr, or) {
+     }, nr.prototype.YV = function(xx, Ex, Hx) {
```

#### 1500. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14089-L14092` → after: `L13693-L13696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13693-L13696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13693-L13696) · [Before (L14089-L14092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14089-L14092)

```diff
-       if (Zr !== this.oE.qgr) return !1;
-       var dr = this.Mxr.xVr(mr, xr, Vr);
-       return !!dr && (this.oE.Nk.jnr(dr, Wr, or), !0)
-     }, wx.prototype.Aq = function() {
+       if (Bx !== this.Oh.Lfx) return !1;
+       var ox = this.sKx.Zrx(Kx, rx, vx);
+       return !!ox && (this.Oh.mF.NTx(ox, Ex, Hx), !0)
+     }, nr.prototype.Nk = function() {
```

#### 1501. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14095-L14100` → after: `L13699-L13704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13699-L13704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13699-L13704) · [Before (L14095-L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14095-L14100)

```diff
-       var or = Array.isArray(rr) ? rr : [rr, rr],
-         mr = Array.isArray(Wr) ? Wr : [Wr, Wr];
-       mr[0] < or[0] + 1 && (mr[0] = or[0] + 1), mr[1] < or[1] + 1 && (mr[1] = or[1] + 1), this.vZr = or, this.Kmr = mr, this.Snr = RV(or[0], or[1]), this.Enr = RV(mr[0], mr[1]), Ax(this.vXr, or, this.Snr), VV(this, this.vXr, 0, 0, 0, !0), this.fnr.jXr(or, 1, RV), VV(this, this.fn … [truncated]
-     }, wx.prototype.GXr = function(rr) {
-       this.fnr.hxr(rr, this)
-     }, wx.prototype.Ygr = function() {
+       var Hx = Array.isArray(xx) ? xx : [xx, xx],
+         Kx = Array.isArray(Ex) ? Ex : [Ex, Ex];
+       Kx[0] < Hx[0] + 1 && (Kx[0] = Hx[0] + 1), Kx[1] < Hx[1] + 1 && (Kx[1] = Hx[1] + 1), this.Lvx = Hx, this.lHx = Kx, this.hTx = Bv(Hx[0], Hx[1]), this.PTx = Bv(Kx[0], Kx[1]), br(this.ycx, Hx, this.hTx), Kv(this, this.ycx, 0, 0, 0, !0), this.nTx.Ccx(Hx, 1, Bv), Kv(this, this.nT … [truncated]
+     }, nr.prototype.gcx = function(xx) {
+       this.nTx.OKx(xx, this)
+     }, nr.prototype.zfx = function() {
```

#### 1502. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14104-L14106` → after: `L13708-L13710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13708-L13710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13708-L13710) · [Before (L14104-L14106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14104-L14106)

```diff
-       var [mr, xr, Vr] = this.mVr(rr, Wr, or);
-       this.fnr.lK(mr, xr, Vr)
-     }, wx.prototype.Tgr = function(rr) {
+       var [Kx, rx, vx] = this.Prx(xx, Ex, Hx);
+       this.nTx.nG(Kx, rx, vx)
+     }, nr.prototype.ifx = function(xx) {
```

#### 1503. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14108` → after: `L13712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13712) · [Before (L14108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14108)

```diff
-       this.Igr.remove(Wr, or, mr), xr === this.oE.qgr && this.vgr.includes(Wr, or, mr) && !this.Mxr.xVr(Wr, or, mr) && (ix(this, Wr, or, mr), this.Lnr.remove(Wr, or, mr), this.pnr.set(Wr + "|" + or + "|" + mr, performance.now()))
+       this.Mfx.remove(Ex, Hx, Kx), rx === this.Oh.Lfx && this.Jfx.includes(Ex, Hx, Kx) && !this.sKx.Zrx(Ex, Hx, Kx) && (ir(this, Ex, Hx, Kx), this.aTx.remove(Ex, Hx, Kx), this.GTx.set(Ex + "|" + Hx + "|" + Kx, performance.now()))
```

#### 1504. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14115-L14117` → after: `L13719-L13721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13719-L13721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13719-L13721) · [Before (L14115-L14117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14115-L14117)

```diff
-     wx.prototype.ugr = function() {
-       0 !== this.pnr.size && (this.pnr.clear(), this.Mgr = 0)
-     }, wx.prototype.rSr = function(rr) {
+     nr.prototype.Wfx = function() {
+       0 !== this.GTx.size && (this.GTx.clear(), this.efx = 0)
+     }, nr.prototype.CTx = function(xx) {
```

#### 1505. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14119-L14120` → after: `L13723-L13724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13723-L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13723-L13724) · [Before (L14119-L14120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14119-L14120)

```diff
-         for (var or = rr.mVr(Wr.base[0], Wr.base[1], Wr.base[2]), mr = rr.mVr(Wr.max[0], Wr.max[1], Wr.max[2]), xr = 0; xr < 3; xr++) Number.isFinite(Wr.base[xr]) || (or[xr] = Wr.base[xr]), Number.isFinite(Wr.max[xr]) || (mr[xr] = Wr.max[xr]);
-         rr.vgr.forEach((Wr => {
+         for (var Hx = xx.Prx(Ex.base[0], Ex.base[1], Ex.base[2]), Kx = xx.Prx(Ex.max[0], Ex.max[1], Ex.max[2]), rx = 0; rx < 3; rx++) Number.isFinite(Ex.base[rx]) || (Hx[rx] = Ex.base[rx]), Number.isFinite(Ex.max[rx]) || (Kx[rx] = Ex.max[rx]);
+         xx.Jfx.forEach((Ex => {
```

#### 1506. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14122` → after: `L13726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13726) · [Before (L14122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14122)

```diff
-           xr < or[0] || xr > mr[0] || Vr < or[1] || Vr > mr[1] || Zr < or[2] || Zr > mr[2] || (rr.lnr.add(xr, Vr, Zr), rr.Qnr.remove(xr, Vr, Zr), rr.Lnr.remove(xr, Vr, Zr), Tx(rr, xr, Vr, Zr))
+           rx < Hx[0] || rx > Kx[0] || vx < Hx[1] || vx > Kx[1] || Bx < Hx[2] || Bx > Kx[2] || (xx.RTx.add(rx, vx, Bx), xx.tTx.remove(rx, vx, Bx), xx.aTx.remove(rx, vx, Bx), mr(xx, rx, vx, Bx))
```

#### 1507. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14125` → after: `L13729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13729) · [Before (L14125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14125)

```diff
-         rr.Mgr = 0
+         xx.efx = 0
```

#### 1508. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14127` → after: `L13731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13731) · [Before (L14127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14127)

```diff
-     }, wx.prototype.Vnr = function() {
+     }, nr.prototype.vTx = function() {
```

#### 1509. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14131-L14134` → after: `L13735-L13738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13735-L13738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13735-L13738) · [Before (L14131-L14134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14131-L14134)

```diff
-       if (!this.mnr) throw kx;
-       var [mr, xr, Vr] = this.mVr(rr, Wr, or);
-       Mx(this, mr, xr, Vr), this.vgr.add(mr, xr, Vr), this.Lnr.add(mr, xr, Vr)
-     }, wx.prototype.Jgr = function() {
+       if (!this.KTx) throw Dr;
+       var [Kx, rx, vx] = this.Prx(xx, Ex, Hx);
+       Ur(this, Kx, rx, vx), this.Jfx.add(Kx, rx, vx), this.aTx.add(Kx, rx, vx)
+     }, nr.prototype.mfx = function() {
```

#### 1510. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14138-L14141` → after: `L13742-L13745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13742-L13745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13742-L13745) · [Before (L14138-L14141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14138-L14141)

```diff
-       var [mr, xr, Vr] = this.mVr(rr, Wr, or);
-       this.Qnr.add(mr, xr, Vr), this.Lnr.remove(mr, xr, Vr), Tx(this, mr, xr, Vr), this.Igr.remove(mr, xr, Vr);
-       for (var Zr = mr + "|" + xr + "|" + Vr, dr = !!this.Mxr.xVr(mr, xr, Vr) || this.Knr.has(Zr); !Hx(this););
-       dr && this.Knr.add(Zr), this.Mgr = 0
+       var [Kx, rx, vx] = this.Prx(xx, Ex, Hx);
+       this.tTx.add(Kx, rx, vx), this.aTx.remove(Kx, rx, vx), mr(this, Kx, rx, vx), this.Mfx.remove(Kx, rx, vx);
+       for (var Bx = Kx + "|" + rx + "|" + vx, ox = !!this.sKx.Zrx(Kx, rx, vx) || this.uTx.has(Bx); !Jr(this););
+       ox && this.uTx.add(Bx), this.efx = 0
```

#### 1511. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14161` → after: `L13765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13765) · [Before (L14161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14161)

```diff
-       const nr = `${rr}|${Wr}|${or}`;
+       const px = `${xx}|${Ex}|${Hx}`;
```

#### 1512. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14168` → after: `L13772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13772) · [Before (L14168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14168)

```diff
-       return Zr.has(mr) ? Xr : (dr.has(mr), !Xr)
+       return Bx.has(Kx) ? Tx : (ox.has(Kx), !Tx)
```

#### 1513. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14172` → after: `L13776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13776) · [Before (L14172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14172)

```diff
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr.oE.entities.GK(rr.oE.ZH);
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.Oh.entities.kG(xx.Oh.gM);
```

#### 1514. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14174` → after: `L13778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13778) · [Before (L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14174)

```diff
-       return rr.mVr(Math.floor(or), Math.floor(mr), Math.floor(xr))
+       return xx.Prx(Math.floor(Hx), Math.floor(Kx), Math.floor(rx))
```

#### 1515. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14176-L14178` → after: `L13780-L13782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13780-L13782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13780-L13782) · [Before (L14176-L14178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14176-L14178)

```diff
-     wx.prototype.WSr = function(rr, Wr, or) {
-       return this.oE.YL.canChange ? bx(rr, Wr, or, this.Bmr(rr, Wr, or), this.enr, this.bnr, this.Inr, this.Gnr, this.vnr, this.tnr, !1) : bx(rr, Wr, or, this.Bmr(rr, Wr, or), this.bnr, this.enr, this.Gnr, this.Inr, this.tnr, this.vnr, !0)
-     }, wx.prototype.yn = function() {
+     nr.prototype.sTx = function(xx, Ex, Hx) {
+       return this.Oh.fR.canChange ? qr(xx, Ex, Hx, this.FHx(xx, Ex, Hx), this.lTx, this.gTx, this.yTx, this.VTx, this.UTx, this.ITx, !1) : qr(xx, Ex, Hx, this.FHx(xx, Ex, Hx), this.gTx, this.lTx, this.VTx, this.yTx, this.ITx, this.UTx, !0)
+     }, nr.prototype.zp = function() {
```

#### 1516. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14180` → after: `L13784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13784) · [Before (L14180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14180)

```diff
-         Wr = this.oE.entities.GK(this.oE.ZH),
+         Ex = this.Oh.entities.kG(this.Oh.gM),
```

#### 1517. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14182-L14183` → after: `L13786-L13787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13786-L13787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13786-L13787) · [Before (L14182-L14183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14182-L14183)

```diff
-         Vr = this.Nnr;
-       if ((or !== Vr[0] || mr !== Vr[1] || xr !== Vr[2]) && (this.emit("playerEnteredChunk", or, mr, xr), this.Nnr = [or, mr, xr], this.Mgr = 0, this.ugr()), this.pnr.size > 0 && function(rr, Wr) {
+         vx = this.jTx;
+       if ((Hx !== vx[0] || Kx !== vx[1] || rx !== vx[2]) && (this.emit("playerEnteredChunk", Hx, Kx, rx), this.jTx = [Hx, Kx, rx], this.efx = 0, this.Wfx()), this.GTx.size > 0 && function(xx, Ex) {
```

#### 1518. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14185-L14190` → after: `L13789-L13794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13789-L13794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13789-L13794) · [Before (L14185-L14190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14185-L14190)

```diff
-           rr.pnr.forEach(((mr, xr) => {
-             Wr - mr >= 1e3 && (rr.pnr.delete(xr), or = !0)
-           })), or && (rr.Mgr = 0)
-         }(this, rr), this.Bnr !== this.oE.qgr && (this.pnr.clear(), this.mnr || (this.egr(), this.Mgr = 0, Hx(this)), this.Bnr = this.oE.qgr), XV("start"), nV("start"), this.mnr || (this.fnr.isActive() && (this.fnr.qXr(Wr, [or, mr, xr], this.wq, this.tn), function(rr, Wr, or, mr) … [truncated]
-           var xr = rr.Enr,
-             Vr = rr.fnr,
+           xx.GTx.forEach(((Kx, rx) => {
+             Ex - Kx >= 1e3 && (xx.GTx.delete(rx), Hx = !0)
+           })), Hx && (xx.efx = 0)
+         }(this, xx), this.ZTx !== this.Oh.Lfx && (this.GTx.clear(), this.KTx || (this.kfx(), this.efx = 0, Jr(this)), this.ZTx = this.Oh.Lfx), fv("start"), cv("start"), this.KTx || (this.nTx.isActive() && (this.nTx.Mcx(Ex, [Hx, Kx, rx], this.pM, this.yp), function(xx, Ex, Hx, Kx) … [truncated]
+           var rx = xx.PTx,
+             vx = xx.nTx,
```

#### 1519. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14192-L14194` → after: `L13796-L13798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13796-L13798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13796-L13798) · [Before (L14192-L14194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14192-L14194)

```diff
-           Vr.tXr(((dr, Rr, gr) => {
-             rr.vgr.includes(dr, Rr, gr) && !rr.Qnr.includes(dr, Rr, gr) && (xr(dr - Wr, Rr - or, gr - mr) || Vr.Kn(dr, Rr, gr) || (rr.Qnr.add(dr, Rr, gr), rr.Lnr.remove(dr, Rr, gr), Tx(rr, dr, Rr, gr), Zr = !0))
-           })), Zr && VV(rr, rr.Qnr, Wr, or, mr)
+           vx.Vcx(((ox, fx, cx) => {
+             xx.Jfx.includes(ox, fx, cx) && !xx.tTx.includes(ox, fx, cx) && (rx(ox - Ex, fx - Hx, cx - Kx) || vx.bp(ox, fx, cx) || (xx.tTx.add(ox, fx, cx), xx.aTx.remove(ox, fx, cx), mr(xx, ox, fx, cx), Bx = !0))
+           })), Bx && Kv(xx, xx.tTx, Ex, Hx, Kx)
```

#### 1520. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14196-L14198` → after: `L13800-L13802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13800-L13802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13800-L13802) · [Before (L14196-L14198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14196-L14198)

```diff
-           var xr = rr.Enr,
-             Vr = rr.Qnr,
-             Zr = Vr.count() + rr.lnr.count(),
+           var rx = xx.PTx,
+             vx = xx.tTx,
+             Bx = vx.count() + xx.RTx.count(),
```

#### 1521. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14201` → after: `L13805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13805) · [Before (L14201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14201)

```diff
-           var Rr = rr.vgr.Qn;
+           var fx = xx.Jfx.np;
```

#### 1522. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14204` → after: `L13808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13808) · [Before (L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14204)

```diff
-             var Sr = Rr[rr.znr++ % Rr.length],
+             var hx = fx[xx.STx++ % fx.length],
```

#### 1523. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14208` → after: `L13812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13812) · [Before (L14208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14208)

```diff
-             if (!Vr.includes(Er, Br, Nr) && (!xr(Er - Wr, Br - or, Nr - mr) && !rr.fnr.Kn(Er, Br, Nr) && (rr.Qnr.add(Er, Br, Nr), rr.Lnr.remove(Er, Br, Nr), Tx(rr, Er, Br, Nr), Xr = !0, ++Zr > dr))) break
+             if (!vx.includes(Px, Zx, jx) && (!rx(Px - Ex, Zx - Hx, jx - Kx) && !xx.nTx.bp(Px, Zx, jx) && (xx.tTx.add(Px, Zx, jx), xx.aTx.remove(Px, Zx, jx), mr(xx, Px, Zx, jx), Tx = !0, ++Bx > ox))) break
```

#### 1524. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14210` → after: `L13814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13814) · [Before (L14210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14210)

```diff
-           rr.znr = rr.znr % Rr.length, Xr && VV(rr, Vr, Wr, or, mr)
+           xx.STx = xx.STx % fx.length, Tx && Kv(xx, vx, Ex, Hx, Kx)
```

#### 1525. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14212` → after: `L13816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13816) · [Before (L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14212)

```diff
-           var xr = rr.Lnr;
+           var rx = xx.aTx;
```

#### 1526. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14214` → after: `L13818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13818) · [Before (L14214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14214)

```diff
-           for (var Vr = rr.fnr, Zr = Vr.KE, dr = 0; dr < Zr.length && xr.count() < tx; dr++) {
+           for (var vx = xx.nTx, Bx = vx.aP, ox = 0; ox < Bx.length && rx.count() < Vr; ox++) {
```

#### 1527. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14216` → after: `L13820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13820) · [Before (L14216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14216)

```diff
-             Rr.qor = ex(rr, Vr.eXr.Qn, Rr.qor, Rr.i, Rr.j, Rr.k, Vr.MXr)
+             fx.fHx = Ir(xx, vx.Icx.np, fx.fHx, fx.i, fx.j, fx.k, vx.Ucx)
```

#### 1528. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14218-L14220` → after: `L13822-L13824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13822-L13824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13822-L13824) · [Before (L14218-L14220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14218-L14220)

```diff
-           xr.count() < tx && (rr.Mgr = ex(rr, rr.vXr.Qn, rr.Mgr, Wr, or, mr, null));
-           Vr.Wnr(xr, ZV, Wr, or, mr)
-         }(this, or, mr, xr), XV("addQueue")), this.oE.Nk.oSr(), this.dnr > 0) this.dnr--;
+           rx.count() < Vr && (xx.efx = Ir(xx, xx.ycx.np, xx.efx, Ex, Hx, Kx, null));
+           vx.ETx(rx, rv, Ex, Hx, Kx)
+         }(this, Hx, Kx, rx), fv("addQueue")), this.Oh.mF.Epx(), this.oTx > 0) this.oTx--;
```

#### 1529. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14225` → after: `L13829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13829) · [Before (L14225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14225)

```diff
-             or = rr.Fnr.count() + rr.Cnr.count() + rr.Anr.count();
+             Hx = xx.ATx.count() + xx.bTx.count() + xx.QTx.count();
```

#### 1530. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14227` → after: `L13831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13831) · [Before (L14227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14227)

```diff
-           var mr = rr.vgr.Qn;
+           var Kx = xx.Jfx.np;
```

#### 1531. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14230` → after: `L13834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13834) · [Before (L14230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14230)

```diff
-             var Zr = mr[rr.Dnr++ % mr.length],
+             var Bx = Kx[xx.dTx++ % Kx.length],
```

#### 1532. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14234` → after: `L13838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13838) · [Before (L14234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14234)

```diff
-               Xr = rr.Mxr.xVr(dr, Rr, gr);
+               Tx = xx.sKx.Zrx(ox, fx, cx);
```

#### 1533. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14238` → after: `L13842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13842) · [Before (L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14238)

```diff
-           rr.Dnr %= mr.length
+           xx.dTx %= Kx.length
```

#### 1534. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14241` → after: `L13845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13845) · [Before (L14241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14241)

```diff
-           Rr = Zr + this.Hnr;
+           fx = Bx + this.eTx;
```

#### 1535. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14245` → after: `L13849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13849) · [Before (L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14245)

```diff
-         this.Hnr -= rr, this.Hnr <= 0 ? (this.dnr = this.Rnr - 1, this.Hnr = this.gnr) : this.Hnr = Math.min(this.Hnr + this.Xnr, this.gnr)
+         this.eTx -= xx, this.eTx <= 0 ? (this.oTx = this.fTx - 1, this.eTx = this.cTx) : this.eTx = Math.min(this.eTx + this.TTx, this.cTx)
```

#### 1536. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14247-L14248` → after: `L13851-L13852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13851-L13852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13851-L13852) · [Before (L14247-L14248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14247-L14248)

```diff
-       var Sr = this.Mxr.xVr(or, mr, xr);
-       this.xnr = !!Sr, nV("end", this), XV("end")
+       var hx = this.sKx.Zrx(Hx, Kx, rx);
+       this.rTx = !!hx, cv("end", this), fv("end")
```

#### 1537. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14251` → after: `L13855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13855) · [Before (L14251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14251)

```diff
-         Wr = rr + this.nnr,
+         Ex = xx + this.pTx,
```

#### 1538. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14253` → after: `L13857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13857) · [Before (L14253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14253)

```diff
-       this.oE.Nk.ogr(Wr, or, mr, xr);
+       this.Oh.mF.rfx(Ex, Hx, Kx, rx);
```

#### 1539. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14258` → after: `L13862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13862) · [Before (L14258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14258)

```diff
-     }, wx.prototype.mSr = function() {
+     }, nr.prototype.Hpx = function() {
```

#### 1540. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14262-L14265` → after: `L13866-L13869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13866-L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13866-L13869) · [Before (L14262-L14265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14262-L14265)

```diff
-       var [mr, xr, Vr] = this.mVr(rr, Wr, or);
-       return this.Mxr.xVr(mr, xr, Vr)
-     }, wx.prototype.pgr = function(rr, Wr) {
-       this.oE.Nk.zgr(rr), Yx(this, rr, Wr)
+       var [Kx, rx, vx] = this.Prx(xx, Ex, Hx);
+       return this.sKx.Zrx(Kx, rx, vx)
+     }, nr.prototype.afx = function(xx, Ex) {
+       this.Oh.mF.Gfx(xx), Lr(this, xx, Ex)
```

#### 1541. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14275` → after: `L13879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13879) · [Before (L14275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14275)

```diff
-         if (Ix(rr, mr, xr, Vr, nr, Sr, Er, Zr), rr.Lnr.count() >= tx) break
+         if (lr(xx, Kx, rx, vx, px, hx, Px, Bx), xx.aTx.count() >= Vr) break
```

#### 1542. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14283` → after: `L13887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13887) · [Before (L14283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14283)

```diff
-         xr && !Cx(xr, Wr, or, mr) || rr.vgr.includes(Wr, or, mr) || rr.pnr.size > 0 && rr.pnr.has(Wr + "|" + or + "|" + mr) || xr && rr.fnr.Hor(Wr, or, mr) || (Mx(rr, Wr, or, mr), rr.vgr.add(Wr, or, mr), rr.Lnr.add(Wr, or, mr, !0))
+         rx && !Ar(rx, Ex, Hx, Kx) || xx.Jfx.includes(Ex, Hx, Kx) || xx.GTx.size > 0 && xx.GTx.has(Ex + "|" + Hx + "|" + Kx) || rx && xx.nTx.cHx(Ex, Hx, Kx) || (Ur(xx, Ex, Hx, Kx), xx.Jfx.add(Ex, Hx, Kx), xx.aTx.add(Ex, Hx, Kx, !0))
```

#### 1543. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14287` → after: `L13891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13891) · [Before (L14287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14287)

```diff
-       var xr = rr.vgr.Fdr(Wr, or, mr);
+       var rx = xx.Jfx.nBx(Ex, Hx, Kx);
```

#### 1544. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14290` → after: `L13894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13894) · [Before (L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14290)

```diff
-         Vr === Wr && Zr === or && dr === mr || (rr.Lnr.remove(Vr, Zr, dr), rr.Igr.remove(Vr, Zr, dr), rr.lnr.remove(Vr, Zr, dr), ix(rr, Vr, Zr, dr))
+         vx === Ex && Bx === Hx && ox === Kx || (xx.aTx.remove(vx, Bx, ox), xx.Mfx.remove(vx, Bx, ox), xx.RTx.remove(vx, Bx, ox), ir(xx, vx, Bx, ox))
```

#### 1545. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14296-L14301` → after: `L13900-L13905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13900-L13905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13900-L13905) · [Before (L14296-L14301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14296-L14301)

```diff
-       var Wr = rr.Lnr;
-       if (Wr.Mn()) return !0;
-       var or = rr.Igr.count(),
-         mr = rr.Fnr.count();
-       if (or >= rr.Hgr) return !0;
-       if (mr >= rr.Znr) return !0;
+       var Ex = xx.aTx;
+       if (Ex.kp()) return !0;
+       var Hx = xx.Mfx.count(),
+         Kx = xx.ATx.count();
+       if (Hx >= xx.Ofx) return !0;
+       if (Kx >= xx.BTx) return !0;
```

#### 1546. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14304-L14306` → after: `L13908-L13910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13908-L13910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13908-L13910) · [Before (L14304-L14306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14304-L14306)

```diff
-         var xr = rr.tn,
-           Vr = rr.pG.AXr(),
-           Zr = rr.oE.qgr,
+         var rx = xx.yp,
+           vx = xx.Fq.Qcx(),
+           Bx = xx.Oh.Lfx,
```

#### 1547. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14311-L14314` → after: `L13915-L13918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13915-L13918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13915-L13918) · [Before (L14311-L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14311-L14314)

```diff
-           nr = rr.Igr.Fdr(Wr, or, mr);
-         !nr || nr[0] === Wr && nr[1] === or && nr[2] === mr || rr.Igr.remove(nr[0], nr[1], nr[2]);
-         rr.Igr.add(Wr, or, mr), rr.emit("worldDataNeeded", dr, Vr, Rr, gr, Xr, Zr), nV("request")
-       }(rr, xr, Vr, Zr), Wr.Mn()
+           px = xx.Mfx.nBx(Ex, Hx, Kx);
+         !px || px[0] === Ex && px[1] === Hx && px[2] === Kx || xx.Mfx.remove(px[0], px[1], px[2]);
+         xx.Mfx.add(Ex, Hx, Kx), xx.emit("worldDataNeeded", ox, vx, fx, cx, Tx, Bx), cv("request")
+       }(xx, rx, vx, Bx), Ex.kp()
```

#### 1548. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14318-L14319` → after: `L13922-L13923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13922-L13923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13922-L13923) · [Before (L14318-L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14318-L14319)

```diff
-       var Wr = rr.lnr;
-       if (Wr.Mn() && (Wr = rr.Qnr), Wr.Mn()) return !0;
+       var Ex = xx.RTx;
+       if (Ex.kp() && (Ex = xx.tTx), Ex.kp()) return !0;
```

#### 1549. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14321` → after: `L13925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13925) · [Before (L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14321)

```diff
-       return ix(rr, or, mr, xr), Wr.Mn()
+       return ir(xx, Hx, Kx, rx), Ex.kp()
```

#### 1550. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14325` → after: `L13929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13929) · [Before (L14325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14325)

```diff
-       var or = rr.Anr.Qn,
+       var Hx = xx.QTx.np,
```

#### 1551. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14327-L14329` → after: `L13931-L13933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13931-L13933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13931-L13933) · [Before (L14327-L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14327-L14329)

```diff
-         xr = mr ? rr.Mxr.xVr(mr[0], mr[1], mr[2]) : null;
-       if (rr.oE.Nk.oVr(!(xr && xr.xgr))) return ! function(rr) {
-         for (var Wr = rr.Anr.Qn, or = Wr.length - 1; or >= 0; or--) {
+         rx = Kx ? xx.sKx.Zrx(Kx[0], Kx[1], Kx[2]) : null;
+       if (xx.Oh.mF.hrx(!(rx && rx.Bfx))) return ! function(xx) {
+         for (var Ex = xx.QTx.np, Hx = Ex.length - 1; Hx >= 0; Hx--) {
```

#### 1552. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14331-L14332` → after: `L13935-L13936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13935-L13936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13935-L13936) · [Before (L14331-L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14331-L14332)

```diff
-             xr = rr.Mxr.xVr(mr[0], mr[1], mr[2]);
-           if (xr && !xr.VVr && !rr.Qnr.includes(mr[0], mr[1], mr[2])) return Px(rr, xr), !0
+             rx = xx.sKx.Zrx(Kx[0], Kx[1], Kx[2]);
+           if (rx && !rx.jrx && !xx.tTx.includes(Kx[0], Kx[1], Kx[2])) return zr(xx, rx), !0
```

#### 1553. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14336-L14337` → after: `L13940-L13941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13940-L13941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13940-L13941) · [Before (L14336-L14337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14336-L14337)

```diff
-       var Vr = rr.Anr;
-       if (Vr.Mn() && (Vr = rr.Cnr), Vr.Mn() && !Wr && (Vr = rr.Fnr), Vr.Mn()) return !0;
+       var vx = xx.QTx;
+       if (vx.kp() && (vx = xx.bTx), vx.kp() && !Ex && (vx = xx.ATx), vx.kp()) return !0;
```

#### 1554. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14339-L14340` → after: `L13943-L13944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13943-L13944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13943-L13944) · [Before (L14339-L14340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14339-L14340)

```diff
-       if (!rr.Qnr.includes(Zr, dr, Rr)) {
-         var gr = rr.Mxr.xVr(Zr, dr, Rr);
+       if (!xx.tTx.includes(Bx, ox, fx)) {
+         var cx = xx.sKx.Zrx(Bx, ox, fx);
```

#### 1555. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14346` → after: `L13950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13950) · [Before (L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14346)

```diff
-       rr.Fnr.remove(Wr, or, mr), rr.Cnr.remove(Wr, or, mr), rr.Anr.remove(Wr, or, mr)
+       xx.ATx.remove(Ex, Hx, Kx), xx.bTx.remove(Ex, Hx, Kx), xx.QTx.remove(Ex, Hx, Kx)
```

#### 1556. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14350-L14356` → after: `L13954-L13960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13954-L13960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13954-L13960) · [Before (L14350-L14356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14350-L14356)

```diff
-       if (!Wr.VVr && !Wr.qRr) return !1;
-       if (rr.Anr.includes(Wr.i, Wr.j, Wr.k)) return !1;
-       if (or) return rr.Fnr.remove(Wr.i, Wr.j, Wr.k), rr.Cnr.remove(Wr.i, Wr.j, Wr.k), rr.Anr.add(Wr.i, Wr.j, Wr.k), !0;
-       if (rr.Fnr.includes(Wr.i, Wr.j, Wr.k)) return !1;
-       if (rr.Cnr.includes(Wr.i, Wr.j, Wr.k)) return !1;
-       var mr = 26 === Wr.jRr ? rr.Cnr : rr.Fnr;
-       if (mr.add(Wr.i, Wr.j, Wr.k), rr.Unr++, rr.Unr > 20) {
+       if (!Ex.jrx && !Ex.Wox) return !1;
+       if (xx.QTx.includes(Ex.i, Ex.j, Ex.k)) return !1;
+       if (Hx) return xx.ATx.remove(Ex.i, Ex.j, Ex.k), xx.bTx.remove(Ex.i, Ex.j, Ex.k), xx.QTx.add(Ex.i, Ex.j, Ex.k), !0;
+       if (xx.ATx.includes(Ex.i, Ex.j, Ex.k)) return !1;
+       if (xx.bTx.includes(Ex.i, Ex.j, Ex.k)) return !1;
+       var Kx = 26 === Ex.Efx ? xx.bTx : xx.ATx;
+       if (Kx.add(Ex.i, Ex.j, Ex.k), xx.YTx++, xx.YTx > 20) {
```

#### 1557. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14358` → after: `L13962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13962) · [Before (L14358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14358)

```diff
-         rr.fnr.Wnr(mr, ZV, xr, Vr, Zr), rr.Unr = 0
+         xx.nTx.ETx(Kx, rv, rx, vx, Bx), xx.YTx = 0
```

#### 1558. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14364` → after: `L13968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13968) · [Before (L14364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14364)

```diff
-       return rr.pG.release(Wr), !1
+       return xx.Fq.release(Ex), !1
```

#### 1559. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14366-L14368` → after: `L13970-L13972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13970-L13972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13970-L13972) · [Before (L14366-L14368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14366-L14368)

```diff
-     wx.prototype.egr = function() {
-       for (this.lnr.f4(this.vgr), this.Qnr.empty(), this.Lnr.empty(), this.Fnr.empty(), this.Cnr.empty(), this.Anr.empty(), this.qnr.clear(), this.pnr.clear(), this.Knr.clear(), this.pL = !1; !Hx(this););
-       this.Mgr = 0
+     nr.prototype.kfx = function() {
+       for (this.RTx.bC(this.Jfx), this.tTx.empty(), this.aTx.empty(), this.ATx.empty(), this.bTx.empty(), this.QTx.empty(), this.JTx.clear(), this.GTx.clear(), this.uTx.clear(), this.sG = !1; !Jr(this););
+       this.efx = 0
```

#### 1560. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14380` → after: `L13984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13984) · [Before (L14380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14380)

```diff
-       var xr = rr.Mxr.xVr(Wr, or, mr);
+       var rx = xx.sKx.Zrx(Ex, Hx, Kx);
```

#### 1561. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14382-L14383` → after: `L13986-L13987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13986-L13987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13986-L13987) · [Before (L14382-L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14382-L14383)

```diff
-         var Vr = xr.HS;
-         rr.emit("chunkBeingRemoved", xr.Umr, xr.HS, xr.KJ), rr.oE.Yn.Zdr(xr), xr.dispose(), rr.pG.release(Vr), nV("dispose"), dV(rr, Wr, or, mr, null)
+         var vx = rx.Vh;
+         xx.emit("chunkBeingRemoved", rx.qHx, rx.Vh, rx.Wy), xx.Oh.Op.fBx(rx), rx.dispose(), xx.Fq.release(vx), cv("dispose"), vv(xx, Ex, Hx, Kx, null)
```

#### 1562. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14385` → after: `L13989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13989) · [Before (L14385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14385)

```diff
-       rr.Mxr.Qdr(Wr, or, mr), rr.vgr.remove(Wr, or, mr), rr.Knr.size > 0 && rr.Knr.delete(Wr + "|" + or + "|" + mr), rr.Qnr.remove(Wr, or, mr), Tx(rr, Wr, or, mr),
+       xx.sKx.QBx(Ex, Hx, Kx), xx.Jfx.remove(Ex, Hx, Kx), xx.uTx.size > 0 && xx.uTx.delete(Ex + "|" + Hx + "|" + Kx), xx.tTx.remove(Ex, Hx, Kx), mr(xx, Ex, Hx, Kx),
```

#### 1563. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14388` → after: `L13992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13992) · [Before (L14388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14388)

```diff
-             Vr = rr.qnr.get(xr);
+             vx = xx.JTx.get(rx);
```

#### 1564. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14392` → after: `L13996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13996) · [Before (L14392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14392)

```diff
-           rr.vgr.Qn.forEach((function(rr) {
+           xx.Jfx.np.forEach((function(xx) {
```

#### 1565. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14394-L14395` → after: `L13998-L13999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13998-L13999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L13998-L13999) · [Before (L14394-L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14394-L14395)

```diff
-           })), null !== Zr ? rr.qnr.set(xr, Zr) : rr.qnr.delete(xr)
-         }(rr, Wr, or, mr), rr.oE.KXr()
+           })), null !== Bx ? xx.JTx.set(rx, Bx) : xx.JTx.delete(rx)
+         }(xx, Ex, Hx, Kx), xx.Oh.Gcx()
```

#### 1566. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14399` → after: `L14003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14003) · [Before (L14399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14399)

```diff
-       Tx(rr, Wr.i, Wr.j, Wr.k), Wr.Ogr(), nV("mesh")
+       mr(xx, Ex.i, Ex.j, Ex.k), Ex.qfx(), cv("mesh")
```

#### 1567. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14403` → after: `L14007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14007) · [Before (L14403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14403)

```diff
-       return [this.Onr(rr), this.Onr(Wr), this.Onr(or)]
+       return [this.DTx(xx), this.DTx(Ex), this.DTx(Hx)]
```

#### 1568. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14407` → after: `L14011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14011) · [Before (L14407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14407)

```diff
-       return [this.knr(rr), this.knr(Wr), this.knr(or)]
+       return [this.FTx(xx), this.FTx(Ex), this.FTx(Hx)]
```

#### 1569. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14411` → after: `L14015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14015) · [Before (L14411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14411)

```diff
-       return 0 | Math.floor(rr / this.tn)
+       return 0 | Math.floor(xx / this.yp)
```

#### 1570. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14415` → after: `L14019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14019) · [Before (L14415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14415)

```diff
-       var Wr = this.tn,
+       var Ex = this.yp,
```

#### 1571. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14421` → after: `L14025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14025) · [Before (L14421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14421)

```diff
-       return rr >> this.hnr
+       return xx >> this.XTx
```

#### 1572. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14425` → after: `L14029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14029) · [Before (L14425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14425)

```diff
-       return rr & this.cnr
+       return xx & this.qTx
```

#### 1573. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14430` → after: `L14034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14034) · [Before (L14430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14430)

```diff
-       void 0 === or && ([or, mr, xr] = Gx(rr)), Wr.Adr(((rr, Wr, Vr) => ZV(or - rr, mr - Wr, xr - Vr)), Vr)
+       void 0 === Hx && ([Hx, Kx, rx] = gr(xx)), Ex.DBx(((xx, Ex, vx) => rv(Hx - xx, Kx - Ex, rx - vx)), vx)
```

#### 1574. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14435` → after: `L14039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14039) · [Before (L14435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14435)

```diff
-       for (var Vr = !xr || xr && !xr.iRr, Zr = -1; Zr <= 1; Zr++)
+       for (var vx = !rx || rx && !rx.sox, Bx = -1; Bx <= 1; Bx++)
```

#### 1575. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14439` → after: `L14043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14043) · [Before (L14439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14439)

```diff
-               var gr = rr.Mxr.xVr(Wr + Zr, or + dr, mr + Rr);
+               var cx = xx.sKx.Zrx(Ex + Bx, Hx + ox, Kx + fx);
```

#### 1576. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14441-L14443` → after: `L14045-L14047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14045-L14047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14045-L14047) · [Before (L14441-L14443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14441-L14443)

```diff
-                 Vr && (gr.VVr = !0, gr.JRr = !0, rr.oE.Nk.zgr(gr)), xr && !xr.PRr.get(Zr, dr, Rr) && (xr.jRr++, xr.PRr.set(Zr, dr, Rr, gr));
-                 var Xr = gr.PRr.get(-Zr, -dr, -Rr);
-                 xr && !Xr && (gr.jRr++, gr.PRr.set(-Zr, -dr, -Rr, xr), 26 === gr.jRr && Yx(rr, gr)), !xr && Xr && (gr.jRr--, gr.PRr.set(-Zr, -dr, -Rr, null))
+                 vx && (cx.jrx = !0, cx.Oox = !0, xx.Oh.mF.Gfx(cx)), rx && !rx.xfx.get(Bx, ox, fx) && (rx.Efx++, rx.xfx.set(Bx, ox, fx, cx));
+                 var Tx = cx.xfx.get(-Bx, -ox, -fx);
+                 rx && !Tx && (cx.Efx++, cx.xfx.set(-Bx, -ox, -fx, rx), 26 === cx.Efx && Lr(xx, cx)), !rx && Tx && (cx.Efx--, cx.xfx.set(-Bx, -ox, -fx, null))
```

#### 1577. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14451` → after: `L14055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14055) · [Before (L14451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14451)

```diff
-       return rr === Wr ? (rr, Wr, mr) => rr * rr + Wr * Wr + mr * mr <= or : rr > Wr ? (rr, mr, xr) => !(Math.abs(mr) > Wr) && rr * rr + mr * mr + xr * xr <= or : (rr, Wr, xr) => {
+       return xx === Ex ? (xx, Ex, Kx) => xx * xx + Ex * Ex + Kx * Kx <= Hx : xx > Ex ? (xx, Kx, rx) => !(Math.abs(Kx) > Ex) && xx * xx + Kx * Kx + rx * rx <= Hx : (xx, Ex, rx) => {
```

#### 1578. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14464-L14465` → after: `L14068-L14069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14068-L14069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14068-L14069) · [Before (L14464-L14465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14464-L14465)

```diff
-         var or = rr.Mxr.xVr(Wr[0], Wr[1], Wr[2]);
-         or && (Zr++, Rr.push(or.rgr), or.yRr && xr++, or.iRr && Vr++, 26 === or.jRr && dr++)
+         var Hx = xx.sKx.Zrx(Ex[0], Ex[1], Ex[2]);
+         Hx && (Bx++, fx.push(Hx.Hfx), Hx.Cox && rx++, Hx.sox && vx++, 26 === Hx.Efx && ox++)
```

#### 1579. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14476` → after: `L14080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14080) · [Before (L14476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14476)

```diff
-     wx.prototype.xSr = function(rr, Wr) {
+     nr.prototype.Kpx = function(xx, Ex) {
```

#### 1580. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14478-L14481` → after: `L14082-L14085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14082-L14085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14082-L14085) · [Before (L14478-L14481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14478-L14481)

```diff
-         mr = this.qnr.get(or);
-       return void 0 !== mr ? mr : null
-     }, wx.prototype.Cn = function() {
-       console.log("World report - playerChunkLoaded: ", this.xnr), gV(this, "  known:     ", this.vgr.Qn, !0), gV(this, "  to request:", this.Lnr.Qn, 0), gV(this, "  to remove: ", this.Qnr.Qn, 0), gV(this, "  invalid:   ", this.lnr.Qn, 0), gV(this, "  creating:  ", this.Igr.Qn, 0 … [truncated]
+         Kx = this.JTx.get(Hx);
+       return void 0 !== Kx ? Kx : null
+     }, nr.prototype.Dp = function() {
+       console.log("World report - playerChunkLoaded: ", this.rTx), ov(this, "  known:     ", this.Jfx.np, !0), ov(this, "  to request:", this.aTx.np, 0), ov(this, "  to remove: ", this.tTx.np, 0), ov(this, "  invalid:   ", this.RTx.np, 0), ov(this, "  creating:  ", this.Mfx.np, 0 … [truncated]
```

#### 1581. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14483` → after: `L14087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14087) · [Before (L14483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14483)

```diff
-     var XV = (0, AW.j)(0, "world ticks:", 1),
+     var fv = (0, wE.i)(0, "world ticks:", 1),
```

#### 1582. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14485-L14486` → after: `L14089-L14090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14089-L14090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14089-L14090) · [Before (L14485-L14486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14485-L14486)

```diff
-       SV = or(8662),
-       EV = or(906);
+       Tv = Hx(8833),
+       pv = Hx(917);
```

#### 1583. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14490-L14491` → after: `L14094-L14095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14094-L14095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14094-L14095) · [Before (L14490-L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14490-L14491)

```diff
-         const Wr = (0, EV.d)();
-         return null !== Wr && null !== (rr = (0, Sr.f)().YL) && void 0 !== rr && rr.ezTowering && NW.d.get("clientEscMenuOptions").ezTowering ? Wr : null
+         const Ex = (0, pv.h)();
+         return null !== Ex && null !== (xx = (0, hx.e)().fR) && void 0 !== xx && xx.ezTowering && YE.d.get("clientEscMenuOptions").ezTowering ? Ex : null
```

#### 1584. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14494-L14495` → after: `L14098-L14099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14098-L14099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14098-L14099) · [Before (L14494-L14495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14494-L14495)

```diff
-         const or = (0, Sr.f)(),
-           mr = or.pT;
+         const Hx = (0, hx.e)(),
+           Kx = Hx.Um;
```

#### 1585. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14497-L14502` → after: `L14101-L14106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14101-L14106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14101-L14106) · [Before (L14497-L14502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14497-L14502)

```diff
-         if (!or.wn.YH(mr.eT) || tr.g[mr.eT].canBePlacedOver) return null;
-         const xr = or.ZH,
-           [Vr, Zr, dr] = mr.bE;
-         if (Zr !== Math.floor(or.Vk.GK(xr)[1])) return null;
-         const Rr = or.Vk.VRr(xr);
-         if (0 !== Rr.speed || null !== (0, Sr.e)().getRiddenVehicleEId(xr)) return null;
+         if (!Hx.Xp.iJ(Kx.dL) || yx.h[Kx.dL].canBePlacedOver) return null;
+         const rx = Hx.gM,
+           [vx, Bx, ox] = Kx.bP;
+         if (Bx !== Math.floor(Hx.uF.kG(rx)[1])) return null;
+         const fx = Hx.uF.Hox(rx);
+         if (0 !== fx.speed || null !== (0, hx.d)().getRiddenVehicleEId(rx)) return null;
```

#### 1586. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14505` → after: `L14109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14109) · [Before (L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14505)

```diff
-         if (or.Vk.txr(xr).resting[1] >= 0 && !0 !== or.wn.DN(mr.eT)) return null;
+         if (Hx.uF.NKx(rx).resting[1] >= 0 && !0 !== Hx.Xp.Tj(Kx.dL)) return null;
```

#### 1587. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14507` → after: `L14111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14111) · [Before (L14507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14507)

```diff
-         const Xr = (rr, Wr, mr) => or.bD([rr, Wr, mr]),
+         const Tx = (xx, Ex, Kx) => Hx.xG([xx, Ex, Kx]),
```

#### 1588. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14509-L14511` → after: `L14113-L14115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14113-L14115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14113-L14115) · [Before (L14509-L14511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14509-L14511)

```diff
-         if (0 !== nr && !tr.g[nr].ES && !tr.g[nr].canBePlacedOver || Jo(Xr, mr.position, mr.normal, rr)) return null;
-         const Er = or.wn.TZr(rr);
-         return or.Vk.dor(Vr, Zr, dr, Er) && (0, Sr.e)().playerCanPlaceItem(xr, Vr, Zr, dr, rr, !0) && this.liftsOnto(Vr, Zr, dr, rr) ? {
+         if (0 !== px && !yx.h[px].Th && !yx.h[px].canBePlacedOver || MH(Tx, Kx.position, Kx.normal, xx)) return null;
+         const Px = Hx.Xp.Cvx(xx);
+         return Hx.uF.XEx(vx, Bx, ox, Px) && (0, hx.d)().playerCanPlaceItem(rx, vx, Bx, ox, xx, !0) && this.liftsOnto(vx, Bx, ox, xx) ? {
```

#### 1589. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14518-L14522` → after: `L14122-L14126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14122-L14126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14122-L14126) · [Before (L14518-L14522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14518-L14522)

```diff
-         const rr = (0, Sr.f)(),
-           Wr = rr.ZH,
-           or = rr.Vk.ZRr(Wr),
-           mr = (0, Sr.e)();
-         return !or._flying && !(0, SV.e)(!0 === mr.getClientPredictedOption(Wr, "creative"), or.physicsState.type) && mr.getClientPredictedOption(Wr, "jumpAmount") > 0
+         const xx = (0, hx.e)(),
+           Ex = xx.gM,
+           Hx = xx.uF.Kox(Ex),
+           Kx = (0, hx.d)();
+         return !Hx._flying && !(0, Tv.f)(!0 === Kx.getClientPredictedOption(Ex, "creative"), Hx.physicsState.type) && Kx.getClientPredictedOption(Ex, "jumpAmount") > 0
```

#### 1590. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14525` → after: `L14129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14129) · [Before (L14525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14525)

```diff
-         const xr = (0, Sr.f)(),
+         const rx = (0, hx.e)(),
```

#### 1591. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14528-L14529` → after: `L14132-L14133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14132-L14133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14132-L14133) · [Before (L14528-L14529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14528-L14529)

```diff
-             WS: Zr,
-             JB: dr
+             xh: Bx,
+             gZ: ox
```

#### 1592. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14531-L14532` → after: `L14135-L14136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14135-L14136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14135-L14136) · [Before (L14531-L14532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14531-L14532)

```diff
-           Rr = xr.Vk.txr(xr.ZH);
-         if (!((gr = Rr).vxr && gr.nn > 0 && gr.depenetrate && null === gr.JVr)) return !1;
+           fx = rx.uF.NKx(rx.gM);
+         if (!((cx = fx).CKx && cx.IT > 0 && cx.depenetrate && null === cx.xvx)) return !1;
```

#### 1593. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14552-L14555` → after: `L14156-L14159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14156-L14159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14156-L14159) · [Before (L14552-L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14552-L14555)

```diff
-           if (Xr !== rr || nr !== Wr || Sr !== or) return Zr.HB(Xr, nr, Sr);
-           const Er = xr.wn.DN(mr);
-           return cx(rr, Wr, or, mr, Er, Zr.FXr, Zr.nr, Zr.Mnr)
-         }), Vr.aXr, Rr.zB);
+           if (Tx !== xx || px !== Ex || hx !== Hx) return Bx.IZ(Tx, px, hx);
+           const Px = rx.Xp.Tj(Kx);
+           return Xr(xx, Ex, Hx, Kx, Px, Bx.tcx, Bx.qH, Bx.kTx)
+         }), vx.Acx, fx.TZ);
```

#### 1594. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14559-L14563` → after: `L14163-L14167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14163-L14167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14163-L14167) · [Before (L14559-L14563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14559-L14563)

```diff
-     or(42217);
-     (0, Yr.j)(["Wood Crossbow", "Stone Crossbow", "Iron Crossbow", "Gold Crossbow", "Diamond Crossbow"], "Crossbow"), Yr.n["Timed Spike Bomb"].id, (0, Yr.j)(["Wood Bow", "Stone Bow", "Iron Bow", "Gold Bow", "Diamond Bow"], "Bow");
-     or(43316), or(742);
-     var BV = or(40157);
-     const NV = new BV.f((function() {
+     Hx(42384);
+     (0, ix.l)(["Wood Crossbow", "Stone Crossbow", "Iron Crossbow", "Gold Crossbow", "Diamond Crossbow"], "Crossbow"), ix.o["Timed Spike Bomb"].id, (0, ix.l)(["Wood Bow", "Stone Bow", "Iron Bow", "Gold Bow", "Diamond Bow"], "Bow");
+     Hx(43507), Hx(771);
+     var hv = Hx(40364);
+     const Pv = new hv.h((function() {
```

#### 1595. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14565-L14566` → after: `L14169-L14170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14169-L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14169-L14170) · [Before (L14565-L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14565-L14566)

```diff
-         Wr = (0, Sr.f)().camera;
-       Wr.RY = rr, Wr.EY = rr
+         Ex = (0, hx.e)().camera;
+       Ex.iL = xx, Ex.sL = xx
```

#### 1596. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14568-L14569` → after: `L14172-L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14172-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14172-L14173) · [Before (L14568-L14569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14568-L14569)

```diff
-     or(40521), or(42890);
-     or(42683);
+     Hx(40725), Hx(43066);
+     Hx(42866);
```

#### 1597. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14571` → after: `L14175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14175) · [Before (L14571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14571)

```diff
-     or(43324);
+     Hx(43512);
```

#### 1598. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14576` → after: `L14180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14180) · [Before (L14576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14576)

```diff
-     var zV = or(431);
+     var jv = Hx(473);
```

#### 1599. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14603` → after: `L14207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14207) · [Before (L14603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14603)

```diff
-         IB: 2.5,
+         FZ: 2.5,
```

#### 1600. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14634` → after: `L14238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14238) · [Before (L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14634)

```diff
-           blendMode: vr.e.OneOne
+           blendMode: Mx.f.OneOne
```

#### 1601. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14654` → after: `L14258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14258) · [Before (L14654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14654)

```diff
-     UV.Freeze, Object.fromEntries(Cr.o.map((rr => [(0, lr.hc)(rr), {
+     Zv.Freeze, Object.fromEntries(nx.r.map((xx => [(0, tx.fc)(xx), {
```

#### 1602. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14657` → after: `L14261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14261) · [Before (L14657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14657)

```diff
-     }]))), Object.fromEntries(zV.e.map((rr => [rr, aV])));
+     }]))), Object.fromEntries(jv.d.map((xx => [xx, tv])));
```

#### 1603. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14669-L14670` → after: `L14273-L14274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14273-L14274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14273-L14274) · [Before (L14669-L14670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14669-L14670)

```diff
-       const Ur = rr.Vk.RRr(Wr.Txr),
-         zr = rr.Vk.Exr(Wr.Txr),
+       const Yx = xx.uF.vox(Ex.rrx),
+         Sx = xx.uF.bKx(Ex.rrx),
```

#### 1604. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14675-L14677` → after: `L14279-L14281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14279-L14281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14279-L14281) · [Before (L14675-L14677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14675-L14677)

```diff
-           const or = rr.Vk.lRr(Wr.Txr).selectedItem;
-           Br = null === or || void 0 === or ? void 0 : or.typeObj, Nr = null !== (pr = null === or || void 0 === or || null === (Kr = or.attributes) || void 0 === Kr || null === (Lr = Kr.customAttributes) || void 0 === Lr ? void 0 : Lr.enchantmentTier) && void 0 !== pr ? pr : nul … [truncated]
-         } else Wr.networkedHeldItemName && (Br = gr.n[Wr.networkedHeldItemName], Nr = Wr.networkedHeldItemEnchantmentTier);
+           const Hx = xx.uF.Rox(Ex.rrx).selectedItem;
+           Zx = null === Hx || void 0 === Hx ? void 0 : Hx.typeObj, jx = null !== (Gx = null === Hx || void 0 === Hx || null === (ux = Hx.attributes) || void 0 === ux || null === (ax = ux.customAttributes) || void 0 === ax ? void 0 : ax.enchantmentTier) && void 0 !== Gx ? Gx : nul … [truncated]
+         } else Ex.networkedHeldItemName && (Zx = cx.v[Ex.networkedHeldItemName], jx = Ex.networkedHeldItemEnchantmentTier);
```

#### 1605. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14679` → after: `L14283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14283) · [Before (L14679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14679)

```diff
-       const Fr = zr && rr.Vk.zRr(Wr.Txr).getSelectedSlotIndex() !== Wr._lastInvenIdx,
+       const Rx = Sx && xx.uF.Sox(Ex.rrx).getSelectedSlotIndex() !== Ex._lastInvenIdx,
```

#### 1606. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14682-L14687` → after: `L14286-L14291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14286-L14291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14286-L14291) · [Before (L14682-L14687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14682-L14687)

```diff
-       (((null === (or = Br) || void 0 === or ? void 0 : or.name) || null) !== Wr.heldItemName || Fr || ar) && (Wr.eC !== Wr.fistItem && ((null === (Cr = Br) || void 0 === Cr ? void 0 : Cr.meta.rootId) !== rr.bloxd.getMetaInfo(Wr.heldItemName).rootId || Fr || ar) && Wr.eC.reset(), … [truncated]
-       zr && (Wr._lastInvenIdx = rr.Vk.zRr(Wr.Txr).getSelectedSlotIndex()), Wr.heldItemName = null !== (mr = null === (xr = Br) || void 0 === xr ? void 0 : xr.name) && void 0 !== mr ? mr : null, Wr.heldItemEnchantmentTier = Nr;
-       const cr = Br && !(0, gr.k)(Br.type) ? Br.RU : void 0,
-         br = Dr ? (0, Zr.g)(Wr.Txr) : null,
-         Gr = br ? gr.n[br].RU : void 0,
-         tr = Dr && null !== (Vr = null === (dr = rr.KS[rr.ZH]) || void 0 === dr || null === (nr = dr[Wr.Txr]) || void 0 === nr ? void 0 : nr._glowingEffect) && void 0 !== Vr && Vr ? Go : void 0;
+       (((null === (Hx = Zx) || void 0 === Hx ? void 0 : Hx.name) || null) !== Ex.heldItemName || Rx || bx) && (Ex.dD !== Ex.fistItem && ((null === (Qx = Zx) || void 0 === Qx ? void 0 : Qx.meta.rootId) !== xx.bloxd.getMetaInfo(Ex.heldItemName).rootId || Rx || bx) && Ex.dD.reset(), … [truncated]
+       Sx && (Ex._lastInvenIdx = xx.uF.Sox(Ex.rrx).getSelectedSlotIndex()), Ex.heldItemName = null !== (Kx = null === (rx = Zx) || void 0 === rx ? void 0 : rx.name) && void 0 !== Kx ? Kx : null, Ex.heldItemEnchantmentTier = jx;
+       const gx = Zx && !(0, cx.s)(Zx.type) ? Zx.xY : void 0,
+         Vx = dx ? (0, Bx.g)(Ex.rrx) : null,
+         Ix = Vx ? cx.v[Vx].xY : void 0,
+         lx = dx && null !== (vx = null === (ox = xx.Yh[xx.gM]) || void 0 === ox || null === (px = ox[Ex.rrx]) || void 0 === px ? void 0 : px._glowingEffect) && void 0 !== vx && vx ? VH : void 0;
```

#### 1607. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14690-L14691` → after: `L14294-L14295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14294-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14294-L14295) · [Before (L14690-L14691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14690-L14691)

```diff
-         const xr = null !== rr && void 0 !== rr ? rr : Rr().create();
-         return Rr().max(xr, null !== Wr && void 0 !== Wr ? Wr : Rr().ZERO, null !== or && void 0 !== or ? or : Rr().ZERO), Rr().max(xr, xr, null !== mr && void 0 !== mr ? mr : Rr().ZERO), Rr().scale(xr, xr, bo), xr
+         const rx = null !== xx && void 0 !== xx ? xx : fx().create();
+         return fx().max(rx, null !== Ex && void 0 !== Ex ? Ex : fx().ZERO, null !== Hx && void 0 !== Hx ? Hx : fx().ZERO), fx().max(rx, rx, null !== Kx && void 0 !== Kx ? Kx : fx().ZERO), fx().scale(rx, rx, gH), rx
```

#### 1608. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14693-L14694` → after: `L14297-L14298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14297-L14298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14297-L14298) · [Before (L14693-L14694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14693-L14694)

```diff
-       const er = null !== (Sr = null === (Er = rr.Vk.mRr(Wr.Txr)) || void 0 === Er ? void 0 : Er.isReplayLocalPlayer) && void 0 !== Sr && Sr;
-       if (Wr.Txr === rr.ZH || er) {
+       const yx = null !== (hx = null === (Px = xx.uF.xox(Ex.rrx)) || void 0 === Px ? void 0 : Px.isReplayLocalPlayer) && void 0 !== hx && hx;
+       if (Ex.rrx === xx.gM || yx) {
```

#### 1609. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14696-L14697` → after: `L14300-L14301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14300-L14301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14300-L14301) · [Before (L14696-L14697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14696-L14697)

```diff
-           KZr: or
-         } = rr.Yn, {
+           nvx: Hx
+         } = xx.Op, {
```

#### 1610. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14701-L14705` → after: `L14305-L14309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14305-L14309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14305-L14309) · [Before (L14701-L14705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14701-L14705)

```diff
-         } = rr.YL;
-         Rr().copy(rr.Yn.lZr, null !== tr && void 0 !== tr ? tr : Rr().ZERO);
-         const dr = Dr ? mr : null,
-           Xr = Dr && "number" === typeof xr ? xr : null,
-           nr = Dr && "number" === typeof Vr ? Vr : null,
+         } = xx.fR;
+         fx().copy(xx.Op.Dvx, null !== lx && void 0 !== lx ? lx : fx().ZERO);
+         const ox = dx ? Kx : null,
+           Tx = dx && "number" === typeof rx ? rx : null,
+           px = dx && "number" === typeof vx ? vx : null,
```

#### 1611. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14707` → after: `L14311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14311) · [Before (L14707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14707)

```diff
-             const or = Wr && !(0, gr.k)(Wr.type) ? kV(Wr) : null,
+             const Hx = Ex && !(0, cx.s)(Ex.type) ? Dv(Ex) : null,
```

#### 1612. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14709` → after: `L14313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14313) · [Before (L14709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14709)

```diff
-               xr = mr ? kV(gr.n[mr]) : null;
+               rx = Kx ? Dv(cx.v[Kx]) : null;
```

#### 1613. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14717-L14718` → after: `L14321-L14322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14321-L14322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14321-L14322) · [Before (L14717-L14718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14717-L14718)

```diff
-           }(Wr.Txr, Br) : null;
-         if (Sr ? (rr.Yn.aZr = null !== Xr && void 0 !== Xr ? Xr : Sr.range, rr.Yn.LZr = null !== nr ? fV(nr) : Sr.coneCos) : (rr.Yn.aZr = null !== Xr && void 0 !== Xr ? Xr : 0, rr.Yn.LZr = 0), dr) Rr().scale(or, (0, lr.W)(dr), 15);
+           }(Ex.rrx, Zx) : null;
+         if (hx ? (xx.Op.Xvx = null !== Tx && void 0 !== Tx ? Tx : hx.range, xx.Op.wvx = null !== px ? Qv(px) : hx.coneCos) : (xx.Op.Xvx = null !== Tx && void 0 !== Tx ? Tx : 0, xx.Op.wvx = 0), ox) fx().scale(Hx, (0, tx.L)(ox), 15);
```

#### 1614. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14722-L14723` → after: `L14326-L14327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14326-L14327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14326-L14327) · [Before (L14722-L14723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14722-L14723)

```diff
-             lZr: Wr
-           } = rr.Yn;
+             Dvx: Ex
+           } = xx.Op;
```

#### 1615. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14731` → after: `L14335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14335) · [Before (L14731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14731)

```diff
-       if (!rr || void 0 === rr.spotlightRange || !rr.RU) return null;
+       if (!xx || void 0 === xx.spotlightRange || !xx.xY) return null;
```

#### 1616. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14734` → after: `L14338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14338) · [Before (L14734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14734)

```diff
-         colour: rr.RU,
+         colour: xx.xY,
```

#### 1617. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14739` → after: `L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14343) · [Before (L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14739)

```diff
-     var hV = or(42531);
+     var Fv = Hx(42717);
```

#### 1618. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14742` → after: `L14346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14346) · [Before (L14742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14742)

```diff
-         this.bloxd = rr, this.eId = Wr, this.lifeformType = void 0, this.oE = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = or, this.oE = rr.oE
+         this.bloxd = xx, this.eId = Ex, this.lifeformType = void 0, this.Oh = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = Hx, this.Oh = xx.Oh
```

#### 1619. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14746` → after: `L14350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14350) · [Before (L14746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14746)

```diff
-         !this.bloxd.getEntityName(this.eId) && Wr.defaultName && this.bloxd.setEntityName(this.eId, Wr.defaultName), this.oE.Vk.add([rr.x, rr.y, rr.z], Wr.physicsBodyDimensions.width, Wr.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.oE.Vk.A_(this.eId, this.oE. … [truncated]
+         !this.bloxd.getEntityName(this.eId) && Ex.defaultName && this.bloxd.setEntityName(this.eId, Ex.defaultName), this.Oh.uF.add([xx.x, xx.y, xx.z], Ex.physicsBodyDimensions.width, Ex.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.Oh.uF.T_(this.eId, this.Oh. … [truncated]
```

#### 1620. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14749-L14752` → after: `L14353-L14356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14353-L14356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14353-L14356) · [Before (L14749-L14752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14749-L14752)

```diff
-           const or = this.oE.Yn.o4,
-             mr = null !== (rr = null === (Wr = this.oE.Vk.N_(this.eId)) || void 0 === Wr ? void 0 : Wr.u6) && void 0 !== rr ? rr : null,
-             xr = (0, Mr.i)(this.eId);
-           null === mr && console.error(`Error: ${this.eId} not ready for pickability change to ${xr}`), or.setPickable(mr, xr)
+           const Hx = this.Oh.Op.YC,
+             Kx = null !== (xx = null === (Ex = this.Oh.uF.Y5(this.eId)) || void 0 === Ex ? void 0 : Ex.ZC) && void 0 !== xx ? xx : null,
+             rx = (0, Jx.c)(this.eId);
+           null === Kx && console.error(`Error: ${this.eId} not ready for pickability change to ${rx}`), Hx.setPickable(Kx, rx)
```

#### 1621. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14754` → after: `L14358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14358) · [Before (L14754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14754)

```diff
-         this.canAttackSub = Qr.l.subscribe(`otherEntitySettings|${this.eId}|canAttack`, or), this.interactableSub = Qr.l.subscribe(`otherEntitySettings|${this.eId}|interactable`, or), this.multilineTextBoxSub = (0, hV.h)(this.oE, this.eId), (0, Zr.h)(this.lifeformType, this.oE, t … [truncated]
+         this.canAttackSub = Ax.l.subscribe(`otherEntitySettings|${this.eId}|canAttack`, Hx), this.interactableSub = Ax.l.subscribe(`otherEntitySettings|${this.eId}|interactable`, Hx), this.multilineTextBoxSub = (0, Fv.d)(this.Oh, this.eId), (0, Bx.i)(this.lifeformType, this.Oh, t … [truncated]
```

#### 1622. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14757` → after: `L14361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L14361) · [Before (L14757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L14757)

```diff
-         const or = this.oE.Vk.VRr(this.eId);
+         const Hx = this.Oh.uF.Hox(this.eId);
```
